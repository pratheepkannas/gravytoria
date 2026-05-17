import { Rocket, ShieldCheck, Users, Zap, Trophy, HeartHandshake } from "lucide-react";

const points = [
  
  { icon: Rocket, title: "Real Projects", desc: "Work on practical projects, not just theory." },
  { icon: Users, title: "Mentor Support", desc: "Get guidance and support throughout your learning." },
  { icon: ShieldCheck, title: "Certificates", desc: "Receive a certificate after completing the program." },
  { icon: Zap, title: "On-Time Work", desc: "We aim to deliver projects within the promised time." },
  { icon: Trophy, title: "Career Support", desc: "Basic resume and interview guidance." },
  { icon: HeartHandshake, title: "Community", desc: "Be part of a growing student community." }

];

export function WhyUs() {
  return (
    <section id="why" className="relative py-28">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center reveal">
          <span className="inline-block px-3 py-1 rounded-full glass text-xs font-semibold tracking-wider uppercase text-primary">
            Why Choose Us
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            Built for <span className="gradient-text">outcomes</span>, not just hours.
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((p, i) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="reveal flex gap-4 p-6 rounded-2xl glass hover-lift"
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <div className="shrink-0 w-12 h-12 rounded-xl gradient-primary grid place-items-center shadow-glow">
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{p.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
