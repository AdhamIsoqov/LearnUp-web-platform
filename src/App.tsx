import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuthStore } from '@/store'
import { useUIStore } from '@/store'

// Layout Components
import Layout from '@/components/layout/Layout'

// Pages
import LandingPage from '@/pages/LandingPage'
import LoginPage from '@/pages/auth/LoginPage'
import RegisterPage from '@/pages/auth/RegisterPage'
import CoursesPage from '@/pages/courses/CoursesPage'
import CourseDetailPage from '@/pages/courses/CourseDetailPage'
import CategoriesPage from '@/pages/categories/CategoriesPage'
import ProfilePage from '@/pages/profile/ProfilePage'
import LearningPage from '@/pages/learning/LearningPage'
import QuizPage from '@/pages/quiz/QuizPage'
import CertificatesPage from '@/pages/certificates/CertificatesPage'
import AdminDashboard from '@/pages/admin/AdminDashboard'
import InstructorDashboard from '@/pages/instructor/InstructorDashboard'

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode; roles?: string[] }> = ({ 
  children, 
  roles = ['student', 'instructor', 'admin'] 
}) => {
  const { isAuthenticated, user } = useAuthStore()
  
  if (!isAuthenticated) {
    return <LoginPage />
  }
  
  if (roles && user && !roles.includes(user.role)) {
    return <div>Access denied</div>
  }
  
  return <>{children}</>
}

// Page transition variants
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
}

const pageTransition = {
  type: "tween",
  ease: "anticipate",
  duration: 0.4
}

function App() {
  const { theme } = useUIStore()
  
  // Apply theme to document
  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])
  
  return (
    <div className={`min-h-screen bg-gray-50 ${theme === 'dark' ? 'dark' : ''}`}>
      <AnimatePresence mode="wait">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={
            <motion.div
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <LandingPage />
            </motion.div>
          } />
          
          <Route path="/login" element={
            <motion.div
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <LoginPage />
            </motion.div>
          } />
          
          <Route path="/register" element={
            <motion.div
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <RegisterPage />
            </motion.div>
          } />
          
          <Route path="/categories" element={
            <motion.div
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <Layout>
                <CategoriesPage />
              </Layout>
            </motion.div>
          } />
          
          <Route path="/courses" element={
            <motion.div
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <Layout>
                <CoursesPage />
              </Layout>
            </motion.div>
          } />
          
          <Route path="/courses/:id" element={
            <motion.div
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <Layout>
                <CourseDetailPage />
              </Layout>
            </motion.div>
          } />
          
          {/* Protected Routes */}
          <Route path="/profile" element={
            <ProtectedRoute>
              <motion.div
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
              >
                <Layout>
                  <ProfilePage />
                </Layout>
              </motion.div>
            </ProtectedRoute>
          } />
          
          <Route path="/learn/:courseId/:lessonId?" element={
            <ProtectedRoute>
              <motion.div
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
              >
                <Layout>
                  <LearningPage />
                </Layout>
              </motion.div>
            </ProtectedRoute>
          } />
          
          <Route path="/quiz/:quizId" element={
            <ProtectedRoute>
              <motion.div
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
              >
                <Layout>
                  <QuizPage />
                </Layout>
              </motion.div>
            </ProtectedRoute>
          } />
          
          <Route path="/certificates" element={
            <ProtectedRoute>
              <motion.div
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
              >
                <Layout>
                  <CertificatesPage />
                </Layout>
              </motion.div>
            </ProtectedRoute>
          } />
          
          {/* Admin Routes */}
          <Route path="/admin" element={
            <ProtectedRoute roles={['admin']}>
              <motion.div
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
              >
                <Layout>
                  <AdminDashboard />
                </Layout>
              </motion.div>
            </ProtectedRoute>
          } />
          
          {/* Instructor Routes */}
          <Route path="/instructor" element={
            <ProtectedRoute roles={['instructor', 'admin']}>
              <motion.div
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
              >
                <Layout>
                  <InstructorDashboard />
                </Layout>
              </motion.div>
            </ProtectedRoute>
          } />
          
          {/* 404 Route */}
          <Route path="*" element={
            <motion.div
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
              className="min-h-screen flex items-center justify-center"
            >
              <div className="text-center">
                <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
                <p className="text-xl text-gray-600 mb-8">Sahifa topilmadi</p>
                <a
                  href="/"
                  className="inline-flex items-center px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                >
                  Bosh sahifaga qaytish
                </a>
              </div>
            </motion.div>
          } />
        </Routes>
      </AnimatePresence>
    </div>
  )
}

export default App 