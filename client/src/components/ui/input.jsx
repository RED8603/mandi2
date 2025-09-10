import React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const inputVariants = cva(
    "flex w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200",
    {
        variants: {
            variant: {
                default: "border-input hover:border-primary/50 focus-visible:border-primary",
                error: "border-destructive focus-visible:ring-destructive",
                success: "border-green-500 focus-visible:ring-green-500",
            },
            size: {
                sm: "h-8 px-2 text-xs",
                default: "h-10 px-3 text-sm",
                lg: "h-12 px-4 text-base",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);

export const Input = React.forwardRef(
    ({ className, variant, size, label, error, helperText, leftIcon, rightIcon, ...props }, ref) => {
        const inputVariant = error ? "error" : variant;

        return (
            <div className="space-y-2">
                {label && <label className="text-sm font-medium text-foreground">{label}</label>}
                <div className="relative">
                    {leftIcon && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{leftIcon}</div>
                    )}
                    <input
                        className={cn(
                            inputVariants({ variant: inputVariant, size }),
                            leftIcon && "pl-10",
                            rightIcon && "pr-10",
                            className
                        )}
                        ref={ref}
                        {...props}
                    />
                    {rightIcon && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                            {rightIcon}
                        </div>
                    )}
                </div>
                {error && <p className="text-sm text-destructive">{error}</p>}
                {helperText && !error && <p className="text-sm text-muted-foreground">{helperText}</p>}
            </div>
        );
    }
);
Input.displayName = "Input";

export { inputVariants };
