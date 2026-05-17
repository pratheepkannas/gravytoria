import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 100, suffix: "+", label: "Students Trained" },
  { value: 25, suffix: "+", label: "Projects Delivered" },
  { value: 20, suffix: "+", label: "Mentors" },
  { value: 96, suffix: "%", label: "Satisfaction Rate" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            const duration = 1600;
            const start = performance.now();
            const tick = (t: number) => {
              const p = Math.min(1, (t - start) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              setN(Math.round(value * eased));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.4 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-5xl md:text-6xl font-bold gradient-text">
      {n.toLocaleString()}
      {suffix}
    </div>
  );
}

export function Stats() {
  return (
    <section className="relative py-24">
      <div className="container mx-auto px-4">
        <div className="glass rounded-3xl p-10 md:p-14 shadow-soft reveal">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <Counter value={s.value} suffix={s.suffix} />
                <div className="mt-2 text-sm md:text-base text-muted-foreground font-medium">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
