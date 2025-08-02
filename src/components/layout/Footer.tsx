import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Youtube,
  Mail,
  Phone,
  MapPin,
  Send
} from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    platform: [
      { name: 'Kurslar', href: '/courses' },
      { name: 'Kategoriyalar', href: '/categories' },
      { name: 'Mentorlar', href: '/mentors' },
      { name: 'Sertifikatlar', href: '/certificates' },
    ],
    company: [
      { name: 'Biz haqida', href: '/about' },
      { name: 'Karyera', href: '/careers' },
      { name: 'Blog', href: '/blog' },
      { name: 'Yangiliklar', href: '/news' },
    ],
    support: [
      { name: 'Yordam markazi', href: '/help' },
      { name: 'Aloqa', href: '/contact' },
      { name: 'FAQ', href: '/faq' },
      { name: 'Texnik yordam', href: '/support' },
    ],
    legal: [
      { name: 'Foydalanish shartlari', href: '/terms' },
      { name: 'Maxfiylik siyosati', href: '/privacy' },
      { name: 'Cookie siyosati', href: '/cookies' },
      { name: 'Litsenziya', href: '/license' },
    ],
  }

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/learnup' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/learnup' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/learnup' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/learnup' },
    { name: 'YouTube', icon: Youtube, href: 'https://youtube.com/learnup' },
  ]

  const contactInfo = [
    { icon: Mail, text: 'info@learnup.uz', href: 'mailto:info@learnup.uz' },
    { icon: Phone, text: '+998 71 123 45 67', href: 'tel:+998711234567' },
    { icon: MapPin, text: 'Toshkent shahri, O\'zbekiston', href: '#' },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <span className="text-2xl font-bold">LearnUp</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Zamonaviy texnologiyalar asosida interaktiv, sifatli va amaliy onlayn ta'lim platformasi. 
              O'zbek tilida zamonaviy kasblarni o'zlashtiring.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary-500 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Platforma</h3>
            <ul className="space-y-2">
              {footerLinks.platform.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kompaniya</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Yordam</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Yangiliklar</h3>
            <p className="text-gray-400 mb-4">
              Yangi kurslar va yangiliklar haqida xabardor bo'ling
            </p>
            <form className="space-y-3">
              <Input
                type="email"
                placeholder="Email manzilingiz"
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
              />
              <Button
                type="submit"
                variant="primary"
                size="sm"
                className="w-full"
                icon={<Send className="w-4 h-4" />}
              >
                Obuna bo'lish
              </Button>
            </form>
          </div>
        </div>

        {/* Contact Information */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactInfo.map((contact, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center">
                  <contact.icon className="w-5 h-5 text-gray-400" />
                </div>
                <a
                  href={contact.href}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {contact.text}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} LearnUp. Barcha huquqlar himoyalangan.
            </div>
            
            <div className="flex space-x-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 