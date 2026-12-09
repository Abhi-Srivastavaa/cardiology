import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StrategyAndCompliance } from './components/StrategyAndCompliance';
import { VideoProgramme } from './components/VideoProgramme';
import { ProductionAndWorkflow } from './components/ProductionAndWorkflow';
import { InvestmentSection } from './components/InvestmentSection';
import { NextStepsAndSignOff } from './components/NextStepsAndSignOff';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0D0D10]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StrategyAndCompliance />
        <VideoProgramme />
        <ProductionAndWorkflow />
        <InvestmentSection />
        <NextStepsAndSignOff />
      </main>
      <Footer />
    </div>
  );
}
