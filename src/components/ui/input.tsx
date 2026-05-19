"use client"

import { forwardRef } from "react"
import { cn } from "@/lib/utils"
import type { InputHTMLAttributes } from "react"

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  className?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        "w-full bg-transparent text-white placeholder:text-slate-500 outline-none",
        "px-4 py-3 rounded-xl border border-white/10",
        "focus:border-primary/50 focus:ring-1 focus:ring-primary/30",
        "transition-all duration-200",
        className,
      )}
      {...props}
    />
  )
})

Input.displayName = "Input"
