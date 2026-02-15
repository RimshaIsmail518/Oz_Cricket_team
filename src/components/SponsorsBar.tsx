"use client";
import Image from "next/image";
import { sponsors } from "@/data/sponsors";

export default function SponsorsBar() {
  return (
    <div
      className="absolute bottom-6 left-0 right-0 mx-auto
      w-[90%] max-w-[1040px] h-[107px]
      bg-black/60  rounded-full
      flex items-center overflow-hidden"
    >
      <div className="w-full flex items-center justify-center px-2 gap-8">
        {sponsors.map((sponsor) => (
          <div
            key={sponsor.id}
            className="w-[72px] h-[72px] bg-white rounded-full flex items-center justify-center border border-[#F29D11]"
          >
            <Image
              src={sponsor.logo}
              alt="Sponsor"
              width={72}
              height={72}
              className="object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
