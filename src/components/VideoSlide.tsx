import Image from "next/image";

interface VideoSlideProps {
  title: string;
  description: string;
  ctaLabel: string;
  image: string;
  onPrev?: () => void;
  onNext?: () => void;
  activeArrow?: "prev" | "next" | null;
}

export default function VideoSlide({
  title,
  description,
  ctaLabel,
  image,
  onPrev,
  onNext,
  activeArrow,
}: VideoSlideProps) {
  return (
    <div className="absolute inset-0">
      <div className="relative h-full w-full flex items-center">

        {/* Yellow Background */}
         <div className="top-[-130] left-0 w-full h-[487px] lg:h-[450px] relative overflow-visible">
        <Image
          src="/video_slide/yellow_curve.png"
          alt=""
          fill
          priority
          className="object-contain object-top"
        />

        <Image
          src="/video_slide/start_bg.png"
          alt=""
          width={320}
          height={230}
          className="absolute top-[-38] right-7 z-15"
        />
      </div>

        {/* LEFT CONTENT */}
        <div className="absolute top-16 -left-10 z-20 max-w-[480px] pl-50 lg:pl-50 text-black">
          <Image
            src="/Footer/Sialkot Stallionz Logo.png"
            alt="Sialkot Stallionz"
            width={90}
            height={90}
          />

          <h2 className="text-1xl lg:text-[15px] font-semibold mb-2 leading-snug">
            {title}
          </h2>

          <p className="text-[15px] leading-relaxed mb-2 text-black/80">
            {description}
          </p>

          <button className="bg-black text-white px-4 py-2 rounded-md text-[13px] hover:bg-black/85 transition">
            {ctaLabel}
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="absolute right-0 lg:right-10 top-80 w-[60%] max-w-[980px]">

          <div className="relative w-full aspect-[16/9] rounded-[48px] overflow-hidden bg-[#0f1f17] shadow-2xl">
            <Image
              src={image}
              alt="Stallionz players"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0" />
          </div>

          {/* ARROWS */}
          <div className="absolute -top-16 right-6 flex gap-4">

            <button
              onClick={onPrev}
              className={`w-[50px] h-[50px] rounded-full shadow-md flex items-center justify-center hover:scale-105 transition ${
                activeArrow === "prev" ? "bg-[#E3A43E]" : "bg-white"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className={`h-5 w-5 ${
                  activeArrow === "prev" ? "text-white" : "text-black"
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M15.5 5.5 9 12l6.5 6.5" />
              </svg>
            </button>

            <button
              onClick={onNext}
              className={`w-[50px] h-[50px] rounded-full shadow-md flex items-center justify-center hover:scale-105 transition ${
                activeArrow === "next" ? "bg-[#E3A43E]" : "bg-white"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className={`h-5 w-5 ${
                  activeArrow === "next" ? "text-white" : "text-black"
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M8.5 5.5 15 12l-6.5 6.5" />
              </svg>
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}
