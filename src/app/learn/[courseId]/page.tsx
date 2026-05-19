"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"
import {
  Play,
  CheckCircle2,
  Circle,
  Clock,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  MessageSquare,
  StickyNote,
  Plus,
  Trash2,
  Send,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Save,
  Volume2,
  Maximize2,
  SkipBack,
  SkipForward,
  Menu,
  X,
  Star,
  FileText,
} from "lucide-react"

const lessons = [
  { id: 1, title: "مقدمة في التداول", titleEn: "Introduction to Trading", duration: "12:30", completed: true },
  { id: 2, title: "أساسيات السوق", titleEn: "Market Basics", duration: "15:45", completed: true },
  { id: 3, title: "تحليل الشموع اليابانية", titleEn: "Candlestick Analysis", duration: "22:10", completed: false, current: true },
  { id: 4, title: "مستويات الدعم والمقاومة", titleEn: "Support & Resistance", duration: "18:20", completed: false },
  { id: 5, title: "المؤشرات الفنية", titleEn: "Technical Indicators", duration: "25:00", completed: false },
  { id: 6, title: "إدارة رأس المال", titleEn: "Risk Management", duration: "20:15", completed: false },
  { id: 7, title: "استراتيجيات التداول", titleEn: "Trading Strategies", duration: "30:00", completed: false },
  { id: 8, title: "التحليل الأساسي", titleEn: "Fundamental Analysis", duration: "16:40", completed: false },
]

const notesData = [
  { id: 1, textAr: "الدعم عند 1.2000 مهم جداً", textEn: "Support at 1.2000 is very important", time: "05:23" },
  { id: 2, textAr: "شمعة الابتلاع الصاعدة إشارة شراء", textEn: "Bullish engulfing is a buy signal", time: "10:15" },
  { id: 3, textAr: "وقف الخسارة أقل من 1.1950", textEn: "Stop loss below 1.1950", time: "14:40" },
]

const bookmarksData = [
  { id: 1, titleAr: "شرح نظرية داو", titleEn: "Dow Theory Explanation", time: "08:30" },
  { id: 2, titleAr: "نماذج الانعكاس", titleEn: "Reversal Patterns", time: "16:45" },
]

const aiMessages = [
  { role: "ai", textAr: "مرحباً! كيف يمكنني مساعدتك في الدرس؟", textEn: "Hi! How can I help you with this lesson?" },
  { role: "user", textAr: "اشرح لي مفهوم الدعم والمقاومة", textEn: "Explain support and resistance to me" },
  { role: "ai", textAr: "الدعم هو مستوى سعري يتوقف عنده الهبوط ويرتد السعر لأعلى. المقاومة هي مستوى سعري يتوقف عنده الصعود ويهبط السعر. يمكنك رسمها على الشارت باستخدام القمم والقيعان السابقة.", textEn: "Support is a price level where downtrend stops and price bounces up. Resistance is where uptrend stops and price falls. You can draw them using previous highs and lows." },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
}

