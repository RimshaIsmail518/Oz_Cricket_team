import PartnerCard from "@/components/PartnerCard";

export default function SponsorsSection() {
  const sponsors = [
    {
      src: "/Sponsor/New Balance Logo.png",
      alt: "New Balance",
      width: 165,
      height: 110,
    },
    {
      src: "/Sponsor/Alfa OZ Group Logo.png",
      alt: "Alfa OZ Group",
      width: 152,
      height: 47,
    },
    {
      src: "/Sponsor/Pakistan Champions Logo.png",
      alt: "Pakistan Champions",
      width: 103,
      height: 124,
    },
  ];

  return (
    <section id="news" className="w-full overflow-hidden">

      {/* ================= HERO SECTION ================= */}
      <div className="relative w-full h-[420px] overflow-hidden">

        {/* Background Image (Blurred) */}
       <div
    className="absolute inset-0 bg-contain bg-center bg-no-repeat"
    style={{
      backgroundImage: "url('/Sponsor/bg.png')",
    }}
  />

        {/* Dark Overlay */}
        <div className="" />

        {/* Content */}
        <div className="relative z-10 flex items-center justify-center h-full px-6">
          <div className="max-w-4xl text-center text-black">

            <h2 className="text-4xl font-bold mb-1">
              OUR SPONSORS
            </h2>

            <p className="text-[#E3A43E] font-semibold uppercase tracking-wide leading-relaxed">
              WE ARE TRUSTED BY OUR SPONSORS TO PROVIDE THEM THE BEST EXPERIENCE.
              <br />
              GRATEFUL FOR THEIR CONTRIBUTION.
            </p>

            <p className="mt-4 text-black text-lg max-w-xl">
  We are grateful for their trust in Sialkot Stallionz and helping us make a
  <br />
  difference in the lives of people around us.
</p>


          </div>
        </div>
      </div>

      {/* ================= SPONSOR LOGOS ================= */}
      <div className="pt-1 mb-10 px-6">
        <div className="max-w-6xl mx-auto flex justify-center gap-10 flex-wrap">

          {sponsors.map((sponsor, index) => (
            <PartnerCard
              key={index}
              src={sponsor.src}
              alt={sponsor.alt}
              width={sponsor.width}
              height={sponsor.height}
            />
          ))}

        </div>
      </div>

    </section>
  );
}
