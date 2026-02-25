import type { ReactNode } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const button = tv({
  base: "px-34.25 py-4.5 title-sm text-base-gray-900 rounded-lg",
  variants: {
    typeOfStyle: {
      primary:
        "bg-product-yellow  border-2 border-transparent hover:border-product-yellow-light cursor-pointer",
      disabled: "cursor-not-allowed bg-product-yellow/30 text-base-gray-900/30",
    },
  },
  defaultVariants: {
    typeOfStyle: "primary",
  },
});

type ButtonVariants = VariantProps<typeof button>;

interface ButtonProps extends ButtonVariants {
  children: ReactNode;
  type?: "button" | "submit" | "reset" | undefined;
}

export default function Button({ type = "button", ...props }: ButtonProps) {
  return (
    <button type={type} className={button(props)} {...props}>
      {props.children}
    </button>
  );
}

/**
 * Usage:
 * <Button typeOfStyle="primary"></Button>
 * <Button typeOfStyle="disabled"></Button>
 */
