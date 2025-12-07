import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-elderly font-semibold transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-elderly hover:shadow-elderly-md hover:scale-[1.02] active:scale-[0.98]",
        destructive:
          "bg-destructive text-destructive-foreground shadow-elderly hover:shadow-elderly-md hover:bg-destructive/90",
        outline:
          "border-2 border-primary bg-card text-primary hover:bg-primary hover:text-primary-foreground shadow-elderly",
        secondary:
          "bg-secondary text-secondary-foreground shadow-elderly hover:shadow-elderly-md hover:bg-secondary/80",
        ghost: "hover:bg-muted hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        success:
          "bg-success text-success-foreground shadow-elderly hover:shadow-elderly-md hover:bg-success/90",
        warning:
          "bg-warning text-warning-foreground shadow-elderly hover:shadow-elderly-md hover:bg-warning/90",
        // Elderly-specific variants
        elderly:
          "bg-primary text-primary-foreground shadow-elderly-md hover:shadow-elderly-lg hover:scale-[1.03] active:scale-[0.98] text-elderly-lg font-bold min-h-[70px] px-8",
        elderlyOutline:
          "border-2 border-primary bg-card text-primary hover:bg-primary hover:text-primary-foreground shadow-elderly-md text-elderly-lg font-bold min-h-[70px] px-8",
        elderlySecondary:
          "bg-secondary text-secondary-foreground shadow-elderly-md hover:shadow-elderly-lg text-elderly-lg font-bold min-h-[70px] px-8",
        elderlySuccess:
          "bg-success text-success-foreground shadow-elderly-md hover:shadow-elderly-lg text-elderly-lg font-bold min-h-[70px] px-8",
        voice:
          "bg-primary text-primary-foreground shadow-elderly-lg hover:shadow-elderly-lg hover:scale-110 active:scale-95 rounded-full animate-pulse-gentle",
      },
      size: {
        default: "h-12 px-6 py-3 text-elderly-base",
        sm: "h-10 px-4 text-elderly-sm",
        lg: "h-14 px-8 text-elderly-lg",
        xl: "h-16 px-10 text-elderly-xl",
        icon: "h-12 w-12",
        iconLg: "h-16 w-16",
        iconXl: "h-20 w-20",
        elderly: "h-[70px] px-10 text-elderly-lg",
        elderlyLg: "h-[90px] px-12 text-elderly-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
