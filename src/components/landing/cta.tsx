"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, ArrowLeft, Sparkles } from "lucide-react"

export default function CTASection() {
  const [email, setEmail] = useState("")

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF]/20 via-[#8B5CF6]/20 to-[#00D4FF]/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-transparent to-[#0F172A]" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[200px]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-8"
          >
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm text-slate-300">
              انضم إلى أكثر من ٥٠ ألف متعلم
            </span>
            <span className="text-xs text-slate-500">Join 50K+ Learners</span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6 font-display leading-tight">
            <span className="gradient-text">ابدأ رحلة التعلم اليوم</span>
            <br />
            <span className="text-slate-400 text-2xl md:text-3xl">
              Start Your Learning Journey Today
            </span>
          </h2>

          <p className="text-lg text-slate-400 mb-10 max-w-xl mx-auto leading-relaxed">
            انضم إلى آلاف المتعلمين حول العالم وطور مهاراتك مع أفضل
            الكورسات والمدربين المعتمدين. أول كورس مجاني!
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-lg mx-auto"
          >
            <div className="glass rounded-2xl p-1.5 flex items-center">
              <div className="flex-1 flex items-center px-4">
                <Mail className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="بريدك الإلكتروني • Your email"
                  className="border-0 px-0 focus:ring-0"
                />
              </div>
              <Link href="/auth/register">
                <Button variant="primary" size="md" className="shrink-0">
                  ابدأ الآن
                  <ArrowLeft className="w-4 h-4 mr-2" />
                </Button>
              </Link>
            </div>
            <p className="text-xs text-slate-500 mt-3">
              انضم مجاناً • لا حاجة لبطاقة ائتمان • Join for free, no credit card required
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center justify-center gap-8 mt-12 text-sm text-slate-500"
          >
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-success" />
              وصول مدى الحياة
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-success" />
              شهادات معتمدة
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-success" />
              ضمان ٣٠ يوماً
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
