import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Play, 
  Users, 
  BookOpen, 
  Award, 
  Star, 
  ArrowRight,
  CheckCircle,
  Zap,
  Globe,
  Shield
} from 'lucide-react'
import Button from '@/components/ui/Button'
import Card, { CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const LandingPage: React.FC = () => {
  const stats = [
    { label: 'Talabalar', value: '50,000+', icon: Users },
    { label: 'Kurslar', value: '500+', icon: BookOpen },
    { label: 'Sertifikatlar', value: '25,000+', icon: Award },
    { label: 'Mentorlar', value: '100+', icon: Star },
  ]

  const features = [
    {
      icon: Zap,
      title: 'Tezkor o\'rganish',
      description: 'Zamonaviy metodlar va interaktiv materiallar orqali tez va samarali o\'rganing'
    },
    {
      icon: Globe,
      title: 'Har qanday joyda',
      description: 'Internet mavjud bo\'lgan har qanday joydan o\'qish va o\'rganish imkoniyati'
    },
    {
      icon: Shield,
      title: 'Sifatli ta\'lim',
      description: 'Tajribali mentorlar va amaliy loyihalar orqali sifatli ta\'lim'
    },
    {
      icon: CheckCircle,
      title: 'Sertifikatlar',
      description: 'Kurslarni tugatgandan so\'ng rasmiy sertifikatlar olish imkoniyati'
    }
  ]

  const testimonials = [
    {
      name: 'Aziza Karimova',
      role: 'Frontend Developer',
      content: 'LearnUp platformasi orqali React va TypeScript ni o\'rgandim. Hozirda yaxshi ishlayapman!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Jamshid Toshmatov',
      role: 'Backend Developer',
      content: 'Node.js va MongoDB kurslari juda foydali bo\'ldi. Mentorlar juda yaxshi tushuntirishadi.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Malika Yusupova',
      role: 'UI/UX Designer',
      content: 'Figma va Adobe XD kurslari orqali dizayn sohasida ishlashni boshladim.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    }
  ]

  const categories = [
    { name: 'Web Development', icon: '💻', count: 120, color: 'bg-blue-500' },
    { name: 'Mobile Development', icon: '📱', count: 85, color: 'bg-green-500' },
    { name: 'Data Science', icon: '📊', count: 65, color: 'bg-purple-500' },
    { name: 'Design', icon: '🎨', count: 95, color: 'bg-pink-500' },
    { name: 'Marketing', icon: '📈', count: 75, color: 'bg-orange-500' },
    { name: 'Business', icon: '💼', count: 60, color: 'bg-indigo-500' },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-blue-100 py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Zamonaviy{' '}
                <span className="text-primary-600">ta'lim</span>{' '}
                platformasi
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Zamonaviy texnologiyalar asosida interaktiv, sifatli va amaliy onlayn ta'lim platformasi. 
                O'zbek tilida zamonaviy kasblarni o'zlashtiring.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/register">
                  <Button size="lg" className="w-full sm:w-auto">
                    Bepul boshlash
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <Play className="w-5 h-5 mr-2" />
                  Demo ko'rish
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <div className="aspect-video bg-gradient-to-br from-primary-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Play className="w-16 h-16 text-white" />
                </div>
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    React.js to'liq kursi
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Zamonaviy web ilovalar yaratishni o'rganing
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-600 font-semibold text-sm">A</span>
                      </div>
                      <span className="text-sm text-gray-600">Aziz Karimov</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">4.8</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-primary-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Nima uchun LearnUp?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Bizning platforma orqali zamonaviy kasblarni o'zlashtiring va o'z karyerangizni rivojlantiring
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Mashhur kategoriyalar
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              O'zingizga mos kategoriyani tanlang va o'rganishni boshlang
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link to={`/categories/${category.name.toLowerCase().replace(' ', '-')}`}>
                  <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center text-2xl`}>
                          {category.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            {category.name}
                          </h3>
                          <p className="text-gray-600">{category.count} kurs</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Talabalarimiz fikri
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Bizning platforma orqali o'qigan talabalarimizning tajribalari
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      "{testimonial.content}"
                    </p>
                    <div className="flex items-center space-x-3">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                        <p className="text-sm text-gray-600">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              O'rganishni boshlang
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Bugun bepul ro'yxatdan o'ting va 500+ kursdan birini tanlang
            </p>
            <Link to="/register">
              <Button size="lg" variant="secondary">
                Bepul ro'yxatdan o'tish
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default LandingPage 