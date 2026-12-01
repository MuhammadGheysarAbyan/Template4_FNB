"use client";
import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { bases, sauces } from "@/data/flavors";
import { toppings } from "@/data/toppings";
import { rupiah, waLink } from "@/data/business";
export default function BuildBowl() {
  const [base, setBase] = useState(bases[0].name);
  const [tops, setTops] = useState<string[]>([]);
  const [sauce, setSauce] = useState<string | null>(null);
  const b = bases.find((x) => x.name === base)!;
  const total = useMemo(() => b.price + tops.reduce((s, id) => s + (toppings.find((t) => t.id === id)?.price ?? 0), 0) + (sauces.find((s) => s.name === sauce)?.price ?? 0), [b, tops, sauce]);
  const toggle = (id: string) => setTops((t) => (t.includes(id) ? t.filter((x) => x !== id) : [...t, id]));
  const names = tops.map((id) => toppings.find((t) => t.id === id)!.name);
  const message = `Hi YUMIÉ! I'd like to order my custom bowl:\n• Base: ${base}\n• Toppings: ${names.length ? names.join(", ") : "None"}\n• Sauce: ${sauce ?? "None"}\n• Estimated total: ${rupiah(total)}\nThank you!`;
  const chip = (on: boolean) => `rounded-full px-4 py-2.5 text-sm font-medium border-2 transition-colors flex items-center gap-1.5 ${on ? "bg-berry border-berry text-white" : "border-choco/20 hover:border-berry text-choco bg-cream"}`;
  return (
    <section id="build" className="mx-auto max-w-7xl px-5 py-24 md:py-32 grid lg:grid-cols-12 gap-12">
      <div className="lg:col-span-7">
        <h2 className="font-heading text-5xl md:text-6xl font-semibold text-choco leading-tight">Build Your Own Bowl</h2>
        <p className="mt-4 text-ink/70 max-w-md">Pick a base, add toppings, finish with a sauce. We&apos;ll prepare it exactly like this.</p>
        <fieldset className="mt-10"><legend className="font-heading text-xl text-choco mb-3">Base</legend>
          <div className="flex flex-wrap gap-2">{bases.map((x) => <button key={x.name} onClick={() => setBase(x.name)} aria-pressed={base === x.name} className={chip(base === x.name)}>{x.emoji} {x.name} · {rupiah(x.price)}</button>)}</div></fieldset>
        <fieldset className="mt-8"><legend className="font-heading text-xl text-choco mb-3">Toppings <span className="text-sm font-body text-ink/50">(choose any)</span></legend>
          <div className="flex flex-wrap gap-2">{toppings.map((t) => { const on = tops.includes(t.id); return <button key={t.id} onClick={() => toggle(t.id)} aria-pressed={on} className={chip(on)}>{on ? <Check size={16} /> : t.emoji} {t.name} +{rupiah(t.price)}</button>; })}</div></fieldset>
        <fieldset className="mt-8"><legend className="font-heading text-xl text-choco mb-3">Sauce</legend>
          <div className="flex flex-wrap gap-2">{sauces.map((s) => <button key={s.name} onClick={() => setSauce(sauce === s.name ? null : s.name)} aria-pressed={sauce === s.name} className={chip(sauce === s.name)}>{s.emoji} {s.name} +{rupiah(s.price)}</button>)}</div></fieldset>
      </div>
      <aside className="lg:col-span-5">
        <div className="lg:sticky lg:top-24 rounded-[2.5rem] p-8 text-choco" style={{ background: b.color }}>
          <div className="mx-auto w-40 h-40 rounded-full bg-cream/70 flex items-center justify-center text-7xl">{b.emoji}</div>
          <h3 className="mt-6 font-heading text-3xl font-semibold text-center">Your Creation</h3>
          <dl className="mt-5 space-y-2 text-sm">
            <div className="flex justify-between gap-4"><dt className="font-semibold">Base</dt><dd>{base}</dd></div>
            <div className="flex justify-between gap-4"><dt className="font-semibold">Toppings</dt><dd className="text-right">{names.length ? names.join(", ") : "None yet"}</dd></div>
            <div className="flex justify-between gap-4"><dt className="font-semibold">Sauce</dt><dd>{sauce ?? "None"}</dd></div>
          </dl>
          <div className="mt-6 pt-5 border-t border-choco/20 flex items-baseline justify-between"><span>Estimated price</span><span className="font-heading text-4xl font-semibold text-berry" aria-live="polite">{rupiah(total)}</span></div>
          <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="mt-6 block text-center rounded-full bg-berry text-white font-medium py-4 hover:bg-choco transition-colors">Order My Creation</a>
        </div>
      </aside>
    </section>
  );
}
