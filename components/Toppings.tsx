"use client";
import { useState } from "react";
import { toppings } from "@/data/toppings";
import { rupiah } from "@/data/business";
import ProductImage from "./ProductImage";
import Reveal from "./Reveal";
export default function Toppings() {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <section id="toppings" className="mx-auto max-w-7xl px-5 py-24 md:py-32">
      <Reveal><h2 className="font-heading text-5xl md:text-6xl font-semibold text-choco max-w-xl leading-tight">More Toppings, More Happiness</h2></Reveal>
      <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {toppings.map((t, i) => (
          <button key={t.id} onMouseEnter={() => setHover(t.id)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(t.id)} onBlur={() => setHover(null)}
            className={`relative overflow-hidden text-left aspect-square transition-all duration-300 ${i % 2 ? "rounded-[3rem_1rem_3rem_1rem]" : "rounded-[1rem_3rem_1rem_3rem]"} ${hover === t.id ? "scale-[1.03] -rotate-1" : ""}`}>
            <ProductImage src={t.image} alt={t.name} emoji={t.emoji} color={t.color} className="absolute inset-0 w-full h-full" />
            <span className="absolute bottom-3 left-3 right-3 rounded-full bg-cream/95 px-4 py-2 flex justify-between text-sm font-medium text-choco"><span>{t.name}</span><span className="text-berry">+{rupiah(t.price)}</span></span>
          </button>
        ))}
      </div>
    </section>
  );
}
