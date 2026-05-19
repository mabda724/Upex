"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import { cn } from "@/lib/utils"
import { BookOpen, Users, Award, Globe } from "lucide-react"

const statsData = [
  { icon: BookOpen, end: 500, suffix: "+", label: "دورة تعليمية", labelEn: "Courses", gradient: "from-[#6C63FF] to-[#8B5CF6]" },
  { icon: Users, end: 50, suffix: "K+", label: "طالب وطالبة", labelEn: "Students", gradient: "from-[#00D4FF] to-[#6C63FF]" },
  { icon: Award, end: 200, suffix: "+", label: "مدرب معتمد", labelEn: "Instructors", gradient: "from-[#8B5CF6] to-[#FF6B9D]" },
  { icon: Globe, end: 120, suffix: "+", label: "دولة", labelEn: "Countries", gradient: "from-[#22C55E] to-[#16A34A]" },
]

function AnimatedCounter({
  end,
  suffix = "",
  duration = 2000,
  hasStarted,
}: {
  end: number
  suffix?: string
  duration?: number
  hasStarted: boolean
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!hasStarted) return
    let start = 0
    const increment = end / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [hasStarted, end, duration])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#6C63FF]/10 via-[#8B5CF6]/10 to-[#00D4FF]/10" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">
            STATS • الإحصائيات
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4 font-display">
            <span className="gradient-text">أرقام تتحدث عن نفسها</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            منصة Upex بالأرقام - إنجازاتنا ونموذجنا التعليمي المتميز
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {statsData.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="glass rounded-2xl p-8 text-center group hover:shadow-card-hover transition-all duration-300">
                  <div
                    className={cn(
                      "w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5",
                      "bg-gradient-to-br shadow-lg",
                      stat.gradient,
                    )}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <div className="text-4xl md:text-5xl font-bold text-white mb-2 tabular-nums">
                    <AnimatedCounter
                      end={stat.end}
                      suffix={stat.suffix}
                      hasStarted={isInView}
                    />
                  </div>

                  <p className="text-slate-400 font-medium">{stat.label}</p>
                  <p className="text-xs text-slate-500">{stat.labelEn}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
