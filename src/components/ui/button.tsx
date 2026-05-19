"use client"

import { forwardRef, type ElementType, type ReactNode } from "react"
import { motion, type HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline"
type ButtonSize = "sm" | "md" | "lg" | "xl"

type ButtonProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  asChild?: boolean
  children?: ReactNode
  className?: string
  disabled?: boolean
} & Omit<HTMLMotionProps<"button">, "children">

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#6C63FF] text-white shadow-lg shadow-[#6C63FF]/25 hover:shadow-[#6C63FF]/40 border border-[#6C63FF]/20",
  secondary:
    "bg-[#8B5CF6] text-white shadow-lg shadow-[#8B5CF6]/25 hover:shadow-[#8B5CF6]/40 border border-[#8B5CF6]/20",
  ghost:
    "bg-transparent text-slate-300 hover:text-white hover:bg-white/5 border border-transparent",
  outline:
    "bg-transparent text-slate-300 border border-white/10 hover:border-[#6C63FF]/50 hover:text-white",
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm gap-1.5",
  md: "px-6 py-3 text-base gap-2",
  lg: "px-8 py-4 text-lg gap-2.5",
  xl: "px-10 py-5 text-xl gap-3",
}

function Slot({ children, ...props }: { children: ReactNode; [key: string]: unknown }) {
  if (!children) return null
  const child = Array.isArray(children) ? children[0] : children
  if (typeof child === "object" && child !== null && "type" in child) {
    const el = child as { type: ElementType; props: Record<string, unknown> }
    const Component = el.type
    return <Component {...el.props} {...props} />
  }
  return <span {...props}>{children}</span>
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      leftIcon,
      rightIcon,
      asChild,
      children,
      className,
      disabled,
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || loading

    const content = (
      <>
        {loading ? (
          <svg
            className="animate-spin"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              opacity="0.25"
            />
            <path
              d="M12 2a10 10 0 0 1 10 10"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          leftIcon
        )}
        {children && <span>{children}</span>}
        {!loading && rightIcon}
      </>
    )

    const motionProps: HTMLMotionProps<"button"> = {
      ref,
      disabled: isDisabled,
      className: cn(
        "relative inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 outline-none",
        "hover:scale-[1.02] active:scale-[0.98]",
        "focus-visible:ring-2 focus-visible:ring-[#6C63FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]",
        variantStyles[variant],
        sizeStyles[size],
        isDisabled && "opacity-50 cursor-not-allowed hover:scale-100 active:scale-100",
        className,
      ),
      whileHover: isDisabled ? {} : { y: -2 },
      whileTap: isDisabled ? {} : { scale: 0.98 },
      transition: { type: "spring", stiffness: 400, damping: 17 },
      ...(props as HTMLMotionProps<"button">),
    }

    if (asChild && children) {
      return <Slot {...motionProps}>{children}</Slot>
    }

    return <motion.button {...motionProps}>{content}</motion.button>
  },
)

Button.displayName = "Button"
