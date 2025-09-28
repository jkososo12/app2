import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Target, 
  Heart, 
  Shield, 
  Star, 
  Trophy, 
  GamepadIcon,
  Zap,
  Award,
  Rocket
} from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Community First',
      description: 'Kami mengutamakan kehangatan dan kebersamaan dalam setiap interaksi komunitas.',
      color: 'from-red-500 to-pink-500'
    },
    {
      icon: Shield,
      title: 'Safe Environment',
      description: 'Menciptakan lingkungan yang aman dan nyaman untuk semua anggota komunitas.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Trophy,
      title: 'Excellence',
      description: 'Mendorong setiap member untuk memberikan yang terbaik dalam setiap permainan.',
      color: 'from-amber-500 to-orange-500'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Selalu mencari cara baru untuk meningkatkan pengalaman gaming komunitas.',
      color: 'from-purple-500 to-indigo-500'
    }
  ];

  const achievements = [
    { label: 'Active Members', value: '500+', icon: Users },
    { label: 'Games Mastered', value: '100+', icon: GamepadIcon },
    { label: 'Events Hosted', value: '50+', icon: Star },
    { label: 'Awards Won', value: '25+', icon: Award }
  ];

  const timeline = [
    {
      year: '2023',
      title: 'Foundation',
      description: 'Nexus Team didirikan dengan visi menjadi komunitas Roblox terbaik di Indonesia.'
    },
    {
      year: '2023',
      title: 'First 100 Members',
      description: 'Mencapai milestone 100 member aktif dalam 3 bulan pertama.'
    },
    {
      year: '2024',
      title: 'Major Expansion',
      description: 'Meluncurkan program pelatihan gaming dan event kompetisi bulanan.'
    },
    {
      year: '2024',
      title: 'Recognition',
      description: 'Diakui sebagai salah satu komunitas Roblox terbesar di Asia Tenggara.'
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
              <Rocket className="w-4 h-4 mr-2" />
              About Nexus Team
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-300 dark:to-purple-300 bg-clip-text text-transparent leading-tight">
              Tentang Kami
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Nexus Team adalah komunitas Roblox yang berdedikasi untuk menciptakan pengalaman gaming terbaik bagi setiap member.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="shadow-lg border-0 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-gray-700 animate-slide-in">
              <CardHeader className="text-center pb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl text-white mb-4 mx-auto">
                  <Target className="w-8 h-8" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  Membangun komunitas Roblox yang inklusif, supportif, dan berkualitas tinggi dimana setiap member dapat berkembang, belajar, dan menikmati pengalaman gaming yang luar biasa bersama-sama.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 animate-slide-in" style={{ animationDelay: '0.2s' }}>
              <CardHeader className="text-center pb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl text-white mb-4 mx-auto">
                  <Star className="w-8 h-8" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  Menjadi komunitas Roblox nomor satu di Asia Tenggara yang dikenal karena keunggulan dalam competitive gaming, kreativitas, dan solidaritas antar member.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Nilai-nilai yang menjadi fondasi kuat dalam membangun komunitas yang berkualitas.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="card-hover border-0 shadow-lg bg-white dark:bg-gray-900 animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardHeader className="text-center pb-4">
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl text-white mb-4 mx-auto`}>
                    <value.icon className="w-8 h-8" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                    {value.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {value.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Achievements
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Pencapaian yang membanggakan dari perjalanan komunitas kami.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl text-white mb-4">
                  <achievement.icon className="w-8 h-8" />
                </div>
                <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">{achievement.value}</div>
                <div className="text-gray-600 dark:text-gray-400 font-medium">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Perjalanan dan milestone penting dalam sejarah Nexus Team.
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} animate-slide-in`} style={{ animationDelay: `${index * 0.2}s` }}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <Card className="shadow-lg border-0 bg-white dark:bg-gray-900">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
                            {item.year}
                          </Badge>
                        </div>
                        <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                          {item.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-gray-600 dark:text-gray-300">
                          {item.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className="relative z-10">
                    <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full border-4 border-white dark:border-gray-900 shadow-lg"></div>
                  </div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Join Our Community
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Siap menjadi bagian dari komunitas Roblox terbaik? Bergabunglah dengan Nexus Team dan rasakan pengalaman gaming yang tak terlupakan!
            </p>
            <Link to="/auth">
              <Button 
                size="lg" 
                className="px-8 py-4 text-lg font-semibold bg-white text-blue-600 hover:bg-gray-50 shadow-lg hover:shadow-xl transition-all duration-300 btn-hover"
                data-testid="join-community-btn"
              >
                <Users className="w-5 h-5 mr-2" />
                Join Community
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;