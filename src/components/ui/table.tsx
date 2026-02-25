import {
  SunHorizonIcon,
  CloudSunIcon,
  MoonStarsIcon,
} from "@phosphor-icons/react";
import type { ComponentProps } from "react";
import IconButton from "./icon-button";

interface SectionDataTable extends ComponentProps<"div"> {
  clients?: Array<{ name: string; appointmentTime: string; id: string }>;
  period: "morning" | "afternoon" | "night";
}

export function Table({ clients, period }: SectionDataTable) {
  return (
    <section className="w-full border border-base-gray-600 rounded-lg">
      <div className="w-full py-3 px-5 border-b border-base-gray-600 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {period === "morning" ? (
            <>
              <SunHorizonIcon size={20} className="text-product-yellow-dark" />
              <label className="txt-sm text-base-gray-300">Manhã</label>
            </>
          ) : period === "afternoon" ? (
            <>
              <CloudSunIcon size={20} className="text-product-yellow-dark" />
              <label className="txt-sm text-base-gray-300">Tarde</label>
            </>
          ) : (
            <>
              <MoonStarsIcon size={20} className="text-product-yellow-dark" />
              <label className="txt-sm text-base-gray-300">Noite</label>
            </>
          )}
        </div>
        <div>
          {period === "morning" ? (
            <>
              <p className="txt-sm text-base-gray-400">09h-12h</p>
            </>
          ) : period === "afternoon" ? (
            <>
              <p className="txt-sm text-base-gray-400">13h-18h</p>
            </>
          ) : (
            <>
              <p className="txt-sm text-base-gray-400">19h-21h</p>
            </>
          )}
        </div>
      </div>
      <div className="w-full p-5 flex items-center justify-between">
        {clients?.map((client) => (
          <>
            <div className="flex items-center gap-3" key={client.id}>
              <p className="title-md text-base-gray-200">
                {client.appointmentTime}
              </p>
              <p className="txt-md text-base-gray-200">{client.name}</p>
            </div>
            <div>
              <IconButton />
            </div>
          </>
        ))}
      </div>
    </section>
  );
}
