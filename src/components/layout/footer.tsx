"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

const quickLinks = {
  platform: {
    title: "Platform",
    titleAr: "المنصة",
    links: [
      { href: "/", label: "Home", labelAr: "الرئيسية" },
      { href: "/courses", label: "Courses", labelAr: "الدورات" },
      { href: "/instructors", label: "Instructors", labelAr: "المدرسون" },
      { href: "/about", label: "About Us", labelAr: "حول المنصة" },
    ],
  },
  courses: {
    title: "Courses",
    titleAr: "الدورات",
    links: [
      { href: "/courses/web-development", label: "Web Development", labelAr: "تطوير الويب" },
      { href: "/courses/data-science", label: "Data Science", labelAr: "علوم البيانات" },
      { href: "/courses/mobile", label: "Mobile Development", labelAr: "تطوير التطبيقات" },
      { href: "/courses/design", label: "UI/UX Design", labelAr: "تصميم واجهات" },
    ],
  },
  support: {
    title: "Support",
    titleAr: "الدعم",
    links: [
      { href: "/contact", label: "Contact Us", labelAr: "اتصل بنا" },
      { href: "/faq", label: "FAQ", labelAr: "الأسئلة الشائعة" },
      { href: "/help", label: "Help Center", labelAr: "مركز المساعدة" },
      { href: "/community", label: "Community", labelAr: "المجتمع" },
    ],
  },
  legal: {
    title: "Legal",
    titleAr: "قانوني",
    links: [
      { href: "/privacy", label: "Privacy Policy", labelAr: "سياسة الخصوصية" },
      { href: "/terms", label: "Terms of Service", labelAr: "شروط الخدمة" },
      { href: "/refund", label: "Refund Policy", labelAr: "سياسة الاسترجاع" },
    ],
  },
}

const socialLinks = [
  {
    href: "https://facebook.com",
    label: "Facebook",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    href: "https://twitter.com",
    label: "X (Twitter)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    href: "https://linkedin.com",
    label: "LinkedIn",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    href: "https://youtube.com",
    label: "YouTube",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function Footer() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail("")
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <footer className="relative mt-20 border-t border-border/60">
      {/* Glass top border accent */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8"
        >
          {/* Brand Column */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="text-3xl font-bold font-display gradient-text tracking-tight">
                Upex
              </span>
            </Link>
            <p className="text-light-3 text-sm leading-relaxed mb-4 max-w-xs">
              منصة تعليمية عصرية تهدف إلى تمكين المتعلمين من تطوير مهاراتهم عبر دورات احترافية يقدمها نخبة من الخبراء.
            </p>
            <p className="text-light-3 text-sm leading-relaxed mb-6 max-w-xs">
              A modern learning platform empowering students through professional courses taught by top experts worldwide.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-surface text-light-3 hover:bg-primary hover:text-white hover:shadow-glow transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          {Object.values(quickLinks).map((group) => (
            <motion.div key={group.title} variants={itemVariants}>
              <h4 className="text-sm font-semibold text-white mb-4 font-display">
                {group.titleAr}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-light-3 hover:text-primary transition-colors duration-200"
                    >
                      {link.labelAr}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Newsletter */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <h4 className="text-sm font-semibold text-white mb-4 font-display">
              النشرة البريدية
            </h4>
            <p className="text-light-3 text-sm mb-4">
              اشترك لتصلك أحدث الدورات والعروض الحصرية مباشرة على بريدك الإلكتروني.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="بريدك الإلكتروني"
                required
                className="flex-1 h-10 px-4 text-sm rounded-full bg-dark-2 border border-border text-white placeholder:text-light-3 focus:outline-none focus:border-primary transition-colors"
              />
              <button
                type="submit"
                className="shrink-0 h-10 px-5 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-primary to-secondary hover:shadow-glow transition-all duration-300"
              >
                {subscribed ? "✓ تم" : "اشتراك"}
              </button>
            </form>
            <AnimatePresence>
              {subscribed && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="text-success text-xs mt-2"
                >
                  تم الاشتراك بنجاح! شكراً لك.
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-light-3 text-center sm:text-left">
            &copy; {new Date().getFullYear()} Upex. {""}
            <span>جميع الحقوق محفوظة.</span> All rights reserved.
          </p>
          <p className="text-xs text-light-3">
            Made with <span className="text-danger">❤</span> for learners everywhere
          </p>
        </div>
      </div>
    </footer>
  )
}
