import * as React from "react"
import { cn } from "@/lib/utils"

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-lg border px-3 py-2 text-sm transition-all duration-200",
        // Glassmorphism styling
        "bg-white/50 backdrop-blur-sm border-white/30",
        "placeholder:text-muted-foreground",
        // Focus states
        "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 focus:bg-white/60",
        // Dark mode
        "dark:bg-slate-900/50 dark:border-white/10 dark:focus:bg-slate-900/60",
        // File input
        "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
        // Disabled state
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Input.displayName = "Input"

export { Input }
