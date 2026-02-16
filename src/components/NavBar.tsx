"use client";
import React from "react";
import Image from "next/image";

export default function Navbar() {
    const [showStoreModal, setShowStoreModal] = React.useState(false);
    const [showMembershipModal, setShowMembershipModal] = React.useState(false);
    const handleStoreClick = () => setShowStoreModal(true);
    const handleCloseModal = () => setShowStoreModal(false);
    const handleMembershipClick = () => setShowMembershipModal(true);
    const handleCloseMembershipModal = () => setShowMembershipModal(false);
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
  <button
    className="px-5 py-2 rounded-md text-sm font-semibold border border-[#F29D11] text-white bg-transparent hover:bg-[#F29D11] hover:text-black transition-all duration-300"
    onClick={handleStoreClick}
  >
    Store
  </button>

  {/* Membership Button */}
  <button
    className="px-5 py-2 rounded-md text-sm font-semibold border border-[#F29D11] text-white bg-transparent hover:bg-[#F29D11] hover:text-black transition-all duration-300"
    onClick={handleMembershipClick}
  >
    Memberships
  </button>

  {/* Store Modal */}
  {showStoreModal && (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg p-8 relative max-w-md w-full">
        <button className="absolute top-2 right-2 text-gray-500 hover:text-black" onClick={handleCloseModal}>&times;</button>
        <h2 className="text-xl font-bold mb-4">Store Coming Soon!</h2>
        <p className="text-gray-700">Our Stallionz Store will be available soon. Stay tuned for updates!</p>
      </div>
    </div>
  )}

  {/* Membership Modal */}
  {showMembershipModal && (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg p-8 relative max-w-md w-full">
        <button className="absolute top-2 right-2 text-gray-500 hover:text-black" onClick={handleCloseMembershipModal}>&times;</button>
        <h2 className="text-xl font-bold mb-4">Memberships Coming Soon!</h2>
        <p className="text-gray-700">Membership options will be available soon. Please check back later!</p>
      </div>
    </div>
  )}

</div>


        </div>
      </div>

    </header>
  );
}
