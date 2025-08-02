import React from 'react'
import { motion } from 'framer-motion'
import Card, { CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

const CoursesPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Kurslar</h1>
        <p className="text-gray-600">Barcha mavjud kurslar</p>
      </motion.div>

      <Card>
        <CardContent className="p-8">
          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Kurslar sahifasi tez orada qo'shiladi.
            </p>
            <p className="text-sm text-gray-500">
              Bu yerda kurslarni ko'rish, qidirish va filtrlash imkoniyati bo'ladi.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default CoursesPage 