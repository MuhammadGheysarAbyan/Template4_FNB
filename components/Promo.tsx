import Reveal from "./Reveal";
const promos = [
  { title: "Buy 2 Get 1 Free", text: "On any frozen yogurt cup. Bring a friend.", bg: "bg-berry text-white" },
  { title: "Student Discount", text: "10% off with a valid student ID.", bg: "bg-matcha text-ink" },
  { title: "Weekend Special", text: "Free topping on every bowl, Sat & Sun.", bg: "bg-[#FFE7B8] text-choco" },
  { title: "Happy Hour", text: "Smoothies at a lower price, 14:00 – 16:00.", bg: "bg-soft text-choco" },
];
export default function Promo() {
  return (
    <section className="bg-cream pb-24">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal><h2 className="font-heading text-5xl md:text-6xl font-semibold text-choco max-w-2xl leading-tight">A Little Treat Goes a Long Way</h2></Reveal>
        <div className="mt-12 grid md:grid-cols-6 gap-4">
          {promos.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className={i === 0 ? "md:col-span-4" : i === 1 ? "md:col-span-2" : "md:col-span-3"}>
              <div className={`${p.bg} rounded-[2.5rem] p-8 md:p-10 h-full min-h-[12rem] flex flex-col justify-end`}>
                <h3 className={`font-heading font-semibold leading-none ${i === 0 ? "text-5xl md:text-7xl" : "text-3xl md:text-4xl"}`}>{p.title}</h3>
                <p className="mt-3 max-w-xs">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
