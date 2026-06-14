import { Hero } from "../src/components/home/Hero";


import { StatsSection } from "../src/components/home/stats-section";
import { AboutPreview } from "../src/components/home/about-preview";
import { Specializations } from "../src/components/home/specializations";
import { ProcessSection } from "../src/components/home/process-section";
import { Testimonials } from "../src/components/home/testimonials";
import { FAQSection } from "../src/components/home/faq-section";
import { BlogPreview } from "../src/components/home/blog-preview";
import { CTASection } from "../src/components/home/cta-section";
import { TrustBar } from "@/src/components/home/trust-bar";
import { CredentialsSection } from "@/src/components/home/credential-section";
import { WhoIHelpSection } from "@/src/components/home/who-i-help";
import { ServicesSection } from "@/src/components/home/services-preview";
import { OnlineTherapySection } from "@/src/components/home/online-therapy";
import { PricingSection } from "@/src/components/home/pricing-section";
import { ContactSection } from "@/src/components/home/contact-section";

export default function HomePage() {
  return (
    <>
   <Hero />
<TrustBar />
<AboutPreview />
<CredentialsSection />
<WhoIHelpSection />
<ServicesSection />
<ProcessSection />
<OnlineTherapySection />
<Testimonials />
<PricingSection />
<FAQSection />
<BlogPreview />
<CTASection />
<ContactSection />
    </>
  );
}