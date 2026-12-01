import { Leaf, IceCreamCone, Sparkles, Heart } from "lucide-react";
import Reveal from "./Reveal";
const items = [
  { icon: Leaf, title: "Fresh Ingredients", text: "Real fruit and quality dairy, prepared daily.", bg: "bg-matcha/50" },
  { icon: IceCreamCone, title: "Delicious Flavors", text: "Classic to adventurous, always balanced.", bg: "bg-pink/50" },
  { icon: Sparkles, title: "Creative Toppings", text: "Mix and match until it feels like yours.", bg: "bg-[#FFE7B8]" },
  { icon: Heart, title: "Made with Love", text: "Small batches, served with a smile.", bg: "bg-soft" },
];
export default function Why() {
  return (
    <section className="bg-choco text-cream py-24">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal><h2 className="font-heading text-5xl md:text-6xl font-semibold max-w-2xl leading-tight">Fresh Ingredients. Happy Moments.</h2></Reveal>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map(({ icon: I, title, text, bg }, i) => (
            <Reveal key={title} delay={i * 80}>
              <div className={`${bg} text-choco p-7 min-h-[15rem] ${i % 2 ? "rounded-[3rem_1rem_3rem_1rem]" : "rounded-[1rem_3rem_1rem_3rem]"}`}>
                <I size={34} /><h3 className="mt-8 font-heading text-2xl font-medium">{title}</h3><p className="mt-2 text-sm">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
