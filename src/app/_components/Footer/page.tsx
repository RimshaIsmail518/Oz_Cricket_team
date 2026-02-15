"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <footer className="w-full bg-black text-white">

      {/* ================= TOP PSL SECTION ================= */}
      <div className="max-w-7xl mx-auto text-center py-12 px-6">
        <div className="flex justify-center mb-4">
          <Image
            src="/Footer/PSL Logo.png"
            alt="PSL Logo"
            width={60}
            height={60}
          />
        </div>

        <h2 className="text-2xl md:text-2xl font-semibold tracking-wide">
          ARE YOU EXCITED FOR PSL 11? CHECK OUT THE FIXTURES
        </h2>

        <button className="mt-6 bg-[#E0A23B] hover:bg-[#c88f2f] transition-all duration-300 px-6 py-3 rounded-md text-white font-semibold text-sm hover:scale-105">
          View PSL 11 Fixtures
        </button>

        {/* Dotted Divider aligned with container */}
        <div className="border-t border-dashed border-white/30 mt-8 mx-7"></div>
      </div>

      {/* ================= MAIN FOOTER WITH BACKGROUND ================= */}
      <div className="relative overflow-hidden">

        {/* Background Image */}
        <Image 
          src="/Footer/Footer_bg.png"
          alt="Footer Background"
          fill
          className="object-cover"
          priority
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/15"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-20 pt-8 pb-10 animate-fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

            {/* ========== COLUMN 1 ========== */}
            <div>

              <div className="flex flex-col items-start leading-6">
               <Image
  src="/Footer/Sialkot Stallionz Logo.png"
  alt="Logo"
  width={110}
  height={110}
  className="-mt-1"
/>


                <p className="text-sm text-white mt-0 relative top-0">
                  © 2026 SIALKOT STALLIONZ. <br />
                  OZ DEVELOPER PVT. LTD. <br />
                  ALL RIGHTS RESERVED.
                </p>
              </div>

              <p className="mt-6 text-xs text-white/50 uppercase tracking-wider">
                Social Media Channels
              </p>

              <div className="flex gap-4 mt-4">
                {[
                  "twitter Logo.png",
                  "facebook Logo.png",
                  "instagram Logo.png",
                  "youtube Logo.png",
                  "tiktok Logo.png",
                ].map((icon, i) => (
                  <Image
                    key={i}
                    src={`/Footer/${icon}`}
                    alt="social"
                    width={20}
                    height={20}
                    className="hover:scale-110 transition-transform duration-300 cursor-pointer"
                  />
                ))}
              </div>
            </div>

            {/* ========== COLUMN 2 ========== */}
            <div>
              <h3 className="text-lg font-semibold mb-4">
                #SStallionz
              </h3>
              <p className="text-sm text-white/70">
                Pride | Power | Passion
              </p>
            </div>

            {/* ========== COLUMN 3 ========== */}
            <div>
              <h3 className="text-lg font-semibold mb-6">
                Learn More
              </h3>

              <ul className="space-y-4 text-sm text-white/70">
                {[
                  "About Us",
                  "Fixtures",
                  "Stallionz Store",
                  "Stallionz Memberships",
                  "Stallionz TV",
                  "Privacy Policy",
                ].map((item, index) => (
                  <li key={index}>
                    <Link
                      href="#"
                      className="hover:text-[#E0A23B] transition-colors duration-300"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ========== COLUMN 4 ========== */}
            <div className="relative right-15">
              <h3 className="text-lg font-semibold mb-4 ">
                Our Newsletter
              </h3>

              <p className="text-sm text-white/70 mb-6">
                Subscribe to our newsletter to get our news & deals delivered to you.
              </p>

              <form
                onSubmit={handleSubscribe}
                className="flex items-start"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email to sign up"
                  className="flex-1 px-4 py-3 rounded-l-md bg-white text-black text-sm focus:outline-none"
                />

                <button
                  type="submit"
                  className="bg-[#E0A23B] px-5 py-3 rounded-r-md text-black font-semibold text-sm hover:bg-[#c88f2f] transition-all duration-300"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM COPYRIGHT BAR ================= */}
      <div className="bg-black border-t border-white/10">
        <div className="max-w-6xl mx-auto px-10 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-white/60">
          <p>© 2025 Sialkot Stallionz. All rights reserved.</p>

          <div className="flex gap-4 mt-4 md:mt-0">
            <Link
              href="#"
              className="hover:text-[#E0A23B] transition-colors duration-300"
            >
              Privacy Policy
            </Link>
            |
            <Link
              href="#"
              className="hover:text-[#E0A23B] transition-colors duration-300"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