export default function CourseLearningPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState<"notes" | "bookmarks" | "ai">("notes")
  const [speed, setSpeed] = useState(1)
  const [noteText, setNoteText] = useState("")
  const [notes, setNotes] = useState(notesData)
  const [chatInput, setChatInput] = useState("")
  const [chatMessages, setChatMessages] = useState(aiMessages)
  const [saving, setSaving] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(35)
  const [showMobileSidebar, setShowMobileSidebar] = useState(false)

  const speeds = [0.5, 1, 1.5, 2]
  const totalLessons = lessons.length
  const completedCount = lessons.filter((l) => l.completed).length
  const courseProgress = Math.round((completedCount / totalLessons) * 100)

  const handleAddNote = () => {
    if (!noteText.trim()) return
    setNotes([...notes, { id: Date.now(), textAr: noteText, textEn: noteText, time: "00:00" }])
    setNoteText("")
    setSaving(true)
    setTimeout(() => setSaving(false), 1500)
  }

  const handleDeleteNote = (id: number) => {
    setNotes(notes.filter((n) => n.id !== id))
    setSaving(true)
    setTimeout(() => setSaving(false), 1500)
  }

  const handleSendMessage = () => {
    if (!chatInput.trim()) return
    setChatMessages([...chatMessages, { role: "user", textAr: chatInput, textEn: chatInput }])
    setChatInput("")
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          role: "ai",
          textAr: "شكراً لسؤالك! سأقوم بتحليل الموضوع وإعطائك شرحاً مفصلاً قريباً.",
          textEn: "Thanks for your question! I'll analyze this and give you a detailed explanation shortly.",
        },
      ])
    }, 1200)
  }

  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      {/* Top Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-gray-800">
        <motion.div
          className="h-full bg-gradient-to-r from-[#6C63FF] via-[#8B5CF6] to-[#00D4FF]"
          initial={{ width: 0 }}
          animate={{ width: `${courseProgress}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>

      {/* Auto Save Indicator */}
      <AnimatePresence>
        {saving && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50 flex items-center gap-2 rounded-full bg-[#6C63FF]/20 px-4 py-2 text-sm text-[#6C63FF] backdrop-blur-xl border border-[#6C63FF]/30"
          >
            <Save className="h-4 w-4" />
            <span>جاري الحفظ / Saving...</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex h-screen pt-1">
        {/* Mobile Sidebar Toggle */}
        <button
          onClick={() => setShowMobileSidebar(!showMobileSidebar)}
          className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#6C63FF] shadow-lg shadow-[#6C63FF]/30 lg:hidden"
        >
          {showMobileSidebar ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Main Content */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Video Player Area */}
          <motion.div
            variants={itemVariants}
            className="relative aspect-video w-full bg-black lg:aspect-[21/9]"
          >
            {/* Gradient Placeholder */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF]/20 via-[#8B5CF6]/10 to-[#00D4FF]/5">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM2QzYzRkYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE4YzEuNjU3IDAgMy0xLjM0MyAzLTNzLTEuMzQzLTMtMy0zLTMgMS4zNDMtMyAzIDEuMzQzIDMgMyAzem0wIDM2YzEuNjU3IDAgMy0xLjM0MyAzLTNzLTEuMzQzLTMtMy0zLTMgMS4zNDMtMyAzIDEuMzQzIDMgMyAzeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
            </div>

            {/* Player Controls Overlay */}
            <div className="absolute inset-0 flex flex-col justify-between p-4">
              {/* Top Controls */}
              <div className="flex items-center justify-between">
                <Badge className="bg-black/60 backdrop-blur-md text-white border-0 text-xs px-3 py-1">
                  <Clock className="h-3 w-3 ml-1" />
                  {lessons.find((l) => l.current)?.duration}
                </Badge>
                <div className="flex items-center gap-2">
                  <button className="rounded-full bg-black/40 p-2 backdrop-blur-md hover:bg-white/20 transition">
                    <Volume2 className="h-4 w-4" />
                  </button>
                  <button className="rounded-full bg-black/40 p-2 backdrop-blur-md hover:bg-white/20 transition">
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Center Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-[#6C63FF]/80 backdrop-blur-xl shadow-2xl shadow-[#6C63FF]/40 transition hover:bg-[#6C63FF]"
                >
                  <Play className="h-7 w-7 ml-1" fill="white" />
                </motion.button>
              </div>

              {/* Bottom Controls */}
              <div className="space-y-2">
                {/* Progress Bar (video) */}
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400 font-mono">05:23 / 22:10</span>
                  <div className="flex-1 h-1 bg-gray-700/60 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] rounded-full"
                      initial={{ width: "0%" }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                {/* Control Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button className="rounded-full bg-black/40 p-1.5 backdrop-blur-md hover:bg-white/20 transition">
                      <SkipBack className="h-4 w-4" fill="white" />
                    </button>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="rounded-full bg-white/10 p-2 backdrop-blur-md hover:bg-white/20 transition"
                    >
                      {isPlaying ? (
                        <div className="flex gap-1 px-1">
                          <div className="w-1 h-4 bg-white rounded" />
                          <div className="w-1 h-4 bg-white rounded" />
                        </div>
                      ) : (
                        <Play className="h-4 w-4 ml-0.5" fill="white" />
                      )}
                    </motion.button>
                    <button className="rounded-full bg-black/40 p-1.5 backdrop-blur-md hover:bg-white/20 transition">
                      <SkipForward className="h-4 w-4" fill="white" />
                    </button>
                    {/* Speed Controls */}
                    <div className="flex items-center gap-1 mr-3">
                      {speeds.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSpeed(s)}
                          className={cn(
                            "rounded-md px-2 py-0.5 text-xs font-medium transition-all",
                            speed === s
                              ? "bg-[#6C63FF] text-white shadow-md shadow-[#6C63FF]/30"
                              : "bg-black/40 text-gray-300 hover:bg-white/20 backdrop-blur-md"
                          )}
                        >
                          {s}x
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Lesson Info + Tabs */}
          <motion.div
            variants={containerVariants}
            className="flex-1 overflow-y-auto px-4 py-4 lg:px-8"
          >
            {/* Title and Completion */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Badge className="bg-[#6C63FF]/20 text-[#6C63FF] border-[#6C63FF]/30 text-xs">
                    الدرس {lessons.findIndex((l) => l.current) + 1} / {totalLessons}
                  </Badge>
                  <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-xs">
                    {lessons.find((l) => l.current)?.titleEn}
                  </Badge>
                </div>
                <h1 className="text-xl lg:text-2xl font-bold text-white">
                  {lessons.find((l) => l.current)?.title}
                </h1>
                <p className="text-gray-400 text-sm mt-1">
                  في هذا الدرس سنتعلم كيفية قراءة الشموع اليابانية وفهم أنماطها المختلفة للتداول.
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  In this lesson we will learn how to read candlesticks and understand their patterns for trading.
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 px-5 py-2.5 text-sm font-medium text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 transition-all shrink-0"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>تم بعون الله / Complete</span>
              </motion.button>
            </motion.div>

            {/* Tabs */}
            <motion.div variants={itemVariants} className="mb-4">
              <div className="flex gap-1 border-b border-gray-800">
                {[
                  { id: "notes" as const, label: "الملاحظات", labelEn: "Notes", icon: StickyNote },
                  { id: "bookmarks" as const, label: "الإشارات", labelEn: "Bookmarks", icon: Bookmark },
                  { id: "ai" as const, label: "المساعد الذكي", labelEn: "AI Assistant", icon: Sparkles },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all relative",
                      activeTab === tab.id ? "text-[#6C63FF]" : "text-gray-500 hover:text-gray-300"
                    )}
                  >
                    <tab.icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.labelEn}</span>
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="tab-underline"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#6C63FF]"
                      />
                    )}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Tab Content */}
            <motion.div variants={itemVariants} className="pb-8">
              <AnimatePresence mode="wait">
                {/* Notes Tab */}
                {activeTab === "notes" && (
                  <motion.div
                    key="notes"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-3"
                  >
                    {/* Add Note */}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        placeholder="أضف ملاحظة... / Add a note..."
                        className="flex-1 rounded-xl bg-white/5 border border-gray-700/50 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-[#6C63FF]/50 focus:bg-white/[0.07] transition-all"
                        onKeyDown={(e) => e.key === "Enter" && handleAddNote()}
                      />
                      <Button
                        onClick={handleAddNote}
                        className="rounded-xl bg-[#6C63FF] hover:bg-[#5A52E0] text-white border-0 px-4"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Notes List */}
                    {notes.map((note) => (
                      <motion.div
                        key={note.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="group flex items-start gap-3 rounded-xl bg-white/[0.04] border border-white/[0.06] p-3 hover:bg-white/[0.07] transition-all"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-white">{note.textAr}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{note.textEn}</p>
                          <span className="text-xs text-[#6C63FF] font-mono mt-1 inline-block">{note.time}</span>
                        </div>
                        <button
                          onClick={() => handleDeleteNote(note.id)}
                          className="shrink-0 rounded-lg p-1.5 text-gray-500 opacity-0 group-hover:opacity-100 hover:text-red-400 hover:bg-red-500/10 transition-all"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </motion.div>
                    ))}
                    {notes.length === 0 && (
                      <p className="text-center text-gray-500 py-8 text-sm">
                        لا توجد ملاحظات بعد / No notes yet
                      </p>
                    )}
                  </motion.div>
                )}

                {/* Bookmarks Tab */}
                {activeTab === "bookmarks" && (
                  <motion.div
                    key="bookmarks"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-3"
                  >
                    {bookmarksData.map((bm) => (
                      <motion.div
                        key={bm.id}
                        whileHover={{ scale: 1.005 }}
                        className="flex items-center gap-3 rounded-xl bg-white/[0.04] border border-white/[0.06] p-3 cursor-pointer hover:bg-white/[0.07] transition-all"
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6C63FF]/15 text-[#6C63FF]">
                          <Bookmark className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-white">{bm.titleAr}</p>
                          <p className="text-xs text-gray-500">{bm.titleEn}</p>
                        </div>
                        <span className="text-xs text-[#6C63FF] font-mono">{bm.time}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                )}

                {/* AI Assistant Tab */}
                {activeTab === "ai" && (
                  <motion.div
                    key="ai"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col"
                  >
                    {/* Messages */}
                    <div className="space-y-3 mb-4 max-h-80 overflow-y-auto">
                      {chatMessages.map((msg, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className={cn(
                            "flex gap-3",
                            msg.role === "user" ? "justify-end" : "justify-start"
                          )}
                        >
                          {msg.role === "ai" && (
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#6C63FF] to-[#8B5CF6]">
                              <Sparkles className="h-4 w-4 text-white" />
                            </div>
                          )}
                          <div
                            className={cn(
                              "max-w-[85%] rounded-2xl px-4 py-2.5",
                              msg.role === "user"
                                ? "bg-[#6C63FF] text-white rounded-br-md"
                                : "bg-white/[0.06] border border-white/[0.08] text-gray-200 rounded-bl-md"
                            )}
                          >
                            <p className="text-sm">{msg.textAr}</p>
                            <p className="text-xs text-gray-500 mt-1">{msg.textEn}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Chat Input */}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder="اسأل المساعد الذكي... / Ask AI assistant..."
                        className="flex-1 rounded-xl bg-white/5 border border-gray-700/50 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-[#6C63FF]/50 focus:bg-white/[0.07] transition-all"
                        onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                      />
                      <Button
                        onClick={handleSendMessage}
                        className="rounded-xl bg-gradient-to-r from-[#6C63FF] to-[#8B5CF6] hover:from-[#5A52E0] hover:to-[#7A4CE6] text-white border-0 px-4"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>

        {/* Sidebar - Desktop */}
        <aside
          className={cn(
            "hidden lg:flex flex-col w-80 shrink-0 border-l border-white/[0.06] bg-[#0F172A]/80 backdrop-blur-xl transition-all duration-300",
            sidebarOpen ? "lg:flex" : "lg:hidden"
          )}
        >
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#6C63FF]" />
              <span>محتوى الدورة / Course Content</span>
            </h3>
            <button
              onClick={() => setSidebarOpen(false)}
              className="rounded-lg p-1 hover:bg-white/10 transition"
            >
              <ChevronRight className="h-4 w-4 text-gray-400" />
            </button>
          </div>

          {/* Progress Summary */}
          <div className="px-4 py-3 border-b border-white/[0.06]">
            <div className="flex justify-between text-xs text-gray-400 mb-1.5">
              <span>{completedCount}/{totalLessons} دروس / Lessons</span>
              <span>{courseProgress}%</span>
            </div>
            <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${courseProgress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </div>

          {/* Lesson List */}
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            {lessons.map((lesson, index) => (
              <motion.button
                key={lesson.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 text-right transition-all hover:bg-white/[0.04] border-b border-white/[0.03]",
                  lesson.current && "bg-[#6C63FF]/10 border-r-2 border-r-[#6C63FF]"
                )}
              >
                {/* Status Icon */}
                <div className="shrink-0">
                  {lesson.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  ) : lesson.current ? (
                    <div className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#6C63FF]">
                      <div className="h-2 w-2 rounded-full bg-[#6C63FF]" />
                    </div>
                  ) : (
                    <Circle className="h-5 w-5 text-gray-600" />
                  )}
                </div>

                {/* Lesson Info */}
                <div className="flex-1 min-w-0 text-right">
                  <p
                    className={cn(
                      "text-sm truncate",
                      lesson.current ? "text-white font-medium" : "text-gray-400"
                    )}
                  >
                    {lesson.title}
                  </p>
                  <p className="text-xs text-gray-600 truncate">{lesson.titleEn}</p>
                </div>

                {/* Duration */}
                <span className="shrink-0 text-xs text-gray-500 font-mono flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {lesson.duration}
                </span>
              </motion.button>
            ))}
          </div>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-white/[0.06]">
            <Link
              href="/dashboard"
              className="flex items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/[0.08] px-4 py-2.5 text-sm text-gray-300 hover:bg-white/10 hover:text-white transition-all"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>العودة للوحة التحكم / Back to Dashboard</span>
            </Link>
          </div>
        </aside>

        {/* Collapsed Sidebar Toggle */}
        {!sidebarOpen && (
          <button
            onClick={() => setSidebarOpen(true)}
            className="hidden lg:flex fixed left-4 top-1/2 -translate-y-1/2 z-40 h-10 w-10 items-center justify-center rounded-full bg-[#1E293B] border border-white/[0.08] shadow-xl hover:bg-[#2D3A4F] transition-all"
          >
            <ChevronLeft className="h-4 w-4 text-gray-400" />
          </button>
        )}
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {showMobileSidebar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={() => setShowMobileSidebar(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-80 bg-[#0F172A] border-l border-white/[0.06] overflow-y-auto"
            >
              {/* Mobile Sidebar Content */}
              <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
                <h3 className="font-bold text-sm">محتوى الدورة / Course Content</h3>
                <button
                  onClick={() => setShowMobileSidebar(false)}
                  className="rounded-lg p-1 hover:bg-white/10 transition"
                >
                  <X className="h-5 w-5 text-gray-400" />
                </button>
              </div>

              <div className="px-4 py-3 border-b border-white/[0.06]">
                <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                  <span>{completedCount}/{totalLessons} دروس</span>
                  <span>{courseProgress}%</span>
                </div>
                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] rounded-full" style={{ width: `${courseProgress}%` }} />
                </div>
              </div>

              {lessons.map((lesson) => (
                <button
                  key={lesson.id}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 text-right transition-all",
                    lesson.current && "bg-[#6C63FF]/10 border-r-2 border-r-[#6C63FF]"
                  )}
                >
                  <div className="shrink-0">
                    {lesson.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    ) : lesson.current ? (
                      <div className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#6C63FF]">
                        <div className="h-2 w-2 rounded-full bg-[#6C63FF]" />
                      </div>
                    ) : (
                      <Circle className="h-5 w-5 text-gray-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0 text-right">
                    <p className={cn("text-sm truncate", lesson.current ? "text-white font-medium" : "text-gray-400")}>
                      {lesson.title}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-gray-500 font-mono">{lesson.duration}</span>
                </button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
