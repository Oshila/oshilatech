// src/app/api/add-projects/route.ts
import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, addDoc, Timestamp } from 'firebase/firestore';

const projects = [
  {
    title: "Djibouti Explorer",
    description: "A comprehensive travel and exploration platform for Djibouti, showcasing the country's rich culture, landmarks, and tourist attractions.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Firebase"],
    imageUrl: "",
    link: "https://djiboutiexplorer.com",
    featured: true,
  },
  {
    title: "Uweh Trade HUB",
    description: "An e-commerce trading platform connecting businesses and facilitating trade across Africa.",
    tech: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
    imageUrl: "",
    link: "https://www.uwehstradehub.com",
    featured: false,
  },
  {
    title: "ChefPat",
    description: "A modern food and recipe platform where chefs can share their culinary creations and food enthusiasts can discover new recipes.",
    tech: ["Next.js", "React", "Tailwind CSS", "Vercel", "Contentful"],
    imageUrl: "",
    link: "https://chefpat.vercel.app",
    featured: false,
  },
  {
    title: "Joiiee Treats",
    description: "An elegant online bakery and confectionery store showcasing premium baked goods, custom cakes, and sweet treats.",
    tech: ["React", "Next.js", "Tailwind CSS", "Vercel", "Stripe"],
    imageUrl: "",
    link: "https://joiiee-treats.vercel.app",
    featured: false,
  },
  {
    title: "Game Zone",
    description: "A dynamic gaming platform featuring game reviews, news, community forums, and interactive gaming content for enthusiasts.",
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    imageUrl: "",
    link: "https://gamee-zonee.vercel.app",
    featured: false,
  },
  {
    title: "Nova Store",
    description: "A modern e-commerce store with product catalog, shopping cart, wishlist, and seamless checkout experience.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase", "Stripe"],
    imageUrl: "",
    link: "https://nova-storeinc.vercel.app",
    featured: false,
  },
  {
    title: "Kings Abdulibra",
    description: "A premium corporate website for Kings Abdulibra, a leading automobile import/export and equipment trading company.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    imageUrl: "",
    link: "https://www.kingsabdulibra.com",
    featured: true,
  },
];

export async function GET() {
  try {
    const results = [];
    const errors = [];

    for (const project of projects) {
      try {
        const docRef = await addDoc(collection(db, 'projects'), {
          ...project,
          createdAt: Timestamp.now(),
        });
        results.push({ 
          title: project.title, 
          id: docRef.id, 
          success: true 
        });
        console.log(`✅ Added: ${project.title}`);
      } catch (error: any) {
        console.error(`❌ Failed: ${project.title}`, error.message);
        errors.push({ 
          title: project.title, 
          error: error.message 
        });
      }
    }

    return NextResponse.json({
      message: `Added ${results.length} projects, ${errors.length} failed`,
      results,
      errors: errors.length > 0 ? errors : undefined,
    });
  } catch (error: any) {
    console.error('Error adding projects:', error);
    return NextResponse.json({ 
      error: 'Failed to add projects', 
      details: error.message 
    }, { status: 500 });
  }
}