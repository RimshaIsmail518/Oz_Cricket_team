import PlayerCard from "@/components/PlayerCard";
import { players } from "@/data/players";

export default function FeaturedPlayersSection() {
  return (
    <section id="team" className="py-20 bg-white text-center">

      {/* Heading */}
      <h2 className="text-3xl text-[#000000] font-bold uppercase">
        Sialkot Stallionz
      </h2>

      <p className="text-[#E69B1F] font-semibold uppercase tracking-widest">
        Featured Players PSL 11
      </p>

      <p className="text-[#000000] mt-3">
        Here is your Sialkot Stallionz which will be going all in this season.
      </p>

      {/* Grid (Corrected for Equal Spacing) */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 place-items-center">
        {players.map((player) => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>

      {/* See More Button */}
      <button className="mt-14 px-8 py-3 border border-[#F29D11] text-[#F29D11] rounded-md hover:bg-[#F29D11] hover:text-white transition">
        See More
      </button>

    </section>
  );
}
