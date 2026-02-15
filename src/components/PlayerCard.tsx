import Image from "next/image";
import { Player } from "@/data/players";

interface PlayerCardProps {
  player: Player;
}

export default function PlayerCard({ player }: PlayerCardProps) {
  return (
    <div
      className="
        relative pl-20 w-[370px] h-[400px]
        overflow-hidden
        rounded-tl-[40px] 
        shadow-lg
        transition-all duration-500 ease-out
        hover:-translate-y-2 hover:shadow-2xl hover:scale-[1.02]
        group 
      "
    >
      
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#E3A43E] to-black" />

      {/* Horse Background */}
      <Image
        src="/player/Horse.png"
        alt="Horse"
        fill
        className="object-cover opacity-20"
      />

      {/* Stallionz Logo */}
      <Image
        src="/player/Sialkot Stallionz Logo.png"
        alt="Stallionz"
        width={55}
        height={55}
        className="absolute top-3 left-2 z-10"
      />

      {/* Number Image (Gap from Logo) */}
      <Image
        src={player.numberImage}
        alt="Number"
        width={120}
        height={10}
        className="absolute top-18 left-6 z-10"
      />

      {/* PSL Logo */}
      <Image
        src="/player/PSL Logo.png"
        alt="PSL"
        width={60}
        height={45}
        className="absolute bottom-20 left-1 z-10"
      />

      {/* Player Image (Slightly Up = bottom-2) */}
      <div className="absolute right-0 bottom-0 h-[95%] w-[70%] transition-transform duration-500 group-hover:scale-105">
        <Image
          src={player.image}
          alt={player.name}
          fill
          className="object-contain object-right-bottom"
        />
      </div>

      {/* Name Badge (Screenshot 2 Style) */}
      <div
        className="
          absolute left-0 bottom-3
          w-[160px] h-[56px]
          bg-black/50
          flex items-center px-2
          rounded-tr-[98px] rounded-br-[98px]
        "
      >
        <div>
          <h3 className="text-white  font-semibold uppercase text-[17px]
">
            {player.name}
          </h3>

          <div className="flex items-center gap-2 ">
            <Image
              src="/player/Flag Logo.png"
              alt="Pakistan Flag"
              width={16}
              height={12}
            />

            <p className="text-xs text-gray-300">
              Pakistan - Batter
            </p>
          </div>
        </div>
      </div>

      {/* Subtle Hover Glow */}
      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-[#E3A43E]/10 to-transparent" />
    </div>
  );
}
