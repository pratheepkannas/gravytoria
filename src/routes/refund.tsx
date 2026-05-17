import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/refund")({
  head: () => ({
    meta: [
      { title: "Refund Policy — Gravytoria Tech Solutions" },
      { name: "description", content: "Refund eligibility and process for Gravytoria Tech Solutions programs." },
    ],
  }),
  component: RefundPage,
});

function RefundPage() {
  return (
    <main className="container mx-auto px-4 py-20 max-w-3xl">
      <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">← Back to home</Link>
      <h1 className="font-display text-4xl font-bold mt-4 mb-6">Refund Policy</h1>
      <div className="space-y-4 text-muted-foreground leading-relaxed">
        <p>We want you to be satisfied with our programs. Here's how refunds work.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">Eligibility</h2>
        <p>Refund requests must be made within 7 days of enrollment and before completing more than 20% of the program.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">Process</h2>
        <p>Email gravytoriatechsolutions.gts@gmail.com with your request. Approved refunds are processed within 7-10 business days.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">Non-Refundable Items</h2>
        <p>Certificates issued and completed program fees are non-refundable.</p>
      </div>
    </main>
  );
}
