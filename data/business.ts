export const business = {
  name: "YUMIÉ",
  tagline: "A little scoop of happiness.",
  address: "Jl. Raya Darmo No. 88, Surabaya, Jawa Timur 60265",
  whatsapp: "6281234567890", // format internasional tanpa + atau 0 di depan
  instagram: "yumie.treats",
  hours: [
    { days: "Mon – Thu", time: "10:00 – 21:00" },
    { days: "Fri – Sun", time: "10:00 – 22:00" },
  ],
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+Raya+Darmo+88+Surabaya",
};
export const waLink = (text: string) => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
export const rupiah = (n: number) => "Rp" + n.toLocaleString("id-ID");
