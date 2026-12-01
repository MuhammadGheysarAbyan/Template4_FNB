"use client";
import { useState } from "react";
import { categories, products, Category } from "@/data/products";
import { rupiah } from "@/data/business";
import ProductImage from "./ProductImage";
import Reveal from "./Reveal";
export default function Flavors() {
  const [active, setActive] = useState<Category | "All">("All");
  const list = active === "All" ? products : products.filter((p) => p.category === active);
  return (
    <section id="menu" className="bg-soft py-24">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal><h2 className="font-heading text-5xl md:text-6xl font-semibold text-choco">Find Your Favorite Flavor</h2></Reveal>
        <div className="mt-8 flex flex-wrap gap-2" role="tablist">
          {(["All", ...categories] as const).map((c) => (
            <button key={c} role="tab" aria-selected={active === c} onClick={() => setActive(c)} className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${active === c ? "bg-berry text-white" : "bg-cream text-choco hover:bg-pink/40"}`}>{c}</button>
          ))}
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {list.map((p, i) => (
            <article key={p.id} className={`group ${i % 3 === 1 ? "lg:mt-10" : ""}`}>
              <div className="relative overflow-hidden rounded-[2rem] aspect-[4/5] bg-cream">
                <ProductImage src={p.image} alt={p.name} emoji={p.emoji} color={p.tint} className="w-full h-full group-hover:scale-105 transition-transform duration-500" />
                {p.badge && <span className={`absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-semibold ${p.badge === "Best Seller" ? "bg-berry text-white" : "bg-matcha text-ink"}`}>{p.badge}</span>}
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div><h3 className="font-heading text-2xl font-medium text-choco">{p.name}</h3><p className="text-sm text-ink/70 mt-1 max-w-xs">{p.description}</p><p className="text-xs text-ink/50 mt-2">{p.category}</p></div>
                <p className="font-heading text-lg font-semibold text-berry whitespace-nowrap">{rupiah(p.price)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
