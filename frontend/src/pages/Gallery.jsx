import { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Image as ImageIcon, 
  Eye, 
  Heart,
  Download,
  Share2,
  Calendar,
  User,
  Lock,
  Unlock
} from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Gallery = () => {
  const { user } = useAuth();
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('all'); // all, public, member

  // Mock gallery data (replace with API call later)
  const mockGalleryItems = [
    {
      id: '1',
      title: 'Epic Roblox Battle',
      description: 'Amazing screenshot from our tournament final',
      image_url: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=600&h=400&fit=crop',
      is_public: true,
      created_at: new Date('2024-01-15'),
      author: 'Alex Johnson',
      likes: 24,
      views: 156
    },
    {
      id: '2', 
      title: 'Community Meetup',
      description: 'Our monthly community gathering in Roblox',
      image_url: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=400&fit=crop',
      is_public: true,
      created_at: new Date('2024-01-12'),
      author: 'Sarah Chen',
      likes: 31,
      views: 203
    },
    {
      id: '3',
      title: 'Team Building Event',
      description: 'Fun team building activities with Nexus Team members',
      image_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop',
      is_public: true,
      created_at: new Date('2024-01-10'),
      author: 'Mike Rodriguez',
      likes: 18,
      views: 134
    },
    {
      id: '4',
      title: 'Competition Winners',
      description: 'Celebrating our competition winners',
      image_url: 'https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=600&h=400&fit=crop',
      is_public: false,
      created_at: new Date('2024-01-08'),
      author: 'Emma Wilson',
      likes: 42,
      views: 87
    },
    {
      id: '5',
      title: 'Gaming Setup Showcase',
      description: 'Amazing gaming setup from our community member',
      image_url: 'https://images.unsplash.com/photo-1586339277861-b0b895343ba5?w=600&h=400&fit=crop',
      is_public: true,
      created_at: new Date('2024-01-05'),
      author: 'David Kim',
      likes: 28,
      views: 201
    },
    {
      id: '6',
      title: 'Event Highlights',
      description: 'Best moments from our recent event',
      image_url: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=600&h=400&fit=crop',
      is_public: false,
      created_at: new Date('2024-01-03'),
      author: 'Lisa Park',
      likes: 35,
      views: 156
    }
  ];

  useEffect(() => {
    fetchGalleryItems();
  }, []);

  const fetchGalleryItems = async () => {
    try {
      // For now, use mock data
      // const response = await axios.get(`${API}/gallery`);
      // setGalleryItems(response.data);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setGalleryItems(mockGalleryItems);
    } catch (error) {
      console.error('Error fetching gallery items:', error);
      toast.error('Gagal memuat gallery');
      setGalleryItems(mockGalleryItems); // Fallback to mock data
    } finally {
      setLoading(false);
    }
  };

  const handleLike = (itemId) => {
    if (!user) {
      toast.error('Please login to like images');
      return;
    }

    setGalleryItems(prev => prev.map(item => 
      item.id === itemId 
        ? { ...item, likes: item.likes + 1 }
        : item
    ));
    toast.success('Liked!');
  };

  const handleShare = (item) => {
    if (navigator.share) {
      navigator.share({
        title: item.title,
        text: item.description,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  const canViewImage = (item) => {
    if (item.is_public) return true;
    if (!user) return false;
    return user.role === 'member' || user.role === 'admin';
  };

  const filteredItems = galleryItems.filter(item => {
    if (filter === 'all') return canViewImage(item);
    if (filter === 'public') return item.is_public;
    if (filter === 'member') return !item.is_public && canViewImage(item);
    return true;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800"></div>
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.1) 1px, transparent 0)',
            backgroundSize: '20px 20px'
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <Badge className="px-4 py-2 text-sm font-medium bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 mb-6">
              <ImageIcon className="w-4 h-4 mr-2" />
              Community Gallery
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-300 dark:to-purple-300 bg-clip-text text-transparent leading-tight">
              Gallery
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Koleksi screenshot, moment terbaik, dan karya dari komunitas Nexus Team.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <ImageIcon className="w-5 h-5 text-gray-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Filter:</span>
              <div className="flex space-x-2">
                {[
                  { key: 'all', label: 'All Images' },
                  { key: 'public', label: 'Public' },
                  { key: 'member', label: 'Member Only' }
                ].map((filterOption) => (
                  <Button
                    key={filterOption.key}
                    variant={filter === filterOption.key ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilter(filterOption.key)}
                    className={filter === filterOption.key ? 'bg-blue-600 text-white' : ''}
                    data-testid={`gallery-filter-${filterOption.key}`}
                  >
                    {filterOption.label}
                  </Button>
                ))}
              </div>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {filteredItems.length} image{filteredItems.length !== 1 ? 's' : ''}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map((item, index) => (
                <Card key={item.id} className="card-hover border-0 shadow-lg bg-white dark:bg-gray-900 overflow-hidden animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="relative aspect-video overflow-hidden">
                    {canViewImage(item) ? (
                      <>
                        <img 
                          src={item.image_url} 
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center opacity-0 hover:opacity-100">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                size="sm" 
                                className="bg-white text-gray-900 hover:bg-gray-100"
                                onClick={() => setSelectedImage(item)}
                                data-testid={`view-image-${item.id}`}
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                View
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-4xl max-h-[90vh] p-0">
                              <div className="relative">
                                <img 
                                  src={item.image_url} 
                                  alt={item.title}
                                  className="w-full h-auto max-h-[70vh] object-contain"
                                />
                                <div className="p-6">
                                  <DialogHeader>
                                    <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                                      {item.title}
                                    </DialogTitle>
                                    <DialogDescription className="text-gray-600 dark:text-gray-300 mt-2">
                                      {item.description}
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="flex items-center justify-between mt-4">
                                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                                      <div className="flex items-center">
                                        <User className="w-4 h-4 mr-1" />
                                        {item.author}
                                      </div>
                                      <div className="flex items-center">
                                        <Calendar className="w-4 h-4 mr-1" />
                                        {item.created_at.toLocaleDateString()}
                                      </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => handleLike(item.id)}
                                        className="flex items-center"
                                        data-testid={`like-image-${item.id}`}
                                      >
                                        <Heart className="w-4 h-4 mr-1" />
                                        {item.likes}
                                      </Button>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => handleShare(item)}
                                        data-testid={`share-image-${item.id}`}
                                      >
                                        <Share2 className="w-4 h-4" />
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </>
                    ) : (
                      <div className="w-full h-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                        <div className="text-center">
                          <Lock className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                          <p className="text-sm text-gray-500 dark:text-gray-400">Member Only</p>
                        </div>
                      </div>
                    )}
                    
                    {/* Badges */}
                    <div className="absolute top-2 left-2">
                      <Badge className={`${item.is_public ? 'bg-green-100 text-green-800' : 'bg-purple-100 text-purple-800'} border-0`}>
                        {item.is_public ? (
                          <><Unlock className="w-3 h-3 mr-1" />Public</>
                        ) : (
                          <><Lock className="w-3 h-3 mr-1" />Member</>
                        )}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1 line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
                      {item.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                      <div className="flex items-center">
                        <User className="w-3 h-3 mr-1" />
                        <span>{item.author}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center">
                          <Heart className="w-3 h-3 mr-1" />
                          <span>{item.likes}</span>
                        </div>
                        <div className="flex items-center">
                          <Eye className="w-3 h-3 mr-1" />
                          <span>{item.views}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <ImageIcon className="w-24 h-24 mx-auto text-gray-400 mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                No Images Found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                {filter === 'all' 
                  ? 'There are no images in the gallery yet.' 
                  : `No ${filter} images found. Try changing the filter.`
                }
              </p>
              {!user && filter === 'member' && (
                <div className="mt-6">
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                    Login to View Member Content
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Access Notice */}
      {!user && (
        <section className="py-12 bg-blue-50 dark:bg-blue-900/20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="animate-fade-in">
              <Lock className="w-16 h-16 mx-auto text-blue-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Unlock Member-Only Content
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Join Nexus Team to access exclusive gallery content and member-only images.
              </p>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <User className="w-4 h-4 mr-2" />
                Join Community
              </Button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Gallery;