"use client"

import { useState } from "react"
import { motion, type Variants } from "framer-motion"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"
import {
  LayoutDashboard,
  BookOpen,
  Heart,
  Award,
  StickyNote,
  Settings,
  LogOut,
  TrendingUp,
  Flame,
  Clock,
  PlayCircle,
  ChevronLeft,
  ChevronRight,
  Download,
  Star,
  Bookmark,
  GraduationCap,
  Zap,
  BarChart3,
  Menu,
  X,
  User,
  Bell,
  Search,
  ArrowRight,
} from "lucide-react"

const sidebarLinks = [
  { icon: LayoutDashboard, label: "لوحة التحكم", labelEn: "Dashboard", href: "/dashboard", active: true },
  { icon: BookOpen, label: "كورساتي", labelEn: "My Courses", href: "/dashboard/courses", active: false },
  { icon: Heart, label: "المفضلة", labelEn: "Wishlist", href: "/dashboard/wishlist", active: false },
  { icon: Award, label: "الشهادات", labelEn: "Certificates", href: "/dashboard/certificates", active: false },
  { icon: StickyNote, label: "ملاحظاتي", labelEn: "Notes", href: "/dashboard/notes", active: false },
  { icon: Settings, label: "الإعدادات", labelEn: "Settings", href: "/dashboard/settings", active: false },
]

const inProgressCourses = [
  { id: 1, title: "التداول للمبتدئين", titleEn: "Trading for Beginners", progress: 72, instructor: "أحمد علي", image: "bg-gradient-to-br from-[#6C63FF]/30 to-[#8B5CF6]/10", lessons: 24, completed: 17 },
  { id: 2, title: "تحليل الأسواق المالية", titleEn: "Financial Market Analysis", progress: 45, instructor: "سارة محمد", image: "bg-gradient-to-br from-[#00D4FF]/30 to-[#6C63FF]/10", lessons: 30, completed: 13 },
  { id: 3, title: "إدارة المحافظ الاستثمارية", titleEn: "Portfolio Management", progress: 18, instructor: "خالد عمر", image: "bg-gradient-to-br from-emerald-500/30 to-[#00D4FF]/10", lessons: 20, completed: 3 },
]

