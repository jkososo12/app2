import { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  MessageSquare, 
  Plus, 
  Heart,
  MessageCircle,
  Clock,
  User,
  Send,
  ThumbsUp,
  Pin,
  Lock
} from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Forum = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPost, setNewPost] = useState({ title: '', content: '' });
  const [submitting, setSubmitting] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [newComment, setNewComment] = useState('');

  // Mock forum data (replace with API call later)
  const mockPosts = [
    {
      id: '1',
      title: 'Tips untuk Menang di Roblox PvP',
      content: 'Halo semua! Mau share beberapa tips yang udah aku coba dan terbukti efektif untuk menang di PvP Roblox. Pertama, timing adalah segalanya...',
      author_id: 'user1',
      author_name: 'Alex Johnson',
      likes: 15,
      comments: [
        {
          id: 'c1',
          author_name: 'Sarah Chen',
          content: 'Great tips! Especially the timing advice.',
          created_at: new Date('2024-01-15T10:30:00')
        },
        {
          id: 'c2', 
          author_name: 'Mike Rodriguez',
          content: 'This really helped me improve my game. Thanks!',
          created_at: new Date('2024-01-15T11:15:00')
        }
      ],
      created_at: new Date('2024-01-15T09:00:00'),
      updated_at: new Date('2024-01-15T09:00:00'),
      pinned: true
    },
    {
      id: '2',
      title: 'Event Tournament Minggu Depan - Siapa yang Ikut?',
      content: 'Ada yang tau detail lengkap tournament minggu depan? Pengen ikut tapi belum tau format dan hadiahnya gimana.',
      author_id: 'user2',
      author_name: 'Sarah Chen',
      likes: 8,
      comments: [
        {
          id: 'c3',
          author_name: 'Emma Wilson',
          content: 'Cek di channel announcement Discord, ada info lengkapnya!',
          created_at: new Date('2024-01-14T16:20:00')
        }
      ],
      created_at: new Date('2024-01-14T15:30:00'),
      updated_at: new Date('2024-01-14T15:30:00'),
      pinned: false
    },
    {
      id: '3',
      title: 'Showcase Build Terbaru - City Builder Game',
      content: 'Finally selesai juga build city yang udah dikerjain selama 2 minggu! Check screenshot di bawah dan kasih feedback ya guys!',
      author_id: 'user3',
      author_name: 'Mike Rodriguez',
      likes: 23,
      comments: [
        {
          id: 'c4',
          author_name: 'David Kim',
          content: 'Wow amazing build! The detail is incredible.',
          created_at: new Date('2024-01-13T14:45:00')
        },
        {
          id: 'c5',
          author_name: 'Lisa Park',
          content: 'How long did this take you? The architecture is so detailed!',
          created_at: new Date('2024-01-13T15:30:00')
        }
      ],
      created_at: new Date('2024-01-13T14:00:00'),
      updated_at: new Date('2024-01-13T14:00:00'),
      pinned: false
    }
  ];

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      // For now, use mock data
      // const response = await axios.get(`${API}/forum/posts`);
      // setPosts(response.data);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setPosts(mockPosts);
    } catch (error) {
      console.error('Error fetching forum posts:', error);
      toast.error('Gagal memuat forum posts');
      setPosts(mockPosts); // Fallback to mock data
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newPost.title.trim() || !newPost.content.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    setSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const post = {
        id: Date.now().toString(),
        title: newPost.title,
        content: newPost.content,
        author_id: user.id,
        author_name: user.full_name,
        likes: 0,
        comments: [],
        created_at: new Date(),
        updated_at: new Date(),
        pinned: false
      };
      
      setPosts(prev => [post, ...prev]);
      setNewPost({ title: '', content: '' });
      toast.success('Post created successfully!');
    } catch (error) {
      toast.error('Failed to create post');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLikePost = (postId) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, likes: post.likes + 1 }
        : post
    ));
    toast.success('Liked!');
  };

  const handleAddComment = (postId) => {
    if (!newComment.trim()) {
      toast.error('Please enter a comment');
      return;
    }

    const comment = {
      id: Date.now().toString(),
      author_name: user.full_name,
      content: newComment,
      created_at: new Date()
    };

    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, comments: [...post.comments, comment] }
        : post
    ));
    
    setNewComment('');
    toast.success('Comment added!');
  };

  const getUserInitials = (name) => {
    return name ? name.split(' ').map(word => word[0]).join('').toUpperCase() : 'U';
  };

  const getTimeAgo = (date) => {
    const now = new Date();
    const diffInMs = now - date;
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInHours / 24);
    
    if (diffInDays > 0) {
      return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
    } else if (diffInHours > 0) {
      return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    } else {
      return 'Just now';
    }
  };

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
              <MessageSquare className="w-4 h-4 mr-2" />
              Member Forum
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-300 dark:to-purple-300 bg-clip-text text-transparent leading-tight">
              Forum Diskusi
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Tempat para member Nexus Team berbagi tips, diskusi, dan berinteraksi.
            </p>
          </div>
        </div>
      </section>

      {/* Forum Content */}
      <section className="py-12 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Create Post Button */}
          <div className="mb-8">
            <Dialog>
              <DialogTrigger asChild>
                <Button 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                  data-testid="create-post-btn"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Post
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                    Create New Post
                  </DialogTitle>
                  <DialogDescription className="text-gray-600 dark:text-gray-300">
                    Share your thoughts, questions, or tips with the community.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreatePost} className="space-y-6 mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="post-title" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Title *
                    </Label>
                    <Input
                      id="post-title"
                      value={newPost.title}
                      onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                      placeholder="Enter your post title..."
                      className="h-12"
                      required
                      data-testid="post-title-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="post-content" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Content *
                    </Label>
                    <Textarea
                      id="post-content"
                      value={newPost.content}
                      onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                      placeholder="Write your post content here..."
                      rows={8}
                      required
                      data-testid="post-content-input"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0"
                    disabled={submitting}
                    data-testid="submit-post-btn"
                  >
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Creating Post...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Create Post
                      </>
                    )}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Forum Posts */}
          <div className="space-y-6">
            {posts.map((post, index) => (
              <Card key={post.id} className="shadow-lg border-0 bg-white dark:bg-gray-800 animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={`/api/placeholder/48/48`} alt={post.author_name} />
                        <AvatarFallback className="bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                          {getUserInitials(post.author_name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                            {post.title}
                          </CardTitle>
                          {post.pinned && (
                            <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200 border-0">
                              <Pin className="w-3 h-3 mr-1" />
                              Pinned
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                          <div className="flex items-center">
                            <User className="w-4 h-4 mr-1" />
                            {post.author_name}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {getTimeAgo(post.created_at)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {post.content}
                  </p>
                  
                  {/* Post Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center space-x-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleLikePost(post.id)}
                        className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                        data-testid={`like-post-${post.id}`}
                      >
                        <ThumbsUp className="w-4 h-4 mr-1" />
                        {post.likes} Likes
                      </Button>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedPost(post)}
                            className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400"
                            data-testid={`comment-post-${post.id}`}
                          >
                            <MessageCircle className="w-4 h-4 mr-1" />
                            {post.comments.length} Comments
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-xl font-bold text-gray-900 dark:text-white">
                              {post.title}
                            </DialogTitle>
                            <DialogDescription className="text-gray-600 dark:text-gray-300">
                              Discussion and comments
                            </DialogDescription>
                          </DialogHeader>
                          
                          <div className="space-y-6 mt-6">
                            {/* Original Post */}
                            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                              <div className="flex items-start space-x-3 mb-3">
                                <Avatar className="h-10 w-10">
                                  <AvatarFallback className="bg-gradient-to-br from-blue-600 to-purple-600 text-white text-sm">
                                    {getUserInitials(post.author_name)}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="font-semibold text-gray-900 dark:text-white">{post.author_name}</div>
                                  <div className="text-sm text-gray-500 dark:text-gray-400">{getTimeAgo(post.created_at)}</div>
                                </div>
                              </div>
                              <p className="text-gray-700 dark:text-gray-300">{post.content}</p>
                            </div>
                            
                            {/* Comments */}
                            <div className="space-y-4">
                              <h4 className="font-semibold text-gray-900 dark:text-white">Comments ({post.comments.length})</h4>
                              
                              {post.comments.map((comment) => (
                                <div key={comment.id} className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                  <Avatar className="h-8 w-8">
                                    <AvatarFallback className="bg-gradient-to-br from-green-500 to-blue-500 text-white text-xs">
                                      {getUserInitials(comment.author_name)}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div className="flex-1">
                                    <div className="flex items-center space-x-2 mb-1">
                                      <div className="font-medium text-gray-900 dark:text-white text-sm">{comment.author_name}</div>
                                      <div className="text-xs text-gray-500 dark:text-gray-400">{getTimeAgo(comment.created_at)}</div>
                                    </div>
                                    <p className="text-sm text-gray-700 dark:text-gray-300">{comment.content}</p>
                                  </div>
                                </div>
                              ))}
                              
                              {/* Add Comment */}
                              <div className="flex items-start space-x-3 pt-4 border-t border-gray-200 dark:border-gray-600">
                                <Avatar className="h-8 w-8">
                                  <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white text-xs">
                                    {getUserInitials(user.full_name)}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="flex-1 space-y-2">
                                  <Textarea
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    placeholder="Write a comment..."
                                    rows={3}
                                    className="resize-none"
                                    data-testid={`comment-input-${post.id}`}
                                  />
                                  <Button
                                    size="sm"
                                    onClick={() => handleAddComment(post.id)}
                                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                                    data-testid={`submit-comment-${post.id}`}
                                  >
                                    <Send className="w-3 h-3 mr-1" />
                                    Comment
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {posts.length === 0 && (
            <div className="text-center py-16">
              <MessageSquare className="w-24 h-24 mx-auto text-gray-400 mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                No Posts Yet
              </h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto mb-6">
                Be the first to start a discussion in the forum!
              </p>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Create First Post
                  </Button>
                </DialogTrigger>
              </Dialog>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Forum;