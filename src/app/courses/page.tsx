"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  Sparkles,
  Heart,
  Star,
  Clock,
  Users,
  ArrowUpDown,
  Filter,
} from "lucide-react"
import type { Variants } from "framer-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

type Course = {
  id: number
  title: string
  titleEn: string
  instructor: string
  instructorEn: string
  avatar: string
  category: string
  categoryEn: string
  level: string
  rating: number
  reviews: number
  price: number
  originalPrice: number
  students: number
  duration: string
  gradient: string
  isFree: boolean
  isNew: boolean
  bestseller: boolean
}

const courses: Course[] = [
  {
    id: 1,
    title: "الدورة الشاملة في تطوير الويب",
    titleEn: "Complete Web Development Bootcamp",
    instructor: "أحمد السيد",
    instructorEn: "Ahmed El-Sayed",
    avatar: "",
    category: "Development",
    categoryEn: "Development",
    level: "Beginner",
    rating: 4.8,
    reviews: 2453,
    price: 199.99,
    originalPrice: 499.99,
    students: 12450,
    duration: "42h",
    gradient: "from-[#6C63FF] to-[#8B5CF6]",
    isFree: false,
    isNew: false,
    bestseller: true,
  },
  {
    id: 2,
    title: "تعلم الذكاء الاصطناعي من الصفر",
    titleEn: "Learn AI from Scratch",
    instructor: "سارة محمد",
    instructorEn: "Sara Mohamed",
    avatar: "",
    category: "AI & Data",
    categoryEn: "AI & Data",
    level: "Beginner",
    rating: 4.9,
    reviews: 1821,
    price: 249.99,
    originalPrice: 599.99,
    students: 8930,
    duration: "38h",
    gradient: "from-[#00D4FF] to-[#6C63FF]",
    isFree: false,
    isNew: true,
    bestseller: false,
  },
  {
    id: 3,
    title: "ماستر كلاس في التصميم الجرافيكي",
    titleEn: "Graphic Design Masterclass",
    instructor: "نورة العنزي",
    instructorEn: "Noura Al-Anzi",
    avatar: "",
    category: "Design",
    categoryEn: "Design",
    level: "Intermediate",
    rating: 4.7,
    reviews: 1567,
    price: 179.99,
    originalPrice: 449.99,
    students: 6780,
    duration: "28h",
    gradient: "from-[#FF6B9D] to-[#FFA07A]",
    isFree: false,
    isNew: false,
    bestseller: false,
  },
  {
    id: 4,
    title: "التسويق الرقمي المتقدم",
    titleEn: "Advanced Digital Marketing",
    instructor: "خالد العمر",
    instructorEn: "Khaled Al-Omar",
    avatar: "",
    category: "Marketing",
    categoryEn: "Marketing",
    level: "Advanced",
    rating: 4.6,
    reviews: 1234,
    price: 149.99,
    originalPrice: 399.99,
    students: 5670,
    duration: "24h",
    gradient: "from-[#22C55E] to-[#16A34A]",
    isFree: false,
    isNew: false,
    bestseller: false,
  },
  {
    id: 5,
    title: "ريادة الأعمال وبناء الشركات الناشئة",
    titleEn: "Entrepreneurship & Startup Building",
    instructor: "مريم القحطاني",
    instructorEn: "Maryam Al-Qahtani",
    avatar: "",
    category: "Business",
    categoryEn: "Business",
    level: "Intermediate",
    rating: 4.5,
    reviews: 987,
    price: 129.99,
    originalPrice: 299.99,
    students: 3450,
    duration: "18h",
    gradient: "from-[#F59E0B] to-[#EF4444]",
    isFree: false,
    isNew: false,
    bestseller: false,
  },
  {
    id: 6,
    title: "مقدمة في تعلم الآلة",
    titleEn: "Introduction to Machine Learning",
    instructor: "د. يوسف الراشد",
    instructorEn: "Dr. Yousuf Al-Rashed",
    avatar: "",
    category: "AI & Data",
    categoryEn: "AI & Data",
    level: "Intermediate",
    rating: 4.8,
    reviews: 2103,
    price: 299.99,
    originalPrice: 699.99,
    students: 7890,
    duration: "32h",
    gradient: "from-[#8B5CF6] to-[#EC4899]",
    isFree: false,
    isNew: false,
    bestseller: true,
  },
  {
    id: 7,
    title: "أساسيات البرمجة بلغة بايثون",
    titleEn: "Python Programming Basics",
    instructor: "أحمد السيد",
    instructorEn: "Ahmed El-Sayed",
    avatar: "",
    category: "Development",
    categoryEn: "Development",
    level: "Beginner",
    rating: 4.7,
    reviews: 3456,
    price: 0,
    originalPrice: 199.99,
    students: 23400,
    duration: "12h",
    gradient: "from-[#3B82F6] to-[#6366F1]",
    isFree: true,
    isNew: false,
    bestseller: false,
  },
  {
    id: 8,
    title: "فن التصوير الفوتوغرافي الاحترافي",
    titleEn: "Professional Photography Art",
    instructor: "سارة محمد",
    instructorEn: "Sara Mohamed",
    avatar: "",
    category: "Photography",
    categoryEn: "Photography",
    level: "Beginner",
    rating: 4.4,
    reviews: 876,
    price: 99.99,
    originalPrice: 249.99,
    students: 2340,
    duration: "15h",
    gradient: "from-[#10B981] to-[#059669]",
    isFree: false,
    isNew: true,
    bestseller: false,
  },
  {
    id: 9,
    title: "تحليل البيانات باستخدام Excel و SQL",
    titleEn: "Data Analysis with Excel & SQL",
    instructor: "خالد العمر",
    instructorEn: "Khaled Al-Omar",
    avatar: "",
    category: "Business",
    categoryEn: "Business",
    level: "Intermediate",
    rating: 4.6,
    reviews: 1654,
    price: 159.99,
    originalPrice: 349.99,
    students: 4560,
    duration: "20h",
    gradient: "from-[#14B8A6] to-[#0D9488]",
    isFree: false,
    isNew: false,
    bestseller: false,
  },
  {
    id: 10,
    title: "تصميم تجربة المستخدم UI/UX",
    titleEn: "UI/UX Design Fundamentals",
    instructor: "نورة العنزي",
    instructorEn: "Noura Al-Anzi",
    avatar: "",
    category: "Design",
    categoryEn: "Design",
    level: "Advanced",
    rating: 4.9,
    reviews: 1123,
    price: 219.99,
    originalPrice: 549.99,
    students: 3890,
    duration: "26h",
    gradient: "from-[#F472B6] to-[#EC4899]",
    isFree: false,
    isNew: true,
    bestseller: false,
  },
  {
    id: 11,
    title: "إدارة الحملات الإعلانية المتقدمة",
    titleEn: "Advanced Ad Campaign Management",
    instructor: "مريم القحطاني",
    instructorEn: "Maryam Al-Qahtani",
    avatar: "",
    category: "Marketing",
    categoryEn: "Marketing",
    level: "Advanced",
    rating: 4.5,
    reviews: 789,
    price: 189.99,
    originalPrice: 449.99,
    students: 2890,
    duration: "22h",
    gradient: "from-[#F97316] to-[#EA580C]",
    isFree: false,
    isNew: false,
    bestseller: false,
  },
  {
    id: 12,
    title: "تطوير تطبيقات الموبايل بـ Flutter",
    titleEn: "Mobile App Development with Flutter",
    instructor: "د. يوسف الراشد",
    instructorEn: "Dr. Yousuf Al-Rashed",
    avatar: "",
    category: "Development",
    categoryEn: "Development",
    level: "Intermediate",
    rating: 4.7,
    reviews: 1456,
    price: 269.99,
    originalPrice: 599.99,
    students: 5670,
    duration: "35h",
    gradient: "from-[#38BDF8] to-[#0284C7]",
    isFree: false,
    isNew: false,
    bestseller: false,
  },
]

