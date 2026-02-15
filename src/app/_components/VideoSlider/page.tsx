"use client";

import { useMemo, useState, useCallback } from "react";
import Image from "next/image";
import VideoSlide from "@/components/VideoSlide";

type ArrowState = "prev" | "next" | null;

export default function VideoSliderSection() {
  const slides = useMemo(
    () => [
      { image: "/video_slide/all player.png" },
      { image: "/video_slide/bg.png" },
      { image: "/video_slide/all player.png" },
    ],
    []
  );

  const heroContent = {
    title: "Join the Stallionz Family",
    description:
      "Hum Sialkot Stallionz. Become part of the 10,000+ growing STALLIONZ. We look forward to welcoming you in the family.",
    ctaLabel: "Become a Member",
  };

  const [activeIndex, setActiveIndex] = useState(0);
  const [activeArrow, setActiveArrow] = useState<ArrowState>(null);

  const total = slides.length;

  const goPrev = useCallback(() => {
    setActiveArrow("prev");
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveArrow("next");
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goToSlide = useCallback((index: number) => {
    setActiveArrow(null);
    setActiveIndex(index);
  }, []);

  return (
   <section
  id="fixtures"
  className="relative w-full overflow-hidden py-9"
>

  {/* Background Layer (Fully Separate) */}
  <div
    className="absolute inset-0 -z-10"
    style={{
      backgroundImage: "url('/video_slide/start_bg.png')",
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  />

  {/* Overlay Image */}
  <div className="absolute inset-0 -z-10 pointer-events-none">
    <Image
      src="/video_slide/bg.png"
      alt=""
      fill
      className="object-cover opacity-60"
      priority
    />
  </div>

  {/* Slider Content */}
  <div className="relative max-w-7xl mx-auto px-2">
    <div className="relative h-[420px] lg:h-[680px]">

      <VideoSlide
        title={heroContent.title}
        description={heroContent.description}
        ctaLabel={heroContent.ctaLabel}
        image={slides[activeIndex].image}
        onPrev={goPrev}
        onNext={goNext}
        activeArrow={activeArrow}
      />

      {/* DOTS */}
      <div className="pt-190 pl-120 flex justify-start gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`rounded-full transition-all duration-300 ${
              index === activeIndex
                ? "w-4 h-4 bg-[#E3A43E]"
                : "w-3 h-3 bg-[#E3A43E]/30"
            }`}
          />
        ))}
      </div>

    </div>
  </div>

  {/* Bottom Text (Now Fully Separate) */}
  <div className="relative max-w-7xl mx-auto px-2 mt-[-9px] top-[-55]">
    <div className="max-w-md pl-12">
      <p className="text-xs uppercase tracking-[0.2em] text-[#E3A43E]">
        Latest Videos
      </p>
      <p className="mt-3 text-base text-black/80 leading-relaxed">
        Check out some of the latest <br />
        content straight out of <br />
        <span className="font-semibold underline text-black">
          SIALKOT STALLIONZ
        </span>
      </p>
    </div>
  </div>

</section>

  );
}
