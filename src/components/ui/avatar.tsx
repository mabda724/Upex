"use client"

import { cn, getInitials } from "@/lib/utils"

type AvatarProps = {
  src?: string
  alt?: string
  name?: string
  size?: "sm" | "md" | "lg" | "xl"
  className?: string
}

const sizeStyles = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-16 h-16 text-lg",
}

export function Avatar({ src, alt = "", name = "", size = "md", className }: AvatarProps) {
  if (src) {
    return (
      <div
        className={cn(
          "relative rounded-full overflow-hidden shrink-0 bg-dark-2",
          sizeStyles[size],
          className,
        )}
      >
        <img src={src} alt={alt || name} className="w-full h-full object-cover" />
      </div>
    )
  }

  return (
    <div
      className={cn(
        "rounded-full flex items-center justify-center font-semibold text-white shrink-0",
        "bg-gradient-to-br from-primary to-secondary",
        sizeStyles[size],
        className,
      )}
    >
      {getInitials(name || alt)}
    </div>
  )
}
