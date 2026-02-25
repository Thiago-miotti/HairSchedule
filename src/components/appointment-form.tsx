import { useState } from "react";
import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import Button from "./ui/button";
import Input from "./ui/input";
import TimeSelect from "./ui/time-select";
import DatePickerCustomizable from "./ui/date-picker";

interface IForm {
  date: Date;
  period: string;
  hour: string;
  clientName: string;
}

const workingHours = [
  {
    period: "Morning",
    hours: [9, 10, 11, 12],
  },
  {
    period: "Afternoon",
    hours: [13, 14, 15, 16, 17, 18],
  },
  {
    period: "Night",
    hours: [19, 20, 21],
  },
];

export default function AppointmentForm() {
  const { register, handleSubmit, control, reset } = useForm<IForm>({
    defaultValues: {
      date: new Date(),
    },
  });
  const [period, setPeriod] = useState<string>();
  const [hour, setHour] = useState<string>();
  const [indexBtnClicked, setIndexBtnClicked] = useState<number>(0);

  const onSubmit: SubmitHandler<IForm> = (data) => {
    const formData = {
      ...data,
      date: data.date.toISOString(),
      period,
      hour,
    };
    try {
      console.log(formData);
      setIndexBtnClicked(0);
      reset();
    } catch (error) {
      console.log(error);
    }
  };

  const morningHours = workingHours.filter(
    (period) => period.period === "Morning",
  );

  const afternoonHours = workingHours.filter(
    (period) => period.period === "Afternoon",
  );

  const nightHours = workingHours.filter((period) => period.period === "Night");

  const handleTimeSelect = (period: string, hour: string) => {
    setPeriod(period);
    setHour(hour);
    setIndexBtnClicked(Number(hour));
  };

  return (
    <section
      className="w-[35%] h-200 bg-base-gray-700 rounded-xl p-20"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="flex flex-col gap-1.5">
        <h1 className="title-lg text-base-gray-100">Agende um atendimento</h1>
        <p className="txt-sm text-base-gray-300">
          Selecione data, horário e informe o nome do cliente para criar o
          agendamento
        </p>
      </div>
      <form className="flex flex-col mt-6 gap-8">
        <label className="title-md text-base-gray-200 flex flex-col gap-2">
          <p>Data</p>
          <Controller
            name="date"
            control={control}
            rules={{ required: "Date is required" }}
            render={({ field }) => (
              <DatePickerCustomizable
                date={field.value}
                selected={field.value}
                onChange={(date: Date | null) => field.onChange(date)}
              />
            )}
          />
        </label>
        <div className="flex flex-col gap-2">
          <label className="title-md text-base-gray-200">Horários</label>
          <div>
            <p className="txt-sm text-base-gray-300">Manhã</p>
            <div className="flex gap-2">
              {morningHours[0].hours.map((hour, idx) => (
                <TimeSelect
                  key={idx}
                  time={hour.toString()}
                  index={hour}
                  indexBtnClicked={indexBtnClicked}
                  onClick={() =>
                    handleTimeSelect(morningHours[0].period, hour.toString())
                  }
                />
              ))}
            </div>
          </div>

          <div>
            <p className="txt-sm text-base-gray-300">Tarde</p>
            <div className="flex flex-wrap gap-2">
              {afternoonHours[0].hours.map((hour, idx) => (
                <TimeSelect
                  key={idx}
                  time={hour.toString()}
                  index={hour}
                  indexBtnClicked={indexBtnClicked}
                  onClick={() =>
                    handleTimeSelect(afternoonHours[0].period, hour.toString())
                  }
                />
              ))}
            </div>
          </div>

          <div>
            <p className="txt-sm text-base-gray-300">Noite</p>
            <div className="flex gap-2">
              {nightHours[0].hours.map((hour, idx) => (
                <TimeSelect
                  key={idx}
                  time={hour.toString()}
                  index={hour}
                  indexBtnClicked={indexBtnClicked}
                  onClick={() =>
                    handleTimeSelect(nightHours[0].period, hour.toString())
                  }
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 mt-6">
            <label className="title-md text-base-gray-200">Cliente</label>
            <Input {...register("clientName")} />
          </div>

          <div className="mt-6">
            <Button type="submit">AGENDAR</Button>
          </div>
        </div>
      </form>
    </section>
  );
}
