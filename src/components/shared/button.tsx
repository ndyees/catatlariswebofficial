import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium touch-manipulation transition-[transform,background-color,border-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C77A36] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFCF7] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#542A18] text-[#FFFCF7] shadow-warm-sm hover:bg-[#6E371E] active:bg-[#462213]",
        secondary:
          "border border-[#E9DED1] bg-[#FFFFFF] text-[#542A18] shadow-warm-sm hover:border-[#D9C4AA] hover:bg-[#FFF0D8]/60 active:bg-[#FFF0D8]",
        caramel:
          "bg-[#C77A36] text-[#FFFCF7] shadow-warm-sm hover:bg-[#B26A2B] active:bg-[#9D5B22]",
        soft:
          "bg-[#FFF0D8] text-[#542A18] hover:bg-[#F5E0BE] active:bg-[#E8D3B5]",
        ghost:
          "text-[#542A18] hover:bg-[#FFF0D8]/70 active:bg-[#FFF0D8]",
        link: "text-[#87451F] underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        sm: "h-9 px-3.5 text-xs",
        md: "h-10.5 px-5 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "size-10",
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
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export const PrimaryButton = React.forwardRef<
  HTMLButtonElement,
  Omit<ButtonProps, "variant">
>(({ ...props }, ref) => <Button ref={ref} variant="primary" {...props} />);
PrimaryButton.displayName = "PrimaryButton";

export const SecondaryButton = React.forwardRef<
  HTMLButtonElement,
  Omit<ButtonProps, "variant">
>(({ ...props }, ref) => <Button ref={ref} variant="secondary" {...props} />);
SecondaryButton.displayName = "SecondaryButton";

export { buttonVariants };
