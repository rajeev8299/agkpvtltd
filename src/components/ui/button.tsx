import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 max-w-full whitespace-normal sm:whitespace-nowrap text-center rounded-lg text-sm font-semibold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary: "bg-black text-white hover:bg-[#262626] border border-black",
        navy: "bg-black text-white hover:bg-[#262626] border border-black",
        outline:
          "border border-white/70 bg-transparent text-white hover:bg-white hover:text-black",
        outlineDark:
          "border border-[#d4d4d4] bg-white text-black hover:bg-[#f1f1f1] hover:border-black",
        ghost: "text-[#333333] hover:bg-[#f1f1f1] hover:text-black",
        danger:
          "border border-[#171717] bg-[#171717] text-white hover:bg-black",
      },
      size: {
        sm: "min-h-9 py-1.5 px-4 text-xs",
        md: "min-h-11 py-2 px-5 sm:px-6 text-sm",
        lg: "min-h-12 py-2.5 px-5 sm:px-7 text-sm",
        icon: "h-10 w-10 shrink-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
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
