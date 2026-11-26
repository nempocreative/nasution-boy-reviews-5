import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download } from "lucide-react";

import pdf from "@/assets/storyline-callum.pdf.asset.json";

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
      <div className="mx-auto max-w-3xl px-4 py-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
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
        <h1 className="mt-6 font-logo text-3xl font-bold">Storyline Callum x 3Second</h1>
        <p className="mt-1 text-sm opacity-70">"Seharian Bareng Aloy" · Versi lengkap · 9 halaman</p>
        <iframe src={pdf.url} title="Storyline Callum x 3Second" className="mt-6 h-[80vh] w-full rounded-sm bg-background" />
      </div>
    </div>
  );
}
