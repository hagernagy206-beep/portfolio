import React, { useState } from "react";
import { Project, ActiveTab } from "../types";
import { PROJECTS } from "../data";
import { motion } from "motion/react";
import { ArrowUpRight, ArrowRight, ShieldCheck, Cpu, Layers, HardHat } from "lucide-react";
// @ts-ignore
import hagerPortrait from "../assets/images/regenerated_image_1781817746292.png";

interface HomeViewProps {
  setActiveTab: (tab: ActiveTab) => void;
  onSelectProject: (project: Project) => void;
}

export default function HomeView({ setActiveTab, onSelectProject }: HomeViewProps) {
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  const services = [
    {
      title: "Architectural Planning",
      icon: <Layers size={18} className="text-[#c8a96e]" />,
      desc: "Comprehensive space allocation, volumetric analysis, and site planning. We design modern villas, premium complexes, and ecological retreats that fit seamlessly into their surroundings."
    },
    {
      title: "Interior Sanctuary Design",
      icon: <HardHat size={18} className="text-[#c8a96e]" />,
      desc: "Creating master suites, bespoke wellness spa centers, and warm living rooms utilizing tactical materials, custom light pathways, and high-frequency tactile acoustics."
    },
    {
      title: "Hyper-Realistic 3D Renders",
      icon: <Cpu size={18} className="text-[#c8a96e]" />,
      desc: "Providing photorealistic visualizations using 3DS Max and Corona Render, with precise physical materials setting (refraction index, micro-materials sheens, global skylights)."
    },
    {
      title: "AI Workflows & Academy",
      icon: <ShieldCheck size={18} className="text-[#c8a96e]" />,
      desc: "Teaching student circles to integrate ControlNet depth structures, Midjourney and custom architectural Stable Diffusion prompts into production-grade pipelines."
    }
  ];

  return (
    <div className="w-full bg-[#0a0a0a]" id="home-view">
      {/* 1. HERO SECTION */}
      <section className="min-h-[90vh] grid grid-cols-1 lg:grid-cols-2 pt-28 border-b border-[#1a1a1a]" id="hero-section">
        {/* Hero Left Content */}
        <motion.div 
          className="flex flex-col justify-center px-6 md:px-12 lg:px-16 py-12 lg:py-24 border-r border-[#1a1a1a]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          id="hero-left"
        >
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#c8a96e] mb-6 block font-semibold">
            Architect & Visualiser
          </span>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-[#e8e4dc] leading-[0.95] mb-8 font-light tracking-tight">
            Bridging<br />Architecture,<br /><span className="italic text-[#c8a96e]">3D Art</span> &<br />AI Innovation
          </h1>
          <p className="text-sm text-[#888] font-light leading-relaxed max-w-[380px] mb-10" id="hero-subtitle">
            Architect, 3D Artist, and AI Instructor. I blend computational intelligence with spatial design to create next-generation visualizations and empower designers worldwide.
          </p>
          <div className="flex gap-4 items-center flex-wrap" id="hero-ctas">
            <button
              onClick={() => setActiveTab("architecture")}
              className="px-8 py-4 bg-[#c8a96e] text-[#0a0a0a] text-[11px] uppercase font-bold tracking-widest hover:bg-[#d8b97e] transition-colors cursor-pointer"
              id="hero-cta-view"
            >
              View Projects
            </button>
            <button
              onClick={() => setActiveTab("courses")}
              className="px-8 py-4 bg-transparent border border-[#333] text-[#e8e4dc] text-[11px] uppercase tracking-widest hover:border-[#888] transition-colors flex items-center gap-2 cursor-pointer"
              id="hero-cta-learn"
            >
              Learn AI ↗
            </button>
          </div>
        </motion.div>

        {/* Hero Right Blueprint */}
        <motion.div 
          className="relative bg-[#0e0d0b] min-h-[400px] lg:min-h-[600px] overflow-hidden border-t lg:border-t-0 border-[#1a1a1a] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
          id="hero-right"
        >
          {/* Aesthetic grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:40px_40px] opacity-15"></div>

          {/* Rotated label from Artistic Flair */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-4 rotate-90 origin-right pointer-events-none z-10">
            <span className="text-[9px] tracking-[0.5em] uppercase text-[#444]">Visual Narrative 2026</span>
            <div className="w-24 h-[1px] bg-[#222]"></div>
          </div>

          {/* Intersecting layout vector alignments */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-10">
            <div className="w-4/5 h-px bg-gradient-to-r from-transparent via-[#c8a96e] to-transparent opacity-20"></div>
            <div className="h-4/5 w-px bg-gradient-to-b from-transparent via-[#c8a96e] to-transparent opacity-20 absolute"></div>
          </div>

          <div className="w-full h-full flex items-center justify-center relative p-8 select-none">
            {/* Custom Portrait Image replacement */}
            <div className="relative w-full max-w-[340px] aspect-[4/5] overflow-hidden border border-[#222] shadow-[0_0_50px_rgba(0,0,0,0.8)] rounded-sm">
              <img 
                src={hagerPortrait}
                alt="Hager Nagy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                id="hero-portrait-image"
              />
            </div>

            <div className="absolute bottom-10 left-10 text-left" id="hero-blueprint-badge">
              <span className="text-[14px] font-display text-[#c8a96e] block tracking-wide">Hager Nagy</span>
              <span className="text-[11px] font-mono text-[#666] tracking-wider uppercase">Architect & Tech Specialist</span>
            </div>

            <div className="absolute top-10 right-10 text-xs font-mono text-[#555] tracking-[0.25em] rotate-180 writing-mode-vertical" style={{ writingMode: "vertical-rl" }} id="hero-year-label">
              PORTFOLIO ✦ 2026
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. STATS ROW */}
      <section className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#1a1a1a] bg-[#0a0a0a] border-b border-[#1a1a1a] z-10" id="stats-section">
        <div className="p-8 md:p-12 text-center flex flex-col justify-center items-center gap-2 group" id="stat-projects">
          <span className="font-display text-4xl text-[#e8e4dc] font-light group-hover:text-[#c8a96e] group-hover:scale-105 transition-all duration-300 select-none">+30</span>
          <span className="text-[9px] uppercase tracking-widest text-[#555] font-mono">AI Workflows Developed</span>
        </div>
        <div className="p-8 md:p-12 text-center flex flex-col justify-center items-center gap-2 group" id="stat-experience">
          <span className="font-display text-4xl text-[#e8e4dc] font-light group-hover:text-[#c8a96e] group-hover:scale-105 transition-all duration-300 select-none">3 Years</span>
          <span className="text-[9px] uppercase tracking-widest text-[#555] font-mono">Professional Practice</span>
        </div>
        <div className="p-8 md:p-12 text-center flex flex-col justify-center items-center gap-2 group" id="stat-students">
          <span className="font-display text-4xl text-[#e8e4dc] font-light group-hover:text-[#c8a96e] group-hover:scale-105 transition-all duration-300 select-none">+100</span>
          <span className="text-[9px] uppercase tracking-widest text-[#555] font-mono">Academy Students</span>
        </div>
      </section>

      {/* 3. ABOUT + SERVICES ACCORDION */}
      <section className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#1a1a1a] border-b border-[#1a1a1a]" id="about-section">
        {/* Column 1: Editorial bio */}
        <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center" id="about-philosophy">
          <h2 className="font-display text-3xl md:text-4xl text-[#e8e4dc] leading-tight mb-8 font-normal">
            Where architecture <br />
            meets structural intelligence.
          </h2>
          <p className="text-[14px] text-[#888] font-light leading-relaxed max-w-md mb-6">
            Everything is linked. I integrate architectural masterplanning, meticulous interior material studies, and advanced computer-generation workflows into a single cohesive process. By solving technical rendering variables along with architectural scale details, layouts emerge flawlessly and stay unified.
          </p>
          <p className="text-[14px] text-[#888] font-light leading-relaxed max-w-md mb-8">
            As an educator, I provide professional 3D and rendering knowledge to students around the globe, empowering render artists to produce realistic reflections, ambient depth shadows, and robust generative AI templates.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab("courses")}
              className="text-[#c8a96e] text-[12px] font-mono uppercase tracking-wider flex items-center gap-2 hover:text-white transition-colors cursor-pointer"
              id="about-courses-btn"
            >
              Explore Academy Programs <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Column 2: Accordion services */}
        <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center" id="services-section">
          <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#555] mb-8">What I Do</h3>
          <div className="flex flex-col gap-1 w-full" id="services-accordion">
            {services.map((service, index) => (
              <div 
                key={index}
                className="border-b border-[#1a1a1a] py-5 transition-colors cursor-pointer"
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
                id={`service-item-${index}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[11px] text-[#444]">0{index + 1}</span>
                    <span className="text-[15px] font-sans font-light tracking-wide text-[#e8e4dc] hover:text-[#c8a96e] transition-colors flex items-center gap-2">
                       {service.title}
                    </span>
                  </div>
                  <span className={`text-[13px] transition-transform duration-300 text-[#444] ${hoveredService === index ? "text-[#c8a96e] translate-x-1" : ""}`}>
                    →
                  </span>
                </div>
                
                {/* Accordion description expands smoothly */}
                <div className={`mt-3 pl-8 text-[13px] text-[#777] font-light leading-relaxed transition-all duration-300 overflow-hidden ${
                  hoveredService === index ? "max-h-36 opacity-100 py-1" : "max-h-0 opacity-0"
                }`}>
                  <p>{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SELECTED GALLERY PREVIEW */}
      <section className="py-20 lg:py-24" id="works-section">
        <div className="px-6 md:px-12 flex justify-between items-baseline mb-12" id="works-header">
          <h2 className="font-display text-3xl md:text-4xl text-[#e8e4dc] font-normal">Selected space visions</h2>
          <button 
            onClick={() => setActiveTab("architecture")} 
            className="text-[11px] font-mono text-[#888] tracking-widest uppercase hover:text-[#c8a96e] transition-colors cursor-pointer"
            id="view-all-works-btn"
          >
            View Full Database →
          </button>
        </div>

        {/* 3-column masonry/bento style images layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 bg-[#1a1a1a] p-[1px]" id="works-grid">
          {PROJECTS.map((project, idx) => (
            <div 
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="bg-[#0c0c0c] aspect-[3/4] relative overflow-hidden cursor-pointer group"
              id={`project-card-${project.id}`}
            >
              {/* Image component following referrer policies */}
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-40 transition-all duration-700 ease-out"
                id={`project-img-${project.id}`}
              />

              {/* Theme specific circular node indicator */}
              <div className="absolute top-6 right-6 w-2 h-2 rounded-full border border-[#c8a96e] group-hover:bg-[#c8a96e] transition-all duration-300 pointer-events-none z-10" />

              {/* Number indicator */}
              <span className="absolute top-6 left-6 font-display italic text-[14px] text-[#444] group-hover:text-[#c8a96e] transition-colors font-light">
                {project.number}
              </span>

              {/* Tech tag label */}
              <div className="absolute top-6 right-6 px-2 py-1 bg-[#0a0a0a]/80 border border-[#222] font-mono text-[9px] uppercase tracking-wider text-[#666]">
                {project.renderingSoftwares?.[1] || "3DS Max"}
              </div>

              {/* Luxury dark gradient overlay detailed drawer */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/95 via-[#0a0a0a]/50 to-transparent flex flex-col justify-end p-8 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-[#888] mb-1.5">{project.category}</span>
                <h3 className="font-display text-[22px] text-[#e8e4dc] font-normal leading-tight mb-2 group-hover:text-[#c8a96e] transition-colors">{project.title}</h3>
                <p className="text-[12px] text-[#777] font-light leading-relaxed max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 transition-all duration-300 overflow-hidden">
                  {project.description}
                </p>
                <span className="text-[11px] font-mono uppercase text-[#c8a96e] mt-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Read details <ArrowUpRight size={12} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
