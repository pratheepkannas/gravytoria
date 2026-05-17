import { Button } from "@/components/ui/button";
import { ArrowRight, GraduationCap, Briefcase, Sparkles } from "lucide-react";
import { useMemo } from "react";

export function Hero() {
  const particles = useMemo(
    () =>
      Array.from({ length: 22 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 4 + Math.random() * 10,
        duration: 14 + Math.random() * 18,
        delay: -Math.random() * 20,
        dx: (Math.random() - 0.5) * 120,
        opacity: 0.4 + Math.random() * 0.5,
      })),
    [],
  );

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient"
    >
      {/* Animated gradient layer */}
      <div className="absolute inset-0 animated-gradient-bg opacity-60 mix-blend-soft-light" />

      {/* Grid overlay for depth */}
      <div className="absolute inset-0 grid-overlay opacity-70" />

      {/* Glowing blobs */}
      <div className="absolute -top-40 -left-32 w-[34rem] h-[34rem] rounded-full bg-primary/35 blur-3xl animate-blob" />
      <div className="absolute top-1/3 -right-48 w-[38rem] h-[38rem] rounded-full bg-accent/30 blur-3xl animate-blob [animation-delay:-6s]" />
      <div className="absolute -bottom-48 left-1/4 w-[30rem] h-[30rem] rounded-full bg-primary-glow/35 blur-3xl animate-blob [animation-delay:-12s]" />

      {/* Floating glass shapes */}
      <div className="absolute top-28 left-[8%] w-20 h-20 rounded-3xl glass shadow-soft animate-float hidden md:block" />
      <div className="absolute bottom-36 left-[14%] w-14 h-14 rounded-full glass shadow-soft animate-float-slow hidden md:block" />
      <div className="absolute top-40 right-[10%] w-24 h-24 rounded-[2rem] glass shadow-soft animate-float-slow hidden md:block rotate-12" />
      <div className="absolute bottom-28 right-[18%] w-16 h-16 rounded-2xl glass shadow-soft animate-float hidden md:block -rotate-6" />
      <div className="absolute top-1/2 left-[6%] w-10 h-10 rounded-xl glass shadow-soft animate-float hidden lg:block" />

      {/* Particle field */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <span
            key={p.id}
            className="particle"
            style={{
              left: `${p.left}%`,
              bottom: `-20px`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              opacity: p.opacity,
              ["--dx" as string]: `${p.dx}px`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 pt-32 pb-24 md:pt-40 md:pb-32 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass text-sm font-medium mb-10 shadow-soft animate-fade-up"
            style={{ animationDelay: "0.05s" }}
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span>AI Services + Real Internship Programs</span>
          </div>

          <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.02] tracking-tight">
            <span className="text-reveal-mask">
              <span className="text-reveal-inner" style={{ animationDelay: "0.1s" }}>
                Build Real Skills.
              </span>
            </span>
            <br />
            <span className="text-reveal-mask">
              <span
                className="text-reveal-inner gradient-text"
                style={{ animationDelay: "0.35s" }}
              >
                Work on Real Projects.
              </span>
            </span>
          </h1>

          <p
            className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-up"
            style={{ animationDelay: "0.7s" }}
          >
            We craft cutting-edge AI solutions for forward-thinking businesses and empower students
            with hands-on internships that turn knowledge into expertise.
          </p>

          <div
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5 animate-fade-up"
            style={{ animationDelay: "0.85s" }}
          >
            <div className="btn-glow rounded-2xl">
              <Button variant="hero" size="xl" asChild>
                <a href="#internships">
                  <GraduationCap className="w-5 h-5" />
                  Join Internship
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
            </div>
            <Button variant="glass" size="xl" asChild>
              <a href="#services">
                <Briefcase className="w-5 h-5" />
                Hire Our Services
              </a>
            </Button>
          </div>

          <div
            className="mt-20 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm text-muted-foreground animate-fade-up"
            style={{ animationDelay: "1s" }}
          >
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" /> Trusted by 50+ students
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" /> 100+ students trained
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-glow animate-pulse" /> MSME registered
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
