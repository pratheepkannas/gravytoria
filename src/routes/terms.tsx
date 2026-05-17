import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — Gravytoria Tech Solutions" },
      { name: "description", content: "Terms governing the use of Gravytoria Tech Solutions services and programs." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <main className="container mx-auto px-4 py-20 max-w-3xl">
      <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">← Back to home</Link>
      <h1 className="font-display text-4xl font-bold mt-4 mb-6">Terms of Service</h1>
      <div className="space-y-4 text-muted-foreground leading-relaxed">
        <p>By using Gravytoria Tech Solutions services, you agree to the following terms.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">Use of Services</h2>
        <p>Our internships, courses, and consulting services are offered as-is. You agree to use them lawfully and respectfully.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">Intellectual Property</h2>
        <p>All content, course materials, and branding belong to Gravytoria Tech Solutions and may not be redistributed without permission.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">Contact</h2>
        <p>Questions? Email gravytoriatechsolutions.gts@gmail.com.</p>
      </div>
    </main>
  );
}
