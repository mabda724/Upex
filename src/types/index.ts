export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'student' | 'instructor' | 'admin';
  bio?: string;
  createdAt: string;
}

export interface Course {
  id: string;
  title: string;
  titleAr?: string;
  description: string;
  descriptionAr?: string;
  price: number;
  discountPrice?: number;
  thumbnail: string;
  previewVideo?: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'all';
  duration: number;
  lessonsCount: number;
  studentsCount: number;
  rating: number;
  reviewsCount: number;
  instructor: Instructor;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Instructor {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  coursesCount: number;
  studentsCount: number;
  rating: number;
}

export interface Lesson {
  id: string;
  courseId: string;
  sectionId: string;
  title: string;
  titleAr?: string;
  videoUrl: string;
  duration: number;
  isFree: boolean;
  order: number;
}

export interface Section {
  id: string;
  courseId: string;
  title: string;
  titleAr?: string;
  lessons: Lesson[];
  order: number;
}

export interface Review {
  id: string;
  courseId: string;
  userId: string;
  user: User;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  progress: number;
  completed: boolean;
  enrolledAt: string;
  completedAt?: string;
}

export interface Order {
  id: string;
  userId: string;
  courseId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentMethod: string;
  createdAt: string;
}

export interface Achievement {
  id: string;
  title: string;
  titleAr?: string;
  description: string;
  descriptionAr?: string;
  icon: string;
  xp: number;
}

export interface UserAchievement {
  userId: string;
  achievementId: string;
  unlockedAt: string;
}

export interface UserProgress {
  userId: string;
  lessonId: string;
  courseId: string;
  completed: boolean;
  watchedDuration: number;
  notes: string[];
  bookmarks: number[];
  lastPosition: number;
  updatedAt: string;
}

export interface Certificate {
  id: string;
  userId: string;
  courseId: string;
  courseTitle: string;
  issuedAt: string;
  certificateUrl: string;
}

export type ThemeMode = 'dark' | 'light';
export type Language = 'ar' | 'en';
