from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timedelta, timezone
import jwt
from passlib.context import CryptContext
from passlib.hash import bcrypt

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Security
security = HTTPBearer()
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
SECRET_KEY = os.environ.get('JWT_SECRET_KEY', 'nexus-team-secret-key-change-in-production')
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# Create the main app
app = FastAPI(title="Nexus Team API")
api_router = APIRouter(prefix="/api")

# Models
class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    username: str
    full_name: str
    role: str = "non-member"  # guest, non-member, member, admin
    is_approved: bool = False
    telegram: Optional[str] = None
    bio: Optional[str] = None
    profile_photo: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class UserCreate(BaseModel):
    email: EmailStr
    username: str
    full_name: str
    password: str
    telegram: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user: User

class Event(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    event_type: str  # public, non-member, member
    date: datetime
    max_participants: Optional[int] = None
    participants: List[str] = []
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    is_active: bool = True

class EventCreate(BaseModel):
    title: str
    description: str
    event_type: str
    date: datetime
    max_participants: Optional[int] = None

class EventParticipation(BaseModel):
    event_id: str
    user_id: str
    full_name: str
    username: str
    telegram: str
    additional_info: Optional[str] = None
    registered_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ForumPost(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    content: str
    author_id: str
    author_name: str
    likes: int = 0
    comments: List[dict] = []
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ForumPostCreate(BaseModel):
    title: str
    content: str

class GalleryItem(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: Optional[str] = None
    image_url: str
    is_public: bool = True
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class SiteSettings(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    show_member_registration: bool = True
    show_events: bool = True
    show_gallery: bool = True
    show_forum: bool = True
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Helper functions
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.now(timezone.utc) + expires_delta
    else:
        expire = datetime.now(timezone.utc) + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise HTTPException(status_code=401, detail="Invalid token")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")
    
    user = await db.users.find_one({"email": email})
    if user is None:
        raise HTTPException(status_code=401, detail="User not found")
    return User(**user)

async def get_admin_user(current_user: User = Depends(get_current_user)):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    return current_user

# Initialize admin user and settings
async def init_admin_user():
    admin_exists = await db.users.find_one({"email": "admin@nexusteam.com"})
    if not admin_exists:
        admin_user = User(
            email="admin@nexusteam.com",
            username="admin",
            full_name="Admin Nexus Team",
            role="admin",
            is_approved=True
        )
        admin_dict = admin_user.dict()
        admin_dict["password_hash"] = get_password_hash("Nexus@Team#123")
        await db.users.insert_one(admin_dict)
        
    # Initialize site settings
    settings_exists = await db.site_settings.find_one({})
    if not settings_exists:
        settings = SiteSettings()
        await db.site_settings.insert_one(settings.dict())

# Auth routes
@api_router.post("/auth/register", response_model=User)
async def register(user_data: UserCreate):
    # Check if user exists
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    existing_username = await db.users.find_one({"username": user_data.username})
    if existing_username:
        raise HTTPException(status_code=400, detail="Username already taken")
    
    # Create new user
    user = User(
        email=user_data.email,
        username=user_data.username,
        full_name=user_data.full_name,
        telegram=user_data.telegram,
        role="non-member"
    )
    
    user_dict = user.dict()
    user_dict["password_hash"] = get_password_hash(user_data.password)
    
    await db.users.insert_one(user_dict)
    return user

@api_router.post("/auth/login", response_model=Token)
async def login(user_data: UserLogin):
    user = await db.users.find_one({"email": user_data.email})
    if not user or not verify_password(user_data.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user["email"]}, expires_delta=access_token_expires
    )
    
    user_obj = User(**user)
    return {"access_token": access_token, "token_type": "bearer", "user": user_obj}

@api_router.get("/auth/me", response_model=User)
async def get_me(current_user: User = Depends(get_current_user)):
    return current_user

# Event routes
@api_router.get("/events", response_model=List[Event])
async def get_events(current_user: Optional[User] = None):
    events = await db.events.find({"is_active": True}).to_list(100)
    return [Event(**event) for event in events]

@api_router.post("/events", response_model=Event)
async def create_event(event_data: EventCreate, admin_user: User = Depends(get_admin_user)):
    event = Event(**event_data.dict())
    await db.events.insert_one(event.dict())
    return event

@api_router.post("/events/{event_id}/participate")
async def participate_in_event(event_id: str, participation_data: dict, current_user: User = Depends(get_current_user)):
    event = await db.events.find_one({"id": event_id})
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    # Check if user can participate based on event type and user role
    event_type = event["event_type"]
    if event_type == "member" and current_user.role not in ["member", "admin"]:
        raise HTTPException(status_code=403, detail="Member access required")
    elif event_type == "non-member" and current_user.role == "guest":
        raise HTTPException(status_code=403, detail="Login required")
    
    participation = EventParticipation(
        event_id=event_id,
        user_id=current_user.id,
        full_name=participation_data.get("full_name", current_user.full_name),
        username=participation_data.get("username", current_user.username),
        telegram=participation_data.get("telegram", current_user.telegram or ""),
        additional_info=participation_data.get("additional_info")
    )
    
    await db.event_participations.insert_one(participation.dict())
    return {"message": "Successfully registered for event"}

# Forum routes (members only)
@api_router.get("/forum/posts", response_model=List[ForumPost])
async def get_forum_posts(current_user: User = Depends(get_current_user)):
    if current_user.role not in ["member", "admin"]:
        raise HTTPException(status_code=403, detail="Member access required")
    
    posts = await db.forum_posts.find().to_list(100)
    return [ForumPost(**post) for post in posts]

@api_router.post("/forum/posts", response_model=ForumPost)
async def create_forum_post(post_data: ForumPostCreate, current_user: User = Depends(get_current_user)):
    if current_user.role not in ["member", "admin"]:
        raise HTTPException(status_code=403, detail="Member access required")
    
    post = ForumPost(
        title=post_data.title,
        content=post_data.content,
        author_id=current_user.id,
        author_name=current_user.full_name
    )
    
    await db.forum_posts.insert_one(post.dict())
    return post

# Gallery routes
@api_router.get("/gallery", response_model=List[GalleryItem])
async def get_gallery(current_user: Optional[User] = None):
    gallery_items = await db.gallery.find({"is_public": True}).to_list(100)
    return [GalleryItem(**item) for item in gallery_items]

# Admin routes
@api_router.get("/admin/users", response_model=List[User])
async def get_all_users(admin_user: User = Depends(get_admin_user)):
    users = await db.users.find().to_list(1000)
    return [User(**user) for user in users]

@api_router.patch("/admin/users/{user_id}/approve")
async def approve_member(user_id: str, admin_user: User = Depends(get_admin_user)):
    result = await db.users.update_one(
        {"id": user_id},
        {"$set": {"role": "member", "is_approved": True, "updated_at": datetime.now(timezone.utc)}}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="User not found")
    return {"message": "User approved as member"}

@api_router.get("/admin/settings", response_model=SiteSettings)
async def get_site_settings(admin_user: User = Depends(get_admin_user)):
    settings = await db.site_settings.find_one()
    if not settings:
        settings = SiteSettings()
        await db.site_settings.insert_one(settings.dict())
        return settings
    return SiteSettings(**settings)

@api_router.patch("/admin/settings")
async def update_site_settings(settings_data: dict, admin_user: User = Depends(get_admin_user)):
    await db.site_settings.update_one(
        {},
        {"$set": {**settings_data, "updated_at": datetime.now(timezone.utc)}},
        upsert=True
    )
    return {"message": "Settings updated"}

# Include router
app.include_router(api_router)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_event():
    await init_admin_user()

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
