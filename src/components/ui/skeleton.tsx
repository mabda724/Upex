"use client"

import { cn } from "@/lib/utils"

type SkeletonVariant = "rect" | "circle" | "text"

type SkeletonProps = {
  variant?: SkeletonVariant
  width?: string | number
  height?: string | number
  className?: string
}

export function Skeleton({
  variant = "rect",
  width,
  height,
  className,
}: SkeletonProps) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden bg-white/5",
        "before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.5s_infinite]",
        "before:bg-gradient-to-r before:from-transparent before:via-white/5 before:to-transparent",
        variant === "circle" && "rounded-full",
        variant === "rect" && "rounded-xl",
        variant === "text" && "h-4 rounded-md",
        className,
      )}
      style={{
        width: width ?? (variant === "circle" ? height : "100%"),
        height: height ?? (variant === "text" ? undefined : undefined),
      }}
    />
  )
}

type SkeletonGroupProps = {
  count?: number
  lines?: number
  className?: string
}

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-4", className)}>
      <div className="flex items-center gap-4">
        <Skeleton variant="circle" width={48} height={48} />
        <div className="flex-1 space-y-2">
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" width="40%" />
        </div>
      </div>
      <Skeleton variant="rect" height={120} />
      <div className="space-y-2">
        <Skeleton variant="text" />
        <Skeleton variant="text" width="80%" />
      </div>
    </div>
  )
}

export function SkeletonGroup({ count = 3, lines = 3, className }: SkeletonGroupProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="space-y-2">
          {Array.from({ length: lines }).map((_, j) => (
            <Skeleton
              key={j}
              variant="text"
              width={j === lines - 1 ? "70%" : "100%"}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
