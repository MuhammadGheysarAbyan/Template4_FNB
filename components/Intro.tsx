import Reveal from "./Reveal";
import ProductImage from "./ProductImage";
export default function Intro() {
  return (
    <section id="story" className="mx-auto max-w-7xl px-5 py-24 md:py-32 grid md:grid-cols-12 gap-10 items-center">
      <div className="md:col-span-6 relative h-[26rem] sm:h-[32rem]">
        <Reveal className="absolute left-0 top-0 w-3/5 h-4/5"><ProductImage src="/images/story-1.jpg" alt="Frozen yogurt being served" emoji="🍦" color="#FCE5EA" className="w-full h-full rounded-[2.5rem]" /></Reveal>
        <Reveal delay={150} className="absolute right-0 bottom-0 w-1/2 h-3/5"><ProductImage src="/images/story-2.jpg" alt="Inside the YUMIÉ shop" emoji="🏪" color="#E3EAD3" className="w-full h-full rounded-full" /></Reveal>
      </div>
      <Reveal className="md:col-span-6 md:pl-8">
        <h2 className="font-heading text-5xl md:text-6xl font-semibold text-choco leading-tight">Good Mood Comes in a Cup</h2>
        <p className="mt-6 text-lg text-ink/80 max-w-lg">YUMIÉ started with a simple idea: dessert should make a day better, not heavier. We whip small batches of frozen yogurt from quality dairy and real fruit, so every scoop tastes fresh and clean.</p>
        <p className="mt-4 text-lg text-ink/80 max-w-lg">Then we hand the spoon to you. Pick a base, pile on toppings, drizzle a sauce — your cup, your mood. Come in with friends, come in after class, come in just because.</p>
      </Reveal>
    </section>
  );
}
