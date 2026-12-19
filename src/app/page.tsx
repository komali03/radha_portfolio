import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MotionRoot } from "@/components/Reveal";
import { Skills } from "@/components/Skills";
import { Work } from "@/components/Work";
import { site } from "@/content/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Software Engineer",
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
  email: `mailto:${site.email}`,
  url: site.url,
  sameAs: Object.values(site.links),
  alumniOf: "VIT-AP University",
  knowsAbout: ["Generative AI", "Agentic AI", "Retrieval-Augmented Generation", "Multi-agent systems", "Enterprise search"],
};

export default function Home() {
  return (
    <MotionRoot>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />
    </MotionRoot>
  );
}
