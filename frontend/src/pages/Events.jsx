import { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Calendar, 
  Clock, 
  Users, 
  MapPin,
  Trophy,
  Star,
  UserPlus,
  CheckCircle,
  AlertCircle,
  Filter
} from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Events = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [participationForm, setParticipationForm] = useState({
    full_name: '',
    username: '',
    telegram: '',
    additional_info: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [filter, setFilter] = useState('all'); // all, public, non-member, member

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    if (user) {
      setParticipationForm({
        full_name: user.full_name || '',
        username: user.username || '',
        telegram: user.telegram || '',
        additional_info: ''
      });
    }
  }, [user]);

  const fetchEvents = async () => {
    try {
      const response = await axios.get(`${API}/events`);
      setEvents(response.data);
    } catch (error) {
      console.error('Error fetching events:', error);
      toast.error('Gagal memuat events');
    } finally {
      setLoading(false);
    }
  };

  const handleParticipate = async (eventId) => {
    if (!user) {
      toast.error('Silakan login terlebih dahulu');
      return;
    }

    setSubmitting(true);
    try {
      await axios.post(`${API}/events/${eventId}/participate`, participationForm);
      toast.success('Berhasil mendaftar event! Notifikasi akan muncul di dashboard Anda.');
      setSelectedEvent(null);
      // Reset form
      setParticipationForm({
        full_name: user.full_name || '',
        username: user.username || '',
        telegram: user.telegram || '',
        additional_info: ''
      });
    } catch (error) {
      const errorMsg = error.response?.data?.detail || 'Gagal mendaftar event';
      toast.error(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'public': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'non-member': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'member': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getEventTypeIcon = (type) => {
    switch (type) {
      case 'public': return Users;
      case 'non-member': return UserPlus;
      case 'member': return Star;
      default: return Calendar;
    }
  };

  const canParticipate = (event) => {
    if (!user) return event.event_type === 'public';
    if (event.event_type === 'public') return true;
    if (event.event_type === 'non-member') return user.role !== 'guest';
    if (event.event_type === 'member') return user.role === 'member' || user.role === 'admin';
    return false;
  };

  const filteredEvents = events.filter(event => {
    if (filter === 'all') return true;
    return event.event_type === filter;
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
              <Calendar className="w-4 h-4 mr-2" />
              Events & News
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-300 dark:to-purple-300 bg-clip-text text-transparent leading-tight">
              Community Events
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Ikuti berbagai event menarik dan kompetisi Roblox yang diadakan oleh Nexus Team.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <Filter className="w-5 h-5 text-gray-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Filter by type:</span>
              <div className="flex space-x-2">
                {[
                  { key: 'all', label: 'All Events' },
                  { key: 'public', label: 'Public' },
                  { key: 'non-member', label: 'Non-Member' },
                  { key: 'member', label: 'Member Only' }
                ].map((filterOption) => (
                  <Button
                    key={filterOption.key}
                    variant={filter === filterOption.key ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilter(filterOption.key)}
                    className={filter === filterOption.key ? 'bg-blue-600 text-white' : ''}
                    data-testid={`filter-${filterOption.key}`}
                  >
                    {filterOption.label}
                  </Button>
                ))}
              </div>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''} found
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-12 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event, index) => {
                const EventTypeIcon = getEventTypeIcon(event.event_type);
                const isParticipationAllowed = canParticipate(event);
                
                return (
                  <Card key={event.id} className="card-hover border-0 shadow-lg bg-white dark:bg-gray-900 animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <CardHeader>
                      <div className="flex items-start justify-between mb-4">
                        <Badge className={`${getEventTypeColor(event.event_type)} border-0`}>
                          <EventTypeIcon className="w-3 h-3 mr-1" />
                          {event.event_type.charAt(0).toUpperCase() + event.event_type.slice(1)}
                        </Badge>
                        <Badge className={`${event.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'} border-0`}>
                          {event.is_active ? 'Active' : 'Ended'}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900 dark:text-white line-clamp-2">
                        {event.title}
                      </CardTitle>
                      <CardDescription className="text-gray-600 dark:text-gray-300 line-clamp-3">
                        {event.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                          <Clock className="w-4 h-4 mr-2" />
                          <span>{new Date(event.date).toLocaleDateString('id-ID', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                          <Users className="w-4 h-4 mr-2" />
                          <span>
                            {event.participants.length} participant{event.participants.length !== 1 ? 's' : ''}
                            {event.max_participants && ` / ${event.max_participants} max`}
                          </span>
                        </div>
                      </div>
                      
                      <div className="pt-4">
                        {!user ? (
                          <Alert className="border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/20">
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription className="text-blue-700 dark:text-blue-400">
                              Login required to participate in events
                            </AlertDescription>
                          </Alert>
                        ) : !isParticipationAllowed ? (
                          <Alert className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20">
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription className="text-red-700 dark:text-red-400">
                              {event.event_type === 'member' ? 'Member access required' : 'You cannot participate in this event'}
                            </AlertDescription>
                          </Alert>
                        ) : event.is_active ? (
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                                onClick={() => setSelectedEvent(event)}
                                data-testid={`participate-${event.id}`}
                              >
                                <UserPlus className="w-4 h-4 mr-2" />
                                Participate
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-md">
                              <DialogHeader>
                                <DialogTitle className="text-xl font-bold text-gray-900 dark:text-white">
                                  Join Event
                                </DialogTitle>
                                <DialogDescription className="text-gray-600 dark:text-gray-300">
                                  Fill out the form below to participate in "{event.title}"
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4 mt-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <Label htmlFor="full_name">Full Name *</Label>
                                    <Input
                                      id="full_name"
                                      value={participationForm.full_name}
                                      onChange={(e) => setParticipationForm({ ...participationForm, full_name: e.target.value })}
                                      placeholder="Your full name"
                                      required
                                      data-testid="participate-full-name"
                                    />
                                  </div>
                                  <div className="space-y-2">
                                    <Label htmlFor="username">Username *</Label>
                                    <Input
                                      id="username"
                                      value={participationForm.username}
                                      onChange={(e) => setParticipationForm({ ...participationForm, username: e.target.value })}
                                      placeholder="Your username"
                                      required
                                      data-testid="participate-username"
                                    />
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="telegram">Telegram *</Label>
                                  <Input
                                    id="telegram"
                                    value={participationForm.telegram}
                                    onChange={(e) => setParticipationForm({ ...participationForm, telegram: e.target.value })}
                                    placeholder="@yourusername"
                                    required
                                    data-testid="participate-telegram"
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="additional_info">Additional Info (Optional)</Label>
                                  <Textarea
                                    id="additional_info"
                                    value={participationForm.additional_info}
                                    onChange={(e) => setParticipationForm({ ...participationForm, additional_info: e.target.value })}
                                    placeholder="Any additional information..."
                                    rows={3}
                                    data-testid="participate-additional-info"
                                  />
                                </div>
                                <Button
                                  onClick={() => handleParticipate(event.id)}
                                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0"
                                  disabled={submitting}
                                  data-testid="participate-submit"
                                >
                                  {submitting ? (
                                    <>
                                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                                      Submitting...
                                    </>
                                  ) : (
                                    <>
                                      <CheckCircle className="w-4 h-4 mr-2" />
                                      Confirm Participation
                                    </>
                                  )}
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>
                        ) : (
                          <Button disabled className="w-full" data-testid="event-ended">
                            <AlertCircle className="w-4 h-4 mr-2" />
                            Event Ended
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <Calendar className="w-24 h-24 mx-auto text-gray-400 mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                No Events Found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                {filter === 'all' 
                  ? 'There are no events available at the moment. Check back later!' 
                  : `No ${filter} events found. Try changing the filter.`
                }
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Want to Join Events?
              </h2>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Create an account to participate in all our amazing events and competitions!
              </p>
              <Button 
                size="lg" 
                className="px-8 py-4 text-lg font-semibold bg-white text-blue-600 hover:bg-gray-50 shadow-lg hover:shadow-xl transition-all duration-300 btn-hover"
                data-testid="cta-register"
              >
                <Trophy className="w-5 h-5 mr-2" />
                Register Now
              </Button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Events;