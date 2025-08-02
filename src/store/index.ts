import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { User, Course, Lesson, Progress, Notification, UIState } from '@/types'

// Auth Store
interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  register: (userData: any) => Promise<void>
  updateProfile: (profile: Partial<User>) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      
      login: async (email: string, password: string) => {
        set({ isLoading: true })
        try {
          // TODO: Implement actual API call
          const mockUser: User = {
            id: '1',
            email,
            firstName: 'John',
            lastName: 'Doe',
            role: 'student',
            isEmailVerified: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }
          
          set({
            user: mockUser,
            token: 'mock-token',
            isAuthenticated: true,
            isLoading: false,
          })
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },
      
      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        })
      },
      
      register: async (userData: any) => {
        set({ isLoading: true })
        try {
          // TODO: Implement actual API call
          const mockUser: User = {
            id: '1',
            email: userData.email,
            firstName: userData.firstName,
            lastName: userData.lastName,
            role: 'student',
            isEmailVerified: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }
          
          set({
            user: mockUser,
            token: 'mock-token',
            isAuthenticated: true,
            isLoading: false,
          })
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },
      
      updateProfile: (profile: Partial<User>) => {
        const { user } = get()
        if (user) {
          set({
            user: { ...user, ...profile }
          })
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        token: state.token, 
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
)

// Courses Store
interface CoursesState {
  courses: Course[]
  featuredCourses: Course[]
  currentCourse: Course | null
  enrolledCourses: Course[]
  categories: any[]
  isLoading: boolean
  filters: any
  setCourses: (courses: Course[]) => void
  setFeaturedCourses: (courses: Course[]) => void
  setCurrentCourse: (course: Course | null) => void
  addEnrolledCourse: (course: Course) => void
  setCategories: (categories: any[]) => void
  setFilters: (filters: any) => void
  setLoading: (loading: boolean) => void
}

export const useCoursesStore = create<CoursesState>((set, get) => ({
  courses: [],
  featuredCourses: [],
  currentCourse: null,
  enrolledCourses: [],
  categories: [],
  isLoading: false,
  filters: {},
  
  setCourses: (courses) => set({ courses }),
  setFeaturedCourses: (courses) => set({ featuredCourses: courses }),
  setCurrentCourse: (course) => set({ currentCourse: course }),
  addEnrolledCourse: (course) => {
    const { enrolledCourses } = get()
    if (!enrolledCourses.find(c => c.id === course.id)) {
      set({ enrolledCourses: [...enrolledCourses, course] })
    }
  },
  setCategories: (categories) => set({ categories }),
  setFilters: (filters) => set({ filters }),
  setLoading: (loading) => set({ isLoading: loading }),
}))

// Learning Store
interface LearningState {
  currentLesson: Lesson | null
  progress: Record<string, Progress>
  bookmarks: any[]
  notes: Record<string, string>
  setCurrentLesson: (lesson: Lesson | null) => void
  updateProgress: (courseId: string, lessonId: string, progress: Partial<Progress>) => void
  addBookmark: (bookmark: any) => void
  removeBookmark: (bookmarkId: string) => void
  saveNote: (lessonId: string, note: string) => void
  getNote: (lessonId: string) => string
}

export const useLearningStore = create<LearningState>()(
  persist(
    (set, get) => ({
      currentLesson: null,
      progress: {},
      bookmarks: [],
      notes: {},
      
      setCurrentLesson: (lesson) => set({ currentLesson: lesson }),
      
      updateProgress: (courseId, lessonId, progressData) => {
        const { progress } = get()
        const key = `${courseId}-${lessonId}`
        set({
          progress: {
            ...progress,
            [key]: {
              courseId,
              lessonId,
              completed: false,
              timeSpent: 0,
              lastAccessedAt: new Date().toISOString(),
              ...progress[key],
              ...progressData,
            }
          }
        })
      },
      
      addBookmark: (bookmark) => {
        const { bookmarks } = get()
        set({ bookmarks: [...bookmarks, bookmark] })
      },
      
      removeBookmark: (bookmarkId) => {
        const { bookmarks } = get()
        set({ bookmarks: bookmarks.filter(b => b.id !== bookmarkId) })
      },
      
      saveNote: (lessonId, note) => {
        const { notes } = get()
        set({ notes: { ...notes, [lessonId]: note } })
      },
      
      getNote: (lessonId) => {
        const { notes } = get()
        return notes[lessonId] || ''
      },
    }),
    {
      name: 'learning-storage',
    }
  )
)

// UI Store
interface UIStoreState extends UIState {
  toggleSidebar: () => void
  setTheme: (theme: 'light' | 'dark') => void
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void
  removeNotification: (id: string) => void
  markNotificationAsRead: (id: string) => void
  openModal: (type: string, data?: any) => void
  closeModal: () => void
}

export const useUIStore = create<UIStoreState>()(
  persist(
    (set, get) => ({
      sidebarOpen: false,
      theme: 'light',
      loading: false,
      notifications: [],
      modal: {
        isOpen: false,
        type: '',
        data: null,
      },
      
      toggleSidebar: () => {
        const { sidebarOpen } = get()
        set({ sidebarOpen: !sidebarOpen })
      },
      
      setTheme: (theme) => set({ theme }),
      
      addNotification: (notification) => {
        const { notifications } = get()
        const newNotification: Notification = {
          ...notification,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        }
        set({ notifications: [newNotification, ...notifications] })
      },
      
      removeNotification: (id) => {
        const { notifications } = get()
        set({ notifications: notifications.filter(n => n.id !== id) })
      },
      
      markNotificationAsRead: (id) => {
        const { notifications } = get()
        set({
          notifications: notifications.map(n =>
            n.id === id ? { ...n, isRead: true } : n
          )
        })
      },
      
      openModal: (type, data) => {
        set({
          modal: {
            isOpen: true,
            type,
            data,
          }
        })
      },
      
      closeModal: () => {
        set({
          modal: {
            isOpen: false,
            type: '',
            data: null,
          }
        })
      },
    }),
    {
      name: 'ui-storage',
      partialize: (state) => ({ 
        theme: state.theme,
        sidebarOpen: state.sidebarOpen,
      }),
    }
  )
) 