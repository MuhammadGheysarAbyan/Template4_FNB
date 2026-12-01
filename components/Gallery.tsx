"use client";
import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { gallery } from "@/data/gallery";
import ProductImage from "./ProductImage";
export default function Gallery() {
  const [idx, setIdx] = useState<number | null>(null);
  const n = gallery.length;
  useEffect(() => {
    if (idx === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setIdx(null); if (e.key === "ArrowRight") setIdx((i) => ((i ?? 0) + 1) % n); if (e.key === "ArrowLeft") setIdx((i) => ((i ?? 0) - 1 + n) % n); };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [idx, n]);
  const g = idx !== null ? gallery[idx] : null;
  return (
    <section className="bg-soft py-24">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="font-heading text-5xl md:text-6xl font-semibold text-choco">Sweet Moments at YUMIÉ</h2>
        <div className="mt-12 columns-2 md:columns-3 lg:columns-4 gap-4">
          {gallery.map((x, i) => (
            <button key={x.src} onClick={() => setIdx(i)} aria-label={`Open photo: ${x.alt}`} className="mb-4 block w-full overflow-hidden rounded-3xl hover:brightness-95 transition">
              <ProductImage src={x.src} alt={x.alt} emoji={x.emoji} color={x.color} className={`w-full ${x.h}`} />
            </button>
          ))}
        </div>
      </div>
      {g && (
        <div role="dialog" aria-modal="true" aria-label={g.alt} className="fixed inset-0 z-50 bg-ink/90 flex items-center justify-center p-4" onClick={() => setIdx(null)}>
          <button aria-label="Close" className="absolute top-5 right-5 text-white" onClick={() => setIdx(null)}><X size={32} /></button>
          <button aria-label="Previous" className="absolute left-3 md:left-8 text-white" onClick={(e) => { e.stopPropagation(); setIdx((idx! - 1 + n) % n); }}><ChevronLeft size={40} /></button>
          <div onClick={(e) => e.stopPropagation()} className="max-w-3xl w-full">
            <ProductImage src={g.src} alt={g.alt} emoji={g.emoji} color={g.color} className="w-full h-[60vh] rounded-3xl" />
            <p className="mt-3 text-center text-cream">{g.alt}</p>
          </div>
          <button aria-label="Next" className="absolute right-3 md:right-8 text-white" onClick={(e) => { e.stopPropagation(); setIdx((idx! + 1) % n); }}><ChevronRight size={40} /></button>
        </div>
      )}
    </section>
  );
}
