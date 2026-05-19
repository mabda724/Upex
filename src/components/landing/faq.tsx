"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { ChevronDown, Check } from "lucide-react"

const faqs = [
  {
    q: "ما هي منصة Upex؟",
    qEn: "What is Upex?",
    a: "Upex هي منصة تعليمية رقمية تقدم آلاف الكورسات في مختلف المجالات مع أفضل المدربين المعتمدين. نوفر تجربة تعلم تفاعلية ومحتوى محدث باستمرار.",
    aEn: "Upex is a digital learning platform offering thousands of courses across various fields with top certified instructors. We provide an interactive learning experience with constantly updated content.",
  },
  {
    q: "هل الشهادات معتمدة؟",
    qEn: "Are certificates accredited?",
    a: "نعم، جميع الشهادات المقدمة من Upex معتمدة ويمكن إضافتها إلى ملفك المهني على LinkedIn. كما يمكنك مشاركة إنجازاتك مع أصحاب العمل.",
    aEn: "Yes, all certificates from Upex are accredited and can be added to your LinkedIn profile. You can share your achievements with employers.",
  },
  {
    q: "كيف يمكنني البدء في التعلم؟",
    qEn: "How do I start learning?",
    a: "يمكنك البدء فوراً بعد إنشاء حساب مجاني. اختر الكورس الذي يناسبك وابدأ التعلم في أي وقت ومن أي جهاز. جميع الكورسات متاحة على مدار الساعة.",
    aEn: "You can start immediately after creating a free account. Choose a course that suits you and start learning anytime, from any device. All courses are available 24/7.",
  },
  {
    q: "هل يوجد تطبيق للهواتف؟",
    qEn: "Is there a mobile app?",
    a: "نعم، يمكنك تحميل تطبيق Upex من متجر Apple Store ومتجر Google Play. يمكنك التعلم في أي وقت ومن أي مكان حتى بدون اتصال بالإنترنت.",
    aEn: "Yes, you can download the Upex app from the Apple Store and Google Play Store. Learn anytime, anywhere, even without an internet connection.",
  },
  {
    q: "ما هي سياسة الاسترجاع؟",
    qEn: "What is the refund policy?",
    a: "نوفر ضمان استرجاع الأموال خلال ٣٠ يوماً من تاريخ الشراء إذا لم تكن راضياً عن الكورس. يمكنك طلب الاسترجاع بسهولة من خلال صفحة الإعدادات.",
    aEn: "We offer a 30-day money-back guarantee from the purchase date if you are not satisfied with the course. You can request a refund easily through the settings page.",
  },
  {
    q: "هل يمكنني التعلم بوتيرتي الخاصة؟",
    qEn: "Can I learn at my own pace?",
    a: "بالتأكيد! جميع كورسات Upex متاحة عند الطلب، يمكنك التعلم بسرعتك الخاصة وإعادة مشاهدة الدروس متى شئت. لا يوجد مواعيد نهائية أو ضغط.",
    aEn: "Absolutely! All Upex courses are on-demand. Learn at your own pace and rewatch lessons whenever you want. No deadlines or pressure.",
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i)
  }

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#6C63FF]/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">
            FAQ • الأسئلة الشائعة
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4 font-display">
            <span className="gradient-text">الأسئلة الشائعة</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            إجابات لأكثر الأسئلة شيوعاً حول منصة Upex
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={cn(
                "glass rounded-2xl overflow-hidden transition-all duration-300",
                openIndex === i && "ring-1 ring-primary/30 shadow-soft",
              )}
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between p-6 text-right"
              >
                <div className="flex-1">
                  <h3
                    className={cn(
                      "text-lg font-semibold transition-colors",
                      openIndex === i ? "text-white" : "text-slate-300",
                    )}
                  >
                    {faq.q}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">{faq.qEn}</p>
                </div>
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mr-4 transition-all duration-300",
                    openIndex === i
                      ? "bg-primary/20 text-primary"
                      : "bg-white/5 text-slate-400",
                  )}
                >
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 transition-transform duration-300",
                      openIndex === i && "rotate-180",
                    )}
                  />
                </div>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-0 border-t border-white/5">
                      <div className="flex items-start gap-3 mt-4">
                        <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-primary" />
                        </div>
                        <div>
                          <p className="text-slate-300 leading-relaxed">{faq.a}</p>
                          <p className="text-sm text-slate-500 mt-2 italic">
                            {faq.aEn}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
