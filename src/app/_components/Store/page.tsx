import StoreCard from "@/components/StoreCard";

export default function StoreSection() {
  const items = [
    {
      src: "/Store/Item1(BF).png",
      alt: "Back + Front",
      width: 467,
      height: 467,
    },
    {
      src: "/Store/Item2(F).png",
      alt: "Front",
      width: 425,
      height: 547,
    },
    {
      src: "/Store/Item3(FL).png",
      alt: "Front + Left",
      width: 537,
      height: 537,
    },
    {
      src: "/Store/Item4(R).png",
      alt: "Right",
      width: 420,
      height: 532,
    },
  ];

  return (
    <section id="press-release" className="pt-10 pb-5 px-6 bg-white">

      {/* Section Header */}
      <div className="text-center mb-20">
        <h2 className="text-3xl font-bold">
          STALLIONZ STORE
        </h2>
        <p className="text-gray-500 mt-1">
          Check out the latest collection.
        </p>
      </div>

      {/* Grid */}
    {/* Staggered Layout */}
{/* Staggered Layout */}
<div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center gap-16">

  {/* LEFT COLUMN */}
  <div className="flex flex-col gap-16 items-center">
    <StoreCard
      src="/Store/Item1(BF).png"
      alt="Back + Front"
      width={467}
      height={467}
    />

    <StoreCard
      src="/Store/Item3(FL).png"
      alt="Front + Left"
      width={537}
      height={537}
    />
  </div>

  {/* RIGHT COLUMN */}
  <div className="flex flex-col gap-16 items-center">

    {/* Push ONLY this card down */}
    <div className="md:mt-24">
      <StoreCard
        src="/Store/Item2(F).png"
        alt="Front"
        width={425}
        height={547}
      />
    </div>

    <StoreCard
      src="/Store/Item4(R).png"
      alt="Right"
      width={420}
      height={532}
    />
  </div>

</div>



    </section>
  );
}
