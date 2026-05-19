"use client"

import { useRef } from "react"
import { motion, useInView, type Variants } from "framer-motion"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Avatar } from "@/components/ui/avatar"
import { Star, Users, Clock, TrendingUp, ChevronLeft } from "lucide-react"

const courses = [
  {
    title: "الدورة الشاملة في تطوير الويب",
    titleEn: "Complete Web Development Bootcamp",
    instructor: "أحمد السيد",
    instructorEn: "Ahmed El-Sayed",
    avatar: "",
    rating: 4.8,
    reviews: 2453,
    price: 199.99,
    originalPrice: 499.99,
    students: 12450,
    duration: "42h",
    gradient: "from-[#6C63FF] to-[#8B5CF6]",
    badge: "الأكثر مبيعاً",
    badgeEn: "Bestseller",
  },
  {
    title: "تعلم الذكاء الاصطناعي من الصفر",
    titleEn: "Learn AI from Scratch",
    instructor: "سارة محمد",
    instructorEn: "Sara Mohamed",
    avatar: "",
    rating: 4.9,
    reviews: 1821,
    price: 249.99,
    originalPrice: 599.99,
    students: 8930,
    duration: "38h",
    gradient: "from-[#00D4FF] to-[#6C63FF]",
    badge: "جديد",
    badgeEn: "New",
  },
  {
    title: "ماستر كلاس في التصميم الجرافيكي",
    titleEn: "Graphic Design Masterclass",
    instructor: "نورة العنزي",
    instructorEn: "Noura Al-Anzi",
    avatar: "",
    rating: 4.7,
    reviews: 1567,
    price: 179.99,
    originalPrice: 449.99,
    students: 6780,
    duration: "28h",
    gradient: "from-[#FF6B9D] to-[#FFA07A]",
    badge: "الأعلى تقييماً",
    badgeEn: "Top Rated",
  },
  {
    title: "التسويق الرقمي المتقدم",
    titleEn: "Advanced Digital Marketing",
    instructor: "خالد العمر",
    instructorEn: "Khaled Al-Omar",
    avatar: "",
    rating: 4.6,
    reviews: 1234,
    price: 149.99,
    originalPrice: 399.99,
    students: 5670,
    duration: "24h",
    gradient: "from-[#22C55E] to-[#16A34A]",
    badge: "خصم ٦٠٪",
    badgeEn: "60% Off",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

export default function TrendingCoursesSection() {
  const ref = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return
    const amount = 340
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    })
  }

  return (
    <section ref={ref} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#8B5CF6]/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <span className="text-primary font-semibold text-sm tracking-widest uppercase">
              TRENDING • رائج
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 font-display">
              <span className="gradient-text">رائج الآن</span>
              <span className="block text-slate-400 text-2xl md:text-3xl">
                Trending Now
              </span>
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-slate-300" />
            </button>
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors rotate-180"
            >
              <ChevronLeft className="w-5 h-5 text-slate-300" />
            </button>
            <Link href="/courses">
              <Button variant="ghost" size="sm">
                عرض الكل
                <ChevronLeft className="w-4 h-4 mr-1" />
              </Button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto no-scrollbar pb-4 -mx-4 px-4 snap-x snap-mandatory"
          >
            {courses.map((course, i) => (
              <motion.div
                key={i}
                variants={cardVariants}
                className="min-w-[320px] md:min-w-[340px] snap-start"
              >
                <Link href={`/courses/${i + 1}`}>
                  <Card
                    className={cn(
                      "group p-0 overflow-hidden cursor-pointer",
                      "hover:scale-[1.02] hover:shadow-card-hover transition-all duration-300",
                    )}
                  >
                    <div
                      className={cn(
                        "relative h-48 bg-gradient-to-br flex items-center justify-center",
                        course.gradient,
                      )}
                    >
                      <div className="absolute inset-0 bg-black/20" />
                      <TrendingUp className="w-12 h-12 text-white/30" />
                      <Badge
                        variant="default"
                        className="absolute top-3 right-3 text-xs"
                      >
                        {course.badge}
                      </Badge>
                      <Badge
                        variant="outline"
                        className="absolute top-3 left-3 text-xs"
                      >
                        {course.duration}
                      </Badge>
                    </div>

                    <div className="p-5">
                      <div className="flex items-center gap-3 mb-3">
                        <Avatar name={course.instructor} size="sm" />
                        <div>
                          <p className="text-sm font-medium text-white">
                            {course.instructor}
                          </p>
                          <p className="text-xs text-slate-500">
                            {course.instructorEn}
                          </p>
                        </div>
                      </div>

                      <h3 className="font-bold text-white mb-2 line-clamp-2 leading-snug">
                        {course.title}
                      </h3>
                      <p className="text-xs text-slate-500 mb-3">
                        {course.titleEn}
                      </p>

                      <div className="flex items-center gap-3 text-sm text-slate-400 mb-3">
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                          {course.rating}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {course.students.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xl font-bold text-white">
                            ${course.price}
                          </span>
                          <span className="text-sm text-slate-500 line-through">
                            ${course.originalPrice}
                          </span>
                        </div>
                        <span className="text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                          عرض التفاصيل ←
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="sm:hidden flex justify-center mt-6">
          <Link href="/courses">
            <Button variant="outline" size="md">
              عرض الكل &bull; View All
              <ChevronLeft className="w-4 h-4 mr-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
