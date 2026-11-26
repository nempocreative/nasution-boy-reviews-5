import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download } from "lucide-react";

import pdf from "@/assets/storyline-callum.pdf.asset.json";
import p1 from "@/assets/callum-page-1.webp.asset.json";
import p2 from "@/assets/callum-page-2.webp.asset.json";
import p3 from "@/assets/callum-page-3.webp.asset.json";
import p4 from "@/assets/callum-page-4.webp.asset.json";
import p5 from "@/assets/callum-page-5.webp.asset.json";
import p6 from "@/assets/callum-page-6.webp.asset.json";
import p7 from "@/assets/callum-page-7.webp.asset.json";
import p8 from "@/assets/callum-page-8.webp.asset.json";
import p9 from "@/assets/callum-page-9.webp.asset.json";

const pages = [p1, p2, p3, p4, p5, p6, p7, p8, p9];

export const Route = createFileRoute("/storyline-callum")({
  head: () => ({
    meta: [
      { title: "Storyline Callum x 3Second — Nasution Boy" },
      { name: "description", content: "Proposal storyline Nasution Boy untuk Callum Slip On Sandal 3Second." },
      { property: "og:title", content: "Storyline Callum x 3Second — Nasution Boy" },
      { property: "og:description", content: "Storyline lengkap Seharian Bareng Aloy: naskah video, shot list, dan Instagram Story untuk Callum 3Second." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: StorylinePage,
});

function StorylinePage() {
  return (
    <div className="min-h-screen bg-ink text-ink-foreground">
      <header className="sticky top-0 z-10 border-b border-ink-foreground/10 bg-ink/90 backdrop-blur">
        <div className="mx-auto grid max-w-3xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3">
          <Link to="/" className="flex items-center gap-2 text-sm opacity-75 hover:opacity-100">
            <ArrowLeft className="h-4 w-4 shrink-0" /> Kembali
          </Link>
          <a
            href={pdf.url}
            download="Storyline_Callum_3Second_Nasution_Boy_v2.pdf"
            className="flex items-center gap-2 rounded-sm bg-bronze px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-bronze-foreground"
          >
            <Download className="h-4 w-4 shrink-0" /> Unduh PDF
          </a>
        </div>
        <nav aria-label="Pilih halaman" className="mx-auto flex max-w-3xl gap-2 overflow-x-auto px-4 pb-3">
          {pages.map((_, i) => (
            <a
              key={i}
              href={`#halaman-${i + 1}`}
              className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full border border-ink-foreground/20 text-xs font-semibold opacity-80 hover:border-bronze hover:text-bronze hover:opacity-100"
            >
              {i + 1}
            </a>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-16">
        <div className="py-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-bronze">Proposal Konten</p>
          <h1 className="mt-3 font-logo text-4xl font-bold leading-tight sm:text-5xl">Storyline Callum x 3Second</h1>
          <p className="mt-2 text-sm opacity-70">"Seharian Bareng Aloy" · Versi lengkap · {pages.length} halaman</p>
          <p className="mt-1 text-xs opacity-50">Ketuk halaman untuk memperbesar</p>
        </div>

        <div className="space-y-8">
          {pages.map((page, i) => (
            <section key={page.asset_id} id={`halaman-${i + 1}`} className="scroll-mt-32">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] opacity-60">
                Halaman {i + 1} / {pages.length}
              </p>
              <a href={page.url} target="_blank" rel="noreferrer" aria-label={`Buka halaman ${i + 1} ukuran penuh`}>
              <img
                src={page.url}
                alt={`Storyline Callum x 3Second, halaman ${i + 1}`}
                loading={i < 2 ? "eager" : "lazy"}
                className="w-full rounded-sm bg-background shadow-2xl ring-1 ring-ink-foreground/10"
              />
              </a>
            </section>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={pdf.url}
            download="Storyline_Callum_3Second_Nasution_Boy_v2.pdf"
            className="inline-flex items-center gap-2 rounded-sm bg-bronze px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-bronze-foreground"
          >
            <Download className="h-4 w-4 shrink-0" /> Unduh PDF lengkap
          </a>
        </div>
      </main>
    </div>
  );
}
