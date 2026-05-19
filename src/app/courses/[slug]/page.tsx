"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import {
  Play, ChevronDown, Clock, Star, Award, Shield, Share2,
  BookOpen, CheckCircle, FileText, Users,
  BarChart, Globe, Infinity, Download, ChevronLeft,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"

type ReviewSort = "newest" | "highest" | "lowest"

const course = {
  id: "1",
  title: "تطوير تطبيقات الويب المتقدمة",
  titleEn: "Advanced Web Development",
  description:
    "دورة شاملة في تطوير تطبيقات الويب باستخدام أحدث التقنيات. ستتعلم بناء تطبيقات تفاعلية عالية الأداء مع أفضل ممارسات البرمجة.",
  descriptionEn:
    "A comprehensive course in web application development using the latest technologies. Learn to build high-performance interactive applications with best coding practices.",
  price: 199.99,
  discountPrice: 49.99,
  discountEnds: "2026-06-01T00:00:00",
  thumbnail: "/courses/web-dev.jpg",
  previewVideo: "/preview.mp4",
  category: "تطوير الويب",
  level: "beginner" as const,
  duration: 480,
  lessonsCount: 64,
  studentsCount: 12840,
  rating: 4.8,
  reviewsCount: 342,
  tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  requirements: [
    "معرفة أساسية بـ HTML و CSS",
    "خبرة بسيطة في JavaScript",
    "جهاز كمبيوتر حديث",
  ],
  requirementsEn: [
    "Basic knowledge of HTML and CSS",
    "Some experience with JavaScript",
    "A modern computer",
  ],
  whatYoullLearn: [
    "بناء تطبيقات ويب كاملة باستخدام React و Next.js",
    "إدارة الحالة المتقدمة مع Zustand",
    "تصميم واجهات مستخدم احترافية",
    "التعامل مع قواعد البيانات و APIs",
  ],
  whatYoullLearnEn: [
    "Build complete web apps with React and Next.js",
    "Advanced state management with Zustand",
    "Design professional user interfaces",
    "Work with databases and APIs",
  ],
  instructor: {
    id: "i1",
    name: "أحمد السيد",
    nameEn: "Ahmed Al-Sayed",
    avatar: "/instructors/ahmed.jpg",
    bio: "مهندس برمجيات بخبرة 10+ سنوات في تطوير الويب. عمل مع شركات كبرى وقاد فرق تطوير لبناء تطبيقات ويب معقدة.",
    bioEn:
      "Software engineer with 10+ years of web development experience. Worked with major companies and led development teams building complex web apps.",
    coursesCount: 14,
    studentsCount: 45230,
    rating: 4.9,
  },
  includes: [
    { icon: Clock, label: "ساعات المحتوى", value: "8 ساعات" },
    { icon: BookOpen, label: "الدروس", value: "64 درس" },
    { icon: BarChart, label: "المستوى", value: "مبتدئ إلى متقدم" },
    { icon: Globe, label: "اللغة", value: "العربية / الإنجليزية" },
    { icon: Award, label: "الشهادة", value: "شهادة إتمام" },
    { icon: Infinity, label: "الوصول", value: "مدى الحياة" },
  ],
  includesEn: [
    { icon: Clock, label: "Hours", value: "8 hours" },
    { icon: BookOpen, label: "Lessons", value: "64 lessons" },
    { icon: BarChart, label: "Level", value: "Beginner to Advanced" },
    { icon: Globe, label: "Language", value: "Arabic / English" },
    { icon: Award, label: "Certificate", value: "Completion cert" },
    { icon: Infinity, label: "Access", value: "Lifetime" },
  ],
}

