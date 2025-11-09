import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between bg-white">
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <div className="mb-6 overflow-hidden">
          <Image
            src="/logo-horizontal-font.png"
            alt="Cassowari"
            width={600}
            height={150}
            priority
            className="h-auto w-auto max-w-2xl -mb-8"
            style={{ objectFit: 'cover', objectPosition: 'top' }}
          />
        </div>

        <h1 className="max-w-3xl text-2xl font-light leading-relaxed tracking-wide text-zinc-800 sm:text-3xl">
          The private infrastructure where verified proof becomes measurable value.
        </h1>
      </main>

      <footer className="w-full border-t border-zinc-200 px-6 py-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-2 text-sm text-zinc-600">
            &copy; 2025 Cassowari&reg;. Privately Governed Fiscal-Assurance Infrastructure.
          </p>
          <p className="mb-4 text-sm text-zinc-500">
            Operates under fiscal-policy supervision &middot; All rights reserved.
          </p>
          <p className="mb-1 text-xs text-zinc-500">For inquiries:</p>
          <a
            href="mailto:partnerships@cassowari.com"
            className="text-sm text-zinc-700 hover:text-zinc-900 transition-colors"
          >
            partnerships@cassowari.com
          </a>
        </div>
      </footer>
    </div>
  );
}
