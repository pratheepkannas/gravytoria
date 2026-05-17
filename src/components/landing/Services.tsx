import { useState } from "react";
import { Brain, Code2, GraduationCap, FileText, ArrowUpRight, Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    desc: "We build practical AI solutions that help your business work smarter and faster.",
    long: "We build smart AI solutions that help businesses automate tasks, understand data, and improve decision-making.From chatbots to data analysis, we handle everything from idea to deployment in a simple and efficient way.",
    features: [
      "AI chatbots for websites and business use",
      "Image processing and basic automation",
      "Data analysis and prediction models",
      "Custom AI solutions based on your needs",
      "Workflow automation to save time",
    ],
  },
  {
    icon: Code2,
    title: "Web Development",
desc: "Modern, fast, and user-friendly websites built for your needs.",
long: "We create clean and responsive websites that help your business grow. Whether you need a simple website, portfolio, or a complete web application, we focus on performance, easy navigation, and a great user experience.",
features: [
  "Business and portfolio websites",
  "Custom web applications",
  "E-commerce websites",
  "User login and dashboard features",
  "Fast, mobile-friendly design",
],
  },
  {
    icon: GraduationCap,
    title: "Student Projects",
desc: "Guidance and support to help you build your own final year project.",
long: "We help students develop strong academic projects by guiding them step-by-step. From idea selection to building and explaining the project, we focus on helping you understand and complete your work with confidence.",
features: [
  "Project idea selection and guidance",
  "Step-by-step development support",
  "Code explanation and understanding",
  "Basic documentation and presentation help",
  "Doubt clearing and support sessions",
],
  },
  {
    icon: FileText,
    title: "Resume & Portfolio",
desc: "Build a clear and professional resume and portfolio to showcase your skills.",
long: "We help you create a simple, well-structured resume and guide you in building a basic portfolio to present your work. Our focus is to help you clearly show your skills and projects to recruiters.",
features: [
  "Resume structure and content guidance",
  "Simple and clean resume design",
  "Portfolio creation guidance",
  "Project presentation tips",
  "Feedback and improvement suggestions",
],
  },
];

export function Services() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const active = openIndex !== null ? services[openIndex] : null;
  const ActiveIcon = active?.icon;

  return (
    <section id="services" className="relative py-28">
      <div className="absolute inset-0 -z-10 gradient-mesh opacity-30" />
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center reveal">
          <span className="inline-block px-3 py-1 rounded-full glass text-xs font-semibold tracking-wider uppercase text-primary">
            Our Services
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            Solutions that <span className="gradient-text">scale with you</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            From enterprise AI to your first portfolio — we deliver outcomes, not just code.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <button
                key={s.title}
                onClick={() => setOpenIndex(i)}
                className="reveal group relative glass rounded-3xl p-7 hover-lift overflow-hidden text-left"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="absolute -top-20 -right-20 w-44 h-44 rounded-full bg-gradient-to-br from-primary/30 to-accent/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl gradient-primary grid place-items-center shadow-glow group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  <div className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1">
                    Learn more <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <Dialog open={openIndex !== null} onOpenChange={(o) => !o && setOpenIndex(null)}>
        <DialogContent className="max-w-2xl glass border-white/40 rounded-3xl">
          {active && ActiveIcon && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl gradient-primary grid place-items-center shadow-glow">
                    <ActiveIcon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <div>
                    <DialogTitle className="text-2xl font-bold">{active.title}</DialogTitle>
                    <DialogDescription className="text-sm mt-1">{active.desc}</DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="mt-2">
                <p className="text-muted-foreground leading-relaxed">{active.long}</p>

                <h4 className="mt-6 font-semibold text-sm uppercase tracking-wider text-primary">
                  What's included
                </h4>
                <ul className="mt-3 space-y-2">
                  {active.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 w-5 h-5 rounded-full gradient-primary grid place-items-center shrink-0">
                        <Check className="w-3 h-3 text-primary-foreground" />
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Button variant="hero" size="lg" asChild className="flex-1">
                    <a href="#contact" onClick={() => setOpenIndex(null)}>
                      Get Started
                    </a>
                  </Button>
                  <Button variant="glass" size="lg" onClick={() => setOpenIndex(null)}>
                    Close
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