const sections = [
  {
    id: "s1",
    title: "مقدمة في تطوير الويب",
    titleEn: "Introduction to Web Development",
    lessons: [
      { id: "l1", title: "مرحباً بالعالم", titleEn: "Hello World", duration: 15, isFree: true },
      { id: "l2", title: "إعداد بيئة العمل", titleEn: "Environment Setup", duration: 20, isFree: true },
      { id: "l3", title: "مفاهيم أساسية", titleEn: "Core Concepts", duration: 25, isFree: false },
    ],
  },
  {
    id: "s2",
    title: "أساسيات React",
    titleEn: "React Fundamentals",
    lessons: [
      { id: "l4", title: "المكونات", titleEn: "Components", duration: 30, isFree: true },
      { id: "l5", title: "إدارة الحالة", titleEn: "State Management", duration: 35, isFree: false },
      { id: "l6", title: "التأثيرات الجانبية", titleEn: "Side Effects", duration: 28, isFree: false },
      { id: "l7", title: "التوجيه", titleEn: "Routing", duration: 22, isFree: false },
    ],
  },
  {
    id: "s3",
    title: "Next.js المتقدم",
    titleEn: "Advanced Next.js",
    lessons: [
      { id: "l8", title: "SSR و SSG", titleEn: "SSR & SSG", duration: 40, isFree: false },
      { id: "l9", title: "API Routes", titleEn: "API Routes", duration: 25, isFree: false },
      { id: "l10", title: "قواعد البيانات", titleEn: "Databases", duration: 35, isFree: false },
    ],
  },
  {
    id: "s4",
    title: "المشروع النهائي",
    titleEn: "Final Project",
    lessons: [
      { id: "l11", title: "تخطيط المشروع", titleEn: "Project Planning", duration: 20, isFree: false },
      { id: "l12", title: "بناء التطبيق", titleEn: "Building the App", duration: 60, isFree: false },
    ],
  },
]

const reviews = [
  {
    id: "r1",
    user: { name: "سارة أحمد", nameEn: "Sarah Ahmed", avatar: "" },
    rating: 5,
    comment:
      "دورة رائعة! المحتوى منظم ومفصل، والمدرب يشرح بأسلوب سهل وممتع. أنصح الجميع بالتسجيل فيها.",
    commentEn:
      "Amazing course! The content is well-organized and detailed, and the instructor explains in an easy and engaging way. I recommend everyone to enroll.",
    createdAt: "2026-03-15",
  },
  {
    id: "r2",
    user: { name: "محمد علي", nameEn: "Mohamed Ali", avatar: "" },
    rating: 4,
    comment: "محتوى قيم جداً، استفدت كثيراً من التمارين العملية. هناك بعض الأجزاء تحتاج تحديث.",
    commentEn: "Very valuable content, I benefited greatly from the practical exercises. Some parts need updating.",
    createdAt: "2026-02-20",
  },
  {
    id: "r3",
    user: { name: "نورة خالد", nameEn: "Noura Khaled", avatar: "" },
    rating: 5,
    comment: "من أفضل الدورات التي شاهدتها في تطوير الويب. الشرح واضح والمشاريع التطبيقية ممتازة.",
    commentEn: "One of the best web development courses I've watched. Clear explanation and excellent practical projects.",
    createdAt: "2026-01-10",
  },
]

const resources = [
  { id: "res1", title: "ملفات الدورة التعليمية", titleEn: "Course Files", size: "2.4 GB", type: "ZIP" },
  { id: "res2", title: "الملخص النهائي PDF", titleEn: "Final Summary PDF", size: "15 MB", type: "PDF" },
  { id: "res3", title: "مخططات الدورة", titleEn: "Course Diagrams", size: "8 MB", type: "PDF" },
  { id: "res4", title: "الشفرة المصدرية", titleEn: "Source Code", size: "450 MB", type: "ZIP" },
]

