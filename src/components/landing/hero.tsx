"use client"

import { useState } from "react"
import { motion, type Variants } from "framer-motion"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Search, Star, Users, BookOpen, PlayCircle, Award, Globe } from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

const floatingCards = [
  {
    title: "تطوير الويب",
    subtitle: "Web Development",
    students: "12.5K",
    rating: 4.8,
    gradient: "from-[#6C63FF] to-[#8B5CF6]",
    x: "30%",
    y: "15%",
    delay: 0.8,
  },
  {
    title: "الذكاء الاصطناعي",
    subtitle: "AI & Machine Learning",
    students: "8.3K",
    rating: 4.9,
    gradient: "from-[#00D4FF] to-[#6C63FF]",
    x: "70%",
    y: "55%",
    delay: 1.0,
  },
  {
    title: "التصميم الإبداعي",
    subtitle: "Creative Design",
    students: "6.7K",
    rating: 4.7,
    gradient: "from-[#8B5CF6] to-[#FF6B9D]",
    x: "5%",
    y: "50%",
    delay: 1.2,
  },
]

const stats = [
  { icon: BookOpen, value: "500+", label: "دورة تعليمية", labelEn: "Courses" },
  { icon: Users, value: "50K+", label: "طالب وطالبة", labelEn: "Students" },
  { icon: Award, value: "200+", label: "مدرب معتمد", labelEn: "Instructors" },
  { icon: Globe, value: "120+", label: "دولة", labelEn: "Countries" },
]

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] animate-gradient bg-[length:400%_400%]" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMCAwaDQwdjQwSDB6IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTAgMjBoNDBNMjAgMHY0MCIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBzdHJva2Utd2lkdGg9IjEiLz48L3N2Zz4=')] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

      <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-[#6C63FF]/20 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-[#00D4FF]/10 rounded-full blur-[150px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#8B5CF6]/10 rounded-full blur-[100px]" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-4 relative z-10"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div variants={itemVariants}>
            <Badge variant="outline" className="mb-6 px-4 py-2 text-sm">
              <Sparkles className="w-4 h-4 ml-2 text-accent" />
              منصة تعليمية رقمية &bull; Digital Learning Platform
            </Badge>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 font-display"
          >
            <span className="gradient-text">تعلم بدون حدود</span>
            <br />
            <span className="text-slate-400 text-3xl md:text-4xl lg:text-5xl">
              Learn Without Limits
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            اكتشف آلاف الكورسات في مختلف المجالات مع أفضل المدربين المعتمدين.
            تعلم في أي وقت ومن أي مكان. انضم إلى أكثر من ٥٠ ألف متعلم حول العالم.
          </motion.p>

          <motion.div variants={itemVariants} className="max-w-2xl mx-auto mb-10">
            <div className="glass rounded-2xl p-1.5 flex items-center">
              <div className="flex-1 flex items-center px-4">
                <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث عن كورس أو مجال... Search courses..."
                  className="w-full bg-transparent text-white placeholder:text-slate-500 text-lg outline-none py-3"
                />
              </div>
              <Button variant="primary" size="md" className="shrink-0">
                <Sparkles className="w-4 h-4 ml-2" />
                بحث &bull; Search
              </Button>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-4 mb-16"
          >
            <Link href="/courses">
              <Button variant="primary" size="lg" className="text-lg px-10">
                ابدأ التعلم مجاناً
                <PlayCircle className="w-5 h-5 mr-2" />
              </Button>
            </Link>
            <Link href="/courses">
              <Button variant="outline" size="lg" className="text-lg px-10">
                تصفح الكورسات
                <Sparkles className="w-5 h-5 mr-2" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-3xl mx-auto"
          >
            {stats.map((stat, i) => {
              const Icon = stat.icon
              return (
                <div key={i} className="glass rounded-2xl p-4 md:p-6 text-center">
                  <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-slate-400">
                    {stat.label}
                    <span className="hidden md:inline"> &bull; {stat.labelEn}</span>
                  </div>
                </div>
              )
            })}
          </motion.div>
        </div>

        {floatingCards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? 80 : -80, y: 40 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{
              duration: 0.8,
              delay: card.delay,
              type: "spring",
              stiffness: 60,
              damping: 15,
            }}
            className="hidden xl:block absolute glass rounded-2xl p-4 w-56"
            style={{
              [i === 1 ? "left" : "right"]: i === 1 ? "4%" : "4%",
              top: card.y,
            }}
          >
            <div
              className={cn(
                "w-full h-20 rounded-xl mb-3 bg-gradient-to-br",
                card.gradient,
              )}
            />
            <h4 className="font-semibold text-white text-sm mb-0.5">{card.title}</h4>
            <p className="text-xs text-slate-400 mb-2">{card.subtitle}</p>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 flex items-center gap-1">
                <Users className="w-3 h-3" />
                {card.students}
              </span>
              <span className="text-yellow-400 flex items-center gap-1">
                <Star className="w-3 h-3 fill-current" />
                {card.rating}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
