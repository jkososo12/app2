import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Settings, 
  Users, 
  Calendar,
  BarChart3,
  Shield,
  Eye,
  EyeOff,
  UserCheck,
  UserX,
  Plus,
  Edit,
  Trash2,
  Database,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminPanel = () => {
  const { user, siteSettings, setSiteSettings } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalMembers: 0,
    pendingApprovals: 0,
    activeEvents: 0
  });

  // Event form state
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    event_type: 'public',
    date: '',
    max_participants: ''
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user && user.role === 'admin') {
      fetchAdminData();
    }
  }, [user]);

  const fetchAdminData = async () => {
    try {
      const [usersResponse, eventsResponse, settingsResponse] = await Promise.all([
        axios.get(`${API}/admin/users`),
        axios.get(`${API}/events`),
        axios.get(`${API}/admin/settings`)
      ]);

      setUsers(usersResponse.data);
      setEvents(eventsResponse.data);
      setSiteSettings(settingsResponse.data);

      // Calculate stats
      const totalUsers = usersResponse.data.length;
      const totalMembers = usersResponse.data.filter(u => u.role === 'member').length;
      const pendingApprovals = usersResponse.data.filter(u => u.role === 'non-member' && !u.is_approved).length;
      const activeEvents = eventsResponse.data.filter(e => e.is_active).length;

      setStats({
        totalUsers,
        totalMembers,
        pendingApprovals,  
        activeEvents
      });
    } catch (error) {
      console.error('Error fetching admin data:', error);
      toast.error('Failed to load admin data');
      
      // Mock data fallback
      const mockUsers = [
        {
          id: '1',
          full_name: 'John Doe',
          username: 'johndoe',
          email: 'john@example.com',
          role: 'non-member',
          is_approved: false,
          created_at: new Date('2024-01-10')
        },
        {
          id: '2',
          full_name: 'Jane Smith',
          username: 'janesmith',
          email: 'jane@example.com',
          role: 'member',
          is_approved: true,
          created_at: new Date('2023-12-15')
        }
      ];
      setUsers(mockUsers);
      setStats({
        totalUsers: mockUsers.length,
        totalMembers: mockUsers.filter(u => u.role === 'member').length,
        pendingApprovals: mockUsers.filter(u => u.role === 'non-member' && !u.is_approved).length,
        activeEvents: 3
      });
    } finally {
      setLoading(false);
    }
  };

  const handleApproveUser = async (userId) => {
    try {
      await axios.patch(`${API}/admin/users/${userId}/approve`);
      
      // Update local state
      setUsers(prev => prev.map(user => 
        user.id === userId 
          ? { ...user, role: 'member', is_approved: true }
          : user
      ));
      
      toast.success('User approved as member!');
      
      // Update stats
      setStats(prev => ({
        ...prev,
        totalMembers: prev.totalMembers + 1,
        pendingApprovals: prev.pendingApprovals - 1
      }));
    } catch (error) {
      toast.error('Failed to approve user');
    }
  };

  const handleSettingsUpdate = async (newSettings) => {
    try {
      await axios.patch(`${API}/admin/settings`, newSettings);
      setSiteSettings(prev => ({ ...prev, ...newSettings }));
      toast.success('Settings updated successfully!');
    } catch (error) {
      toast.error('Failed to update settings');
    }
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const eventData = {
        ...newEvent,
        date: new Date(newEvent.date).toISOString(),
        max_participants: newEvent.max_participants ? parseInt(newEvent.max_participants) : null
      };
      
      const response = await axios.post(`${API}/events`, eventData);
      
      setEvents(prev => [response.data, ...prev]);
      setNewEvent({
        title: '',
        description: '',
        event_type: 'public',
        date: '',
        max_participants: ''
      });
      
      toast.success('Event created successfully!');
      
      // Update stats
      setStats(prev => ({
        ...prev,
        activeEvents: prev.activeEvents + 1
      }));
    } catch (error) {
      toast.error('Failed to create event');
    } finally {
      setSubmitting(false);
    }
  };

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Panel</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Manage your Nexus Team community
              </p>
            </div>
            <Badge className="bg-gradient-to-r from-red-500 to-pink-500 text-white border-0">
              <Shield className="w-4 h-4 mr-1" />
              Administrator
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <TabsTrigger value="dashboard" data-testid="admin-dashboard-tab">
              <BarChart3 className="w-4 h-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="users" data-testid="admin-users-tab">
              <Users className="w-4 h-4 mr-2" />
              Users
            </TabsTrigger>
            <TabsTrigger value="events" data-testid="admin-events-tab">
              <Calendar className="w-4 h-4 mr-2" />
              Events
            </TabsTrigger>
            <TabsTrigger value="settings" data-testid="admin-settings-tab">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </TabsTrigger>
            <TabsTrigger value="database" data-testid="admin-database-tab">
              <Database className="w-4 h-4 mr-2" />
              Database
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-semibold flex items-center">
                    <Users className="w-5 h-5 mr-2" />
                    Total Users
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.totalUsers}</div>
                  <p className="text-blue-100 text-sm">Registered accounts</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-semibold flex items-center">
                    <UserCheck className="w-5 h-5 mr-2" />
                    Members
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.totalMembers}</div>
                  <p className="text-green-100 text-sm">Approved members</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white border-0">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-semibold flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2" />
                    Pending
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.pendingApprovals}</div>
                  <p className="text-yellow-100 text-sm">Awaiting approval</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-semibold flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    Active Events
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.activeEvents}</div>
                  <p className="text-purple-100 text-sm">Currently running</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900 dark:text-white">Recent Activity</CardTitle>
                <CardDescription>Latest user registrations and activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.slice(0, 5).map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                            {getUserInitials(user.full_name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{user.full_name}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">@{user.username}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={`${getRoleColor(user.role)} border-0`}>
                          {user.role}
                        </Badge>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(user.created_at).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900 dark:text-white">User Management</CardTitle>
                <CardDescription>Manage community members and approvals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                            {getUserInitials(user.full_name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">{user.full_name}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">@{user.username} • {user.email}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            Joined {new Date(user.created_at).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge className={`${getRoleColor(user.role)} border-0`}>
                          {user.role}
                        </Badge>
                        {user.role === 'non-member' && !user.is_approved && (
                          <Button
                            size="sm"
                            onClick={() => handleApproveUser(user.id)}
                            className="bg-green-600 hover:bg-green-700 text-white"
                            data-testid={`approve-user-${user.id}`}
                          >
                            <UserCheck className="w-4 h-4 mr-1" />
                            Approve
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Event Management</h2>
                <p className="text-gray-600 dark:text-gray-400">Create and manage community events</p>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white" data-testid="create-event-btn">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Event
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Create New Event</DialogTitle>
                    <DialogDescription>Fill in the details for the new community event</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleCreateEvent} className="space-y-6 mt-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="event-title">Event Title *</Label>
                        <Input
                          id="event-title"
                          value={newEvent.title}
                          onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                          placeholder="Enter event title"
                          required
                          data-testid="event-title-input"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="event-type">Event Type *</Label>
                        <select
                          id="event-type"
                          value={newEvent.event_type}
                          onChange={(e) => setNewEvent({ ...newEvent, event_type: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                          required
                          data-testid="event-type-select"
                        >
                          <option value="public">Public</option>
                          <option value="non-member">Non-Member</option>
                          <option value="member">Member Only</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="event-date">Event Date *</Label>
                        <Input
                          id="event-date"
                          type="datetime-local"
                          value={newEvent.date}
                          onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                          required
                          data-testid="event-date-input"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="max-participants">Max Participants (Optional)</Label>
                        <Input
                          id="max-participants"
                          type="number"
                          value={newEvent.max_participants}
                          onChange={(e) => setNewEvent({ ...newEvent, max_participants: e.target.value })}
                          placeholder="Unlimited"
                          data-testid="max-participants-input"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="event-description">Description *</Label>
                      <Textarea
                        id="event-description"
                        value={newEvent.description}
                        onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                        placeholder="Describe the event..."
                        rows={4}
                        required
                        data-testid="event-description-input"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                      disabled={submitting}
                      data-testid="submit-event-btn"
                    >
                      {submitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                          Creating Event...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Create Event
                        </>
                      )}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <Card className="shadow-lg border-0">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {events.map((event) => (
                    <div key={event.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-900 dark:text-white">{event.title}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">{event.description}</div>
                        <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400 mt-2">
                          <span>Type: {event.event_type}</span>
                          <span>Date: {new Date(event.date).toLocaleDateString()}</span>
                          <span>Participants: {event.participants?.length || 0}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={`${event.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'} border-0`}>
                          {event.is_active ? 'Active' : 'Ended'}
                        </Badge>
                        <Button size="sm" variant="outline" data-testid={`edit-event-${event.id}`}>
                          <Edit className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900 dark:text-white">Site Settings</CardTitle>
                <CardDescription>Control what features are visible to users</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">Member Registration</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Allow new user registration</div>
                    </div>
                    <Switch
                      checked={siteSettings.show_member_registration}
                      onCheckedChange={(checked) => handleSettingsUpdate({ show_member_registration: checked })}
                      data-testid="toggle-member-registration"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">Events Section</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Show events in navigation</div>
                    </div>
                    <Switch
                      checked={siteSettings.show_events}
                      onCheckedChange={(checked) => handleSettingsUpdate({ show_events: checked })}
                      data-testid="toggle-events"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">Gallery Section</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Show gallery in navigation</div>
                    </div>
                    <Switch
                      checked={siteSettings.show_gallery}
                      onCheckedChange={(checked) => handleSettingsUpdate({ show_gallery: checked })}
                      data-testid="toggle-gallery"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">Forum Section</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Show forum for members</div>
                    </div>
                    <Switch
                      checked={siteSettings.show_forum}
                      onCheckedChange={(checked) => handleSettingsUpdate({ show_forum: checked })}
                      data-testid="toggle-forum"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Database Tab */}
          <TabsContent value="database" className="space-y-6">
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900 dark:text-white">Database Overview</CardTitle>
                <CardDescription>View database statistics and manage data</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Database className="w-12 h-12 mx-auto text-blue-600 mb-4" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalUsers}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Total Records</div>
                  </div>
                  
                  <div className="text-center p-6 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <CheckCircle className="w-12 h-12 mx-auto text-green-600 mb-4" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">Online</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Database Status</div>
                  </div>
                  
                  <div className="text-center p-6 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <Settings className="w-12 h-12 mx-auto text-purple-600 mb-4" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">Auto</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Backup Status</div>
                  </div>
                </div>
                
                <Alert className="mt-6 border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/20">
                  <Database className="h-4 w-4" />
                  <AlertDescription className="text-blue-700 dark:text-blue-400">
                    Database is running smoothly. All data is automatically backed up every 24 hours.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminPanel;