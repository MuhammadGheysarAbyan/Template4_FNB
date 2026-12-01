import { MapPin, Clock, Phone, Instagram } from "lucide-react";
import { business, waLink } from "@/data/business";
export default function Location() {
  return (
    <section id="find-us" className="bg-berry text-white py-24">
      <div className="mx-auto max-w-7xl px-5 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="font-heading text-5xl md:text-7xl font-semibold leading-[0.95]">Come Get Your Happy Scoop</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white text-berry font-medium px-7 py-3.5 hover:bg-cream transition-colors">Get Directions</a>
            <a href={waLink("Hi YUMIÉ! I'd like to place an order.")} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-white font-medium px-7 py-3.5 hover:bg-white hover:text-berry transition-colors">Order via WhatsApp</a>
          </div>
        </div>
        <ul className="space-y-6 text-lg">
          <li className="flex gap-4"><MapPin className="shrink-0 mt-1" /><span>{business.address}</span></li>
          <li className="flex gap-4"><Clock className="shrink-0 mt-1" /><span>{business.hours.map((h) => <span key={h.days} className="block">{h.days}: {h.time}</span>)}</span></li>
          <li className="flex gap-4"><Phone className="shrink-0 mt-1" /><a href={waLink("Hi YUMIÉ!")} className="underline">WhatsApp +{business.whatsapp}</a></li>
          <li className="flex gap-4"><Instagram className="shrink-0 mt-1" /><a href={`https://instagram.com/${business.instagram}`} target="_blank" rel="noopener noreferrer" className="underline">@{business.instagram}</a></li>
        </ul>
      </div>
    </section>
  );
}