const relatedCourses = [
  {
    id: "rc1",
    title: "تطوير تطبيقات الموبايل",
    titleEn: "Mobile App Development",
    instructor: "خالد العمري",
    rating: 4.7,
    reviewsCount: 189,
    price: 59.99,
    discountPrice: 29.99,
    image: "/courses/mobile.jpg",
  },
  {
    id: "rc2",
    title: "تعلم الآلة والذكاء الاصطناعي",
    titleEn: "Machine Learning & AI",
    instructor: "د. سارة الحربي",
    rating: 4.9,
    reviewsCount: 567,
    price: 79.99,
    discountPrice: 39.99,
    image: "/courses/ai.jpg",
  },
  {
    id: "rc3",
    title: "تصميم UX/UI احترافي",
    titleEn: "Professional UX/UI Design",
    instructor: "لمى القحطاني",
    rating: 4.6,
    reviewsCount: 234,
    price: 49.99,
    discountPrice: 24.99,
    image: "/courses/ux.jpg",
  },
  {
    id: "rc4",
    title: "الأمن السيبراني",
    titleEn: "Cybersecurity",
    instructor: "فيصل الدوسري",
    rating: 4.8,
    reviewsCount: 312,
    price: 69.99,
    discountPrice: 34.99,
    image: "/courses/cyber.jpg",
  },
]

function formatDuration(minutes: number) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h === 0) return `${m} د`
  if (m === 0) return `${h} س`
  return `${h} س ${m} د`
}

function formatPrice(price: number) {
  return price.toLocaleString("ar-SA", { style: "currency", currency: "USD" })
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("ar-SA", { year: "numeric", month: "short", day: "numeric" }).format(
    new Date(date),
  )
}

function formatNumber(num: number) {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
  return num.toString()
}

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" | "lg" }) {
  const sizeClass = size === "lg" ? "w-5 h-5" : size === "md" ? "w-4 h-4" : "w-3.5 h-3.5"
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={cn(sizeClass, i < Math.floor(rating) ? "text-yellow-400 fill-yellow-400" : "text-slate-600")}
        />
      ))}
    </div>
  )
}

