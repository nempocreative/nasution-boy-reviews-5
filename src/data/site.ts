import kulinerImg from "@/assets/review-kuliner.webp";
import penginapanImg from "@/assets/review-penginapan.webp";
import umkmImg from "@/assets/review-umkm.webp";
import wisataImg from "@/assets/review-wisata.webp";

export const profile = {
  name: "Nasution Boy",
  tagline: "Review kuliner, wisata, penginapan & UMKM se-Jawa Barat",
  bio: "Jalan, cobain, terus ceritain apa adanya. Dari warung pinggir jalan sampai villa di pegunungan, semua saya review biar kamu nggak salah pilih.",
};

export const socials = {
  instagram: { handle: "@nasutionboy", url: "https://www.instagram.com/nasutionboy" },
  tiktok: { handle: "@nasution.boy", url: "https://www.tiktok.com/@nasution.boy" },
  instagramDm: "https://ig.me/m/nasutionboy",
};

export const categories = [
  {
    title: "Kuliner & Kafe",
    image: kulinerImg,
    description: "Makanan khas Sunda, jajanan kaki lima, sampai kafe yang lagi viral.",
  },
  {
    title: "Tempat Wisata",
    image: wisataImg,
    description: "Curug, kebun teh, pantai selatan, dan spot liburan akhir pekan.",
  },
  {
    title: "Hotel & Penginapan",
    image: penginapanImg,
    description: "Hotel, villa, dan glamping: kamar, fasilitas, dan harga jujur.",
  },
  {
    title: "Produk & UMKM",
    image: umkmImg,
    description: "Produk lokal dan usaha kecil Jawa Barat yang layak dikenal lebih luas.",
  },
];

export const areas = [
  "Bandung",
  "Bogor",
  "Depok",
  "Bekasi",
  "Garut",
  "Sumedang",
  "Cianjur",
  "Sukabumi",
  "Tasikmalaya",
  "Cirebon",
  "Pangandaran",
  "Purwakarta",
];

export const collabServices = [
  { title: "Video review TikTok", description: "Video pendek yang jujur dan menarik untuk bisnis kamu." },
  { title: "Reels Instagram", description: "Konten Reels dengan cerita, rasa, dan suasana tempatnya." },
  { title: "Instagram Story", description: "Liputan langsung saat kunjungan, lengkap dengan tautan." },
  { title: "Kunjungan langsung", description: "Datang ke lokasi kamu di seluruh Jawa Barat." },
];
