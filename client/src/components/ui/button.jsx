import React from "react"
import { cva } from "class-variance-authority"
import { cn } from "../../lib/utils"
import { Loader2 } from "lucide-react"

const buttonVariants = cva(
  // Base styles - optimized for performance and accessibility
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-150 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] select-none cursor-pointer",
  {
    variants: {
      variant: {
        // Primary - Your brand color
        primary: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 hover:shadow-md active:bg-primary/95",
        
        // Secondary - Subtle but professional
        secondary: "bg-secondary text-secondary-foreground border border-input hover:bg-secondary/80 hover:border-primary/20",
        
        // Outline - Clean and modern
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground hover:border-primary/30",
        
        // Ghost - Minimal and elegant
        ghost: "hover:bg-accent hover:text-accent-foreground", 
        
        // Destructive - Clear error states
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        
        // Success - Positive actions
        success: "bg-green-600 text-white shadow-sm hover:bg-green-700",
        
        // Warning - Caution states
        warning: "bg-yellow-500 text-white shadow-sm hover:bg-yellow-600",
        
        // Info - Informational actions
        info: "bg-blue-500 text-white shadow-sm hover:bg-blue-600",
        
        // Link - Text-based actions
        link: "text-primary underline-offset-4 hover:underline",
        
        // Gradient - Premium feel
        gradient: "bg-gradient-to-r from-primary to-primary/80 text-white shadow-lg hover:from-primary/90 hover:to-primary/70 hover:shadow-xl",
      },
      size: {
        // Micro - For dense UIs
        xs: "h-7 px-2 text-xs rounded-md",
        
        // Small - Compact
        sm: "h-8 px-3 text-sm rounded-md",
        
        // Default - Standard
        default: "h-10 px-4 py-2 rounded-lg",
        
        // Large - Prominent
        lg: "h-11 px-8 py-2.5 rounded-lg text-base",
        
        // Extra large - Hero buttons
        xl: "h-12 px-10 py-3 rounded-xl text-lg font-semibold",
        
        // Icon only - Square buttons
        icon: "h-10 w-10 p-0",
        
        // Full width - Mobile optimized
        full: "w-full h-10 px-4 py-2 rounded-lg",
      },
      // Additional variants for enterprise use
      intent: {
        default: "",
        success: "ring-green-500/20",
        warning: "ring-yellow-500/20", 
        error: "ring-red-500/20",
        info: "ring-blue-500/20",
      },
      // Animation variants
      animation: {
        none: "",
        pulse: "animate-pulse",
        bounce: "animate-bounce",
        spin: "animate-spin",
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
      intent: "default",
      animation: "none",
    },
  }
)

export const Button = React.forwardRef(({ 
  className, 
  variant, 
  size, 
  intent,
  animation,
  loading = false,
  loadingText,
  leftIcon,
  rightIcon,
  fullWidth,
  rounded,
  elevation,
  disabled,
  children,
  ...props 
}, ref) => {
  // Handle loading state
  const isDisabled = disabled || loading
  
  // Dynamic classes based on props
  const dynamicClasses = cn(
    buttonVariants({ variant, size, intent, animation, className }),
    fullWidth && "w-full",
    rounded === "full" && "rounded-full",
    elevation === "sm" && "shadow-sm",
    elevation === "md" && "shadow-md", 
    elevation === "lg" && "shadow-lg",
    elevation === "xl" && "shadow-xl",
    // Loading state styles
    loading && "cursor-wait"
  )
  
  return (
    <button
      className={dynamicClasses}
      ref={ref}
      disabled={isDisabled}
      {...props}
    >
      {/* Loading spinner */}
      {loading && (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      )}
      
      {/* Left icon */}
      {!loading && leftIcon && (
        <span className="mr-2 flex items-center">{leftIcon}</span>
      )}
      
      {/* Content */}
      {loading && loadingText ? loadingText : children}
      
      {/* Right icon */}
      {!loading && rightIcon && (
        <span className="ml-2 flex items-center">{rightIcon}</span>
      )}
    </button>
  )
})
Button.displayName = "Button"

export { buttonVariants }