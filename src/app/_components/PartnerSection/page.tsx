import PartnerCard from "@/components/PartnerCard";

export default function PartnersSection() {
  const partners = [
    {
      src: "/Partners/Team Overc's logo.png",
      alt: "Team Overc",
      width: 130,
      height: 130,
    },
    {
      src: "/Partners/Pakistan Champions Logo.png",
      alt: "Pakistan Champions",
      width: 125,
      height: 150,
    },
    {
      src: "/Partners/Alfa OZ Sports.png",
      alt: "Alfa OZ Sports",
      width: 152,
      height: 54,
    },
    {
      src: "/Partners/fz Logo.png",
      alt: "Farrukh Zia",
      width: 129,
      height: 129,
    },
    {
      src: "/Partners/Zarlay logo.png",
      alt: "Zarlay",
      width: 156,
      height: 54,
    },
  ];

 const mediaPartners = [
  {
    src: "/Partners/oz sports Logo.png",
    alt: "OZ Sports",
    width: 96,
    height: 69,
  },
  {
    src: "/Partners/Wise Pakistan Logo.png",
    alt: "Wise Pakistan",
    width: 60,
    height: 60,
  },
];


  return (
    <section id="gallery" className="w-full overflow-hidden">

      {/* ===== OUR PARTNERS (Using bg.png) ===== */}
      <div
        className="relative bg-no-repeat bg-cover bg-top"
        style={{
          backgroundImage: "url('/Partners/bg.png')",
        }}
      >
        <div className="pt-28 pb-20 px-6">
          <div className="max-w-7xl mx-auto text-center">

            <h2 className="text-3xl font-bold mb-3">
              OUR PARTNERS
            </h2>

            <p className="text-[#E3A43E] font-semibold uppercase tracking-wide text-sm">
              CO-BRANDED IN A RANGE OF PRODUCTS FOR OUR STALLIONZ FANS
            </p>

            <p className="text-gray-600 mt-3">
              We bring solutions to make life amazing for our customers.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-8">
              {partners.map((partner, index) => (
                <PartnerCard
                  key={index}
                  src={partner.src}
                  alt={partner.alt}
                  width={partner.width}
                  height={partner.height}
                />
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* ===== OUR MEDIA PARTNERS ===== */}
      <div className=" pt-15 pb-24 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-3xl font-bold mb-3">
            OUR MEDIA PARTNERS
          </h2>

          <p className="text-gray-600">
            We bring solutions to make life amazing for our customers.
          </p>

          <div className="mt-14 flex justify-center gap-12 flex-wra">
            {mediaPartners.map((partner, index) => (
              <PartnerCard
                key={index}
                src={partner.src}
                alt={partner.alt}
                width={partner.width}
                height={partner.height}
                variant="media"
              />
            ))}
          </div>

        </div>
      </div>

    </section>
  );
}
