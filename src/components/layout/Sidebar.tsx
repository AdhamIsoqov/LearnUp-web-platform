import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Home,
  BookOpen,
  GraduationCap,
  User,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  Award,
  BarChart3,
  MessageSquare,
  FileText,
  Calendar,
  Star
} from 'lucide-react'
import { useAuthStore } from '@/store'
import { cn } from '@/utils'

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle }) => {
  const location = useLocation()
  const { user, logout } = useAuthStore()

  const navigation = [
    {
      name: 'Bosh sahifa',
      href: '/',
      icon: Home,
    },
    {
      name: 'Kurslarim',
      href: '/my-courses',
      icon: BookOpen,
    },
    {
      name: 'O\'qish',
      href: '/learning',
      icon: GraduationCap,
    },
    {
      name: 'Kategoriyalar',
      href: '/categories',
      icon: Grid3X3,
    },
    {
      name: 'Sertifikatlar',
      href: '/certificates',
      icon: Award,
    },
    {
      name: 'Statistika',
      href: '/analytics',
      icon: BarChart3,
    },
    {
      name: 'Xabarlar',
      href: '/messages',
      icon: MessageSquare,
    },
    {
      name: 'Eslatmalar',
      href: '/notes',
      icon: FileText,
    },
    {
      name: 'Taqvim',
      href: '/calendar',
      icon: Calendar,
    },
  ]

  const handleLogout = () => {
    logout()
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.div
        initial={{ x: -256 }}
        animate={{ x: isOpen ? 0 : -256 }}
        transition={{ duration: 0.3 }}
        className="fixed left-0 top-16 h-full w-64 bg-white border-r border-gray-200 z-30 lg:translate-x-0 lg:static lg:inset-0"
      >
        <div className="flex flex-col h-full">
          {/* User Profile Section */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-primary-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {user?.email}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    'flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* Bottom Section */}
          <div className="p-4 border-t border-gray-200 space-y-2">
            <Link
              to="/profile"
              className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
            >
              <Settings className="w-5 h-5" />
              <span>Sozlamalar</span>
            </Link>
            
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors w-full"
            >
              <LogOut className="w-5 h-5" />
              <span>Chiqish</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Toggle Button for Mobile */}
      <button
        onClick={onToggle}
        className="fixed bottom-4 right-4 lg:hidden w-12 h-12 bg-primary-500 text-white rounded-full shadow-lg flex items-center justify-center z-40"
      >
        {isOpen ? <ChevronLeft className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
      </button>
    </>
  )
}

export default Sidebar 