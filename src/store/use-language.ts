import { create } from "zustand"
import { persist } from "zustand/middleware"

type Language = "ar" | "en"

interface LanguageStore {
  language: Language
  setLanguage: (language: Language) => void
  toggleLanguage: () => void
  dir: "rtl" | "ltr"
}

export const useLanguage = create<LanguageStore>()(
  persist(
    (set, get) => ({
      language: "ar",
      setLanguage: (language) => set({ language, dir: language === "ar" ? "rtl" : "ltr" }),
      toggleLanguage: () => {
        const current = get().language
        const next = current === "ar" ? "en" : "ar"
        set({ language: next, dir: next === "ar" ? "rtl" : "ltr" })
      },
      dir: "rtl",
    }),
    { name: "upex-language" }
  )
)
