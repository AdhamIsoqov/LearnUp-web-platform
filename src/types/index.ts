// User Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: 'student' | 'instructor' | 'admin';
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
  profile?: UserProfile;
}

export interface UserProfile {
  bio?: string;
  phone?: string;
  location?: string;
  website?: string;
  socialLinks?: {
    linkedin?: string;
    github?: string;
    twitter?: string;
  };
  preferences?: {
    language: 'uz' | 'en' | 'ru';
    theme: 'light' | 'dark';
    notifications: {
      email: boolean;
      push: boolean;
      sms: boolean;
    };
  };
}

// Authentication Types
export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  agreeToTerms: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

// Course Types
export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  thumbnail: string;
  previewVideo?: string;
  instructor: User;
  category: Category;
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // in minutes
  lessonsCount: number;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  enrollmentCount: number;
  language: 'uz' | 'en' | 'ru';
  tags: string[];
  requirements: string[];
  outcomes: string[];
  isPublished: boolean;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
  curriculum?: Lesson[];
  reviews?: Review[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  courseCount: number;
  isActive: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'text' | 'quiz' | 'assignment';
  duration: number; // in minutes
  order: number;
  isFree: boolean;
  videoUrl?: string;
  content?: string;
  quiz?: Quiz;
  attachments?: Attachment[];
  isCompleted?: boolean;
  progress?: number;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  timeLimit?: number; // in minutes
  passingScore: number;
  attempts: number;
}

export interface Question {
  id: string;
  type: 'multiple-choice' | 'single-choice' | 'true-false' | 'text';
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  points: number;
  explanation?: string;
}

export interface Attachment {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'zip' | 'image';
  url: string;
  size: number;
}

// Review Types
export interface Review {
  id: string;
  user: User;
  course: Course;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
}

// Enrollment Types
export interface Enrollment {
  id: string;
  user: User;
  course: Course;
  progress: number;
  completedLessons: string[];
  certificate?: Certificate;
  enrolledAt: string;
  lastAccessedAt: string;
}

// Certificate Types
export interface Certificate {
  id: string;
  user: User;
  course: Course;
  certificateNumber: string;
  issuedAt: string;
  downloadUrl: string;
  verificationUrl: string;
}

// Progress Types
export interface Progress {
  courseId: string;
  lessonId: string;
  completed: boolean;
  timeSpent: number; // in seconds
  lastAccessedAt: string;
}

// Bookmark Types
export interface Bookmark {
  id: string;
  user: User;
  course: Course;
  lesson?: Lesson;
  createdAt: string;
}

// Notification Types
export interface Notification {
  id: string;
  user: User;
  type: 'course_update' | 'new_lesson' | 'achievement' | 'system';
  title: string;
  message: string;
  isRead: boolean;
  data?: Record<string, any>;
  createdAt: string;
}

// Achievement Types
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  criteria: {
    type: 'courses_completed' | 'lessons_watched' | 'days_streak' | 'perfect_score';
    value: number;
  };
  isUnlocked: boolean;
  unlockedAt?: string;
}

// Payment Types
export interface Payment {
  id: string;
  user: User;
  course: Course;
  amount: number;
  currency: 'UZS' | 'USD';
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentMethod: 'card' | 'click' | 'payme' | 'cash';
  transactionId?: string;
  createdAt: string;
  updatedAt: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// UI State Types
export interface UIState {
  sidebarOpen: boolean;
  theme: 'light' | 'dark';
  loading: boolean;
  notifications: Notification[];
  modal: {
    isOpen: boolean;
    type: string;
    data?: any;
  };
}

// Form Types
export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'number' | 'tel' | 'textarea' | 'select' | 'checkbox' | 'radio';
  placeholder?: string;
  required?: boolean;
  validation?: any;
  options?: { value: string; label: string }[];
}

// Search Types
export interface SearchFilters {
  category?: string;
  level?: string;
  price?: 'free' | 'paid' | 'all';
  rating?: number;
  duration?: 'short' | 'medium' | 'long';
  language?: string;
  sortBy?: 'newest' | 'popular' | 'rating' | 'price';
  sortOrder?: 'asc' | 'desc';
}

// Analytics Types
export interface Analytics {
  totalUsers: number;
  totalCourses: number;
  totalEnrollments: number;
  totalRevenue: number;
  monthlyStats: {
    month: string;
    users: number;
    enrollments: number;
    revenue: number;
  }[];
  topCourses: Course[];
  userGrowth: {
    date: string;
    count: number;
  }[];
} 