const categories = [
  { key: "all", label: "الكل", labelEn: "All" },
  { key: "Development", label: "تطوير", labelEn: "Development" },
  { key: "Design", label: "تصميم", labelEn: "Design" },
  { key: "Marketing", label: "تسويق", labelEn: "Marketing" },
  { key: "Business", label: "أعمال", labelEn: "Business" },
  { key: "AI & Data", label: "ذكاء اصطناعي", labelEn: "AI & Data" },
  { key: "Photography", label: "تصوير", labelEn: "Photography" },
]

const levels = [
  { key: "all", label: "جميع المستويات", labelEn: "All Levels" },
  { key: "Beginner", label: "مبتدئ", labelEn: "Beginner" },
  { key: "Intermediate", label: "متوسط", labelEn: "Intermediate" },
  { key: "Advanced", label: "متقدم", labelEn: "Advanced" },
]

const priceRanges = [
  { key: "all", label: "جميع الأسعار", labelEn: "All Prices" },
  { key: "free", label: "مجاني", labelEn: "Free" },
  { key: "paid", label: "مدفوع", labelEn: "Paid" },
  { key: "premium", label: "مميز", labelEn: "Premium" },
]

const sortOptions = [
  { key: "popular", label: "الأكثر شهرة", labelEn: "Most Popular" },
  { key: "rated", label: "الأعلى تقييماً", labelEn: "Highest Rated" },
  { key: "newest", label: "الأحدث", labelEn: "Newest" },
  { key: "price-low", label: "السعر: من الأقل", labelEn: "Price: Low to High" },
  { key: "price-high", label: "السعر: من الأعلى", labelEn: "Price: High to Low" },
]

