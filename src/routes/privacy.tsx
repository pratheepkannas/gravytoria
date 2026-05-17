import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Gravytoria Tech Solutions" },
      { name: "description", content: "How Gravytoria Tech Solutions collects, uses, and protects your information." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="container mx-auto px-4 py-20 max-w-3xl">
      <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">← Back to home</Link>
      <h1 className="font-display text-4xl font-bold mt-4 mb-6">Privacy Policy</h1>
      <div className="space-y-4 text-muted-foreground leading-relaxed">
        <p>At Gravytoria Tech Solutions, we respect your privacy. This policy explains what data we collect and how we use it.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">Information We Collect</h2>
        <p>We collect information you provide via our contact form (name, email, message) to respond to your inquiries.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">How We Use It</h2>
        <p>Your information is used solely to communicate with you about our services and internship programs. We never sell your data.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">Contact</h2>
        <p>For privacy-related questions, email gravytoriatechsolutions.gts@gmail.com.</p>
      </div>
    </main>
  );
}
