"use client";
import { useState } from "react";
// Shows the real photo from /public/images; falls back to a colored tile with emoji until you add photos.
export default function ProductImage({ src, alt, emoji, color, className = "" }: { src: string; alt: string; emoji: string; color: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return (<div role="img" aria-label={alt} style={{ background: `radial-gradient(circle at 30% 25%, #fff8, ${color})` }} className={`flex items-center justify-center ${className}`}><span className="text-6xl md:text-7xl drop-shadow-sm">{emoji}</span></div>);
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />;
}
