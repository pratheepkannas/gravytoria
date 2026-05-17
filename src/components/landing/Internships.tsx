import { Button } from "@/components/ui/button";
import {
  Palette,
  Brain,
  Cpu,
  BarChart3,
  Blocks,
  Code2,
  Database,
  Sparkles,
} from "lucide-react";

const courses = [
  
  {
    name: "Canva Design",
    tagline: "Create stunning visuals with ease",
    icon: Palette,
    tags: ["Graphic Design", "Branding", "Social Media"],
    gradient: "from-pink-500/20 to-purple-500/20",
  },
  {
    name: "NLP",
    tagline: "Work with text and language data",
    icon: Brain,
    tags: ["Text Processing", "Chatbots", "AI Basics"],
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    name: "Machine Learning",
    tagline: "Build smart prediction models",
    icon: Cpu,
    tags: ["Data Models", "Training", "Prediction"],
    gradient: "from-violet-500/20 to-indigo-500/20",
  },
  {
    name: "Power BI",
    tagline: "Turn data into insights",
    icon: BarChart3,
    tags: ["Dashboards", "Reports", "Analytics"],
    gradient: "from-amber-500/20 to-orange-500/20",
  },
  {
    name: "Blender",
    tagline: "Create 3D designs and animations",
    icon: Blocks,
    tags: ["3D Design", "Animation", "Rendering"],
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    name: "Web Development",
    tagline: "Build modern websites and apps",
    icon: Code2,
    tags: ["Frontend", "Backend", "APIs"],
    gradient: "from-sky-500/20 to-blue-500/20",
  },
  {
    name: "Data Science",
    tagline: "Analyze data and find insights",
    icon: Database,
    tags: ["Data Analysis", "Visualization", "Insights"],
    gradient: "from-fuchsia-500/20 to-pink-500/20",
  },
  {
    name: "Generative AI",
    tagline: "Create AI-powered content and tools",
    icon: Sparkles,
    tags: ["AI Tools", "Prompting", "Automation"],
    gradient: "from-cyan-500/20 to-blue-500/20",
  }

];

export function Internships() {
  return (
    <section id="internships" className="relative py-28 overflow-hidden">
      <div className="absolute -top-20 right-0 w-[30rem] h-[30rem] rounded-full bg-primary/15 blur-3xl animate-blob" />
      <div className="absolute bottom-0 left-0 w-[26rem] h-[26rem] rounded-full bg-accent/15 blur-3xl animate-blob [animation-delay:-8s]" />

      <div className="container mx-auto px-4 relative">
        <div className="max-w-2xl mx-auto text-center reveal">
          <span className="inline-block px-3 py-1 rounded-full glass text-xs font-semibold tracking-wider uppercase text-primary">
            Internship Programs
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            Courses we <span className="gradient-text">offer</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Industry-relevant skills taught with real projects, mentorship, and certificates.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((c, i) => {
            const Icon = c.icon;
            return (
              <div
                key={c.name}
                className="reveal group relative rounded-3xl p-6 glass shadow-card hover-lift transition-all overflow-hidden"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${c.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl gradient-primary grid place-items-center shadow-glow">
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>

                  <h3 className="mt-5 text-lg font-bold">{c.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{c.tagline}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {c.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 flex justify-center reveal">
          <Button variant="hero" size="lg" asChild>
            <a href="#contact">Enroll in a Course</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
