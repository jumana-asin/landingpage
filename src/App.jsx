import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import ProblemSolution from "./components/ProblemSolution.jsx";
import Features from "./components/Features.jsx";
import WhiteLabel from "./components/WhiteLabel.jsx";
import AISection from "./components/AISection.jsx";
import TargetCustomers from "./components/TargetCustomers.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Benefits from "./components/Benefits.jsx";
import Comparison from "./components/Comparison.jsx";
import UserRoles from "./components/UserRoles.jsx";
import Pricing from "./components/Pricing.jsx";
import FAQ from "./components/FAQ.jsx";
import FinalCTA from "./components/FinalCTA.jsx";
import Footer from "./components/Footer.jsx";
import DemoModal from "./components/DemoModal.jsx";
import "./App.css";

function App() {
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;

    const sections = document.querySelectorAll("main > section:not(.hero)");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );

    sections.forEach((section) => {
      section.classList.add("section-reveal");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const openDemo = () => setDemoOpen(true);

  return (
    <>
      <Navbar onOpenDemo={openDemo} />
      <main>
        <Hero onOpenDemo={openDemo} />
        <About />
        <ProblemSolution />
        <Features />
        <WhiteLabel />
        <AISection />
        <TargetCustomers />
        <HowItWorks />
        <Benefits />
        <Comparison />
        <UserRoles />
        <Pricing onOpenDemo={openDemo} />
        <FAQ onOpenDemo={openDemo} />
        <FinalCTA onOpenDemo={openDemo} />
      </main>
      <Footer />
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </>
  );
}

export default App;
