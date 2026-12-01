import { Star } from "lucide-react";
import { reviews } from "@/data/reviews";
import Reveal from "./Reveal";
export default function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:py-32">
      <Reveal><h2 className="font-heading text-5xl md:text-6xl font-semibold text-choco">Love Looks Good on You</h2></Reveal>
      <div className="mt-12 grid md:grid-cols-2 gap-6">
        {reviews.map((r, i) => (
          <Reveal key={r.name} delay={i * 80}>
            <figure className={`p-8 h-full ${i % 3 === 0 ? "bg-soft" : i % 3 === 1 ? "bg-matcha/30" : "bg-pink/40"} ${i % 2 ? "rounded-[3rem_1rem_3rem_1rem]" : "rounded-[1rem_3rem_1rem_3rem]"}`}>
              <div className="flex gap-1 text-berry" aria-label={`${r.rating} out of 5 stars`}>{Array.from({ length: 5 }).map((_, k) => <Star key={k} size={18} fill={k < r.rating ? "currentColor" : "none"} />)}</div>
              <blockquote className="mt-4 text-lg text-ink">“{r.comment}”</blockquote>
              <figcaption className="mt-5 text-sm"><span className="font-semibold text-choco">{r.name}</span> — favorite: {r.favorite}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
