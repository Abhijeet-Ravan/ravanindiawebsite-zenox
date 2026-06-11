import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import FAQExperience from "./FAQExperience";
import {
  FAQ_FEATURED_QUESTIONS,
  FAQ_SECTIONS,
  FAQ_TOTAL_COUNT,
} from "./faqData";
import "./faq.css";

export const metadata = {
  title: "FAQ | Agni by Ravan.ai — Voice AI Questions Answered",
  description:
    "Comprehensive answers about Agni voice AI — features, pricing, integrations, compliance, call settings, languages, campaigns, and API access.",
};

export default function FAQPage() {
  return (
    <div className="faq-page">
      <Nav />
      <main className="faq-main">
        <FAQExperience
          sections={FAQ_SECTIONS}
          featuredQuestions={FAQ_FEATURED_QUESTIONS}
          totalQuestions={FAQ_TOTAL_COUNT}
        />
      </main>
      <Footer />
    </div>
  );
}
