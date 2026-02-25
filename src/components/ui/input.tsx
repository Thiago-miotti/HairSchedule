import type { ComponentProps } from "react";
import { LuSquareUserRound } from "react-icons/lu";

interface InputProps extends ComponentProps<"input"> {}

export default function Input(props: InputProps) {
  return (
    <div className="relative">
      <input
        placeholder="Nome do cliente"
        className="w-full pl-10 pr-4 py-2 text-base-gray-200 border border-base-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-product-yellow focus:border-product-yellow placeholder:text-txt-md placeholder:text-base-gray-400"
        {...props}
      />
      <LuSquareUserRound className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-product-yellow pointer-events-none" />
    </div>
  );
}

/**
 * Usage:
 * <Input />
 */
