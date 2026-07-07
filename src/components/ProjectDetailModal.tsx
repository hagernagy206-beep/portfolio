import React, { useEffect } from "react";
import { Project } from "../types";
import { X, Check, Laptop, Sparkles, Layers } from "lucide-react";

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  
  // Close on Escape keypress
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-md animate-fadeIn"
      id="project-detail-portal"
      onClick={onClose}
    >
      {/* Drawer content (slides in from right) */}
      <div 
        className="w-full max-w-5xl h-full bg-[#0a0a0a] border-l border-[#1a1a1a] overflow-y-auto flex flex-col md:flex-row relative"
        onClick={(e) => e.stopPropagation()} // Prevent close on clicking parent
        id="project-detail-drawer"
      >
        {/* Floating Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2.5 bg-[#0d0d0d] border border-[#222] rounded-full text-[#888] hover:text-white hover:border-[#c8a96e] transition-all cursor-pointer"
          aria-label="Close details"
          id="detail-close-btn"
        >
          <X size={18} />
        </button>

        {/* Column 1: Immersive Visuals (Left) */}
        <div className="w-full md:w-[50%] h-64 md:h-full bg-[#111] relative" id="detail-visual-column">
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-85"
            id="detail-project-hero-img"
          />
          {/* Aesthetic project specs badge */}
          <div className="absolute bottom-8 left-8 p-6 bg-[#0a0a0a]/90 border border-[#1a1a1a] backdrop-blur-sm shadow-xl select-none max-w-xs" id="detail-blueprint-overlay">
            <span className="text-[10px] font-mono text-[#555] uppercase tracking-wider block mb-1">Index Code</span>
            <div className="text-[20px] font-display text-[#c8a96e] font-light tracking-wide mb-3">HNX-{project.number}-{project.year}</div>
            <p className="text-[11px] text-[#777] font-light leading-relaxed">
              Tested for visual light bounce grids. Corona physical diffuse settings mapped.
            </p>
          </div>
        </div>

        {/* Column 2: Architectural Details (Right) */}
        <div className="w-full md:w-[50%] p-8 md:p-14 flex flex-col justify-between overflow-y-auto" id="detail-text-column">
          <div>
            {/* Tagline */}
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#c8a96e] block mb-4">
              {project.category}
            </span>

            {/* Title & Year */}
            <h2 className="font-display text-3xl md:text-4xl text-[#e8e4dc] mb-3 leading-tight font-normal">
              {project.title}
            </h2>
            <div className="text-[12px] font-mono text-[#555] uppercase tracking-[0.1em] border-b border-[#1a1a1a] pb-6 mb-6">
              Completion: Year {project.year} ✦ 3DS Max
            </div>

            {/* In-depth details description */}
            <div className="prose prose-invert mb-8" id="detail-prose-block">
              <p className="text-[14px] text-[#888] font-light leading-relaxed mb-4">
                {project.details}
              </p>
            </div>

            {/* Materials layout */}
            {project.features && (
              <div className="mb-8" id="detail-materials">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#555] block mb-4">Key Specifications & Materials:</span>
                <div className="flex flex-col gap-3" id="detail-materials-list">
                  {project.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3 text-[13px] text-[#888] font-light" id={`material-node-${i}`}>
                      <Check size={14} className="text-[#c8a96e] mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Rendering software & Close Action bottom bar */}
          <div className="border-t border-[#1a1a1a] pt-8 mt-4" id="detail-footer-block">
            {project.renderingSoftwares && (
              <div className="flex flex-wrap gap-2 items-center mb-6" id="detail-softwares">
                <Laptop size={14} className="text-[#555] mr-1" />
                <span className="text-[11px] font-mono uppercase text-[#555] mr-2">Pipeline Stack:</span>
                {project.renderingSoftwares.map((sw, idx) => (
                  <span 
                    key={idx} 
                    className="px-2.5 py-1 bg-[#111] border border-[#222] text-[10px] font-mono text-[#888]"
                    id={`software-pill-${idx}`}
                  >
                    {sw}
                  </span>
                ))}
              </div>
            )}
            
            <button
              onClick={onClose}
              className="w-full py-4 text-center bg-[#c8a96e] hover:bg-[#d8b97e] text-[#0a0a0a] text-[11px] font-mono uppercase tracking-widest font-semibold transition-all duration-300 cursor-pointer"
              id="detail-master-close-btn"
            >
              Back to Catalog
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
