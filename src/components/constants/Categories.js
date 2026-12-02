import skincare from '../../assets/skincare.jpg'
import haircare from '../../assets/haircare.jpg'
import perfum from '../../assets/perfum1.jpg'
import makeup from '../../assets/makeup-vedio.mp4'
import limited from '../../assets/limited.mp4'

export const CATEGORIES = [
  {
    id: "category-makeup",
    title: "Makeup",
    subtitle: "Lips, eyes & complexion icons",
    href: "#category-makeup",
    badge: "Bestsellers",
    accent: "gold",
    video:makeup,
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "category-skincare",
    title: "Skincare",
    subtitle: "Serums, barriers & daily glow",
    href: "#category-skincare",
    badge: "Dermatologist Favs",
    accent: "gold",
    image:skincare
  },
  {
    id: "category-haircare",
    title: "Haircare",
    subtitle: "Repair oils, masks & volume",
    href: "#category-haircare",
    badge: "Salon Care",
    accent: "gold",
    image:haircare
  },
  {
    id: "category-perfume",
    title: "Perfume",
    subtitle: "Eau de parfum & signature scents",
    href: "#category-perfume",
    badge: "Luxury Scents",
    accent: "gold",
    image:perfum
  },
  {
    id: "category-limited",
    title: "Limited Editions",
    subtitle: "Seasonal drops & exclusive sets",
    href: "#category-limited",
    badge: "Limited Drop",
    accent: "pink",
    video:limited,
    image:
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80",
  },
];