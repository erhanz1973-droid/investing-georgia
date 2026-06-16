"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="tr">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#f8f6f2] p-6 font-sans text-[#1a2b4a]">
        <h1 className="text-2xl font-semibold">Bir hata olustu</h1>
        <p className="max-w-md text-center text-sm text-[#5c6478]">
          {error.message || "Sayfa yuklenirken beklenmeyen bir sorun olustu."}
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-sm bg-[#c9a227] px-5 py-2.5 text-sm font-semibold text-[#1a2b4a]"
        >
          Tekrar dene
        </button>
      </body>
    </html>
  );
}
