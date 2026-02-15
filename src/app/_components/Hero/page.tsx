"use client";

import Image from "next/image";
import SponsorsBar from "@/components/SponsorsBar";
import Navbar from "@/components/NavBar";

export default function HeroSection() {
  return (
    <section id="home" className="relative h-[700px] w-full overflow-hidden">
      <Navbar/>

      {/* Background */}
<Image
  src="/gallery/Gallery_bg.png"
  alt="Hero Background"
  fill
  priority
  className="object-cover object-[80%_0%]"
/>





      {/* Overlay Glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-black/10" />

      {/* Players */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[85%] max-w-[1200px]">
        <Image
          src="/gallery/Group Player.png"
          alt="Players"
          width={1200}
          height={600}
          className="object-contain"
        />
      </div>

      {/* PSL Logo with Background Shape */}
    <div
  className="absolute
  w-[125px] h-[82px]
  top-[156px] right-0
  bg-black/[0.77]
  rounded-tl-[100px] rounded-bl-[100px]
  flex items-center justify-center"
>
  <Image
    src="/gallery/PSL Logo.png"
    alt="PSL Logo"
    width={86}
    height={61}
  />
</div>


      {/* Sponsors Bar */}
      <SponsorsBar />

    </section>
  );
}
