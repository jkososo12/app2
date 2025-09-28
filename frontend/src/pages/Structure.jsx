import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Crown, 
  Shield, 
  Users, 
  Star, 
  Award,
  MessageSquare,
  Calendar,
  Settings,
  UserCheck,
  Zap
} from 'lucide-react';

const Structure = () => {
  const leadership = [
    {
      name: 'Alex Johnson',
      role: 'Founder & CEO',
      username: '@alexj',
      bio: 'Visionary leader dengan 5+ tahun pengalaman dalam gaming community management.',
      icon: Crown,
      color: 'from-amber-500 to-orange-500',
      badge: 'Founder'
    },
    {
      name: 'Sarah Chen',
      role: 'Community Manager',
      username: '@sarahc',
      bio: 'Expert dalam membangun engagement dan menciptakan lingkungan yang positif.',
      icon: Users,
      color: 'from-blue-500 to-cyan-500',
      badge: 'Manager'
    },
    {
      name: 'Mike Rodriguez',
      role: 'Head of Events',
      username: '@miker',
      bio: 'Specializes dalam organizing tournament dan competitive gaming events.',
      icon: Calendar,
      color: 'from-green-500 to-emerald-500',
      badge: 'Event Lead'
    },
    {
      name: 'Emma Wilson',
      role: 'Technical Lead',
      username: '@emmaw',
      bio: 'Maintains platform infrastructure dan mengembangkan tools untuk komunitas.',
      icon: Settings,
      color: 'from-purple-500 to-indigo-500',
      badge: 'Tech Lead'
    }
  ];

  const departments = [
    {
      name: 'Administration',
      description: 'Mengelola kebijakan komunitas, moderasi, dan pengambilan keputusan strategis.',
      icon: Shield,
      color: 'from-red-500 to-pink-500',
      responsibilities: [
        'Community Guidelines Enforcement',
        'Member Approval Process',
        'Conflict Resolution',
        'Strategic Planning'
      ],
      members: 5
    },
    {
      name: 'Event Management',
      description: 'Mengorganisir tournament, kompetisi, dan acara komunitas lainnya.',
      icon: Calendar,
      color: 'from-blue-500 to-cyan-500',
      responsibilities: [
        'Tournament Organization',
        'Event Planning & Coordination',
        'Prize Management',
        'Participant Registration'
      ],
      members: 8
    },
    {
      name: 'Content Creation',
      description: 'Membuat konten edukatif, tutorial, dan content marketing untuk komunitas.',
      icon: Star,
      color: 'from-amber-500 to-orange-500',
      responsibilities: [
        'Tutorial Videos',
        'Social Media Content',
        'Community Newsletter',
        'Educational Resources'
      ],
      members: 6
    },
    {
      name: 'Community Support',
      description: 'Memberikan bantuan teknis dan dukungan kepada member komunitas.',
      icon: MessageSquare,
      color: 'from-green-500 to-emerald-500',
      responsibilities: [
        'Technical Support',
        'New Member Onboarding',
        'FAQ Management',
        'Feedback Collection'
      ],
      members: 7
    }
  ];

  const hierarchy = [
    {
      level: 'Founder',
      description: 'Ultimate decision maker dan visionary komunitas',
      color: 'bg-gradient-to-r from-amber-500 to-orange-500',
      icon: Crown,
      count: 1
    },
    {
      level: 'Admin',
      description: 'Senior leadership dengan full access ke semua fitur',
      color: 'bg-gradient-to-r from-red-500 to-pink-500',
      icon: Shield,
      count: 4
    },
    {
      level: 'Moderator',
      description: 'Community moderators yang menjaga kualitas diskusi',
      color: 'bg-gradient-to-r from-blue-500 to-cyan-500',
      icon: UserCheck,
      count: 12
    },
    {
      level: 'Senior Member',
      description: 'Member berpengalaman dengan kontribusi signifikan',
      color: 'bg-gradient-to-r from-purple-500 to-indigo-500',
      icon: Star,
      count: 35
    },
    {
      level: 'Member',
      description: 'Active community members dengan akses penuh',
      color: 'bg-gradient-to-r from-green-500 to-emerald-500',
      icon: Users,
      count: 448
    }
  ];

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
              <Users className="w-4 h-4 mr-2" />
              Organization Structure
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-300 dark:to-purple-300 bg-clip-text text-transparent leading-tight">
              Struktur Organisasi
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Mengenal struktur organisasi dan tim leadership yang mengelola komunitas Nexus Team.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Tim leadership berpengalaman yang memimpin dan mengembangkan komunitas Nexus Team.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((leader, index) => (
              <Card key={index} className="card-hover border-0 shadow-lg bg-white dark:bg-gray-800 animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4">
                    <Avatar className="h-20 w-20 border-4 border-white shadow-lg">
                      <AvatarImage src={`/api/placeholder/80/80`} alt={leader.name} />
                      <AvatarFallback className={`bg-gradient-to-br ${leader.color} text-white text-xl`}>
                        {leader.name.split(' ').map(word => word[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <Badge className={`mb-2 bg-gradient-to-r ${leader.color} text-white border-0`}>
                    <leader.icon className="w-3 h-3 mr-1" />
                    {leader.badge}
                  </Badge>
                  <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                    {leader.name}
                  </CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-400 font-medium">
                    {leader.role}
                  </CardDescription>
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    {leader.username}
                  </p>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {leader.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Hierarchy */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Member Hierarchy
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Struktur hierarki member berdasarkan kontribusi dan pengalaman dalam komunitas.
            </p>
          </div>
          
          <div className="space-y-6">
            {hierarchy.map((level, index) => (
              <Card key={index} className="shadow-lg border-0 bg-white dark:bg-gray-900 animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-16 h-16 ${level.color} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                        <level.icon className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                          {level.level}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300">{level.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-gray-900 dark:text-white">
                        {level.count}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {level.count === 1 ? 'Member' : 'Members'}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Departments
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Berbagai departemen yang mengelola aspek-aspek berbeda dalam komunitas Nexus Team.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {departments.map((dept, index) => (
              <Card key={index} className="card-hover border-0 shadow-lg bg-white dark:bg-gray-800 animate-scale-in" style={{ animationDelay: `${index * 0.2}s` }}>
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${dept.color} rounded-xl flex items-center justify-center text-white`}>
                      <dept.icon className="w-6 h-6" />
                    </div>
                    <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200">
                      {dept.members} Members
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                    {dept.name}
                  </CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-300">
                    {dept.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-3">
                      Key Responsibilities:
                    </h4>
                    <ul className="space-y-1">
                      {dept.responsibilities.map((responsibility, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                          <Zap className="w-3 h-3 mr-2 text-blue-500" />
                          {responsibility}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Want to Join Our Team?
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Tertarik untuk berkontribusi lebih dalam komunitas? Hubungi leadership team kami untuk mengetahui kesempatan volunteer dan leadership positions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Badge className="px-6 py-3 text-base bg-white/20 text-white border-0">
                <MessageSquare className="w-4 h-4 mr-2" />
                Discord: nexusteam#general
              </Badge>
              <Badge className="px-6 py-3 text-base bg-white/20 text-white border-0">
                <Award className="w-4 h-4 mr-2" />
                Email: leadership@nexusteam.com
              </Badge>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Structure;