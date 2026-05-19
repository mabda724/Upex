"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"
import {
  LayoutDashboard,
  BookOpen,
  Upload,
  BarChart3,
  Users,
  DollarSign,
  TicketPercent,
  LogOut,
  TrendingUp,
  TrendingDown,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Star,
  Eye,
  Download,
  Plus,
  Menu,
  X,
  Bell,
  Search,
  ArrowRight,
  Clock,
  User,
  GraduationCap,
  PlayCircle,
  FileText,
  MessageSquare,
  Settings,
  Edit3,
  Trash2,
} from "lucide-react"

const sidebarLinks = [
  { icon: LayoutDashboard, label: "نظرة عامة", labelEn: "Overview", href: "/dashboard/instructor", active: true },
  { icon: BookOpen, label: "كورساتي", labelEn: "My Courses", href: "/dashboard/instructor/courses", active: false },
  { icon: Upload, label: "رفع كورس", labelEn: "Upload Course", href: "/dashboard/instructor/upload", active: false },
  { icon: BarChart3, label: "التحليلات", labelEn: "Analytics", href: "/dashboard/instructor/analytics", active: false },
  { icon: Users, label: "الطلاب", labelEn: "Students", href: "/dashboard/instructor/students", active: false },
  { icon: DollarSign, label: "الإيرادات", labelEn: "Revenue", href: "/dashboard/instructor/revenue", active: false },
  { icon: TicketPercent, label: "الكوبونات", labelEn: "Coupons", href: "/dashboard/instructor/coupons", active: false },
]

