"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Menu, X, Moon, Sun, Globe } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Home", labelAr: "الرئيسية" },
  { href: "/courses", label: "Courses", labelAr: "الدورات" },
  { href: "/instructors", label: "Instructors", labelAr: "المدرسون" },
  { href: "/about", label: "About", labelAr: "حول المنصة" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [lang, setLang] = useState<"ar" | "en">("ar")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"
  }, [lang])

  const toggleLang = () => setLang((prev) => (prev === "ar" ? "en" : "ar"))
  const isRtl = lang === "ar"

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-dark/80 backdrop-blur-xl border-b border-border shadow-lg"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl lg:text-3xl font-bold font-display gradient-text tracking-tight">
              Upex
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-light-2 hover:text-white rounded-full hover:bg-surface transition-colors duration-200"
              >
                {isRtl ? link.labelAr : link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <motion.button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 rounded-full text-light-2 hover:text-white hover:bg-surface transition-colors"
                whileTap={{ scale: 0.95 }}
              >
                <Search className="w-4 h-4" />
              </motion.button>
              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 260 }}
                    exit={{ opacity: 0, width: 0 }}
                    transition={{ duration: 0.25 }}
                    className="absolute top-1/2 -translate-y-1/2 left-full ml-2"
                  >
                    <input
                      type="text"
                      placeholder={isRtl ? "ابحث عن دورة..." : "Search courses..."}
                      className="w-full h-9 px-4 text-sm rounded-full bg-dark-2 border border-border text-white placeholder:text-light-3 focus:outline-none focus:border-primary transition-colors"
                      autoFocus
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Lang Toggle */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full bg-surface text-light-2 hover:text-white hover:bg-surface-hover transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === "ar" ? "EN" : "AR"}
            </button>

            {/* Theme Toggle (placeholder) */}
            <button className="p-2 rounded-full text-light-2 hover:text-white hover:bg-surface transition-colors">
              <Moon className="w-4 h-4" />
            </button>

            {/* Auth */}
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium text-light-2 hover:text-white transition-colors"
            >
              {isRtl ? "تسجيل الدخول" : "Login"}
            </Link>
            <Link
              href="/register"
              className="px-5 py-2 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-primary to-secondary hover:from-primary-dark hover:to-primary shadow-soft hover:shadow-glow transition-all duration-300"
            >
              {isRtl ? "ابدأ الآن" : "Get Started"}
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleLang}
              className="p-2 rounded-full text-light-2 hover:text-white hover:bg-surface transition-colors"
              title="Toggle language"
            >
              <Globe className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-full text-light-2 hover:text-white hover:bg-surface transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden border-t border-border bg-dark/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 text-sm font-medium text-light-2 hover:text-white rounded-xl hover:bg-surface transition-colors"
                >
                  {isRtl ? link.labelAr : link.label}
                </Link>
              ))}
              <hr className="border-border my-3" />
              <div className="flex items-center gap-3 px-4 py-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-light-3" />
                  <input
                    type="text"
                    placeholder={isRtl ? "ابحث عن دورة..." : "Search..."}
                    className="w-full h-9 pl-9 pr-4 text-sm rounded-full bg-dark-2 border border-border text-white placeholder:text-light-3 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-2">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center px-4 py-2.5 text-sm font-medium rounded-full bg-surface text-light-2 hover:text-white hover:bg-surface-hover transition-colors"
                >
                  {isRtl ? "تسجيل الدخول" : "Login"}
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center px-4 py-2.5 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-primary to-secondary hover:shadow-glow transition-all duration-300"
                >
                  {isRtl ? "ابدأ الآن" : "Get Started"}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
