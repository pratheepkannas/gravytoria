import { useEffect, useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const items = [
  {
    name: "S.Vishnu Priya ",
    role: "CS Student, Hindusthan College of Arts and science ",
    text: "The internship was very helpful for understanding how projects actually work. I got hands-on experience and learned things that aren’t taught in college",
  },
  {
    name: "Mercy Susan Paul",
    role: "employee, BloomTech",
    text: "The team understood my requirements clearly and delivered a clean, functional solution. Communication was smooth and the final result met our expectations.",
  },
  {
    name: " Lakshman.S",
    role: "Final Year, Sri Krishna College of arts and science ",
    text: "I really liked the way concepts were explained. The guidance and support made it easier to build my project with confidence.",
  },
  {
    name: "S.Mithra",
    role: "Final Year, Sri Krishna College of Engineering and Technology (SKCET)",
    text: "I needed a simple and fast website, and they did a great job. The process was easy and they were supportive throughout.",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const next = () => setI((p) => (p + 1) % items.length);
  const prev = () => setI((p) => (p - 1 + items.length) % items.length);

  useEffect(() => {
    const t = setInterval(next, 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="testimonials" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 -z-10 gradient-mesh opacity-25" />
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center reveal">
          <span className="inline-block px-3 py-1 rounded-full glass text-xs font-semibold tracking-wider uppercase text-primary">
            Testimonials
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            Loved by <span className="gradient-text">students & clients</span>
          </h2>
        </div>

        <div className="mt-14 max-w-3xl mx-auto reveal">
          <div className="relative glass rounded-3xl p-8 md:p-12 shadow-soft overflow-hidden min-h-[260px]">
            <Quote className="absolute top-6 right-6 w-16 h-16 text-primary/10" />
            {items.map((t, idx) => (
              <div
                key={idx}
                className={`transition-all duration-700 ${
                  idx === i
                    ? "opacity-100 translate-x-0 relative"
                    : "opacity-0 translate-x-6 absolute inset-0 p-8 md:p-12 pointer-events-none"
                }`}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-lg md:text-xl leading-relaxed">"{t.text}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full gradient-primary grid place-items-center text-primary-foreground font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full glass grid place-items-center hover:scale-110 transition-transform"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {items.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === i ? "w-8 gradient-primary" : "w-2 bg-border"
                  }`}
                  aria-label={`Go to ${idx + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full glass grid place-items-center hover:scale-110 transition-transform"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
