export type Topping = { id: string; name: string; price: number; image: string; emoji: string; color: string };
export const toppings: Topping[] = [
  { id: "granola", name: "Granola", price: 5000, image: "/images/granola.jpg", emoji: "🥣", color: "#F2DDB5" },
  { id: "strawberry", name: "Strawberry", price: 6000, image: "/images/strawberry.jpg", emoji: "🍓", color: "#F9C6D0" },
  { id: "blueberry", name: "Blueberry", price: 6000, image: "/images/blueberry.jpg", emoji: "🫐", color: "#D4CCF0" },
  { id: "oreo", name: "Oreo", price: 5000, image: "/images/oreo.jpg", emoji: "🍪", color: "#D9C9C0" },
  { id: "almond", name: "Almond", price: 6000, image: "/images/almond.jpg", emoji: "🌰", color: "#EBD3B0" },
  { id: "choco-chips", name: "Chocolate Chips", price: 5000, image: "/images/choco-chips.jpg", emoji: "🍫", color: "#E3CFC4" },
];
