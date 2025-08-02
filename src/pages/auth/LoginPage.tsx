import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Github, 
  Chrome,
  AlertCircle,
  CheckCircle
} from 'lucide-react'
import { useAuthStore } from '@/store'
import { useUIStore } from '@/store'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Card, { CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

// Login form schema
const loginSchema = z.object({
  email: z.string().email('To\'g\'ri email manzilini kiriting'),
  password: z.string().min(6, 'Parol kamida 6 ta belgidan iborat bo\'lishi kerak'),
  rememberMe: z.boolean().optional(),
})

type LoginFormData = z.infer<typeof loginSchema>

const LoginPage: React.FC = () => {
  const navigate = useNavigate()
  const { login, isLoading } = useAuthStore()
  const { addNotification } = useUIStore()
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  })

  const watchedEmail = watch('email')
  const watchedPassword = watch('password')

  const onSubmit = async (data: LoginFormData) => {
    try {
      setLoginError('')
      await login(data.email, data.password)
      
      addNotification({
        type: 'system',
        title: 'Muvaffaqiyatli kirish',
        message: 'Xush kelibsiz!',
        isRead: false,
      })
      
      navigate('/')
    } catch (error) {
      setLoginError('Email yoki parol noto\'g\'ri')
      addNotification({
        type: 'system',
        title: 'Xatolik',
        message: 'Kirish amalga oshirilmadi. Qaytadan urinib ko\'ring.',
        isRead: false,
      })
    }
  }

  const handleSocialLogin = (provider: string) => {
    // TODO: Implement social login
    console.log(`Logging in with ${provider}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Link to="/" className="inline-flex items-center space-x-2 mb-8">
            <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className="text-3xl font-bold text-gray-900">LearnUp</span>
          </Link>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Xush kelibsiz
          </h2>
          <p className="text-gray-600">
            Hisobingizga kirish uchun ma'lumotlaringizni kiriting
          </p>
        </motion.div>

        {/* Login Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="shadow-xl">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Email Field */}
                <div>
                  <Input
                    type="email"
                    label="Email manzil"
                    placeholder="sizning@email.com"
                    icon={<Mail className="w-4 h-4" />}
                    error={errors.email?.message}
                    {...register('email')}
                    required
                  />
                </div>

                {/* Password Field */}
                <div>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    label="Parol"
                    placeholder="Parolingizni kiriting"
                    icon={<Lock className="w-4 h-4" />}
                    error={errors.password?.message}
                    showPasswordToggle
                    {...register('password')}
                    required
                  />
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      {...register('rememberMe')}
                    />
                    <span className="text-sm text-gray-600">Meni eslab qol</span>
                  </label>
                  
                  <Link
                    to="/forgot-password"
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Parolni unutdingizmi?
                  </Link>
                </div>

                {/* Error Message */}
                {loginError && (
                  <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-sm text-red-600">{loginError}</span>
                  </div>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={isLoading}
                  className="w-full"
                >
                  {isLoading ? 'Kirish amalga oshirilmoqda...' : 'Tizimga kirish'}
                </Button>
              </form>

              {/* Divider */}
              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">yoki</span>
                </div>
              </div>

              {/* Social Login Buttons */}
              <div className="space-y-3">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="w-full"
                  icon={<Chrome className="w-5 h-5" />}
                  onClick={() => handleSocialLogin('google')}
                >
                  Google orqali kirish
                </Button>
                
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="w-full"
                  icon={<Github className="w-5 h-5" />}
                  onClick={() => handleSocialLogin('github')}
                >
                  GitHub orqali kirish
                </Button>
              </div>

              {/* Sign Up Link */}
              <div className="mt-8 text-center">
                <p className="text-gray-600">
                  Hisobingiz yo'qmi?{' '}
                  <Link
                    to="/register"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Ro'yxatdan o'ting
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <p className="text-sm text-gray-500">
            Davom etish orqali siz bizning{' '}
            <Link to="/terms" className="text-primary-600 hover:text-primary-700">
              Foydalanish shartlari
            </Link>{' '}
            va{' '}
            <Link to="/privacy" className="text-primary-600 hover:text-primary-700">
              Maxfiylik siyosati
            </Link>{' '}
            bilan tanishib, ularni qabul qilasiz.
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default LoginPage 