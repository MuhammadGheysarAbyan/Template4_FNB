import { products } from "@/data/products";
import { rupiah, waLink } from "@/data/business";
import ProductImage from "./ProductImage";
import Reveal from "./Reveal";
export default function Signature() {
  const p = products.find((x) => x.id === "sd1")!;
  return (
    <section className="bg-pink">
      <div className="mx-auto max-w-7xl px-5 py-24 grid md:grid-cols-2 gap-12 items-center">
        <Reveal><ProductImage src={p.image} alt={p.name} emoji={p.emoji} color="#FCE5EA" className="w-full aspect-square rounded-[3rem_50%_3rem_50%] shadow-xl" /></Reveal>
        <Reveal delay={120}>
          <p className="font-semibold text-choco">Our best seller</p>
          <h2 className="mt-2 font-heading text-5xl md:text-7xl font-semibold text-choco leading-[0.95]">Meet Your New Favorite</h2>
          <h3 className="mt-6 font-heading text-2xl text-berry font-semibold">{p.name}</h3>
          <p className="mt-2 text-lg text-ink/80 max-w-md">{p.description} Cool, crunchy, and just sweet enough.</p>
          <p className="mt-5 font-heading text-4xl font-semibold text-choco">{rupiah(p.price)}</p>
          <a href={waLink(`Hi YUMIÉ! I'd like to order a ${p.name} (${rupiah(p.price)}).`)} target="_blank" rel="noopener noreferrer" className="mt-7 inline-block rounded-full bg-choco text-cream font-medium px-8 py-4 hover:bg-berry transition-colors">Order This Bowl</a>
        </Reveal>
      </div>
    </section>
  );
}
