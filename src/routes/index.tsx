import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Services } from "@/components/landing/Services";
import { About } from "@/components/landing/About";
import { Internships } from "@/components/landing/Internships";
import { WhyUs } from "@/components/landing/WhyUs";
import { Stats } from "@/components/landing/Stats";
import { Testimonials } from "@/components/landing/Testimonials";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Gravytoria Tech Solutions — AI Services & Student Internships" },
      {
        name: "description",
        content:
          "Gravytoria Tech Solutions builds production-grade AI solutions for businesses and runs hands-on internship programs that turn students into shipped engineers.",
      },
      { property: "og:title", content: "Gravytoria Tech Solutions — AI Services & Student Internships" },
      {
        property: "og:description",
        content: "Build real skills. Work on real projects. AI services + premium student internships.",
      },
    ],
  }),
});

function Index() {
  useReveal();
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Internships />
        <Stats />
        <WhyUs />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
