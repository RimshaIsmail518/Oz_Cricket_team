"use client";

import Image from "next/image";

interface HeroSlideProps {
  title: string;
  description: string;
  button: string;
  image: string;
}

export default function HeroSlide({
  title,
  description,
  button,
  image,
}: HeroSlideProps) {
  return (
    <div className="relative h-full flex items-center">

      {/* Yellow Curve */}
      <Image
        src="/video_slide/yellow_curve.png"
        alt="Yellow Curve"
        width={900}
        height={500}
        className="absolute top-0 left-0"
      />

      {/* Left Content */}
      <div className="relative z-10 pl-32 max-w-xl text-black">
        <Image
          src="/Footer/Sialkot Stallionz Logo.png"
          alt="Logo"
          width={150}
          height={150}
          className="mb-6"
        />

        <h2 className="text-3xl font-bold mb-4">
          {title}
        </h2>

        <p className="mb-6 text-sm leading-relaxed">
          {description}
        </p>

        <button className="bg-black text-white px-6 py-3 rounded-md text-sm hover:bg-gray-800 transition">
          {button}
        </button>
      </div>

      {/* Right Image */}
      <div className="absolute right-20 bottom-0 z-10">
        <Image
          src={image}
          alt="Players"
          width={900}
          height={600}
          className="rounded-3xl"
        />
      </div>
    </div>
  );
}
