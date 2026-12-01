"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { business, waLink } from "@/data/business";
const links = [["Home", "#home"], ["Our Story", "#story"], ["Menu", "#menu"], ["Toppings", "#toppings"], ["Find Us", "#find-us"]];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur border-b border-pink/30">
      <nav className="mx-auto max-w-7xl flex items-center justify-between px-5 h-16">
        <a href="#home" className="font-heading text-2xl font-semibold tracking-tight text-berry">{business.name}</a>
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          {links.map(([l, h]) => <li key={h}><a href={h} className="hover:text-berry transition-colors">{l}</a></li>)}
        </ul>
        <div className="flex items-center gap-2">
          <a href="#build" className="hidden sm:inline-block rounded-full bg-berry text-white text-sm font-medium px-5 py-2.5 hover:bg-choco transition-colors">Order Now</a>
          <button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="md:hidden p-2">{open ? <X /> : <Menu />}</button>
        </div>
      </nav>
      {open && (
        <div className="md:hidden bg-cream border-t border-pink/30 px-5 pb-5">
          {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block py-3 font-heading text-xl">{l}</a>)}
          <a href="#build" onClick={() => setOpen(false)} className="mt-2 block text-center rounded-full bg-berry text-white font-medium py-3">Order Now</a>
        </div>
      )}
    </header>
  );
}
