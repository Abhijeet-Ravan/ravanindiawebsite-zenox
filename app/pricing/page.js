import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import VolumePricing from "../_components/VolumePricing";
import PricingAddOns from "./components/PricingAddOns";
import PricingCapabilities from "./components/PricingCapabilities";
import PricingComparisonTable from "./components/PricingComparisonTable";
import PricingCostExamples from "./components/PricingCostExamples";
import PricingFaqStrip from "./components/PricingFaqStrip";
import PricingHero from "./components/PricingHero";
import PricingPlanCards from "./components/PricingPlanCards";
import PricingTelephonyCosts from "./components/PricingTelephonyCosts";
import "./pricing.css";

export const metadata = {
  title: "Pricing | Agni by Ravan.ai — Transparent INR Pricing for Voice AI",
  description:
    "Agni voice AI pricing in INR. Platform plans from ₹2,999/mo with included minutes + overage rate. Twilio telephony costs explained separately. No dollar conversion, no hidden fees.",
};

export default function PricingPage() {
  return (
    <div className="pr-page">
      <Nav />
      <main className="pr-main">
        <PricingHero />
        <PricingPlanCards />
        <VolumePricing />
        <PricingCapabilities />
        <PricingComparisonTable />
        <PricingAddOns />
        <PricingTelephonyCosts />
        <PricingCostExamples />
        <PricingFaqStrip />
      </main>
      <Footer />
    </div>
  );
}
