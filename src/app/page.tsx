import Announcement from "@/components/Announcement";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import KeyFigures from "@/components/KeyFigures";
import LunchStrip from "@/components/LunchStrip";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import Bureau from "@/components/Bureau";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <Announcement />
      <Header />
      <main id="contenu">
        <Hero />
        <KeyFigures />
        <LunchStrip />
        <About />
        <Projects />
        <Timeline />
        <Bureau />
      </main>
      <Footer />
    </>
  );
}
