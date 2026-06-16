import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-navy p-8">
      <div className="max-w-lg rounded-sm bg-white p-8 text-center shadow-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Coming Soon
        </p>
        <h1 className="mt-3 font-display text-3xl font-medium text-navy">
          Admin Dashboard
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Property management, lead tracking, and analytics will be available here.
          Planned integration with Supabase auth and role-based access.
        </p>
        <ul className="mt-6 space-y-2 text-left text-sm text-muted">
          <li>• Property CRUD & media uploads</li>
          <li>• Lead pipeline & assignment</li>
          <li>• Analytics & conversion tracking</li>
          <li>• Multi-language content management</li>
        </ul>
      </div>
    </div>
  );
}
