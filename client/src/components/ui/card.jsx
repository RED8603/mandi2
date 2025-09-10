import React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const cardVariants = cva("relative overflow-hidden transition-all duration-300 ease-in-out", {
    variants: {
        variant: {
            default:
                "rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20",
            elevated:
                "rounded-2xl border-0 bg-gradient-to-br from-card to-card/80 backdrop-blur-sm shadow-2xl hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1",
            glass: "rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-xl hover:shadow-2xl hover:bg-white/10",
            gradient:
                "rounded-2xl border-0 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent backdrop-blur-sm shadow-lg hover:shadow-xl hover:shadow-primary/10",
            outline:
                "rounded-2xl border-2 border-primary/20 bg-transparent hover:bg-primary/5 hover:border-primary/40 shadow-sm hover:shadow-md",
            flat: "rounded-2xl border-0 bg-muted/50 hover:bg-muted/80 shadow-sm hover:shadow-md",
        },
        size: {
            sm: "p-4",
            default: "p-6",
            lg: "p-8",
        },
        interactive: {
            true: "cursor-pointer hover:scale-[1.02] active:scale-[0.98]",
            false: "",
        },
    },
    defaultVariants: {
        variant: "default",
        size: "default",
        interactive: false,
    },
});

export const Card = React.forwardRef(({ className, variant, size, interactive, children, ...props }, ref) => (
    <div ref={ref} className={cn(cardVariants({ variant, size, interactive }), className)} {...props}>
        {/* Subtle gradient overlay for depth */}
        {variant === "default" && (
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
        )}

        {/* Animated border for interactive cards */}
        {interactive && (
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 via-transparent to-primary/20 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        )}

        <div className="relative z-10">{children}</div>
    </div>
));
Card.displayName = "Card";

const cardHeaderVariants = cva("flex flex-col space-y-2", {
    variants: {
        variant: {
            default: "p-6 pb-4",
            compact: "p-4 pb-3",
            spacious: "p-8 pb-6",
            minimal: "p-4 pb-2",
        },
        align: {
            left: "text-left",
            center: "text-center",
            right: "text-right",
        },
    },
    defaultVariants: {
        variant: "default",
        align: "left",
    },
});

export const CardHeader = React.forwardRef(({ className, variant, align, children, ...props }, ref) => (
    <div ref={ref} className={cn(cardHeaderVariants({ variant, align }), className)} {...props}>
        {children}
    </div>
));
CardHeader.displayName = "CardHeader";

const cardTitleVariants = cva("font-semibold leading-tight tracking-tight transition-colors duration-200", {
    variants: {
        variant: {
            default: "text-foreground",
            primary: "text-primary",
            muted: "text-muted-foreground",
            gradient: "bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent",
        },
        size: {
            sm: "text-sm",
            default: "text-base",
            lg: "text-lg",
            xl: "text-xl",
        },
    },
    defaultVariants: {
        variant: "default",
        size: "default",
    },
});

export const CardTitle = React.forwardRef(({ className, variant, size, children, ...props }, ref) => (
    <h3 ref={ref} className={cn(cardTitleVariants({ variant, size }), className)} {...props}>
        {children}
    </h3>
));
CardTitle.displayName = "CardTitle";

const cardDescriptionVariants = cva("text-sm leading-relaxed transition-colors duration-200", {
    variants: {
        variant: {
            default: "text-muted-foreground",
            primary: "text-primary/80",
            muted: "text-muted-foreground/80",
        },
    },
    defaultVariants: {
        variant: "default",
    },
});

export const CardDescription = React.forwardRef(({ className, variant, children, ...props }, ref) => (
    <p ref={ref} className={cn(cardDescriptionVariants({ variant }), className)} {...props}>
        {children}
    </p>
));
CardDescription.displayName = "CardDescription";

const cardContentVariants = cva("transition-all duration-200", {
    variants: {
        variant: {
            default: "p-6 pt-0",
            compact: "p-4 pt-0",
            spacious: "p-8 pt-0",
            minimal: "p-4 pt-2",
            flush: "p-0",
        },
    },
    defaultVariants: {
        variant: "default",
    },
});

export const CardContent = React.forwardRef(({ className, variant, children, ...props }, ref) => (
    <div ref={ref} className={cn(cardContentVariants({ variant }), className)} {...props}>
        {children}
    </div>
));
CardContent.displayName = "CardContent";

const cardFooterVariants = cva("flex items-center transition-all duration-200", {
    variants: {
        variant: {
            default: "p-6 pt-0",
            compact: "p-4 pt-0",
            spacious: "p-8 pt-0",
            minimal: "p-4 pt-2",
            flush: "p-0",
        },
        justify: {
            start: "justify-start",
            center: "justify-center",
            end: "justify-end",
            between: "justify-between",
        },
    },
    defaultVariants: {
        variant: "default",
        justify: "start",
    },
});

export const CardFooter = React.forwardRef(({ className, variant, justify, children, ...props }, ref) => (
    <div ref={ref} className={cn(cardFooterVariants({ variant, justify }), className)} {...props}>
        {children}
    </div>
));
CardFooter.displayName = "CardFooter";

// Additional specialized card components
export const CardBadge = React.forwardRef(({ className, variant = "default", children, ...props }, ref) => {
    const badgeVariants = {
        default: "bg-primary/10 text-primary border border-primary/20",
        success: "bg-green-500/10 text-green-600 border border-green-500/20",
        warning: "bg-yellow-500/10 text-yellow-600 border border-yellow-500/20",
        error: "bg-red-500/10 text-red-600 border border-red-500/20",
        info: "bg-blue-500/10 text-blue-600 border border-blue-500/20",
    };

    return (
        <span
            ref={ref}
            className={cn(
                "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors duration-200",
                badgeVariants[variant],
                className
            )}
            {...props}
        >
            {children}
        </span>
    );
});
CardBadge.displayName = "CardBadge";

export const CardIcon = React.forwardRef(({ className, children, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary transition-all duration-200 hover:bg-primary/20 hover:scale-110",
            className
        )}
        {...props}
    >
        {children}
    </div>
));
CardIcon.displayName = "CardIcon";

export { cardVariants };
