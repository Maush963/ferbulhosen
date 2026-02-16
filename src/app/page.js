import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemAgitation from "@/components/ProblemAgitation";
import Backstory from "@/components/Backstory";
import DualEngineMethod from "@/components/DualEngineMethod";
import Results from "@/components/Results";
import SimplePlan from "@/components/SimplePlan";
import Offer from "@/components/Offer";
import Urgency from "@/components/Urgency";
import CTAFinal from "@/components/CTAFinal";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemAgitation />
        <Backstory />
        <DualEngineMethod />
        <Results />
        <SimplePlan />
        <Offer />
        <Urgency />
        <CTAFinal />
      </main>
      <Footer />
    </>
  );
}
