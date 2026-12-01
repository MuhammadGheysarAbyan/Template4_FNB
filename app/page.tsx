import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Flavors from "@/components/Flavors";
import BuildBowl from "@/components/BuildBowl";
import Why from "@/components/Why";
import Signature from "@/components/Signature";
import Toppings from "@/components/Toppings";
import Promo from "@/components/Promo";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
export default function Home() {
  return (<><Navbar /><main><Hero /><Intro /><Flavors /><BuildBowl /><Why /><Signature /><Toppings /><Promo /><Gallery /><Testimonials /><Location /></main><Footer /></>);
}
