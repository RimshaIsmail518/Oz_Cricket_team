"use client";

import Image from "next/image";

export default function Navbar() {
  return (
    <header className="absolute top-0 left-0 w-full z-50">
      
      {/* Background Image */}
      <div className="relative h-[80px] w-full">

       <Image
  src="/gallery/Nav_bg.png"
  alt="Navigation Background"
  fill
  priority
  className="object-cover opacity-50"
/>


        {/* Optional Overlay for opacity control */}
        <div className="absolute inset-0 bg-black/10" />

        {/* Navbar Content */}
        <div className="relative z-10 h-full px-12 flex items-center justify-between">

          {/* Logo */}
          <Image
            src="/player/Sialkot Stallionz Logo.png"
            alt="Logo"
            width={83}
            height={85}
          />

          {/* Center Menu */}
          <nav className="hidden md:flex gap-10 text-white text-sm uppercase tracking-wider">
            <a href="#home" className="hover:text-[#F29D11] transition">Home</a>
            <a href="#team" className="hover:text-[#F29D11] transition">Team</a>
            <a href="#fixtures" className="hover:text-[#F29D11] transition">Fixtures</a>
            <a href="#press-release" className="hover:text-[#F29D11] transition">Press Release</a>
            <a href="#news" className="hover:text-[#F29D11] transition">News</a>
            <a href="#gallery" className="hover:text-[#F29D11] transition">Gallery</a>
          </nav>

          {/* Right Buttons */}
         <div className="flex gap-3">

  {/* Store Button */}
  <button className="px-5 py-2 rounded-md text-sm font-semibold 
    border border-[#F29D11] 
    text-white bg-transparent 
    hover:bg-[#F29D11] hover:text-black 
    transition-all duration-300">
    Store
  </button>

  {/* Membership Button */}
  <button className="px-5 py-2 rounded-md text-sm font-semibold 
    border border-[#F29D11] 
    text-white bg-transparent 
    hover:bg-[#F29D11] hover:text-black 
    transition-all duration-300">
    Memberships
  </button>

</div>


        </div>
      </div>

    </header>
  );
}
