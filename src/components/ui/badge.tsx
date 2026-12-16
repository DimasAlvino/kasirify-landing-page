import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default: "bg-white text-[#2557F6] shadow-[0_4px_14px_rgba(37,87,246,0.08)]",
        primary: "bg-[#2557F6] text-white",
        soft: "bg-[#EBF0FF] text-[#2557F6]",
        amber: "bg-[#FEF3C7] text-[#92400E]",
        orange: "bg-[#FFF7ED] text-[#EA580C]",
        dark: "bg-[#111827] text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
