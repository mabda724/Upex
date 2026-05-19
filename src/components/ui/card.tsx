"use client"

import { cn } from "@/lib/utils"
import type { ReactNode, HTMLAttributes } from "react"

type CardProps = {
  children?: ReactNode
  className?: string
} & HTMLAttributes<HTMLDivElement>

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "glass rounded-2xl p-6 transition-all duration-300",
        "hover:shadow-card-hover",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
