import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MapPin, Phone, Send, MessageCircle, CheckCircle2 } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = () => {
  setSent(true);
  setTimeout(() => setSent(false), 3500);
};

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      <div className="absolute -top-20 left-1/4 w-[28rem] h-[28rem] rounded-full bg-primary/15 blur-3xl animate-blob" />
      <div className="container mx-auto px-4 relative">
        <div className="max-w-2xl mx-auto text-center reveal">
          <span className="inline-block px-3 py-1 rounded-full glass text-xs font-semibold tracking-wider uppercase text-primary">
            Get in Touch
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            Let's build <span className="gradient-text">something great</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Tell us about your project or pick an internship plan — we usually reply within a few hours.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-4 reveal">
            {[
              { icon: Mail, title: "Email", value: "gravytoriatechsolutions.gts@gmail.com" },
              { icon: Phone, title: "Phone", value: "+91 9361818449" },
              { icon: MapPin, title: "Office", value: "Nehru Gardens, Thirumalayampalayam, Coimbatore, Tamil Nadu – 641 105, India" },
            ].map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.title} className="glass rounded-2xl p-5 flex items-center gap-4 hover-lift">
                  <div className="w-12 h-12 rounded-xl gradient-primary grid place-items-center shadow-glow">
                    <Icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">{c.title}</div>
                    <div className="font-semibold">{c.value}</div>
                  </div>
                </div>
              );
            })}
            <a
              href="https://wa.me/919361818449?text=Hi%20I%20am%20interested%20in%20your%20services"
              target="_blank"
              rel="noreferrer"
              className="block rounded-2xl p-5 hover-lift bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-glow"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur grid place-items-center">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold">Chat on WhatsApp</div>
                  <div className="text-sm text-white/85">Instant replies, 9am – 9pm IST</div>
                </div>
              </div>
            </a>
          </div>

          <form
            action="https://formspree.io/f/mpqblabe" method="POST" onSubmit={onSubmit}
            className="lg:col-span-3 glass rounded-3xl p-8 shadow-soft reveal space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" placeholder="Your name" required className="h-11" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" placeholder="you@example.com" required className="h-11" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">I'm interested in</Label>
              <Input id="subject" name="subject" placeholder="Internship / AI Service / Web Project…" className="h-11" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="msg">Message</Label>
              <Textarea id="msg" name="message" placeholder="Tell us a bit more…" rows={5} required />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full">
              {sent ? (
                <>
                  <CheckCircle2 className="w-5 h-5" /> Message sent!
                </>
              ) : (
                <>
                  Send Message <Send className="w-4 h-4" />
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
