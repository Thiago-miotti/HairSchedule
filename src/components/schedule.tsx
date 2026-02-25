import DatePickerCustomizable from "./ui/date-picker";
import { Table } from "./ui/table";

export default function Schedule() {
  return (
    <section className="w-[70%] h-screen px-28 py-20 flex flex-col justify-center items-center">
      <div className="w-full flex items-center justify-between">
        <div className="flex flex-col gap-1.5">
          <label className="title-lg text-base-gray-100">Sua agenda</label>
          <p className="txt-sm text-base-gray-300">
            Consulte os seus cortes de cabelo agendados por dia
          </p>
        </div>
        <div className="title-md text-base-gray-200">
          <DatePickerCustomizable />
        </div>
      </div>
      <div className="mt-8 w-full flex flex-col gap-2">
        <Table period="morning" />
        <Table period="afternoon" />
        <Table period="night" />
      </div>
    </section>
  );
}
