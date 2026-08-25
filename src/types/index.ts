// src/types/index.ts
export interface Project {
  id?: string;
  title: string;
  description: string;
  tech: string[];
  imageUrl: string;
  link: string;
  createdAt: Date;
  featured: boolean;
  client?: string;
  category?: 'web' | 'mobile' | 'ai' | 'fullstack';
}

export type ProjectInput = Omit<Project, 'id' | 'createdAt'>;

// Sample projects - add these t
//o your Firebase or use as initial data
export const sampleProjects: ProjectInput[] = [
  {
    title: "Djibouti Explorer",
    description: "A comprehensive travel and exploration platform for Djibouti, showcasing the country's rich culture, landmarks, and tourist attractions.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Firebase"],
    imageUrl: "/projects/djibouti-explorer.jpg",
    link: "https://djiboutiexplorer.com",
    featured: true,
    client: "Djibouti Tourism Board",
  },
  {
    title: "Uweh Trade HUB",
    description: "An e-commerce trading platform connecting businesses and facilitating trade across Africa. Features product listings, marketplace management, and secure transactions.",
    tech: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
    imageUrl: "/projects/uweh-trade-hub.jpg",
    link: "https://www.uwehstradehub.com",
    featured: false,
    client: "Uweh Trade Hub",
  },
  {
    title: "ChefPat - Culinary Platform",
    description: "A modern food and recipe platform where chefs can share their culinary creations, and food enthusiasts can discover new recipes and cooking tips.",
    tech: ["Next.js", "React", "Tailwind CSS", "Vercel", "Contentful"],
    imageUrl: "/projects/chefpat.jpg",
    link: "https://chefpat.vercel.app",
    featured: false,
    client: "Chef Pat",
  },
  {
    title: "Joiiee Treats",
    description: "An elegant online bakery and confectionery store showcasing premium baked goods, custom cakes, and sweet treats with a modern ordering system.",
    tech: ["React", "Next.js", "Tailwind CSS", "Vercel", "Stripe"],
    imageUrl: "/projects/joiiee-treats.jpg",
    link: "https://joiiee-treats.vercel.app",
    featured: false,
    client: "Joiiee Treats",
  },
  {
    title: "Game Zone - Gaming Hub",
    description: "A dynamic gaming platform featuring game reviews, news, community forums, and interactive gaming content for enthusiasts.",
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    imageUrl: "/projects/game-zone.jpg",
    link: "https://gamee-zonee.vercel.app",
    featured: false,
    client: "Game Zone",
  },
  {
    title: "Nova Store - E-Commerce",
    description: "A modern e-commerce store with product catalog, shopping cart, wishlist, and seamless checkout experience for a retail brand.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase", "Stripe"],
    imageUrl: "/projects/nova-store.jpg",
    link: "https://nova-storeinc.vercel.app",
    featured: false,
    client: "Nova Store",
  },
  {
    title: "Kings Abdulibra - Corporate Website",
    description: "A premium corporate website for Kings Abdulibra, a leading automobile import/export and equipment trading company with 15+ years of experience.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    imageUrl: "/projects/kings-abdulibra.jpg",
    link: "https://www.kingsabdulibra.com",
    featured: true,
    client: "Kings Abdulibra",
  },
];