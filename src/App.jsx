import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import ProblemIntro from "./components/ProblemIntro.jsx";
import ComparisonSection from "./components/ComparisonSection.jsx";
import ProblemMarquee from "./components/ProblemMarquee.jsx";
import PhilosophySection from "./components/PhilosophySection.jsx";
import SolutionSection from "./components/SolutionSection.jsx";
import HowItWorksCohort from "./components/HowItWorksCohort.jsx";
import FoundingMembers from "./components/FoundingMembers.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <main className="min-h-screen w-full relative bg-[#0B0B0D] overflow-x-hidden selection:bg-[#6C3BFF] selection:text-white flex flex-col items-center">
      <div className="w-full max-w-[1440px] flex flex-col shadow-2xl bg-[#0B0B0D]">
        <Navbar />
        <Hero />
        <ProblemIntro />
        <ComparisonSection />
        <ProblemMarquee />
        <PhilosophySection />
        <SolutionSection />
        <HowItWorksCohort />
        <FoundingMembers />
        <Footer />
      </div>
    </main>
  );
}
