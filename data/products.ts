export type Category = "Frozen Yogurt" | "Signature Desserts" | "Drinks";
export type Product = { id: string; name: string; description: string; price: number; category: Category; badge?: "Best Seller" | "New Arrival"; image: string; emoji: string; tint: string };
export const categories: Category[] = ["Frozen Yogurt", "Signature Desserts", "Drinks"];
export const products: Product[] = [
  { id: "fy1", name: "Original Vanilla", description: "Clean, creamy and lightly tangy — the classic.", price: 22000, category: "Frozen Yogurt", image: "/images/original-vanilla.jpg", emoji: "🍦", tint: "#FFF3D6" },
  { id: "fy2", name: "Strawberry Bliss", description: "Real strawberry swirled into silky yogurt.", price: 25000, category: "Frozen Yogurt", badge: "Best Seller", image: "/images/strawberry-bliss.jpg", emoji: "🍓", tint: "#FCE5EA" },
  { id: "fy3", name: "Matcha Dream", description: "Ceremonial-style matcha, softly bittersweet.", price: 27000, category: "Frozen Yogurt", badge: "New Arrival", image: "/images/matcha-dream.jpg", emoji: "🍵", tint: "#E3EAD3" },
  { id: "fy4", name: "Chocolate Swirl", description: "Dark cocoa ribbons through creamy vanilla.", price: 25000, category: "Frozen Yogurt", image: "/images/chocolate-swirl.jpg", emoji: "🍫", tint: "#EBD9CF" },
  { id: "fy5", name: "Mango Paradise", description: "Sun-ripe mango, bright and juicy.", price: 26000, category: "Frozen Yogurt", image: "/images/mango-paradise.jpg", emoji: "🥭", tint: "#FFE7B8" },
  { id: "fy6", name: "Blueberry Cheesecake", description: "Cheesecake crumble meets blueberry compote.", price: 28000, category: "Frozen Yogurt", badge: "Best Seller", image: "/images/blueberry-cheesecake.jpg", emoji: "🫐", tint: "#E4E0F5" },
  { id: "sd1", name: "Strawberry Yogurt Bowl", description: "Frozen yogurt, fresh strawberries, granola and honey.", price: 38000, category: "Signature Desserts", badge: "Best Seller", image: "/images/strawberry-bowl.jpg", emoji: "🍓", tint: "#FCE5EA" },
  { id: "sd2", name: "Mango Tropical Bowl", description: "Mango yogurt, coconut flakes and fresh mango cubes.", price: 40000, category: "Signature Desserts", image: "/images/mango-bowl.jpg", emoji: "🥭", tint: "#FFE7B8" },
  { id: "sd3", name: "Chocolate Crunch Bowl", description: "Chocolate swirl, Oreo crumbs, almonds and chocolate sauce.", price: 40000, category: "Signature Desserts", badge: "New Arrival", image: "/images/chocolate-bowl.jpg", emoji: "🍫", tint: "#EBD9CF" },
  { id: "sd4", name: "Berry Granola Bowl", description: "Blueberry and strawberry over vanilla, crunchy granola.", price: 39000, category: "Signature Desserts", image: "/images/berry-bowl.jpg", emoji: "🫐", tint: "#E4E0F5" },
  { id: "dr1", name: "Strawberry Smoothie", description: "Strawberries blended with yogurt, nothing extra.", price: 28000, category: "Drinks", image: "/images/strawberry-smoothie.jpg", emoji: "🥤", tint: "#FCE5EA" },
  { id: "dr2", name: "Mango Yogurt Smoothie", description: "Thick, cold and tropical.", price: 28000, category: "Drinks", badge: "Best Seller", image: "/images/mango-smoothie.jpg", emoji: "🥭", tint: "#FFE7B8" },
  { id: "dr3", name: "Matcha Milk", description: "Whisked matcha over cold milk.", price: 26000, category: "Drinks", image: "/images/matcha-milk.jpg", emoji: "🍵", tint: "#E3EAD3" },
  { id: "dr4", name: "Chocolate Milkshake", description: "Rich cocoa milkshake with a yogurt twist.", price: 29000, category: "Drinks", badge: "New Arrival", image: "/images/chocolate-milkshake.jpg", emoji: "🥛", tint: "#EBD9CF" },
];
