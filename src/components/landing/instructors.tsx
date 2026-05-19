"use client"

import { motion, type Variants } from "framer-motion"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"
import { Avatar } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Star, Users, Award, ChevronLeft } from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

const instructors = [
  {
    name: "أحمد السيد",
    nameEn: "Ahmed El-Sayed",
    specialty: "تطوير الويب",
    specialtyEn: "Web Development",
    avatar: "",
    rating: 4.9,
    students: 28450,
    courses: 24,
    gradient: "from-[#6C63FF] to-[#8B5CF6]",
  },
  {
    name: "سارة محمد",
    nameEn: "Sara Mohamed",
    specialty: "الذكاء الاصطناعي",
    specialtyEn: "Artificial Intelligence",
    avatar: "",
    rating: 4.8,
    students: 19320,
    courses: 18,
    gradient: "from-[#00D4FF] to-[#6C63FF]",
  },
  {
    name: "نورة العنزي",
    nameEn: "Noura Al-Anzi",
    specialty: "التصميم الجرافيكي",
    specialtyEn: "Graphic Design",
    avatar: "",
    rating: 4.7,
    students: 15680,
    courses: 15,
    gradient: "from-[#FF6B9D] to-[#FFA07A]",
  },
  {
    name: "خالد العمر",
    nameEn: "Khaled Al-Omar",
    specialty: "التسويق الرقمي",
    specialtyEn: "Digital Marketing",
    avatar: "",
    rating: 4.8,
    students: 12450,
    courses: 12,
    gradient: "from-[#22C55E] to-[#16A34A]",
  },
]

export default function InstructorsSection() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#6C63FF]/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-16"
        >
          <div>
            <span className="text-primary font-semibold text-sm tracking-widest uppercase">
              INSTRUCTORS • المدربين
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 font-display">
              <span className="gradient-text">أفضل المدربين</span>
              <span className="block text-slate-400 text-2xl md:text-3xl">
                Best Instructors
              </span>
            </h2>
          </div>
          <Link href="/instructors" className="hidden sm:block">
            <span className="text-sm text-primary hover:text-primary-light transition-colors flex items-center gap-1">
              عرض الكل
              <ChevronLeft className="w-4 h-4" />
            </span>
          </Link>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {instructors.map((instructor, i) => (
            <motion.div key={i} variants={cardVariants}>
              <Link href={`/instructors/${i + 1}`}>
                <Card
                  className={cn(
                    "group text-center p-8 cursor-pointer",
                    "hover:scale-[1.03] hover:shadow-card-hover transition-all duration-300",
                  )}
                >
                  <div className="relative mb-5 inline-block">
                    <div
                      className={cn(
                        "absolute inset-0 rounded-full bg-gradient-to-br opacity-40 blur-xl",
                        instructor.gradient,
                      )}
                    />
                    <Avatar
                      name={instructor.name}
                      size="xl"
                      className="relative ring-2 ring-white/10"
                    />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1">
                    {instructor.name}
                  </h3>
                  <p className="text-sm text-slate-400 mb-1">
                    {instructor.nameEn}
                  </p>
                  <Badge
                    variant="outline"
                    className="mb-4 text-xs"
                  >
                    {instructor.specialty} &bull; {instructor.specialtyEn}
                  </Badge>

                  <div className="flex items-center justify-center gap-4 text-sm text-slate-400">
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      {instructor.rating}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {(instructor.students / 1000).toFixed(1)}K
                    </span>
                    <span className="flex items-center gap-1">
                      <Award className="w-4 h-4 text-primary" />
                      {instructor.courses}
                    </span>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="sm:hidden flex justify-center mt-8">
          <Link href="/instructors">
            <span className="text-sm text-primary hover:text-primary-light transition-colors flex items-center gap-1">
              عرض الكل &bull; View All
              <ChevronLeft className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
