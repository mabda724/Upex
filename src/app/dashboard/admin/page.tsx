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
  Users,
  BookOpen,
  DollarSign,
  BarChart3,
  Settings,
  LogOut,
  TrendingUp,
  TrendingDown,
  Star,
  Activity,
  CheckCircle,
  XCircle,
  Clock,
  MoreHorizontal,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Bell,
  User,
  Plus,
  FileText,
  Shield,
  AlertTriangle,
  Eye,
  ArrowRight,
} from "lucide-react"

const sidebarLinks = [
  { icon: LayoutDashboard, label: "لوحة التحكم", labelEn: "Overview", href: "/dashboard/admin", active: true },
  { icon: Users, label: "المستخدمون", labelEn: "Users", href: "/dashboard/admin/users", active: false },
  { icon: BookOpen, label: "الكورسات", labelEn: "Courses", href: "/dashboard/admin/courses", active: false },
  { icon: DollarSign, label: "المدفوعات", labelEn: "Payments", href: "/dashboard/admin/payments", active: false },
  { icon: BarChart3, label: "التقارير", labelEn: "Reports", href: "/dashboard/admin/reports", active: false },
  { icon: Settings, label: "الإعدادات", labelEn: "Settings", href: "/dashboard/admin/settings", active: false },
]

const statCards = [
  { icon: Users, label: "إجمالي المستخدمين", labelEn: "Total Users", value: "24,856", change: "+12.5%", positive: true, color: "text-[#6C63FF]", bg: "bg-[#6C63FF]/10", border: "border-[#6C63FF]/20" },
  { icon: BookOpen, label: "إجمالي الكورسات", labelEn: "Total Courses", value: "1,423", change: "+8.2%", positive: true, color: "text-[#00D4FF]", bg: "bg-[#00D4FF]/10", border: "border-[#00D4FF]/20" },
  { icon: DollarSign, label: "إجمالي الإيرادات", labelEn: "Total Revenue", value: "$284,500", change: "+23.7%", positive: true, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  { icon: User, label: "الطلاب النشطون", labelEn: "Active Students", value: "18,342", change: "+15.3%", positive: true, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
  { icon: Clock, label: "مراجعات معلقة", labelEn: "Pending Reviews", value: "38", change: "-5.2%", positive: false, color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/20" },
  { icon: Star, label: "تقييم المنصة", labelEn: "Platform Rating", value: "4.8", change: "+0.1", positive: true, color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20" },
]

const revenueChartData = [18500, 22400, 19800, 26700, 31200, 35800]
const userGrowthData = [15200, 16400, 17800, 19100, 20500, 21800]
const chartMonths = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو"]

const recentActivity = [
  { user: "أحمد محمد", action: "اشتراك في كورس", actionEn: "Enrolled in course", course: "التداول للمبتدئين", date: "2025-05-18", status: "completed", statusAr: "مكتمل" },
  { user: "سارة علي", action: "إكمال تقييم", actionEn: "Completed review", course: "تحليل الأسواق المالية", date: "2025-05-18", status: "completed", statusAr: "مكتمل" },
  { user: "خالد عمر", action: "رفع واجب", actionEn: "Submitted assignment", course: "إدارة المحافظ", date: "2025-05-17", status: "pending", statusAr: "قيد الانتظار" },
  { user: "نورة أحمد", action: "دفع رسوم", actionEn: "Payment made", course: "التداول المتقدم", date: "2025-05-17", status: "completed", statusAr: "مكتمل" },
  { user: "فهد العنزي", action: "محاولة اختبار", actionEn: "Test attempt", course: "التحليل الكمي", date: "2025-05-16", status: "failed", statusAr: "فشل" },
  { user: "لمى خالد", action: "تقديم شكوى", actionEn: "Filed complaint", course: "أسواق العملات الرقمية", date: "2025-05-16", status: "pending", statusAr: "قيد الانتظار" },
]

const mockUsers = [
  { name: "د. أحمد علي", email: "ahmed.ali@upex.com", role: "instructor", roleAr: "مدرب", status: "active", statusAr: "نشط", joined: "2024-03-12", avatar: "أ" },
  { name: "سارة محمد", email: "sara.mohamed@upex.com", role: "student", roleAr: "طالب", status: "active", statusAr: "نشط", joined: "2024-06-25", avatar: "س" },
  { name: "خالد العنزي", email: "khaled@upex.com", role: "admin", roleAr: "مدير", status: "active", statusAr: "نشط", joined: "2023-11-01", avatar: "خ" },
  { name: "نورة أحمد", email: "noura@upex.com", role: "instructor", roleAr: "مدرب", status: "suspended", statusAr: "موقوف", joined: "2024-09-18", avatar: "ن" },
  { name: "فهد العتيبي", email: "fahad@upex.com", role: "student", roleAr: "طالب", status: "active", statusAr: "نشط", joined: "2025-01-07", avatar: "ف" },
]

const courseModeration = [
  { title: "التداول المتقدم", titleEn: "Advanced Trading", instructor: "د. أحمد علي", status: "pending", price: "$199", enrollments: 0 },
  { title: "التحليل الكمي للأسواق", titleEn: "Quantitative Market Analysis", instructor: "نورة أحمد", status: "pending", price: "$249", enrollments: 0 },
  { title: "أسواق العملات الرقمية", titleEn: "Cryptocurrency Markets", instructor: "سارة محمد", status: "approved", price: "$179", enrollments: 342 },
  { title: "إدارة المحافظ الاستثمارية", titleEn: "Portfolio Management", instructor: "د. أحمد علي", status: "approved", price: "$149", enrollments: 215 },
  { title: "التحليل النفسي للتداول", titleEn: "Trading Psychology", instructor: "نورة أحمد", status: "rejected", price: "$129", enrollments: 0 },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
}

const roleStyles: Record<string, string> = {
  admin: "bg-[#6C63FF]/15 text-[#6C63FF] border-[#6C63FF]/20",
  student: "bg-[#00D4FF]/15 text-[#00D4FF] border-[#00D4FF]/20",
  instructor: "bg-purple-500/15 text-purple-400 border-purple-500/20",
}

const statusUserStyles: Record<string, string> = {
  active: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  suspended: "bg-red-500/15 text-red-400 border-red-500/20",
}

const statusCourseStyles: Record<string, string> = {
  pending: "bg-yellow-500/15 text-yellow-400 border-yellow-500/20",
  approved: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  rejected: "bg-red-500/15 text-red-400 border-red-500/20",
}

const activityStatusStyles: Record<string, string> = {
  completed: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  pending: "bg-yellow-500/15 text-yellow-400 border-yellow-500/20",
  failed: "bg-red-500/15 text-red-400 border-red-500/20",
}

export default function AdminDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  const maxRevenue = Math.max(...revenueChartData)
  const maxUsers = Math.max(...userGrowthData)

  return (
    <div className="min-h-screen bg-[#0F172A] text-white flex">
      <button
        onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
        className="fixed top-4 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E293B] border border-white/[0.08] lg:hidden"
      >
        {mobileSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <aside
        className={cn(
          "fixed lg:relative z-40 h-screen bg-[#0F172A]/95 backdrop-blur-xl border-l border-white/[0.06] flex flex-col transition-all duration-300",
          sidebarCollapsed ? "w-[72px]" : "w-64",
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
        dir="ltr"
      >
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
                <p className="text-[10px] text-gray-500">لوحة الإدارة / Admin Panel</p>
              </div>
            </div>
          )}
        </div>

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

        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="hidden lg:flex absolute -left-3 top-20 h-6 w-6 items-center justify-center rounded-full bg-[#1E293B] border border-white/[0.08] text-gray-400 hover:text-white transition-all"
        >
          {sidebarCollapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />}
        </button>
      </aside>

      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setMobileSidebarOpen(false)} />
      )}

      <main className="flex-1 overflow-y-auto min-h-screen">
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
              <button className="hidden md:flex items-center gap-2 rounded-xl bg-white/5 border border-white/[0.08] px-3 py-2 text-xs text-gray-400 hover:bg-white/10 transition">
                <Filter className="h-3.5 w-3.5" />
                <span>تصفية / Filter</span>
              </button>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative rounded-xl bg-white/5 border border-white/[0.08] p-2 hover:bg-white/10 transition">
                <Bell className="h-4 w-4 text-gray-400" />
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  6
                </span>
              </button>
              <div className="flex items-center gap-2">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium">إدارة المنصة / Admin</p>
                  <p className="text-xs text-gray-500">مدير النظام / Administrator</p>
                </div>
                <Avatar name="Admin" size="sm" className="ring-2 ring-[#6C63FF]/30" />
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
          {/* Header */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold">لوحة الإدارة / Admin Dashboard</h1>
              <p className="text-gray-500 text-sm mt-1">مرحباً بعودتك! إليك نظرة عامة على المنصة / Welcome back! Here&apos;s your platform overview</p>
            </div>
            <div className="flex items-center gap-3">
              <Button className="rounded-xl bg-gradient-to-r from-[#6C63FF] to-[#8B5CF6] hover:from-[#5A52E0] hover:to-[#7A4CE6] text-white border-0 shadow-lg shadow-[#6C63FF]/25 px-6">
                <Plus className="h-4 w-4 ml-2" />
                <span>إنشاء مستخدم / New User</span>
              </Button>
            </div>
          </motion.div>

          {/* Overview Stats */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {statCards.map((stat, i) => {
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

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Monthly Revenue Chart */}
            <motion.div variants={itemVariants} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 lg:p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bold text-lg">الإيرادات الشهرية / Monthly Revenue</h3>
                  <p className="text-xs text-gray-500">آخر 6 أشهر / Last 6 months</p>
                </div>
                <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/20">
                  <TrendingUp className="h-3 w-3 ml-1" />
                  +18.5%
                </Badge>
              </div>
              <div className="flex items-end justify-between gap-2 h-52">
                {revenueChartData.map((value, i) => {
                  const height = (value / maxRevenue) * 100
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
              <div className="flex items-center gap-4 mt-6 pt-4 border-t border-white/[0.06] text-xs text-gray-500">
                <div className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#6C63FF] to-[#00D4FF]" />
                  <span>الإيرادات الشهرية / Monthly Revenue</span>
                </div>
                <span className="font-mono text-white font-bold">$35,800</span>
              </div>
            </motion.div>

            {/* User Growth Chart */}
            <motion.div variants={itemVariants} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 lg:p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bold text-lg">نمو المستخدمين / User Growth</h3>
                  <p className="text-xs text-gray-500">آخر 6 أشهر / Last 6 months</p>
                </div>
                <Badge className="bg-[#6C63FF]/15 text-[#6C63FF] border-[#6C63FF]/20">
                  <TrendingUp className="h-3 w-3 ml-1" />
                  +15.3%
                </Badge>
              </div>
              <div className="flex items-end justify-between gap-2 h-52">
                {userGrowthData.map((value, i) => {
                  const height = (value / maxUsers) * 100
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }}
                        className="w-full rounded-lg bg-gradient-to-t from-[#8B5CF6] to-[#6C63FF] relative group/chart"
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/chart:opacity-100 transition-opacity bg-gray-900 text-white text-xs rounded-lg px-2 py-1 whitespace-nowrap">
                          {value.toLocaleString()}
                        </div>
                      </motion.div>
                      <span className="text-[10px] text-gray-600 mt-1">{chartMonths[i]}</span>
                    </div>
                  )
                })}
              </div>
              <div className="flex items-center gap-4 mt-6 pt-4 border-t border-white/[0.06] text-xs text-gray-500">
                <div className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#6C63FF]" />
                  <span>المستخدمون الجدد / New Users</span>
                </div>
                <span className="font-mono text-white font-bold">21,800</span>
              </div>
            </motion.div>
          </div>

          {/* Recent Activity */}
          <motion.div variants={itemVariants} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 lg:p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-lg">آخر النشاطات / Recent Activity</h3>
                <p className="text-xs text-gray-500">أحدث 6 نشاطات على المنصة / Latest 6 platform activities</p>
              </div>
              <Link href="/dashboard/admin/reports" className="text-sm text-[#6C63FF] hover:underline flex items-center gap-1">
                <span>عرض الكل / View All</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500">المستخدم / User</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500">الإجراء / Action</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500 hidden md:table-cell">الكورس / Course</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500 hidden sm:table-cell">التاريخ / Date</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500">الحالة / Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentActivity.map((item, i) => (
                    <motion.tr
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-all"
                    >
                      <td className="py-3 px-3 text-sm text-white">{item.user}</td>
                      <td className="py-3 px-3 text-sm text-gray-400">{item.action}</td>
                      <td className="py-3 px-3 text-sm text-gray-500 hidden md:table-cell">{item.course}</td>
                      <td className="py-3 px-3 text-sm text-gray-500 hidden sm:table-cell">{item.date}</td>
                      <td className="py-3 px-3">
                        <Badge className={cn("text-[10px] border", activityStatusStyles[item.status])}>
                          {item.status === "completed" && <CheckCircle className="h-3 w-3 ml-1" />}
                          {item.status === "pending" && <Clock className="h-3 w-3 ml-1" />}
                          {item.status === "failed" && <XCircle className="h-3 w-3 ml-1" />}
                          {item.statusAr}
                        </Badge>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-lg">إجراءات سريعة / Quick Actions</h3>
                <p className="text-xs text-gray-500">مهام الإدارة اليومية / Daily admin tasks</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { icon: Eye, label: "مراجعة كورس", labelEn: "Review Course", desc: "5 كورسات بانتظار المراجعة", descEn: "5 courses pending review", color: "text-[#6C63FF]", bg: "bg-[#6C63FF]/10" },
                { icon: User, label: "إنشاء مستخدم", labelEn: "Create User", desc: "إضافة مستخدم جديد للمنصة", descEn: "Add new platform user", color: "text-[#00D4FF]", bg: "bg-[#00D4FF]/10" },
                { icon: FileText, label: "تقرير جديد", labelEn: "New Report", desc: "إنشاء تقرير أداء المنصة", descEn: "Generate platform report", color: "text-emerald-400", bg: "bg-emerald-500/10" },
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
            </div>
          </motion.div>

          {/* User Management */}
          <motion.div variants={itemVariants} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 lg:p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-lg">إدارة المستخدمين / User Management</h3>
                <p className="text-xs text-gray-500">أحدث المستخدمين المسجلين / Recently registered users</p>
              </div>
              <Link href="/dashboard/admin/users" className="text-sm text-[#6C63FF] hover:underline flex items-center gap-1">
                <span>عرض الكل / View All</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500">المستخدم / User</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500 hidden md:table-cell">البريد / Email</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500">الدور / Role</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500">الحالة / Status</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500 hidden sm:table-cell">تاريخ الانضمام / Joined</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500"></th>
                  </tr>
                </thead>
                <tbody>
                  {mockUsers.map((user, i) => (
                    <motion.tr
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-all"
                    >
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-3">
                           <Avatar name={user.name} size="sm" className="ring-1 ring-white/[0.08]" />
                          <span className="text-sm text-white">{user.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-sm text-gray-400 hidden md:table-cell">{user.email}</td>
                      <td className="py-3 px-3">
                        <Badge className={cn("text-[10px] border", roleStyles[user.role])}>
                          {user.role === "admin" && <Shield className="h-3 w-3 ml-1" />}
                          {user.role === "student" && <User className="h-3 w-3 ml-1" />}
                          {user.role === "instructor" && <BookOpen className="h-3 w-3 ml-1" />}
                          {user.roleAr}
                        </Badge>
                      </td>
                      <td className="py-3 px-3">
                        <Badge className={cn("text-[10px] border", statusUserStyles[user.status])}>
                          {user.status === "active" && <CheckCircle className="h-3 w-3 ml-1" />}
                          {user.status === "suspended" && <XCircle className="h-3 w-3 ml-1" />}
                          {user.statusAr}
                        </Badge>
                      </td>
                      <td className="py-3 px-3 text-sm text-gray-500 hidden sm:table-cell">{user.joined}</td>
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

          {/* Course Moderation */}
          <motion.div variants={itemVariants} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 lg:p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-lg">مراجعة الكورسات / Course Moderation</h3>
                <p className="text-xs text-gray-500">الكورسات بانتظار المراجعة / Courses awaiting review</p>
              </div>
              <Link href="/dashboard/admin/courses" className="text-sm text-[#6C63FF] hover:underline flex items-center gap-1">
                <span>عرض الكل / View All</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500">الكورس / Course</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500 hidden md:table-cell">المدرب / Instructor</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500">الحالة / Status</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500 hidden sm:table-cell">السعر / Price</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500 hidden sm:table-cell">المسجلون / Enrollments</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-gray-500">الإجراء / Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {courseModeration.map((course, i) => (
                    <motion.tr
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-all"
                    >
                      <td className="py-3 px-3">
                        <div>
                          <p className="text-sm text-white">{course.title}</p>
                          <p className="text-xs text-gray-500">{course.titleEn}</p>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-sm text-gray-400 hidden md:table-cell">{course.instructor}</td>
                      <td className="py-3 px-3">
                        <Badge className={cn("text-[10px] border", statusCourseStyles[course.status])}>
                          {course.status === "pending" && <Clock className="h-3 w-3 ml-1" />}
                          {course.status === "approved" && <CheckCircle className="h-3 w-3 ml-1" />}
                          {course.status === "rejected" && <XCircle className="h-3 w-3 ml-1" />}
                          {course.status === "pending" ? "قيد المراجعة" : course.status === "approved" ? "مقبول" : "مرفوض"}
                        </Badge>
                      </td>
                      <td className="py-3 px-3 text-sm text-white font-medium hidden sm:table-cell">{course.price}</td>
                      <td className="py-3 px-3 text-sm text-gray-400 hidden sm:table-cell">{course.enrollments}</td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2">
                          {course.status === "pending" && (
                            <>
                              <button className="rounded-lg p-1.5 text-emerald-400 hover:bg-emerald-500/10 transition" title="موافقة / Approve">
                                <CheckCircle className="h-4 w-4" />
                              </button>
                              <button className="rounded-lg p-1.5 text-red-400 hover:bg-red-500/10 transition" title="رفض / Reject">
                                <XCircle className="h-4 w-4" />
                              </button>
                            </>
                          )}
                          <button className="rounded-lg p-1.5 text-gray-600 hover:text-gray-300 hover:bg-white/5 transition">
                            <Eye className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}
