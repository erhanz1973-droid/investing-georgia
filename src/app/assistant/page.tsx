import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Investment Assistant",
  robots: { index: false, follow: false },
};

export default function AiAssistantPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream p-8 pt-28">
      <div className="max-w-lg rounded-sm bg-white p-8 text-center shadow-md">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Coming Soon
        </p>
        <h1 className="mt-3 font-display text-3xl font-medium text-navy">
          AI Investment Assistant
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Get personalized property recommendations, ROI analysis, and
          investment guidance powered by AI — in your language.
        </p>
      </div>
    </div>
  );
}
