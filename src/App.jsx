import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Tracks from "./components/Tracks.jsx";
import Sponsors from "./components/Sponsors.jsx";
import People from "./components/People.jsx";
import Prizes from "./components/Prizes.jsx";
import Schedule from "./components/Schedule.jsx";
import Register from "./components/Register.jsx";
import FAQ from "./components/FAQ.jsx";
import Footer from "./components/Footer.jsx";
import MobileCTA from "./components/MobileCTA.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import { useLenis } from "./hooks/useLenis.js";
import Gallery from "./components/Gallery.jsx";
import Showcase from "./components/Showcase.jsx";


export default function App() {
  // Smooth scroll ON
  useLenis({ enabled: false });

  return (
    <div className="relative min-h-screen bg-[#070A12] text-white overflow-x-hidden">
      <CustomCursor />

      {/* Ambient Orbs */}
      {/* Premium background (clean, award style) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.12),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(168,85,247,0.10),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_90%,rgba(34,211,238,0.06),transparent_55%)]" />
        <div className="absolute inset-0 bg-grid opacity-[0.35]" />
        <div className="absolute inset-0 vignette" />
      </div>


      <Navbar />
      <main className="relative bg-noise">
        <Hero />
        <div className="section-divider my-2" />

        <About />
        <Showcase />
        <Gallery />
        <Tracks />
        <Sponsors />
        <People />
        <Prizes />
        <Sponsors />
        <Schedule />
        <Register />
        <FAQ />
        <Footer />

        <MobileCTA />
      </main>
    </div>
  );
}
