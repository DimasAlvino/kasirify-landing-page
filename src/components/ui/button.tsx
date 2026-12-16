import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-bold transition-[background-color,color,border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2557F6] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-[#2557F6] text-white shadow-[0_12px_28px_rgba(37,87,246,0.28)] hover:bg-[#1A3FB8] hover:shadow-[0_16px_32px_rgba(26,63,184,0.35)]",
        soft:
          "bg-[#EBF0FF] text-[#2557F6] hover:bg-[#DDE4FC]",
        surface:
          "bg-white text-[#111827] shadow-[0_8px_24px_rgba(37,87,246,0.08)] hover:bg-[#F8FAFF] border border-[#DDE4FC]/80",
        outline:
          "border-2 border-[#DDE4FC] bg-transparent text-[#111827] hover:border-[#2557F6] hover:text-[#2557F6]",
        ghost:
          "bg-transparent text-[#6B7280] hover:bg-[#EBF0FF] hover:text-[#111827]",
        amber:
          "bg-[#FACC15] text-[#111827] shadow-[0_10px_24px_rgba(250,204,21,0.3)] hover:bg-[#EAB308]",
      },
      size: {
        default: "h-12 px-6 py-2.5",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-8 text-[15px]",
        icon: "h-10 w-10",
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
