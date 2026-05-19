"use client"

import { motion, type Variants } from "framer-motion"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"
import {
  Monitor,
  Palette,
  Megaphone,
  Briefcase,
  Brain,
  Camera,
} from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

const categories = [
  {
    icon: Monitor,
    title: "تطوير البرمجيات",
    titleEn: "Development",
    desc: "Web, Mobile, and Software Development",
    gradient: "from-[#6C63FF] to-[#8B5CF6]",
    count: "180+",
  },
  {
    icon: Palette,
    title: "التصميم",
    titleEn: "Design",
    desc: "UI/UX, Graphic Design & 3D Modeling",
    gradient: "from-[#FF6B9D] to-[#FFA07A]",
    count: "120+",
  },
  {
    icon: Megaphone,
    title: "التسويق الرقمي",
    titleEn: "Marketing",
    desc: "Digital Marketing & SEO",
    gradient: "from-[#00D4FF] to-[#6C63FF]",
    count: "90+",
  },
  {
    icon: Briefcase,
    title: "إدارة الأعمال",
    titleEn: "Business",
    desc: "Management, Finance & Entrepreneurship",
    gradient: "from-[#22C55E] to-[#16A34A]",
    count: "75+",
  },
  {
    icon: Brain,
    title: "الذكاء الاصطناعي",
    titleEn: "AI & Data",
    desc: "Machine Learning, Data Science & AI",
    gradient: "from-[#8B5CF6] to-[#6C63FF]",
    count: "65+",
  },
  {
    icon: Camera,
    title: "التصوير الفوتوغرافي",
    titleEn: "Photography",
    desc: "Photography & Video Editing",
    gradient: "from-[#F59E0B] to-[#FF6B9D]",
    count: "45+",
  },
]

export default function CategoriesSection() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#6C63FF]/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">
            CATEGORIES • التصنيفات
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4 font-display">
            <span className="gradient-text">تصفح التصنيفات</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            اختر من بين مئات الكورسات في مختلف المجالات والتخصصات
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((cat, i) => {
            const Icon = cat.icon
            return (
              <motion.div key={i} variants={itemVariants}>
                <Link href={`/courses?category=${cat.titleEn.toLowerCase()}`}>
                  <Card
                    className={cn(
                      "group cursor-pointer p-8",
                      "hover:scale-[1.03] transition-all duration-300",
                      "hover:shadow-card-hover",
                    )}
                  >
                    <div
                      className={cn(
                        "w-14 h-14 rounded-2xl flex items-center justify-center mb-5",
                        "bg-gradient-to-br shadow-lg",
                        cat.gradient,
                      )}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>

                    <h3 className="text-xl font-bold text-white mb-1">
                      {cat.title}
                    </h3>
                    <p className="text-sm text-slate-400 mb-1">{cat.titleEn}</p>
                    <p className="text-sm text-slate-500 mb-4">{cat.desc}</p>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">
                        {cat.count} كورس
                      </span>
                      <span className="text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                        استعرض ←
                      </span>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
