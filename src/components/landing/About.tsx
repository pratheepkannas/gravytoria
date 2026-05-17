import { Target, Eye, Sparkles } from "lucide-react";

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    desc: "To bridge the gap between academic learning and real-world experience by helping students build practical skills and enabling businesses to adopt smart AI solutions.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    desc: "To become a platform where students grow into confident developers and innovators by working on real projects and gaining industry-ready experience.",
  },
  {
    icon: Sparkles,
    title: "What We Do",
    desc: "We provide AI and web-based solutions to clients while offering hands-on internship programs that help students learn by building real projects.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="absolute inset-0 -z-10 gradient-mesh opacity-20" />
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <span className="inline-block px-3 py-1 rounded-full glass text-xs font-semibold tracking-wider uppercase text-primary">
              About Us
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
              We're a team of <span className="gradient-text">passionate developers, mentors</span> and AI enthusiasts.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Gravytoria Tech Solutions was started with a simple goal — to make AI and technology more accessible for students and businesses.
             We help startups and individuals build smart digital solutions, while also guiding students through hands-on internship programs where they don’t just learn — they build real projects.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              From developing practical projects to delivering modern web and AI solutions, we focus on creating value, learning by doing, and growing together.

Every student who joins us gains real experience, project exposure, and the confidence to step into the industry.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { k: "100+", v: "Students Trained" },
                { k: "20+", v: "Mentors" },
                { k: "4★", v: "Avg Rating" },
              ].map((s) => (
                <div key={s.v} className="glass rounded-2xl p-4 text-center">
                  <div className="text-2xl font-bold gradient-text">{s.k}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            {pillars.map((p, i) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="reveal glass rounded-3xl p-6 hover-lift flex gap-5"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className="shrink-0 w-14 h-14 rounded-2xl gradient-primary grid place-items-center shadow-glow">
                    <Icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{p.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
