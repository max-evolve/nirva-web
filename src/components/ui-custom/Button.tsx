
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "default" | "sm" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center font-medium transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
          {
            "btn-primary": variant === "primary",
            "btn-secondary": variant === "secondary",
            "border border-primary text-primary hover:bg-primary hover:text-primary-foreground": 
              variant === "outline",
            "bg-transparent text-primary hover:bg-secondary focus:ring-primary": 
              variant === "ghost",
            "px-4 py-2 text-xs": size === "sm",
            "px-6 py-3 text-sm": size === "default",
            "px-8 py-4 text-base": size === "lg",
          },
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export default Button;
