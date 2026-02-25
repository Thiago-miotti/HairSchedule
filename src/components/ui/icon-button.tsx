import type { ComponentProps } from "react";
import { FaRegTrashAlt } from "react-icons/fa";

interface IconButtonProps extends ComponentProps<"button"> {}

export default function IconButton(props: IconButtonProps) {
  return (
    <button className="w-8 h-8 cursor-pointer" {...props}>
      <FaRegTrashAlt className="text-product-yellow hover:text-product-yellow-dark" />
    </button>
  );
}

/**
 * Usage:
 * <IconButton />
 */
