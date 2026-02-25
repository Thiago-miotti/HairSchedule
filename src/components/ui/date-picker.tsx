import { Calendar, ChevronDown } from "lucide-react";
import { useState, type JSX } from "react";
import type { ReactDatePickerCustomDayNameProps } from "react-datepicker";
import { ptBR } from "date-fns/locale/pt-BR";
import DatePicker, { registerLocale } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

registerLocale("pt-BR", ptBR);

export default function DatePickerCustomizable(): JSX.Element {
  const [startDate, setStartDate] = useState<Date | null>(new Date());
  const minSelectableDate = new Date();

  return (
    <div className="relative w-full">
      <div className="flex items-center justify-between text-md px-4 py-3 bg-transparent border border-base-gray-500 rounded-xl transition cursor-pointer">
        <div className="flex items-center">
          <Calendar className="w-5 h-5 text-product-yellow mr-3" />

          <DatePicker
            selected={startDate}
            onChange={(date: Date | null) => setStartDate(date)}
            dateFormat="dd/MM/yyyy"
            className="bg-transparent text-base-gray-200 focus:outline-none w-full"
            popperClassName="z-50"
            monthHeaderPosition={"bottom"}
            locale="pt-BR"
            minDate={minSelectableDate}
            renderCustomDayName={renderDayName}
          />
        </div>

        <ChevronDown className="w-5 h-5 text-zinc-400" />
      </div>
    </div>
  );
}

const renderDayName = ({
  fullName,
  customDayNameCount,
}: ReactDatePickerCustomDayNameProps): React.ReactNode => {
  const dayTranslation: { [key: string]: string } = {
    Monday: "Seg",
    Tuesday: "Ter",
    Wednesday: "Qua",
    Thursday: "Qui",
    Friday: "Sex",
    Saturday: "Sab",
    Sunday: "Dom",
  };

  const ptDay = dayTranslation[fullName] || "";

  const style = customDayNameCount > 0 ? { color: "red" } : {};

  return (
    <>
      <span className="react-datepicker__sr-only">{fullName}</span>
      <span aria-hidden="true" title={fullName} style={style}>
        {ptDay}
      </span>
    </>
  );
};
