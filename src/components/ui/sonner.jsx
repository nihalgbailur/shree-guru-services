import { Toaster as Sonner } from "sonner"

const Toaster = ({ ...props }) => {
  return (
    <Sonner
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-white/80 group-[.toaster]:backdrop-blur-xl group-[.toaster]:border-white/30 group-[.toaster]:text-foreground group-[.toaster]:shadow-glass group-[.toaster]:rounded-xl",
          description: "group-[.toast]:text-muted-foreground",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
          success:
            "group-[.toaster]:bg-emerald-50/80 group-[.toaster]:border-emerald-200/50 group-[.toaster]:text-emerald-900",
          error:
            "group-[.toaster]:bg-red-50/80 group-[.toaster]:border-red-200/50 group-[.toaster]:text-red-900",
          warning:
            "group-[.toaster]:bg-amber-50/80 group-[.toaster]:border-amber-200/50 group-[.toaster]:text-amber-900",
          info:
            "group-[.toaster]:bg-sky-50/80 group-[.toaster]:border-sky-200/50 group-[.toaster]:text-sky-900",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
