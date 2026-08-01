import FireflyParticles from "./components/FireflyParticles";
import Footer from "./components/Footer";
import GlassTiltCard from "./components/GlassTiltCard";
import Hero from "./components/Hero";
import About from "./components/About";
import WhyJoinLaunchpad from "./components/WhyJoin";
import CompetitionCategories from "./components/CompetitionCategories";
import PhasesTimeline from "./components/PhasesTimeline";
import Partners from "./components/Partners";
import Faq from "./components/Faq";
import Prizes from "./components/Prizes";
import Register from "./components/Register";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col ">
      <Hero />
      <About />
      <WhyJoinLaunchpad />
      <CompetitionCategories />
      <Prizes />
      <Contact />
      <Register />
      <PhasesTimeline />
      <Partners />
      <Faq />
      <Footer />
    </main>
  );
}
