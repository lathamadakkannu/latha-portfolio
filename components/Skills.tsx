"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import {
  Cpu,
  Heart,
  Languages,
  Flag,
  Globe2,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  SiBootstrap,
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMui,
  SiNextdotjs,
  SiPostman,
  SiReact,
  SiSass,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";

const technicalSkillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "Sass / SCSS", icon: SiSass, color: "#CC6699" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#111827" },
      { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3" },
      { name: "MUI", icon: SiMui, color: "#007FFF" },
    ],
  },
  {
    title: "Tools & Workflow",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#181717" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "VS Code", icon: VscCode, color: "#007ACC" },
      { name: "Vercel", icon: SiVercel, color: "#111827" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
    ],
  },
];

const attributes = ["Quick Learner", "Adaptability", "Honesty"];
const languages = ["Tamil", "English"];

const attributeIcons: Record<string, React.ReactNode> = {
  "Quick Learner": <Zap size={20} className="text-amber-400" />,
  "Adaptability": <Sparkles size={20} className="text-violet-400" />,
  "Honesty": <Heart size={20} className="text-rose-400" />,
  "Tamil": <Flag size={20} className="text-orange-400" />,
  "English": <Globe2 size={20} className="text-blue-400" />,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const
    },
  },
};

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-20 sm:py-24">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <SectionHeading 
          title="Skills & Attributes" 
          subtitle="Technologies and skills I use to build modern web applications."
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-16 space-y-8"
        >
          <motion.div
            variants={itemVariants}
            className="group relative overflow-hidden rounded-3xl border border-border/70 bg-white/70 p-6 shadow-lg shadow-slate-950/5 transition-colors duration-200 hover:border-primary/40 dark:bg-white/[0.03] sm:p-8"
          >
            <div className="mb-8 flex items-center gap-4">
              <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
                <Cpu size={20} />
              </div>
              <h3 className="text-xl font-black tracking-widest">Frontend Development Toolkit</h3>
            </div>
            
            <div className="space-y-8">
              {technicalSkillGroups.map((group) => (
                <section
                  key={group.title}
                  aria-label={group.title}
                >
                  <h4 className="mb-4 text-sm font-bold tracking-wide text-muted-foreground">
                    {group.title}
                  </h4>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                    {group.skills.map((skill) => (
                      <motion.div
                        key={skill.name}
                        whileHover={{ y: -3 }}
                        className="flex min-h-28 flex-col items-center justify-center gap-3 rounded-2xl border border-border/60 bg-background/50 p-4 text-center transition-colors hover:border-primary/30 hover:bg-primary/5"
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
                          <skill.icon
                            aria-hidden="true"
                            size={30}
                            color={skill.color}
                          />
                        </span>
                        <span className="text-xs font-bold tracking-wide text-muted-foreground">
                          {skill.name}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </motion.div>

          {/* Bottom Row: Attributes & Languages */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Attributes */}
            <motion.div
              variants={itemVariants}
              className="group relative overflow-hidden rounded-3xl border border-border/70 bg-white/70 p-6 shadow-lg shadow-slate-950/5 transition-colors duration-200 hover:border-violet-400/40 dark:bg-white/[0.03] sm:p-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-2.5 bg-violet-500/10 rounded-xl text-violet-400"><Sparkles size={20} /></div>
                <h3 className="text-xl font-black tracking-widest">Attributes</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {attributes.map((skill) => (
                  <div key={skill} className="flex items-center gap-3 px-4 py-2.5 bg-white/[0.03] rounded-xl border border-white/5 hover:bg-white/[0.08] transition-all">
                    <span className="text-violet-400">{attributeIcons[skill]}</span>
                    <span className="font-bold text-xs">{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Languages */}
            <motion.div
              variants={itemVariants}
              className="group relative overflow-hidden rounded-3xl border border-border/70 bg-white/70 p-6 shadow-lg shadow-slate-950/5 transition-colors duration-200 hover:border-emerald-400/40 dark:bg-white/[0.03] sm:p-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-2.5 bg-emerald-500/10 rounded-xl text-emerald-400"><Languages size={20} /></div>
                <h3 className="text-xl font-black tracking-widest">Languages</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {languages.map((skill) => (
                  <div key={skill} className="p-3 bg-white/[0.03] rounded-xl border border-white/5 text-center hover:bg-emerald-400/20 transition-all">
                    <span className="font-bold text-xs">{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
