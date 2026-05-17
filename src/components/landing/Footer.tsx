import { Sparkles, Linkedin, Instagram } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="relative pt-16 pb-8 border-t border-border/60">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 font-display font-bold text-lg">
              <span className="grid place-items-center w-9 h-9 rounded-xl gradient-primary shadow-glow">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </span>
              <span className="gradient-text">Gravytoria Tech Solutions</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground max-w-sm">
              AI-first studio empowering students with real internships and helping startups
              ship intelligent products faster.
            </p>
            <div className="mt-5 flex gap-3">
              <a
  href="https://www.instagram.com/gravytoria_techsolutions?igsh=MWg1MjQ4Z256NmE2Zg=="
  target="_blank"
  rel="noreferrer"
  className="w-10 h-10 rounded-xl glass grid place-items-center hover:scale-110 transition-transform"
  aria-label="Instagram"
>
  <Instagram className="w-4 h-4" />
</a>

<a
  href="linkedin.com/company/gravytoria-tech-solutions"
  target="_blank"
  rel="noreferrer"
  className="w-10 h-10 rounded-xl glass grid place-items-center hover:scale-110 transition-transform"
  aria-label="LinkedIn"
>
  <Linkedin className="w-4 h-4" />
</a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#services" className="hover:text-foreground">Services</a></li>
              <li><a href="#internships" className="hover:text-foreground">Internships</a></li>
              <li><a href="#why" className="hover:text-foreground">Why Us</a></li>
              <li><a href="#contact" className="hover:text-foreground">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/privacy" className="hover:text-foreground">Privacy</Link></li>
              <li><Link to="/terms" className="hover:text-foreground">Terms</Link></li>
              <li><Link to="/refund" className="hover:text-foreground">Refund Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/60 flex flex-col items-center justify-center gap-3 text-xs text-muted-foreground text-center">
          <p>
            Founded by <span className="text-foreground font-semibold">Darshana Balamurugan - Founder</span>
            {" "}&amp;{" "}
            <span className="text-foreground font-semibold">Lavanya Balachandran - Co-founder </span>
          </p>
          <p>© {new Date().getFullYear()} Gravytoria Tech Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
