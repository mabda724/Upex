"use client"

import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

type BadgeVariant = "default" | "secondary" | "outline" | "accent"

type BadgeProps = {
  variant?: BadgeVariant
  children?: ReactNode
  className?: string
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-primary/20 text-primary border-primary/30",
  secondary: "bg-secondary/20 text-secondary border-secondary/30",
  outline: "bg-transparent text-slate-300 border-white/10",
  accent: "bg-accent/20 text-accent border-accent/30",
}

export function Badge({ variant = "default", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-medium backdrop-blur-sm",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
