import Navbar from "../components/Navbar";
import HomeSection from "../components/HomeSection";
import ProjectSection from "../components/ProjectSection";
import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import { useState } from "react";

export default function Portfolio() {
  const [isDark, setIsDark] = useState(false)
  return (
    <section className={`font-ledger ${isDark ? 'dark' : ''} *:**:transition-all`}>
      <Navbar setIsDark={() => setIsDark(!isDark)} isDark={isDark}/>
      <main className="pt-16 sm:pt-12">
        <HomeSection />
        <ProjectSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </section>
  );
}
