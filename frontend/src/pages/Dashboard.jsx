import { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  User, 
  Calendar, 
  MessageSquare, 
  Trophy, 
  Settings, 
  Bell,
  Shield,
  Star,
  Clock,
  MapPin
} from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Dashboard = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const eventsResponse = await axios.get(`${API}/events`);
        setEvents(eventsResponse.data.slice(0, 3)); // Show latest 3 events
        
        // Mock notifications for now
        setNotifications([
          {
            id: 1,
            title: 'Welcome to Nexus Team!',
            message: 'Selamat datang di komunitas Roblox terbaik!',
            type: 'info',
            time: '2 minutes ago'
          },
          {
            id: 2,
            title: 'New Event Available',
            message: 'Event baru telah dibuka untuk member.',
            type: 'success',
            time: '1 hour ago'
          }
        ]);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const getUserInitials = (name) => {
    return name ? name.split(' ').map(word => word[0]).join('').toUpperCase() : 'U';
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'member': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'non-member': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return Shield;
      case 'member': return Star;
      default: return User;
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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome back, {user.full_name}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Here's what's happening in your Nexus Team community.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profile & Stats */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <Card className="shadow-lg border-0 bg-white dark:bg-gray-800 animate-scale-in">
              <CardHeader className="text-center pb-4">
                <div className="flex justify-center mb-4">
                  <Avatar className="h-24 w-24 border-4 border-white shadow-lg">
                    <AvatarImage src={user.profile_photo} alt={user.full_name} />
                    <AvatarFallback className="bg-gradient-to-br from-blue-600 to-purple-600 text-white text-2xl">
                      {getUserInitials(user.full_name)}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <CardTitle className="text-xl text-gray-900 dark:text-white">
                  {user.full_name}
                </CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400">
                  @{user.username}
                </CardDescription>
                <div className="flex justify-center mt-3">
                  <Badge className={`${getRoleColor(user.role)} border-0`}>
                    {React.createElement(getRoleIcon(user.role), { className: "w-3 h-3 mr-1" })}
                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <User className="w-4 h-4 mr-2" />
                    <span>Member since {new Date(user.created_at).toLocaleDateString()}</span>
                  </div>
                  {user.telegram && (
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      <span>{user.telegram}</span>
                    </div>
                  )}
                  {user.bio && (
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      <p>{user.bio}</p>
                    </div>
                  )}
                </div>
                
                {user.role === 'non-member' && !user.is_approved && (
                  <Alert className="border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/20">
                    <Clock className="h-4 w-4" />
                    <AlertDescription className="text-yellow-700 dark:text-yellow-400">
                      Your membership application is pending admin approval.
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="shadow-lg border-0 bg-white dark:bg-gray-800 animate-scale-in" style={{ animationDelay: '0.1s' }}>
              <CardHeader>
                <CardTitle className="text-lg text-gray-900 dark:text-white flex items-center">
                  <Trophy className="w-5 h-5 mr-2 text-amber-500" />
                  Quick Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">12</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Events Joined</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">5</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Forum Posts</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">28</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Days Active</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">3</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Achievements</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Notifications */}
            <Card className="shadow-lg border-0 bg-white dark:bg-gray-800 animate-slide-in">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900 dark:text-white flex items-center">
                  <Bell className="w-5 h-5 mr-2 text-blue-500" />
                  Notifications
                  <Badge className="ml-2 bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                    {notifications.length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {notifications.map((notification) => (
                    <div key={notification.id} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 dark:text-white">
                            {notification.title}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {notification.message}
                          </p>
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-400 ml-4">
                          {notification.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Events */}
            <Card className="shadow-lg border-0 bg-white dark:bg-gray-800 animate-slide-in" style={{ animationDelay: '0.1s' }}>
              <CardHeader>
                <CardTitle className="text-xl text-gray-900 dark:text-white flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-green-500" />
                  Recent Events
                </CardTitle>
                <CardDescription>Stay updated with the latest community events</CardDescription>
              </CardHeader>
              <CardContent>
                {events.length > 0 ? (
                  <div className="space-y-4">
                    {events.map((event) => (
                      <div key={event.id} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg card-hover">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 dark:text-white">
                              {event.title}
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                              {event.description}
                            </p>
                            <div className="flex items-center mt-2 space-x-4">
                              <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                                <MapPin className="w-3 h-3 mr-1" />
                                <span>{event.event_type}</span>
                              </div>
                              <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                                <Clock className="w-3 h-3 mr-1" />
                                <span>{new Date(event.date).toLocaleDateString()}</span>
                              </div>
                            </div>
                          </div>
                          <Badge className={`${event.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'} border-0`}>
                            {event.is_active ? 'Active' : 'Ended'}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No recent events available</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-lg border-0 bg-white dark:bg-gray-800 animate-slide-in" style={{ animationDelay: '0.2s' }}>
              <CardHeader>
                <CardTitle className="text-xl text-gray-900 dark:text-white flex items-center">
                  <Settings className="w-5 h-5 mr-2 text-indigo-500" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Button 
                    className="h-14 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0 shadow-lg"
                    data-testid="view-events-btn"
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    View All Events
                  </Button>
                  
                  {(user.role === 'member' || user.role === 'admin') && (
                    <Button 
                      className="h-14 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 shadow-lg"
                      data-testid="join-forum-btn"
                    >
                      <MessageSquare className="w-5 h-5 mr-2" />
                      Join Forum
                    </Button>
                  )}
                  
                  <Button 
                    className="h-14 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white border-0 shadow-lg"
                    data-testid="view-gallery-btn"
                  >
                    <Trophy className="w-5 h-5 mr-2" />
                    View Gallery
                  </Button>
                  
                  <Button 
                    className="h-14 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white border-0 shadow-lg"
                    data-testid="update-profile-btn"
                  >
                    <User className="w-5 h-5 mr-2" />
                    Update Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;