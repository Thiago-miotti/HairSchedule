import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

interface TimeSelectProps extends ComponentProps<"a"> {
  time: string;
  isDisabled?: boolean;
  index: number;
  indexBtnClicked: number;
}

export default function TimeSelect({
  index,
  indexBtnClicked,
  isDisabled,
  time,
  ...props
}: TimeSelectProps) {
  // Formating hour from 9 to 09:00
  const formattedHour = time.padStart(2, "0");
  const minutes = "00";

  return (
    <a
      className={twMerge(
        "min-w-[78.5px] h-10 rounded-lg cursor-pointer",
        "bg-base-gray-600 border border-base-gray-500 txt-md text-base-gray-200 hover:bg-base-gray-500",
        "flex items-center justify-center",
        isDisabled && "bg-transparent text-base-gray-500",
        index === indexBtnClicked &&
          "border-product-yellow text-product-yellow bg-base-gray-500",
      )}
      {...props}
    >
      {`${formattedHour}:${minutes}`}
    </a>
  );
}

/**
 * Usage:
 * <TimeSelect isDisabled />
 * <TimeSelect />
 */
