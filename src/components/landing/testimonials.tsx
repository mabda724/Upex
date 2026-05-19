"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"
import { Avatar } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react"

const testimonials = [
  {
    name: "محمد الحربي",
    nameEn: "Mohammed Al-Harbi",
    avatar: "",
    course: "الدورة الشاملة في تطوير الويب",
    courseEn: "Complete Web Development Bootcamp",
    quote: "منصة ممتازة! غيرت مساري المهني بالكامل. المحتوى عالي الجودة والمدربون خبراء في مجالاتهم. أنصح الجميع بالتسجيل.",
    quoteEn: "Excellent platform! It completely changed my career path. High-quality content and expert instructors. I recommend everyone to enroll.",
    rating: 5,
  },
  {
    name: "هند العتيبي",
    nameEn: "Hind Al-Otaibi",
    avatar: "",
    course: "تعلم الذكاء الاصطناعي من الصفر",
    courseEn: "Learn AI from Scratch",
    quote: "تجربة تعلم فريدة! المنهج منظم والتطبيقات العملية ساعدتني على فهم المفاهيم المعقدة بسهولة.",
    quoteEn: "A unique learning experience! The curriculum is well-organized and the practical applications helped me understand complex concepts easily.",
    rating: 5,
  },
  {
    name: "عمر الدوسري",
    nameEn: "Omar Al-Dosari",
    avatar: "",
    course: "ماستر كلاس في التصميم الجرافيكي",
    courseEn: "Graphic Design Masterclass",
    quote: "أفضل استثمار في حياتي المهنية. المحتوى محدث ومتطور، والدعم الفني ممتاز. أصبحت مصمماً محترفاً بفضل Upex.",
    quoteEn: "The best investment in my career. Updated content and excellent support. I became a professional designer thanks to Upex.",
    rating: 4,
  },
  {
    name: "لينا الشمري",
    nameEn: "Lina Al-Shammari",
    avatar: "",
    course: "التسويق الرقمي المتقدم",
    courseEn: "Advanced Digital Marketing",
    quote: "دروس عملية وحقيقية. طبقت ما تعلمته مباشرة في عملي وحققت نتائج مذهلة. شكراً Upex!",
    quoteEn: "Practical and real lessons. I applied what I learned directly in my work and achieved amazing results. Thank you Upex!",
    rating: 5,
  },
  {
    name: "فهد القحطاني",
    nameEn: "Fahad Al-Qahtani",
    avatar: "",
    course: "إدارة الأعمال الحديثة",
    courseEn: "Modern Business Management",
    quote: "محتوى ثري ومتنوع. أنصح كل من يطمح لتطوير مهاراته الإدارية بالانضمام إلى هذه المنصة الرائعة.",
    quoteEn: "Rich and diverse content. I recommend everyone aspiring to develop their management skills to join this wonderful platform.",
    rating: 5,
  },
]

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1)
      setCurrent(index)
    },
    [current],
  )

  const next = useCallback(() => {
    setDirection(1)
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }, [])

  const prev = useCallback(() => {
    setDirection(-1)
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  const t = testimonials[current]

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  }

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#8B5CF6]/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">
            TESTIMONIALS • آراء الطلاب
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4 font-display">
            <span className="gradient-text">ماذا يقول طلابنا</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            أكثر من ٥٠ ألف طالب وطالبة يثقون في Upex لتطوير مهاراتهم
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative min-h-[320px] flex items-center justify-center">
            <button
              onClick={prev}
              className="absolute right-0 z-20 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors -translate-y-1/2 top-1/2"
            >
              <ChevronRight className="w-5 h-5 text-slate-300" />
            </button>

            <button
              onClick={next}
              className="absolute left-0 z-20 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors -translate-y-1/2 top-1/2"
            >
              <ChevronLeft className="w-5 h-5 text-slate-300" />
            </button>

            <div className="w-full px-16">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="w-full"
                >
                  <Card className="text-center p-8 md:p-12">
                    <Quote className="w-10 h-10 text-primary/30 mx-auto mb-6" />
                    <p className="text-lg md:text-xl text-white leading-relaxed mb-8 font-medium">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <p className="text-sm text-slate-400 mb-6 italic">
                      &ldquo;{t.quoteEn}&rdquo;
                    </p>
                    <div className="flex items-center justify-center gap-1 mb-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            "w-5 h-5",
                            i < t.rating
                              ? "text-yellow-400 fill-yellow-400"
                              : "text-slate-600",
                          )}
                        />
                      ))}
                    </div>
                    <Avatar name={t.name} size="lg" className="mx-auto mb-3" />
                    <h4 className="font-bold text-white">{t.name}</h4>
                    <p className="text-sm text-slate-400">{t.nameEn}</p>
                    <Badge variant="outline" className="mt-2 text-xs">
                      {t.course}
                    </Badge>
                  </Card>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={cn(
                  "w-2.5 h-2.5 rounded-full transition-all duration-300",
                  i === current
                    ? "bg-primary w-8"
                    : "bg-white/20 hover:bg-white/40",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
