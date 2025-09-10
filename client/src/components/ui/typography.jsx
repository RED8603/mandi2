import React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const typographyVariants = cva("", {
    variants: {
        variant: {
            // Display variants
            "display-1": "text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight",
            "display-2": "text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight",
            "display-3": "text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight",

            // Heading variants
            h1: "text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight",
            h2: "text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight",
            h3: "text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight",
            h4: "text-xl md:text-2xl lg:text-3xl font-semibold tracking-tight",
            h5: "text-lg md:text-xl lg:text-2xl font-semibold tracking-tight",
            h6: "text-base md:text-lg lg:text-xl font-semibold tracking-tight",

            // Body variants
            "body-1": "text-lg md:text-xl leading-relaxed",
            "body-2": "text-base md:text-lg leading-relaxed",
            "body-3": "text-sm md:text-base leading-relaxed",

            // Special variants
            lead: "text-xl md:text-2xl leading-relaxed font-medium",
            large: "text-lg md:text-xl font-semibold",
            small: "text-sm md:text-base",
            muted: "text-sm md:text-base text-muted-foreground",

            // Button and label variants
            button: "text-sm font-medium",
            label: "text-sm font-medium",
            caption: "text-xs text-muted-foreground",
        },
        color: {
            default: "text-foreground",
            primary: "text-primary",
            secondary: "text-secondary-foreground",
            muted: "text-muted-foreground",
            destructive: "text-destructive",
            accent: "text-accent-foreground",
            // Retro-specific colors
            "retro-blue": "text-[#414BA4]",
            "retro-purple": "text-[#8B5CF6]",
            "retro-green": "text-[#10B981]",
            "retro-orange": "text-[#F59E0B]",
            "retro-red": "text-[#EF4444]",
        },
        weight: {
            thin: "font-thin",
            light: "font-light",
            normal: "font-normal",
            medium: "font-medium",
            semibold: "font-semibold",
            bold: "font-bold",
            extrabold: "font-extrabold",
            black: "font-black",
        },
        align: {
            left: "text-left",
            center: "text-center",
            right: "text-right",
            justify: "text-justify",
        },
    },
    defaultVariants: {
        variant: "body-1",
        color: "default",
        weight: "normal",
        align: "left",
    },
});

export function Typography({ className, variant, color, weight, align, as, children, ...props }) {
    const Component = as || getDefaultElement(variant) || "p";

    return React.createElement(
        Component,
        {
            className: cn(typographyVariants({ variant, color, weight, align }), className),
            ...props,
        },
        children
    );
}

// Helper function to determine default HTML element based on variant
function getDefaultElement(variant) {
    if (!variant) return "p";
    if (variant.startsWith("h")) return variant;
    if (variant.startsWith("display")) return "h1";
    if (variant === "lead" || variant === "large") return "p";
    return "p";
}
