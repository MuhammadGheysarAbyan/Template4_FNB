import ProductImage from "./ProductImage";
export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-soft">
      <div className="absolute -right-32 -top-24 w-[34rem] h-[34rem] rounded-[60%_40%_55%_45%] bg-pink/60" />
      <div className="absolute -left-24 bottom-0 w-72 h-72 rounded-[45%_55%_40%_60%] bg-matcha/40" />
      <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-24 md:pt-24 grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-7">
          <p className="text-sm font-semibold tracking-[0.2em] text-berry">A LITTLE SCOOP OF HAPPINESS</p>
          <h1 className="mt-5 font-heading font-semibold text-choco text-6xl sm:text-7xl lg:text-[7.5rem] leading-[0.92] tracking-tight">Make Every Day a Little <span className="text-berry italic">Sweeter.</span></h1>
          <p className="mt-7 max-w-md text-lg text-ink/80">Fresh, creamy, and delicious frozen treats made to brighten your day. Discover your favorite flavor and make it uniquely yours.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#menu" className="rounded-full bg-berry text-white font-medium px-7 py-3.5 hover:bg-choco transition-colors">Explore Our Flavors</a>
            <a href="#build" className="rounded-full border-2 border-choco text-choco font-medium px-7 py-3.5 hover:bg-choco hover:text-white transition-colors">Order Your Treat</a>
          </div>
        </div>
        <div className="md:col-span-5 relative h-[22rem] sm:h-[30rem]">
          <ProductImage src="/images/hero-main.jpg" alt="Strawberry frozen yogurt cup with toppings" emoji="🍨" color="#F4A7B9" className="absolute inset-x-6 top-0 h-[85%] rounded-t-[999px] rounded-b-[3rem] shadow-xl" />
          <div className="bob absolute -left-2 bottom-6 w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-cream shadow-lg" style={{ ["--r" as string]: "-6deg" }}>
            <ProductImage src="/images/hero-blueberry.jpg" alt="Blueberries" emoji="🫐" color="#D4CCF0" className="w-full h-full" />
          </div>
          <div className="bob absolute -right-1 bottom-0 w-24 h-24 sm:w-32 sm:h-32 rounded-[40%_60%_50%_50%] overflow-hidden border-4 border-cream shadow-lg" style={{ ["--r" as string]: "8deg", animationDelay: "-2s" }}>
            <ProductImage src="/images/hero-granola.jpg" alt="Granola" emoji="🥣" color="#F2DDB5" className="w-full h-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
