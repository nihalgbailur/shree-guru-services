import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md",
        // Glassmorphism skeleton
        "bg-white/30 backdrop-blur-xs",
        "dark:bg-white/10",
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