export default function CourseDetailsPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [openSections, setOpenSections] = useState<string[]>(["s1"])
  const [reviewSort, setReviewSort] = useState<ReviewSort>("newest")
  const [videoPlaying, setVideoPlaying] = useState(false)
  const discountActive = new Date(course.discountEnds).getTime() > Date.now()

  const toggleSection = (id: string) => {
    setOpenSections((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]))
  }

  const sortedReviews = [...reviews].sort((a, b) => {
    if (reviewSort === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    if (reviewSort === "highest") return b.rating - a.rating
    return a.rating - b.rating
  })

  const tabs = [
    { id: "overview", label: "نظرة عامة", labelEn: "Overview" },
    { id: "curriculum", label: "المنهج", labelEn: "Curriculum" },
    { id: "reviews", label: "التقييمات", labelEn: "Reviews" },
    { id: "resources", label: "الملفات", labelEn: "Resources" },
  ]

  return (
    <div className="min-h-screen bg-dark">
      {/* Video Preview */}
      <section className="relative w-full bg-gradient-to-b from-dark-2/50 to-dark">
        <div className="mx-auto max-w-7xl px-4 pt-6 pb-8 lg:pt-10 lg:pb-12">
          <div className="relative mx-auto aspect-video max-w-5xl overflow-hidden rounded-2xl">
            <div className="gradient-border absolute inset-0 z-10 rounded-2xl" />
            <div
              className="relative flex h-full w-full cursor-pointer items-center justify-center bg-dark-2"
              onClick={() => setVideoPlaying(true)}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
              <img
                src={course.thumbnail}
                alt={course.title}
                className="h-full w-full object-cover opacity-60"
              />
              {!videoPlaying && (
                <motion.div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-4"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/90 shadow-lg shadow-primary/30 backdrop-blur-sm lg:h-24 lg:w-24"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Play className="mr-0.5 h-8 w-8 fill-white text-white lg:h-10 lg:w-10" />
                  </motion.div>
                  <Badge variant="accent" className="px-4 py-1.5 text-sm">
                    <Play className="ml-1.5 h-3.5 w-3.5" />
                    معاينة مجانية
                  </Badge>
                </motion.div>
              )}
            </div>
            {videoPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black">
                <p className="text-slate-400">🎬 تشغيل الفيديو التجريبي...</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]">
          {/* Left Column */}
          <div className="min-w-0">
            {/* Course Title */}
            <div className="mb-8">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                {course.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
              <h1 className="mb-3 text-2xl font-bold text-white md:text-3xl lg:text-4xl">
                {course.title}
              </h1>
              <p className="text-base leading-relaxed text-slate-400">{course.description}</p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-white">{course.rating}</span>
                  <span>({formatNumber(course.reviewsCount)} تقييم)</span>
                </div>
                <span className="hidden text-slate-600 lg:inline">|</span>
                <span>{formatNumber(course.studentsCount)} طالب</span>
                <span className="hidden text-slate-600 lg:inline">|</span>
                <span>{course.lessonsCount} درس</span>
              </div>
            </div>

            {/* Tabs */}
            <div className="mb-8">
              <div className="relative mb-6 flex border-b border-white/10">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "relative px-4 py-3 text-sm font-medium transition-colors",
                      activeTab === tab.id ? "text-primary" : "text-slate-500 hover:text-slate-300",
                    )}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {activeTab === "overview" && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="space-y-8">
                      {/* What you'll learn */}
                      <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
                        <h3 className="mb-4 text-lg font-bold text-white">ماذا ستتعلم</h3>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {course.whatYoullLearn.map((item, i) => (
                            <div key={i} className="flex items-start gap-2.5">
                              <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                              <span className="text-sm leading-relaxed text-slate-300">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Requirements */}
                      <div>
                        <h3 className="mb-4 text-lg font-bold text-white">المتطلبات الأساسية</h3>
                        <ul className="space-y-2">
                          {course.requirements.map((req, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-400">
                              <ChevronLeft className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "curriculum" && (
                  <motion.div
                    key="curriculum"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="space-y-3">
                      <div className="mb-4 flex items-center justify-between">
                        <p className="text-sm text-slate-400">
                          {sections.reduce((acc, s) => acc + s.lessons.length, 0)} درس ·{" "}
                          {formatDuration(
                            sections.reduce((acc, s) => acc + s.lessons.reduce((a, l) => a + l.duration, 0), 0),
                          )}
                        </p>
                      </div>
                      {sections.map((section) => {
                        const isOpen = openSections.includes(section.id)
                        return (
                          <div
                            key={section.id}
                            className="overflow-hidden rounded-xl border border-white/5 bg-white/[0.02]"
                          >
                            <button
                              onClick={() => toggleSection(section.id)}
                              className="flex w-full items-center justify-between px-5 py-4 text-right"
                            >
                              <div className="flex items-center gap-2">
                                <motion.div
                                  animate={{ rotate: isOpen ? 180 : 0 }}
                                  transition={{ duration: 0.2 }}
                                >
                                  <ChevronDown className="h-4 w-4 text-slate-400" />
                                </motion.div>
                                <span className="text-sm font-semibold text-white">{section.title}</span>
                              </div>
                              <span className="text-xs text-slate-500">
                                {section.lessons.length} درس ·{" "}
                                {formatDuration(section.lessons.reduce((a, l) => a + l.duration, 0))}
                              </span>
                            </button>
                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.3, ease: "easeInOut" }}
                                  className="overflow-hidden"
                                >
                                  <div className="border-t border-white/5">
                                    {section.lessons.map((lesson) => (
                                      <div
                                        key={lesson.id}
                                        className="flex items-center justify-between px-5 py-3 text-sm transition-colors hover:bg-white/[0.02]"
                                      >
                                        <div className="flex items-center gap-3">
                                          <Play
                                            className={cn(
                                              "h-3.5 w-3.5",
                                              lesson.isFree ? "text-accent" : "text-slate-500",
                                            )}
                                          />
                                          <span className="text-slate-300">{lesson.title}</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                          {lesson.isFree && (
                                            <span className="rounded-md bg-accent/10 px-2 py-0.5 text-[11px] font-medium text-accent">
                                              مجاني
                                            </span>
                                          )}
                                          <span className="flex items-center gap-1 text-xs text-slate-500">
                                            <Clock className="h-3 w-3" />
                                            {lesson.duration} د
                                          </span>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )
                      })}
                    </div>
                  </motion.div>
                )}

                {activeTab === "reviews" && (
                  <motion.div
                    key="reviews"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div>
                      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl font-bold text-white">{course.rating}</span>
                          <div>
                            <StarRating rating={course.rating} size="md" />
                            <p className="mt-0.5 text-xs text-slate-500">
                              {course.reviewsCount} تقييم
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-slate-500">ترتيب:</span>
                          {(["newest", "highest", "lowest"] as ReviewSort[]).map((sort) => (
                            <button
                              key={sort}
                              onClick={() => setReviewSort(sort)}
                              className={cn(
                                "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                                reviewSort === sort
                                  ? "bg-primary/20 text-primary"
                                  : "text-slate-500 hover:text-slate-300",
                              )}
                            >
                              {sort === "newest" ? "الأحدث" : sort === "highest" ? "الأعلى" : "الأدنى"}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        {sortedReviews.map((review) => (
                          <div
                            key={review.id}
                            className="rounded-xl border border-white/5 bg-white/[0.02] p-5"
                          >
                            <div className="mb-3 flex items-center gap-3">
                              <Avatar name={review.user.name} size="md" />
                              <div>
                                <p className="text-sm font-semibold text-white">{review.user.name}</p>
                                <p className="text-xs text-slate-500">{formatDate(review.createdAt)}</p>
                              </div>
                              <div className="mr-auto">
                                <StarRating rating={review.rating} size="sm" />
                              </div>
                            </div>
                            <p className="text-sm leading-relaxed text-slate-400">{review.comment}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "resources" && (
                  <motion.div
                    key="resources"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="space-y-3">
                      {resources.map((resource) => (
                        <div
                          key={resource.id}
                          className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-colors hover:bg-white/[0.04]"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                              <FileText className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-white">{resource.title}</p>
                              <p className="text-xs text-slate-500">{resource.size}</p>
                            </div>
                          </div>
                          <button className="flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/20">
                            <Download className="h-3.5 w-3.5" />
                            تحميل
                          </button>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Instructor Profile */}
            <div className="mb-10 rounded-2xl border border-white/5 bg-white/[0.02] p-6">
              <h3 className="mb-5 text-lg font-bold text-white">المدرب</h3>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
                <Avatar name={course.instructor.name} size="xl" className="shrink-0" />
                <div className="min-w-0 flex-1">
                  <h4 className="text-lg font-bold text-white">{course.instructor.name}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{course.instructor.bio}</p>
                  <div className="mt-4 flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <Award className="h-4 w-4 text-accent" />
                      <span>{course.instructor.coursesCount} دورة</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <Users className="h-4 w-4 text-accent" />
                      <span>{formatNumber(course.instructor.studentsCount)} طالب</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{course.instructor.rating}</span>
                    </div>
                  </div>
                  <Link
                    href={`/instructors/${course.instructor.id}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-light"
                  >
                    عرض الملف الشخصي
                    <ChevronLeft className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Related Courses */}
            <div>
              <h3 className="mb-5 text-lg font-bold text-white">دورات ذات صلة</h3>
              <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
                {relatedCourses.map((rc) => (
                  <Link
                    key={rc.id}
                    href={`/courses/${rc.id}`}
                    className="min-w-[260px] shrink-0"
                  >
                    <div className="group rounded-xl border border-white/5 bg-white/[0.02] transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
                      <div className="aspect-video rounded-t-xl bg-dark-3" />
                      <div className="p-4">
                        <h4 className="mb-1.5 text-sm font-bold text-white group-hover:text-primary transition-colors">
                          {rc.title}
                        </h4>
                        <p className="mb-2 text-xs text-slate-500">{rc.instructor}</p>
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                          <StarRating rating={rc.rating} size="sm" />
                          <span>({rc.reviewsCount})</span>
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          <span className="text-sm font-bold text-primary">
                            {formatPrice(rc.discountPrice!)}
                          </span>
                          <span className="text-xs text-slate-500 line-through">
                            {formatPrice(rc.price)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Sticky Purchase Card */}
          <div className="lg:block">
            <div className="lg:sticky lg:top-24">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/20 backdrop-blur-xl">
                {/* Price */}
                <div className="mb-5 text-center">
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-4xl font-bold text-white">
                      {formatPrice(course.discountPrice!)}
                    </span>
                    <span className="text-lg text-slate-500 line-through">
                      {formatPrice(course.price)}
                    </span>
                  </div>
                  <Badge variant="accent" className="mt-2">
                    وفر {Math.round(((course.price - course.discountPrice!) / course.price) * 100)}%
                  </Badge>
                </div>

                {/* Discount Timer */}
                {discountActive && (
                  <div className="mb-5 rounded-xl border border-accent/20 bg-accent/5 px-4 py-3 text-center">
                    <p className="mb-1 text-xs text-accent">خصم لفترة محدودة</p>
                    <CountdownTimer expiresAt={course.discountEnds} />
                  </div>
                )}

                {/* Buy Button */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Button
                    size="xl"
                    className="w-full bg-gradient-to-l from-primary to-secondary text-base shadow-lg shadow-primary/20"
                    whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(108, 99, 255, 0.4)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    اشتر الآن
                  </Button>
                </motion.div>

                {/* Money-back guarantee */}
                <div className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-500">
                  <Shield className="h-4 w-4 text-accent" />
                  ضمان استعادة الأموال خلال 30 يوم
                </div>

                {/* Course Includes */}
                <div className="my-6 border-t border-white/5 pt-6">
                  <h4 className="mb-4 text-sm font-bold text-white">الملفات تتضمن</h4>
                  <ul className="space-y-3">
                    {course.includes.map((item, i) => {
                      const Icon = item.icon
                      return (
                        <li key={i} className="flex items-center gap-3 text-sm text-slate-400">
                          <Icon className="h-4 w-4 shrink-0 text-accent" />
                          <span className="text-slate-400">{item.label}</span>
                          <span className="mr-auto text-white">{item.value}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>

                {/* Share */}
                <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-slate-400 transition-all hover:border-primary/30 hover:text-primary">
                  <Share2 className="h-4 w-4" />
                  مشاركة الدورة
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function CountdownTimer({ expiresAt }: { expiresAt: string }) {
  const [timeLeft, setTimeLeft] = useState(() => {
    const diff = new Date(expiresAt).getTime() - Date.now()
    return diff > 0 ? Math.floor(diff / 1000) : 0
  })

  useEffect(() => {
    if (timeLeft <= 0) return
    const interval = setInterval(() => setTimeLeft((p) => Math.max(p - 1, 0)), 1000)
    return () => clearInterval(interval)
  }, [])

  const hours = Math.floor(timeLeft / 3600)
  const minutes = Math.floor((timeLeft % 3600) / 60)
  const seconds = timeLeft % 60

  if (timeLeft <= 0) return null

  return (
    <div className="flex items-center justify-center gap-3 text-sm font-bold text-white" dir="ltr">
      <div className="flex flex-col items-center">
        <span className="text-lg font-bold">{String(hours).padStart(2, "0")}</span>
        <span className="text-[10px] text-slate-400">ساعة</span>
      </div>
      <span className="text-lg text-accent">:</span>
      <div className="flex flex-col items-center">
        <span className="text-lg font-bold">{String(minutes).padStart(2, "0")}</span>
        <span className="text-[10px] text-slate-400">دقيقة</span>
      </div>
      <span className="text-lg text-accent">:</span>
      <div className="flex flex-col items-center">
        <span className="text-lg font-bold">{String(seconds).padStart(2, "0")}</span>
        <span className="text-[10px] text-slate-400">ثانية</span>
      </div>
    </div>
  )
}
