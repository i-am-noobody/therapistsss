import { Hero } from "../../components/home/Hero";
import { TrustBar } from "../../components/home/trust-bar";
import { AboutPreview } from "../../components/home/about-preview";
import { StatsSection } from "../../components/home/stats-section";
import { CredentialsSection } from "../../components/home/credential-section";
import { WhoIHelpSection } from "../../components/home/who-i-help";
import { ServicesSection } from "../../components/home/services-preview";
import { ProcessSection } from "../../components/home/process-section";
import { OnlineTherapySection } from "../../components/home/online-therapy";
import { Testimonials } from "../../components/home/testimonials";
import { PricingSection } from "../../components/home/pricing-section";
import { FAQSection } from "../../components/home/faq-section";
import { BlogPreview } from "../../components/home/blog-preview";
import { CTASection } from "../../components/home/cta-section";
import { ContactSection } from "../../components/home/contact-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
    </>
  );
}