const recommendedCourses = courses.filter((c) => c.bestseller || c.isNew).slice(0, 3)

const ITEMS_PER_PAGE = 6

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  return (
    <div className="flex items-center gap-0.5" dir="ltr">
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = i < Math.floor(rating) ? "text-yellow-400 fill-yellow-400" : i < rating ? "text-yellow-400 fill-yellow-400/50" : "text-slate-600"
        return (
          <Star
            key={i}
            className={cn(size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4", fill)}
          />
        )
      })}
    </div>
  )
}

function formatPrice(price: number) {
  if (price === 0) return "مجاني"
  if (price >= 200) return `$${price.toFixed(0)}`
  return `$${price.toFixed(2)}`
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedLevel, setSelectedLevel] = useState("all")
  const [selectedPrice, setSelectedPrice] = useState("all")
  const [selectedRating, setSelectedRating] = useState(0)
  const [sortBy, setSortBy] = useState("popular")
  const [showFilters, setShowFilters] = useState(false)
  const [wishlist, setWishlist] = useState<number[]>([])
  const [currentPage, setCurrentPage] = useState(1)

  const toggleWishlist = (id: number) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const filteredCourses = useMemo(() => {
    let result = [...courses]

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.titleEn.toLowerCase().includes(q) ||
          c.instructor.toLowerCase().includes(q) ||
          c.instructorEn.toLowerCase().includes(q),
      )
    }

    if (selectedCategory !== "all") {
      result = result.filter((c) => c.category === selectedCategory)
    }

    if (selectedLevel !== "all") {
      result = result.filter((c) => c.level === selectedLevel)
    }

    if (selectedPrice === "free") {
      result = result.filter((c) => c.isFree)
    } else if (selectedPrice === "paid") {
      result = result.filter((c) => !c.isFree && c.price < 200)
    } else if (selectedPrice === "premium") {
      result = result.filter((c) => c.price >= 200)
    }

    if (selectedRating > 0) {
      result = result.filter((c) => c.rating >= selectedRating)
    }

    switch (sortBy) {
      case "popular":
        result.sort((a, b) => b.students - a.students)
        break
      case "rated":
        result.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
        result.sort((a, b) => (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1))
        break
      case "price-low":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        result.sort((a, b) => b.price - a.price)
        break
    }

    return result
  }, [searchQuery, selectedCategory, selectedLevel, selectedPrice, selectedRating, sortBy])

  const totalPages = Math.ceil(filteredCourses.length / ITEMS_PER_PAGE)
  const paginatedCourses = filteredCourses.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  )

  const activeFiltersCount = [
    selectedCategory !== "all",
    selectedLevel !== "all",
    selectedPrice !== "all",
    selectedRating > 0,
  ].filter(Boolean).length

  const clearAllFilters = () => {
    setSelectedCategory("all")
    setSelectedLevel("all")
    setSelectedPrice("all")
    setSelectedRating(0)
    setSearchQuery("")
    setCurrentPage(1)
  }

  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedLevel !== "all" ||
    selectedPrice !== "all" ||
    selectedRating > 0 ||
    searchQuery !== ""

  return (
    <div className="min-h-screen bg-dark pb-24">
      <div className="absolute inset-0 bg-gradient-to-b from-[#6C63FF]/5 via-transparent to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="pt-24 pb-8 text-center"
        >
          <Badge variant="accent" className="mb-4 text-xs">
            <Sparkles className="w-3 h-3 ml-1" />
            تعلم بدون حدود &bull; Learn Without Limits
          </Badge>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display mb-3">
            <span className="gradient-text">الكورسات</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">
            Courses
          </p>
          <p className="text-sm md:text-base text-slate-500 max-w-xl mx-auto mt-2">
            اختر من بين أفضل الكورسات المصممة خصيصاً لتطوير مهاراتك والارتقاء بمسيرتك المهنية
          </p>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="secondary" className="text-xs gap-1">
              <Sparkles className="w-3 h-3" />
              AI
            </Badge>
            <h2 className="text-sm font-semibold text-slate-300">
              موصى به لك
            </h2>
            <span className="text-xs text-slate-500">Recommended for You</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendedCourses.map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
              >
                <Link href={`/courses/${course.id}`}>
                  <div
                    className={cn(
                      "group relative overflow-hidden rounded-2xl p-0.5 transition-all duration-300",
                      "hover:scale-[1.02]",
                    )}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent opacity-60 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                    <div className="relative glass rounded-2xl p-4 flex items-center gap-4 bg-dark/90">
                      <div
                        className={cn(
                          "w-16 h-16 rounded-xl bg-gradient-to-br shrink-0 flex items-center justify-center",
                          course.gradient,
                        )}
                      >
                        <Star className="w-6 h-6 text-white/40" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate">
                          {course.title}
                        </p>
                        <p className="text-xs text-slate-400 truncate">
                          {course.instructor}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <StarRating rating={course.rating} />
                          <span className="text-xs text-yellow-400">{course.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass rounded-2xl p-4 md:p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setCurrentPage(1)
                }}
                placeholder="ابحث عن كورس... Search courses..."
                className="w-full bg-dark/50 text-white placeholder:text-slate-500 outline-none px-4 py-3 pr-11 rounded-xl border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all duration-200"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value)
                    setCurrentPage(1)
                  }}
                  className="appearance-none bg-dark/50 text-white px-4 py-3 pr-8 rounded-xl border border-white/10 outline-none focus:border-primary/50 cursor-pointer text-sm min-w-[110px]"
                >
                  {categories.map((cat) => (
                    <option key={cat.key} value={cat.key}>
                      {cat.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
              </div>

              <div className="relative">
                <select
                  value={selectedLevel}
                  onChange={(e) => {
                    setSelectedLevel(e.target.value)
                    setCurrentPage(1)
                  }}
                  className="appearance-none bg-dark/50 text-white px-4 py-3 pr-8 rounded-xl border border-white/10 outline-none focus:border-primary/50 cursor-pointer text-sm min-w-[100px]"
                >
                  {levels.map((lvl) => (
                    <option key={lvl.key} value={lvl.key}>
                      {lvl.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="relative"
              >
                <Filter className="w-4 h-4" />
                <span className="hidden sm:inline">تصفية</span>
                {activeFiltersCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-primary text-[10px] flex items-center justify-center font-bold">
                    {activeFiltersCount}
                  </span>
                )}
              </Button>
            </div>
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="border-t border-white/10 mt-4 pt-4 flex flex-wrap items-center gap-4">
                  <div>
                    <p className="text-xs text-slate-500 mb-1.5">السعر / Price</p>
                    <div className="flex gap-1.5">
                      {priceRanges.map((pr) => (
                        <button
                          key={pr.key}
                          onClick={() => {
                            setSelectedPrice(pr.key)
                            setCurrentPage(1)
                          }}
                          className={cn(
                            "px-3 py-1.5 rounded-lg text-xs transition-all duration-200 border",
                            selectedPrice === pr.key
                              ? "bg-primary/20 text-primary border-primary/40"
                              : "text-slate-400 border-white/5 hover:border-white/20 hover:text-white",
                          )}
                        >
                          {pr.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500 mb-1.5">التقييم / Rating</p>
                    <div className="flex gap-1.5">
                      {[0, 4, 4.5].map((r) => (
                        <button
                          key={r}
                          onClick={() => {
                            setSelectedRating(r)
                            setCurrentPage(1)
                          }}
                          className={cn(
                            "px-3 py-1.5 rounded-lg text-xs transition-all duration-200 border flex items-center gap-1",
                            selectedRating === r
                              ? "bg-primary/20 text-primary border-primary/40"
                              : "text-slate-400 border-white/5 hover:border-white/20 hover:text-white",
                          )}
                        >
                          {r === 0 ? (
                            "الكل"
                          ) : (
                            <>
                              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                              {r}+
                            </>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500 mb-1.5">الترتيب / Sort</p>
                    <div className="relative">
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="appearance-none bg-dark/50 text-white px-3 py-1.5 pr-7 rounded-lg border border-white/10 outline-none focus:border-primary/50 cursor-pointer text-xs min-w-[120px]"
                      >
                        {sortOptions.map((opt) => (
                          <option key={opt.key} value={opt.key}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <ArrowUpDown className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-500 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 mt-3">
              {searchQuery && (
                <Badge variant="outline" className="text-xs gap-1">
                  البحث: {searchQuery}
                  <button onClick={() => setSearchQuery("")}>
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
              {selectedCategory !== "all" && (
                <Badge variant="outline" className="text-xs gap-1">
                  {categories.find((c) => c.key === selectedCategory)?.label}
                  <button onClick={() => setSelectedCategory("all")}>
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
              {selectedLevel !== "all" && (
                <Badge variant="outline" className="text-xs gap-1">
                  {levels.find((l) => l.key === selectedLevel)?.label}
                  <button onClick={() => setSelectedLevel("all")}>
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
              {selectedPrice !== "all" && (
                <Badge variant="outline" className="text-xs gap-1">
                  {priceRanges.find((p) => p.key === selectedPrice)?.label}
                  <button onClick={() => setSelectedPrice("all")}>
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
              {selectedRating > 0 && (
                <Badge variant="outline" className="text-xs gap-1">
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  {selectedRating}+
                  <button onClick={() => setSelectedRating(0)}>
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
              <button
                onClick={clearAllFilters}
                className="text-xs text-primary hover:text-primary-light transition-colors"
              >
                مسح الكل &bull; Clear All
              </button>
            </div>
          )}
        </motion.div>

        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-slate-400">
            <span className="text-white font-semibold">{filteredCourses.length}</span> كورس &bull; Courses
          </p>
        </div>

        <AnimatePresence mode="wait">
          {paginatedCourses.length > 0 ? (
            <motion.div
              key={currentPage + sortBy + selectedCategory + selectedLevel + selectedPrice + selectedRating}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {paginatedCourses.map((course) => (
                <motion.div key={course.id} variants={cardVariants}>
                  <Link href={`/courses/${course.id}`}>
                    <div
                      className={cn(
                        "group relative overflow-hidden rounded-2xl glass transition-all duration-300",
                        "hover:scale-[1.02] hover:shadow-card-hover",
                      )}
                    >
                      <div
                        className={cn(
                          "relative h-48 bg-gradient-to-br flex items-center justify-center overflow-hidden",
                          course.gradient,
                        )}
                      >
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/40 to-transparent" />
                        <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-sm">
                          <div className="w-8 h-8 rounded-lg bg-white/20" />
                        </div>
                        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
                          {course.bestseller && (
                            <Badge variant="default" className="text-[10px]">
                              الأكثر مبيعاً
                            </Badge>
                          )}
                          {course.isNew && (
                            <Badge variant="accent" className="text-[10px]">
                              جديد
                            </Badge>
                          )}
                          {course.isFree && (
                            <Badge variant="secondary" className="text-[10px]">
                              مجاني
                            </Badge>
                          )}
                        </div>
                        <Badge
                          variant="outline"
                          className="absolute top-3 left-3 text-[10px]"
                        >
                          <Clock className="w-3 h-3 ml-1" />
                          {course.duration}
                        </Badge>
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                          <Badge variant="secondary" className="text-[10px]">
                            {course.categoryEn}
                          </Badge>
                        </div>
                      </div>

                      <div className="p-5">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-[10px] font-semibold text-white shrink-0">
                              {course.instructor
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .slice(0, 2)}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-white leading-tight">
                                {course.instructor}
                              </p>
                              <p className="text-[10px] text-slate-500">
                                {course.instructorEn}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={(e) => {
                              e.preventDefault()
                              e.stopPropagation()
                              toggleWishlist(course.id)
                            }}
                            className={cn(
                              "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200",
                              wishlist.includes(course.id)
                                ? "bg-danger/20 text-danger"
                                : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white",
                            )}
                          >
                            <Heart
                              className={cn(
                                "w-4 h-4 transition-all",
                                wishlist.includes(course.id) && "fill-danger",
                              )}
                            />
                          </button>
                        </div>

                        <h3 className="font-bold text-white mb-1 line-clamp-2 leading-snug text-base">
                          {course.title}
                        </h3>
                        <p className="text-xs text-slate-500 mb-3">
                          {course.titleEn}
                        </p>

                        <div className="flex items-center gap-3 text-sm text-slate-400 mb-3">
                          <span className="flex items-center gap-1">
                            <StarRating rating={course.rating} />
                            <span className="text-yellow-400 text-xs font-medium">
                              {course.rating}
                            </span>
                            <span className="text-slate-500 text-xs">
                              ({course.reviews.toLocaleString()})
                            </span>
                          </span>
                        </div>

                        <div className="flex items-center gap-1 text-xs text-slate-500 mb-4">
                          <Users className="w-3.5 h-3.5" />
                          <span>{course.students.toLocaleString()} طالب</span>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-white/5">
                          <div className="flex items-center gap-2">
                            {course.isFree ? (
                              <span className="text-lg font-bold text-success">
                                مجاني
                              </span>
                            ) : (
                              <>
                                <span className="text-lg font-bold text-white">
                                  {formatPrice(course.price)}
                                </span>
                                {course.originalPrice > course.price && (
                                  <span className="text-sm text-slate-500 line-through">
                                    ${course.originalPrice.toFixed(0)}
                                  </span>
                                )}
                              </>
                            )}
                          </div>
                          <span className="text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                            عرض التفاصيل ←
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-slate-500" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                لا توجد نتائج
              </h3>
              <p className="text-slate-400 mb-6">
                لم نعثر على كورسات تطابق بحثك. حاول تعديل الفلاتر.
              </p>
              <Button variant="outline" size="sm" onClick={clearAllFilters}>
                إعادة تعيين الفلاتر
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex items-center justify-center gap-2 mt-12"
          >
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center text-sm transition-all duration-200 border",
                currentPage === 1
                  ? "border-white/5 text-slate-600 cursor-not-allowed"
                  : "border-white/10 text-slate-300 hover:border-primary/40 hover:text-white",
              )}
            >
              <ChevronDown className="w-5 h-5 rotate-90" />
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center text-sm font-medium transition-all duration-200 border",
                  currentPage === i + 1
                    ? "bg-primary/20 text-primary border-primary/40"
                    : "border-white/5 text-slate-400 hover:border-white/20 hover:text-white",
                )}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center text-sm transition-all duration-200 border",
                currentPage === totalPages
                  ? "border-white/5 text-slate-600 cursor-not-allowed"
                  : "border-white/10 text-slate-300 hover:border-primary/40 hover:text-white",
              )}
            >
              <ChevronDown className="w-5 h-5 -rotate-90" />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
