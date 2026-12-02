"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { GraduationCap, Briefcase, Award } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut" as const,
    },
  },
};

export function About() {
  const experiences = [
    {
      icon: <Briefcase className="w-6 h-6 text-primary" />,
      title: "Frontend Developer",
      organization: "SVJ Technologies",
      duration: "Aug 2024 – Present",
      description:
        "Developing responsive web applications using React.js, Next.js, TypeScript, and JavaScript. Experienced in reusable components, REST API integration, and creating clean, user-friendly interfaces."
    },
    {
      icon: <Award className="w-6 h-6 text-primary" />,
      title: "Training Program",
      organization: "Zoho",
      description: "Completed comprehensive training on 'Front-End Development'.",
    },
    {
      icon: <Award className="w-6 h-6 text-primary" />,
      title: "ReactJs Training",
      organization: "Fabevy",
      description: "In-depth training program titled 'Front-End Development using ReactJs'.",
    },
  ];

  const education = [
    {
      degree: "B.E (ECE)",
      institution: "JP College of Engineering",
      year: "2019 - 2023",
      result: "Percentage: 83%",
    },
    {
      degree: "HSC",
      institution: "Govt.Hr.Sec.School, Surandai",
      year: "2018 - 2019",
      result: "Percentage: 69%",
    },
    {
      degree: "SSLC",
      institution: "Govt.Hr.Sec.School, Surandai",
      year: "2016 - 2017",
      result: "Percentage: 87%",
    },
  ];

  return (
    <section id="about" className="bg-muted/30 py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="About Me"
          subtitle="My professional journey and educational background."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative mx-auto mb-16 max-w-5xl overflow-hidden rounded-[2rem] border border-primary/20 bg-white/70 p-6 shadow-xl shadow-primary/5 dark:bg-white/[0.03] sm:p-8 lg:p-10"
        >
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative grid gap-8 md:grid-cols-[200px_1fr] md:items-center">
            <div className="flex flex-col items-center justify-center rounded-3xl border border-primary/20 bg-primary/5 px-6 py-7 text-center">
              <span className="text-6xl font-black tracking-tighter text-primary">2+</span>
              <span className="mt-2 text-sm font-bold uppercase tracking-[0.16em] text-muted-foreground">
                Years of experience
              </span>
            </div>
            <div>
              <div className="mb-3 flex items-center gap-2 text-primary">
                <Briefcase size={18} />
                <p className="text-xs font-black uppercase tracking-[0.2em]">
                  Frontend Developer
                </p>
              </div>
              <p className="text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                I have 2 years of professional experience developing modern web applications. My expertise includes building reusable components, integrating REST APIs, and creating responsive user interfaces using JavaScript and TypeScript. I focus on writing clean, efficient, and maintainable code. I also work with MUI, Sass, Git, and Postman.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12">
          {/* Creative Stepper Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-12 relative"
          >
            <motion.h3 variants={itemVariants} className="text-2xl font-black flex items-center gap-3 ">
              <span className="p-2 bg-primary/10 rounded-2xl shadow-inner"><Briefcase size={24} className="text-primary" /></span>
              Professional Journey
            </motion.h3>

            <div className="relative border-l-2 border-primary/10 ml-8 space-y-8 py-4">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative pl-12 group"
                >
                  {/* Glowing Node */}
                  <div className="absolute -left-[11px] top-8 w-5 h-5 rounded-full bg-background border-2 border-primary shadow-[0_0_20px_rgba(59,130,246,0.5)] group-hover:scale-125 group-hover:shadow-primary transition-all duration-500 z-10" />

                  <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-white/70 p-6 shadow-lg shadow-slate-950/5 transition-colors duration-200 hover:border-primary/40 dark:bg-white/[0.03]">


                    <div className="flex flex-col md:flex-row gap-8 relative z-10">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
                        {exp.icon}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <h4 className="text-lg font-black group-hover:text-primary transition-colors">{exp.title}</h4>
                          {exp.duration && (
                            <span className="text-xs font-bold text-muted-foreground bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                              {exp.duration}
                            </span>
                          )}
                        </div>
                        <p className="text-primary font-black text-xs uppercase tracking-[0.3em] bg-primary/5 inline-block px-4 py-1.5 rounded-full border border-primary/10 mb-6">
                          {exp.organization}
                        </p>
                        <p className="text-muted-foreground/80 text-base leading-relaxed font-medium">
                          {exp.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-8"
          >
            <motion.h3 variants={itemVariants} className="text-2xl font-bold flex items-center gap-3 pb-6">
              <span className="p-2 bg-primary/10 rounded-lg"><GraduationCap size={24} className="text-primary" /></span>
              Education History
            </motion.h3>
            <div className="relative border-l border-primary/20 ml-6 space-y-8 py-0">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative pl-10"
                >
                  <div className="absolute -left-[6px] top-6 w-3 h-3 rounded-full bg-primary shadow-[0_0_15px_rgba(59,130,246,0.8)] z-10" />
                  <div className="group rounded-3xl border border-border/70 bg-white/70 p-6 shadow-lg shadow-slate-950/5 transition-colors duration-200 hover:border-primary/30 dark:bg-white/[0.03] sm:p-8">
                    <span className="text-xs font-black text-primary p-2 bg-primary/10 rounded-lg uppercase tracking-widest">{edu.year}</span>
                    <h4 className="text-xl font-black mt-4 group-hover:text-primary transition-colors">{edu.degree}</h4>
                    <p className="text-foreground font-bold mt-1">{edu.institution}</p>
                    <p className="text-muted-foreground text-sm mt-4 leading-relaxed">{edu.result}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
