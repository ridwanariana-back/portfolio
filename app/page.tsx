// app/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// Top 3 projects, mengikuti daftar di app/projects/page.tsx
const featuredProjects = [
  {
    title: "Nihao",
    description: "Learn Mandarin HSK 1–6 — 4,991 words, dictionary, flashcards, practice questions, and pronunciation training with Google sign-in and cloud-synced progress.",
    image: "/projects/nihao.png",
    tags: ["Next.js", "Mandarin", "HSK 1–6", "Auth.js"],
    slug: "nihao",
  },
  {
    title: "RidShowcase",
    description: "A bilingual showcase and catalog of 20 ready-to-use website templates — search, filter by category, preview live demos, and order via WhatsApp.",
    image: "/projects/ridshowcase.png",
    tags: ["Next.js", "Templates", "Drizzle ORM", "Neon PostgreSQL"],
    slug: "ridshowcase",
  },
  {
    title: "LuxeFinance",
    description: "Personal finance and wealth management platform designed to track transactions, analyze spending habits, and manage budgets efficiently.",
    image: "/projects/luxefinance.png",
    tags: ["Next.js", "Finance", "Dashboard", "Tailwind CSS"],
    slug: "luxefinance",
  },
];

export default function Home() {
  const [isClicked, setIsClicked] = useState(false);

  return (
    <main className="relative bg-slate-950 text-slate-100 pt-6 md:pt-10 pb-16 px-6 md:px-12 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-500/20 via-blue-600/15 to-teal-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="container mx-auto max-w-6xl z-10 flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Bagian Kiri: Teks & Tech Badges */}
        <div className="md:w-1/2 space-y-5 text-left">
          
          {/* Status Indicator */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#22d3ee]" />
            System Information & Web Developer
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Hello, I&apos;m{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500 bg-clip-text text-transparent">
              Ridwan Ariana
            </span>
          </h1>

          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            Welcome to my digital space. I am a System Information graduate from Sriwijaya University specializing in engineering web-based architectures, responsive frontend interfaces, and scalable full-stack applications.
          </p>

          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            Proficient in <span className="text-cyan-400 font-medium">React (Next.js)</span>, TypeScript, and modern ecosystem tooling to translate complex ideas into seamless user experiences.
          </p>

          {/* Tech Stack Pills */}
          <div className="pt-1 flex flex-wrap gap-2.5">
            {["Next.js", "React", "TypeScript", "Tailwind CSS"].map((tech) => (
              <span 
                key={tech} 
                className="px-3 py-1 text-xs font-mono rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 shadow-inner"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Bagian Kanan: Frame Holografik / Cybernetic */}
        <div className="md:w-1/2 flex justify-center">
          <div 
            onClick={() => setIsClicked(!isClicked)}
            className={`
              relative group cursor-pointer p-2.5 rounded-2xl transition-all duration-500 ease-out
              bg-slate-900/60 border border-cyan-500/30 backdrop-blur-xl
              shadow-[0_0_40px_-10px_rgba(6,182,212,0.25)]
              hover:shadow-[0_0_50px_0px_rgba(6,182,212,0.45)] hover:border-cyan-400
              ${isClicked ? "scale-105 border-cyan-400 shadow-[0_0_60px_0px_rgba(6,182,212,0.55)]" : "scale-100"}
            `}
          >
            {/* Siku Cybernetic */}
            <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-cyan-400 rounded-tl" />
            <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-cyan-400 rounded-tr" />
            <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-cyan-400 rounded-bl" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-cyan-400 rounded-br" />

            {/* Gambar */}
            <div className="overflow-hidden rounded-xl relative">
              <Image
                src="/images/profile.jpg"
                alt="Ridwan Ariana Profile"
                width={380}
                height={480}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                priority
              />
              {/* Overlay Gradient Lembut di Bawah Foto */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80" />
            </div>
          </div>
        </div>

      </div>

      {/* Featured Projects */}
      <section className="relative z-10 max-w-6xl mx-auto mt-20 md:mt-28 space-y-8">
        <header className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#22d3ee]" />
            Featured Works
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Featured{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="text-slate-400 max-w-md mx-auto text-sm md:text-base">
            A few things I have built — from a live Mandarin learning platform to finance and biodiversity tools.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group relative flex flex-col bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/50 rounded-2xl overflow-hidden backdrop-blur-xl transition-all duration-300 hover:shadow-[0_0_35px_-5px_rgba(6,182,212,0.25)]"
            >
              <div className="aspect-video relative overflow-hidden bg-slate-950 border-b border-slate-800/80">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-cyan-400 p-3 rounded-xl text-slate-950 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-[0_0_20px_#22d3ee]">
                    <ArrowUpRight size={24} className="stroke-[2.5]" />
                  </div>
                </div>
              </div>

              <div className="p-5 flex flex-col flex-grow justify-between space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-cyan-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center pt-2">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 px-6 py-3 rounded-xl font-mono text-sm font-bold shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all duration-300 active:scale-95"
          >
            View All Projects <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}