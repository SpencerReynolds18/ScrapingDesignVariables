import * as React from "react"

import { cn } from "@/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-6 w-full rounded-[2px] border border-[#8a8886] bg-white px-2 py-1 text-sm text-[#323130] ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[#605e5c] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0078D4] focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