const statsCards = [
  { icon: DollarSign, label: "الإيرادات الإجمالية", labelEn: "Total Revenue", value: "$12,450", change: "+23%", positive: true, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  { icon: Users, label: "الطلاب النشطون", labelEn: "Active Students", value: "847", change: "+12%", positive: true, color: "text-[#00D4FF]", bg: "bg-[#00D4FF]/10", border: "border-[#00D4FF]/20" },
  { icon: Eye, label: "مشاهدات الكورسات", labelEn: "Course Views", value: "12,430", change: "+8%", positive: true, color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/20" },
  { icon: Star, label: "متوسط التقييم", labelEn: "Avg Rating", value: "4.8", change: "+0.2", positive: true, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
]

const recentOrders = [
  { id: "#ORD-001", student: "أحمد محمد", course: "التداول للمبتدئين", amount: "$199", date: "2025-05-18", status: "مكتمل", statusEn: "Completed" },
  { id: "#ORD-002", student: "سارة علي", course: "تحليل الأسواق", amount: "$249", date: "2025-05-17", status: "مكتمل", statusEn: "Completed" },
  { id: "#ORD-003", student: "خالد عمر", course: "إدارة المحافظ", amount: "$179", date: "2025-05-16", status: "قيد المعالجة", statusEn: "Processing" },
  { id: "#ORD-004", student: "نورة أحمد", course: "التداول المتقدم", amount: "$299", date: "2025-05-15", status: "مكتمل", statusEn: "Completed" },
  { id: "#ORD-005", student: "فهد العنزي", course: "التحليل الكمي", amount: "$149", date: "2025-05-14", status: "ملغي", statusEn: "Cancelled" },
]

const topCourses = [
  { id: 1, title: "التداول للمبتدئين", titleEn: "Trading for Beginners", students: 342, revenue: "$34,200", rating: 4.8, trend: "+15%" },
  { id: 2, title: "تحليل الأسواق المالية", titleEn: "Financial Market Analysis", students: 215, revenue: "$25,800", rating: 4.7, trend: "+10%" },
  { id: 3, title: "إدارة المحافظ الاستثمارية", titleEn: "Portfolio Management", students: 156, revenue: "$18,720", rating: 4.9, trend: "+22%" },
  { id: 4, title: "التداول المتقدم", titleEn: "Advanced Trading", students: 134, revenue: "$26,660", rating: 4.6, trend: "+8%" },
]

const chartMonths = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو"]
const chartData = [4200, 5800, 7400, 8900, 10300, 12450]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
}

const statusStyles: Record<string, string> = {
  "مكتمل": "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  "Completed": "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  "قيد المعالجة": "bg-yellow-500/15 text-yellow-400 border-yellow-500/20",
  "Processing": "bg-yellow-500/15 text-yellow-400 border-yellow-500/20",
  "ملغي": "bg-red-500/15 text-red-400 border-red-500/20",
  "Cancelled": "bg-red-500/15 text-red-400 border-red-500/20",
}

export default function InstructorDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  const maxChartValue = Math.max(...chartData)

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
                <p className="text-[10px] text-gray-500">لوحة المدرب / Instructor Panel</p>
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
                {!sidebarCollapsed && <span className="truncate">{link.label}</span>}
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
                  5
                </span>
              </button>
              <div className="flex items-center gap-2">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium">د. أحمد علي / Dr. Ahmed Ali</p>
                  <p className="text-xs text-gray-500">مدرب / Instructor</p>
                </div>
                <Avatar name="Dr. Ahmed Ali" size="sm" className="ring-2 ring-[#6C63FF]/30" />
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
          {/* Header + Quick Action */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold">لوحة المدرب / Instructor Dashboard</h1>
              <p className="text-gray-500 text-sm mt-1">مرحباً بعودتك! إليك ملخص أدائك / Welcome back! Here&apos;s your performance summary</p>
            </div>
            <Button className="rounded-xl bg-gradient-to-r from-[#6C63FF] to-[#8B5CF6] hover:from-[#5A52E0] hover:to-[#7A4CE6] text-white border-0 shadow-lg shadow-[#6C63FF]/25 px-6">
              <Plus className="h-4 w-4 ml-2" />
              <span>إنشاء كورس جديد / New Course</span>
            </Button>
          </motion.div>

          {/* Stats Cards */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {statsCards.map((stat, i) => {
              const Icon = stat.icon
              const TrendIcon = stat.positive ? TrendingUp : TrendingDown
              return (
                <motion.div
                  key={stat.label}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.05, type: "spring", stiffness: 100 }}
                  className={cn(
                    "relative overflow-hidden rounded-2xl bg-white/[0.03] border p-5 hover:bg-white/[0.05] transition-all group cursor-default",
                    stat.border
                  )}
                >
                  <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-20"
                    style={{ backgroundColor: stat.color.replace('text-', 'text-') === 'text-emerald-400' ? '#34D399' : stat.color.replace('text-', '#') }}
                  />
                  <div className="relative">
                    <div className="flex items-start justify-between mb-3">
                      <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", stat.bg, stat.color)}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className={cn("flex items-center gap-1 text-xs font-medium", stat.positive ? "text-emerald-400" : "text-red-400")}>
                        <TrendIcon className="h-3 w-3" />
                        {stat.change}
                      </span>
                    </div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                    <p className="text-[10px] text-gray-600">{stat.labelEn}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Revenue Chart + Top Courses */}
          <div className="grid lg:grid-cols-5 gap-6">
            {/* Revenue Chart */}
            <motion.div variants={itemVariants} className="lg:col-span-3 rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 lg:p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bold text-lg">الإيرادات / Revenue</h3>
                  <p className="text-xs text-gray-500">آخر 6 أشهر / Last 6 months</p>
                </div>
                <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/20">
                  <TrendingUp className="h-3 w-3 ml-1" />
                  +18.5%
                </Badge>
              </div>

              {/* Bar Chart */}
              <div className="flex items-end justify-between gap-2 h-48">
                {chartData.map((value, i) => {
                  const height = (value / maxChartValue) * 100
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }}
                        className="w-full rounded-lg bg-gradient-to-t from-[#6C63FF] to-[#00D4FF] relative group/chart"
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/chart:opacity-100 transition-opacity bg-gray-900 text-white text-xs rounded-lg px-2 py-1 whitespace-nowrap">
                          ${value.toLocaleString()}
                        </div>
                      </motion.div>
                      <span className="text-[10px] text-gray-600 mt-1">{chartMonths[i]}</span>
                    </div>
                  )
                })}
              </div>

              {/* Legend */}
              <div className="flex items-center gap-4 mt-6 pt-4 border-t border-white/[0.06] text-xs text-gray-500">
                <div className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#6C63FF] to-[#00D4FF]" />
                  <span>الإيرادات الشهرية / Monthly Revenue</span>
                </div>
                <span className="font-mono text-white font-bold">$12,450</span>
              </div>
            </motion.div>

            {/* Top Performing Courses */}
            <motion.div variants={itemVariants} className="lg:col-span-2 rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 lg:p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-lg">أفضل الكورسات / Top Courses</h3>
                  <p className="text-xs text-gray-500">حسب الأداء / By performance</p>
                </div>
              </div>
              <div className="space-y-3">
                {topCourses.map((course, i) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.04] transition-all group"
                  >
                    {/* Rank */}
                    <div className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold",
                      i === 0 ? "bg-yellow-500/20 text-yellow-400" :
                      i === 1 ? "bg-gray-400/20 text-gray-300" :
                      i === 2 ? "bg-orange-500/20 text-orange-400" :
                      "bg-white/5 text-gray-500"
                    )}>
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{course.title}</p>
                      <p className="text-xs text-gray-500 truncate">{course.titleEn}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-600">★ {course.rating}</span>
                        <span className="text-xs text-gray-600">{course.students} طالب</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-[#6C63FF]">{course.revenue}</p>
                      <span className="text-xs text-emerald-400">{course.trend}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Recent Orders Table */}
          <motion.div variants={itemVariants} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 lg:p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-lg">الطلبات الأخيرة / Recent Orders</h3>
                <p className="text-xs text-gray-500">آخر 5 طلبات / Last 5 orders</p>
              </div>
              <Link
                href="/dashboard/instructor/analytics"
                className="text-sm text-[#6C63FF] hover:underline flex items-center gap-1"
              >
                <span>عرض الكل / View All</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500">رقم الطلب / Order ID</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500">الطالب / Student</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500 hidden md:table-cell">الكورس / Course</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500">المبلغ / Amount</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500 hidden sm:table-cell">التاريخ / Date</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500">الحالة / Status</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500"></th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order, i) => (
                    <motion.tr
                      key={order.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-all"
                    >
                      <td className="py-3 px-3 text-xs font-mono text-gray-400">{order.id}</td>
                      <td className="py-3 px-3 text-sm text-white">{order.student}</td>
                      <td className="py-3 px-3 text-sm text-gray-400 hidden md:table-cell">{order.course}</td>
                      <td className="py-3 px-3 text-sm font-medium text-white">{order.amount}</td>
                      <td className="py-3 px-3 text-sm text-gray-500 hidden sm:table-cell">{order.date}</td>
                      <td className="py-3 px-3">
                        <Badge className={cn(
                          "text-[10px] border",
                          statusStyles[order.status] || "bg-gray-500/15 text-gray-400 border-gray-500/20"
                        )}>
                          {order.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-3">
                        <button className="rounded-lg p-1.5 text-gray-600 hover:text-gray-300 hover:bg-white/5 transition">
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Quick Actions Footer */}
          <motion.div variants={itemVariants} className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: Upload, label: "رفع كورس جديد", labelEn: "Upload New Course", desc: "أضف محتوى تعليمي جديد", descEn: "Add new educational content", color: "text-[#6C63FF]", bg: "bg-[#6C63FF]/10" },
              { icon: MessageSquare, label: "رسائل الطلاب", labelEn: "Student Messages", desc: "3 رسائل غير مقروءة", descEn: "3 unread messages", color: "text-[#00D4FF]", bg: "bg-[#00D4FF]/10" },
              { icon: Settings, label: "إعدادات الكورسات", labelEn: "Course Settings", desc: "إدارة الكوبونات والتسعير", descEn: "Manage coupons & pricing", color: "text-emerald-400", bg: "bg-emerald-500/10" },
            ].map((action, i) => {
              const Icon = action.icon
              return (
                <motion.button
                  key={action.label}
                  whileHover={{ y: -2 }}
                  className="flex items-center gap-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.05] transition-all text-right"
                >
                  <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", action.bg, action.color)}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-white">{action.label}</p>
                    <p className="text-xs text-gray-500">{action.labelEn}</p>
                    <p className="text-xs text-gray-600 mt-0.5">{action.desc}</p>
                  </div>
                  <ChevronLeft className="h-4 w-4 text-gray-600 shrink-0" />
                </motion.button>
              )
            })}
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}
