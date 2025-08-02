import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'
import Card, { CardContent } from '@/components/ui/Card'

const RegisterPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full space-y-8"
      >
        <div className="text-center">
          <Link to="/" className="inline-flex items-center space-x-2 mb-8">
            <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className="text-3xl font-bold text-gray-900">LearnUp</span>
          </Link>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Ro'yxatdan o'tish
          </h2>
          <p className="text-gray-600">
            Yangi hisob yarating va o'rganishni boshlang
          </p>
        </div>

        <Card className="shadow-xl">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <p className="text-gray-600">
                Ro'yxatdan o'tish sahifasi tez orada qo'shiladi.
              </p>
              <Link to="/login">
                <Button variant="primary" size="lg" className="w-full">
                  Kirish sahifasiga qaytish
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

export default RegisterPage 