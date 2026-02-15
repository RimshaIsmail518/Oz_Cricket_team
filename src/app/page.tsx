import PartnersSection from "./_components/PartnerSection/page";
import SponsorsSection from "./_components/Sponsor/page";
import Footer from "./_components/Footer/page";
import StoreCard from "./_components/Store/page";
import VideoSliderSection from "./_components/VideoSlider/page";
import FeaturedPlayersSection from "./_components/Featured/page";
import HeroSection from "./_components/Hero/page";


export default function Home() {
  return (
    <>
    <HeroSection/>
    <FeaturedPlayersSection/>
    <VideoSliderSection />
    <StoreCard/>
    <SponsorsSection/>
      <PartnersSection />
      <Footer/>
    </>
  );
}