const stats = [
  { icon: Zap, label: "نقاط الخبرة", labelEn: "XP Points", value: "2,450", color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/20" },
  { icon: Flame, label: "أيام المواظبة", labelEn: "Streak Days", value: "12", color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20" },
  { icon: Award, label: "كورسات مكتملة", labelEn: "Courses Completed", value: "4", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  { icon: Clock, label: "ساعات المشاهدة", labelEn: "Hours Watched", value: "128", color: "text-[#00D4FF]", bg: "bg-[#00D4FF]/10", border: "border-[#00D4FF]/20" },
]

const certificates = [
  { id: 1, title: "مقدمة في التداول", titleEn: "Introduction to Trading", date: "2024-12-15", grade: "A" },
  { id: 2, title: "تحليل الأسواق المالية", titleEn: "Financial Market Analysis", date: "2025-01-20", grade: "A+" },
  { id: 3, title: "إدارة المخاطر", titleEn: "Risk Management", date: "2025-02-10", grade: "B+" },
]

const wishlistCourses = [
  { id: 1, title: "التداول المتقدم", titleEn: "Advanced Trading", instructor: "د. محمد حسن", price: "$199", rating: 4.8, students: 1234 },
  { id: 2, title: "التحليل الكمي", titleEn: "Quantitative Analysis", instructor: "نورة أحمد", price: "$249", rating: 4.9, students: 856 },
  { id: 3, title: "أسواق العملات الرقمية", titleEn: "Cryptocurrency Markets", instructor: "فهد العنزي", price: "$179", rating: 4.7, students: 2100 },
  { id: 4, title: "التحليل النفسي للتداول", titleEn: "Trading Psychology", instructor: "لمى خالد", price: "$149", rating: 4.6, students: 567 },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
}

const statCardVariants: Variants = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: (i: number) => ({
    scale: 1,
    opacity: 1,
    transition: { delay: i * 0.05, type: "spring" as const, stiffness: 100 },
  }),
}

export default function StudentDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#0F172A] text-white flex">
      {/* Mobile Sidebar Toggle */}
      <button
        onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
        className="fixed top-4 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E293B] border border-white/[0.08] lg:hidden"
      >
        {mobileSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:relative z-40 h-screen bg-[#0F172A]/95 backdrop-blur-xl border-l border-white/[0.06] flex flex-col transition-all duration-300",
          sidebarCollapsed ? "w-[72px]" : "w-64",
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
        dir="ltr"
      >
        {/* Logo */}
        <div className={cn("flex items-center border-b border-white/[0.06] h-16", sidebarCollapsed ? "justify-center px-0" : "px-5")}>
          {sidebarCollapsed ? (
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#6C63FF] to-[#00D4FF] text-white font-bold text-sm">
              U
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#6C63FF] to-[#00D4FF] text-white font-bold text-sm">
                U
              </div>
              <div>
                <h2 className="font-bold text-sm">Upex</h2>
                <p className="text-[10px] text-gray-500">منصة التعلم / Learning Platform</p>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
          {sidebarLinks.map((link) => {
            const Icon = link.icon
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all group",
                  link.active
                    ? "bg-[#6C63FF]/15 text-[#6C63FF] border border-[#6C63FF]/20"
                    : "text-gray-400 hover:bg-white/[0.04] hover:text-gray-200 border border-transparent"
                )}
                title={link.label}
              >
                <Icon className={cn("h-5 w-5 shrink-0", link.active && "text-[#6C63FF]")} />
                {!sidebarCollapsed && (
                  <span className="truncate">{sidebarCollapsed ? "" : link.label}</span>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Logout */}
        <div className="p-2 border-t border-white/[0.06]">
          <button
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-500 hover:text-red-400 hover:bg-red-500/5 transition-all w-full",
              sidebarCollapsed && "justify-center"
            )}
          >
            <LogOut className="h-5 w-5 shrink-0" />
            {!sidebarCollapsed && <span>تسجيل خروج / Logout</span>}
          </button>
        </div>

        {/* Collapse Button */}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="hidden lg:flex absolute -left-3 top-20 h-6 w-6 items-center justify-center rounded-full bg-[#1E293B] border border-white/[0.08] text-gray-400 hover:text-white transition-all"
        >
          {sidebarCollapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />}
        </button>
      </aside>

      {/* Overlay for mobile */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setMobileSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto min-h-screen">
        {/* Top Bar */}
        <div className="sticky top-0 z-20 bg-[#0F172A]/80 backdrop-blur-xl border-b border-white/[0.06]">
          <div className="flex items-center justify-between px-4 lg:px-8 h-16">
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="hidden md:flex items-center gap-2 rounded-xl bg-white/5 border border-white/[0.08] px-3 py-2 w-64">
                <Search className="h-4 w-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="بحث... / Search..."
                  className="bg-transparent text-sm text-white placeholder-gray-500 outline-none flex-1"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative rounded-xl bg-white/5 border border-white/[0.08] p-2 hover:bg-white/10 transition">
                <Bell className="h-4 w-4 text-gray-400" />
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#6C63FF] text-[10px] font-bold text-white">
                  3
                </span>
              </button>
              <div className="flex items-center gap-2">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium">أحمد محمد / Ahmed Mohamed</p>
                  <p className="text-xs text-gray-500">طالب / Student</p>
                </div>
                <Avatar name="Ahmed Mohamed" size="sm" className="ring-2 ring-[#6C63FF]/30" />
              </div>
            </div>
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="p-4 lg:p-8 space-y-8"
        >
          {/* Welcome Header */}
          <motion.div variants={itemVariants} className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#6C63FF]/20 via-[#8B5CF6]/10 to-[#00D4FF]/5 border border-white/[0.08] p-6 lg:p-8">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#6C63FF]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#00D4FF]/10 rounded-full blur-3xl" />
            <div className="relative">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6C63FF] to-[#8B5CF6] shadow-lg shadow-[#6C63FF]/30">
                  <User className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <h1 className="text-2xl lg:text-3xl font-bold">
                    مرحباً أحمد! 👋
                  </h1>
                  <p className="text-gray-400 mt-1">Welcome back, Ahmed! Continue your learning journey.</p>
                </div>
                <Button className="rounded-xl bg-gradient-to-r from-[#6C63FF] to-[#8B5CF6] hover:from-[#5A52E0] hover:to-[#7A4CE6] text-white border-0 shadow-lg shadow-[#6C63FF]/25">
                  <PlayCircle className="h-4 w-4 ml-2" />
                  <span>متابعة التعلم / Continue Learning</span>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  custom={i}
                  variants={statCardVariants}
                  className={cn(
                    "relative overflow-hidden rounded-2xl bg-white/[0.03] border p-5 hover:bg-white/[0.05] transition-all group cursor-default",
                    stat.border
                  )}
                >
                  <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-30" style={{ backgroundColor: stat.color.replace('text-', '') }} />
                  <div className="relative">
                    <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl mb-3", stat.bg, stat.color)}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                    <p className="text-[10px] text-gray-600">{stat.labelEn}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Continue Learning */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold">أكمل التعلم / Continue Learning</h2>
                <p className="text-xs text-gray-500">تابع من حيث توقفت / Pick up where you left off</p>
              </div>
              <Link href="/dashboard/courses" className="text-sm text-[#6C63FF] hover:underline flex items-center gap-1">
                <span>عرض الكل / View All</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {inProgressCourses.map((course, i) => (
                <motion.div
                  key={course.id}
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-[#6C63FF]/30 transition-all"
                >
                  {/* Course Image Placeholder */}
                  <div className={cn("h-32 relative overflow-hidden", course.image)}>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] to-transparent" />
                    <div className="absolute bottom-3 right-3">
                      <Badge className="bg-black/60 backdrop-blur-md text-white border-0 text-xs">
                        {course.completed}/{course.lessons} دروس
                      </Badge>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-sm text-white">{course.title}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{course.titleEn}</p>
                    <p className="text-xs text-gray-600 mt-1">{course.instructor}</p>
                    {/* Progress Bar */}
                    <div className="mt-3">
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>{course.progress}%</span>
                        <span>متبقي / Remaining</span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${course.progress}%` }}
                          transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-[#6C63FF] to-[#00D4FF]"
                        />
                      </div>
                    </div>
                    <Button className="mt-3 w-full rounded-xl bg-white/5 border border-white/[0.08] text-xs text-gray-300 hover:bg-white/10 hover:text-white h-8">
                      <PlayCircle className="h-3.5 w-3.5 ml-1.5" />
                      <span>متابعة / Continue</span>
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Two Column: Certificates + Wishlist */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Certificates */}
            <motion.div variants={itemVariants}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold">شهاداتي / My Certificates</h2>
                  <p className="text-xs text-gray-500">الشهادات التي حصلت عليها / Certificates earned</p>
                </div>
                <Link href="/dashboard/certificates" className="text-sm text-[#6C63FF] hover:underline flex items-center gap-1">
                  <span>عرض الكل / View All</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
              <div className="space-y-3">
                {certificates.map((cert, i) => (
                  <motion.div
                    key={cert.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.05] transition-all group"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 border border-yellow-500/20">
                      <Award className="h-6 w-6 text-yellow-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-white">{cert.title}</p>
                      <p className="text-xs text-gray-500">{cert.titleEn}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-gray-600">{cert.date}</span>
                        <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/20 text-[10px]">
                          {cert.grade}
                        </Badge>
                      </div>
                    </div>
                    <Button className="shrink-0 rounded-xl bg-white/5 border border-white/[0.08] text-gray-400 hover:text-white hover:bg-white/10 h-9 w-9 p-0">
                      <Download className="h-4 w-4" />
                    </Button>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Wishlist */}
            <motion.div variants={itemVariants}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold">المفضلة / Wishlist</h2>
                  <p className="text-xs text-gray-500">الكورسات المحفوظة / Saved courses</p>
                </div>
                <Link href="/dashboard/wishlist" className="text-sm text-[#6C63FF] hover:underline flex items-center gap-1">
                  <span>عرض الكل / View All</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {wishlistCourses.map((course, i) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -2 }}
                    className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:border-[#6C63FF]/20 transition-all group"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6C63FF]/15 text-[#6C63FF]">
                        <Bookmark className="h-4 w-4" />
                      </div>
                      <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/20 text-[10px]">
                        ★ {course.rating}
                      </Badge>
                    </div>
                    <h3 className="font-medium text-sm text-white">{course.title}</h3>
                    <p className="text-xs text-gray-500">{course.titleEn}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-600">{course.instructor}</span>
                      <span className="text-sm font-bold text-[#6C63FF]">{course.price}</span>
                    </div>
                    <p className="text-[10px] text-gray-600 mt-1">{course.students.toLocaleString()} طالب / Students</p>
                    <Button className="mt-3 w-full rounded-xl bg-[#6C63FF]/15 text-[#6C63FF] border border-[#6C63FF]/20 text-xs hover:bg-[#6C63FF]/25 h-8">
                      <Heart className="h-3.5 w-3.5 ml-1.5" fill="currentColor" />
                      <span>في المفضلة / Saved</span>
                    </Button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
