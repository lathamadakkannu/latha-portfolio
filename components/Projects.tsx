"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { ExternalLink, Code } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "QuickBite",
    description: "A fully responsive QuickBite food delivery website built with HTML, CSS, and JavaScript. Features restaurant listings, cart functionality, and modern UI design.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop",
    tags: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://lathamadakkannu.github.io/QuickBite/",
    githubUrl: null,
  },
  {
    id: 2,
    title: "Rehoboth Infrastructure",
    description: "A professional construction & development company website showcasing family house developments, commercial buildings, sports centers, and office towers with a modern UI design.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=400&fit=crop",
    tags: ["HTML5", "CSS3", "UI Design"],
    liveUrl: "https://lathamadakkannu.github.io/Rehoboth-Infrastructure/",
    githubUrl: null,
  },
  {
    id: 3,
    // title: "Jewellery Shop (JewelNest)",
     title: "Jewellery Shop",
    description: "A responsive jewellery storefront built with HTML, CSS and vanilla JavaScript. It has a luxury-style home page and a dynamic collections page that renders different categories from a single template.",
    image: "/image/jewelnest.jpg",
    tags: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://lathamadakkannu.github.io/JewelNest/",
    githubUrl: null,
  },
  {
    id: 4,
    title: "Pet Shop Website",
    description: "A responsive, multi-page pet shop website built with Next.js and React. Users can browse pets by category, view pet details, explore pet shops and products, manage their profile and orders, and read blogs.",
    image: "/image/pet-shop.jpg",
    tags: ["Next.js", "React", "JavaScript (ES6)", "SCSS"],
    liveUrl: "https://pet-website-p17x.vercel.app/",
    githubUrl: null,
  },
  {
    id: 5,
    title: "Education Platform",
    description: "A modern web application built using Next.js (React-based framework) that allows users to explore courses with a smooth and responsive interface. Integrated Redux Toolkit for efficient state management and implemented dynamic routing for a better user experience.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
    tags: ["Next.js", "React", "Redux Toolkit", "Sass"],
    liveUrl: "https://education-platform-k7sf.vercel.app/",
    githubUrl: null,
  },
  {
    id: 6,
    title: "Hospital Mobile App",
    description: "A comprehensive hospital management mobile application built with React Native Expo and TypeScript. Features include appointment booking, prescription management, doctor listings with specialties, patient records, and real-time notifications. Provides seamless healthcare access on both iOS and Android platforms.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop",
    tags: ["React Native", "Expo", "TypeScript", "Mobile App"],
    liveUrl: null,
    githubUrl: "https://github.com/lathamadakkannu/hospital-app-expo",
  },


];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const
    },
  },
};

export function Projects() {
  // Function to handle card click (navigate to live URL if available, otherwise GitHub URL)
  const handleCardClick = (liveUrl: string | null, githubUrl: string | null) => {
    if (liveUrl && liveUrl !== "#") {
      window.open(liveUrl, "_blank", "noopener,noreferrer");
    } else if (githubUrl && githubUrl !== "#") {
      window.open(githubUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Projects I've Developed"
          subtitle="Explore a selection of projects showcasing my development skills and experience."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="group cursor-pointer overflow-hidden rounded-3xl border border-border/70 bg-white/70 shadow-lg shadow-slate-950/5 transition-colors duration-200 hover:border-primary/40 dark:bg-white/[0.03]"
              onClick={() => handleCardClick(project.liveUrl, project.githubUrl)}
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-6">
                  {project.liveUrl && project.liveUrl !== "#" && (
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} live`}
                      className="p-4 bg-white text-black rounded-full hover:scale-110 transition-transform duration-300 shadow-xl"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink size={24} />
                    </Link>
                  )}
                  {project.githubUrl && project.githubUrl !== "#" && (
                    <Link
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code`}
                      className="p-4 bg-white text-black rounded-full hover:scale-110 transition-transform duration-300 shadow-xl"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Code size={24} />
                    </Link>
                  )}
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="mb-3 text-xl font-black transition-colors group-hover:text-primary">{project.title}</h3>
                <p className="mb-7 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="rounded-lg border border-primary/15 bg-background/50 px-3 py-1.5 text-xs font-bold text-primary backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}