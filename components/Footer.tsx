import { Instagram, Phone } from "lucide-react";
import { business, waLink } from "@/data/business";
export default function Footer() {
  return (
    <footer className="bg-choco text-cream">
      <div className="mx-auto max-w-7xl px-5 py-14 grid md:grid-cols-3 gap-10">
        <div><p className="font-heading text-4xl font-semibold text-pink">{business.name}</p><p className="mt-2 text-cream/80">{business.tagline}</p></div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-2 text-sm content-start">
          {[["Home", "#home"], ["Our Story", "#story"], ["Menu", "#menu"], ["Build a Bowl", "#build"], ["Toppings", "#toppings"], ["Find Us", "#find-us"]].map(([l, h]) => <a key={h} href={h} className="hover:text-pink">{l}</a>)}
        </nav>
        <div className="text-sm space-y-2">
          <p>{business.address}</p>
          <div className="flex gap-4 pt-2">
            <a aria-label="Instagram" href={`https://instagram.com/${business.instagram}`} target="_blank" rel="noopener noreferrer" className="hover:text-pink"><Instagram /></a>
            <a aria-label="WhatsApp" href={waLink("Hi YUMIÉ!")} target="_blank" rel="noopener noreferrer" className="hover:text-pink"><Phone /></a>
          </div>
        </div>
      </div>
      <p className="border-t border-cream/15 py-5 text-center text-xs text-cream/60">© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
    </footer>
  );
}
