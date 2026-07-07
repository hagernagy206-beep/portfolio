import React, { useState, useMemo } from "react";
import { Project } from "../types";
import { ALL_PROJECTS } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { Search, SlidersHorizontal, ArrowUpRight, Grid3X3, Layers } from "lucide-react";

interface ProjectsViewProps {
  type: "architecture" | "interior";
  onSelectProject: (project: Project) => void;
}

export default function ProjectsView({ type, onSelectProject }: ProjectsViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSubFilter, setActiveSubFilter] = useState("all");
  const [sortBy, setSortBy] = useState<"newest" | "oldest">("newest");

  // Determine subfilters on the fly
  const subFilters = useMemo(() => {
    const list = new Set<string>();
    ALL_PROJECTS.forEach((p) => {
      // Filter primarily by main category ("architecture" or "interior")
      const lowerCat = p.category.toLowerCase();
      if (lowerCat.includes(type)) {
        // Extract subcategory (e.g., "Architecture · Residential" -> "Residential")
        const parts = p.category.split("·");
        if (parts[1]) list.add(parts[1].trim());
      }
    });
    return ["all", ...Array.from(list)];
  }, [type]);

  // Filter & sort list of projects
  const filteredProjects = useMemo(() => {
    let result = ALL_PROJECTS.filter((p) => {
      const lowerCat = p.category.toLowerCase();
      // Primary category check
      if (!lowerCat.includes(type)) return false;

      // Subfilter category check
      if (activeSubFilter !== "all") {
        const parts = p.category.split("·");
        const subCat = parts[1] ? parts[1].trim() : "";
        if (subCat !== activeSubFilter) return false;
      }

      // Search match
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const titleMatch = p.title.toLowerCase().includes(q);
        const descMatch = p.description.toLowerCase().includes(q);
        const detailsMatch = p.details.toLowerCase().includes(q);
        return titleMatch || descMatch || detailsMatch;
      }

      return true;
    });

    // Sort
    result.sort((a, b) => {
      const yrA = parseInt(a.year, 10) || 0;
      const yrB = parseInt(b.year, 10) || 0;
      return sortBy === "newest" ? yrB - yrA : yrA - yrB;
    });

    return result;
  }, [type, activeSubFilter, sortBy, searchQuery]);

  return (
    <div className="w-full bg-[#0a0a0a] min-h-screen pt-32 pb-24 px-6 md:px-12" id="projects-view">
      {/* View Header */}
      <div className="max-w-4xl mb-12" id="projects-header">
        <h1 className="font-display text-4xl md:text-5xl text-[#e8e4dc] font-normal mb-4 capitalize">
          {type} portfolio
        </h1>
        <p className="text-[14px] text-[#888] font-light leading-relaxed max-w-xl">
          Explorations in light, geometric weights, and sensory layout configurations. Crafted using high-fidelity simulations and designed to foster balanced human presence.
        </p>
      </div>

      {/* Filter and Search controls */}
      <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-6 mb-10 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center" id="projects-filter-bar">
        {/* Dynamic sub-filters */}
        <div className="flex flex-wrap gap-2" id="projects-subfilters">
          {subFilters.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveSubFilter(tag)}
              className={`px-4 py-2 text-[11px] font-mono uppercase tracking-wider cursor-pointer border transition-colors ${
                activeSubFilter === tag
                  ? "bg-[#c8a96e] border-[#c8a96e] text-[#0a0a0a]"
                  : "bg-transparent border-[#222] text-[#666] hover:text-white hover:border-[#444]"
              }`}
              id={`filter-btn-${tag}`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Search & Sort */}
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto items-stretch sm:items-center" id="search-sort-controls">
          {/* Search Input */}
          <div className="relative flex-grow">
            <input
              type="text"
              placeholder="Search space/material..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 bg-[#070707] border border-[#222] text-[13px] text-[#e8e4dc] pl-10 pr-4 py-2 focus:outline-none focus:border-[#c8a96e] placeholder-[#444]"
              id="projects-search-input"
            />
            <Search size={14} className="absolute left-3 top-2.5 text-[#555]" />
          </div>

          {/* Sort selection dropdown */}
          <div className="flex items-center gap-2 border border-[#222] bg-[#070707] px-3 py-2" id="projects-sort-select">
            <SlidersHorizontal size={12} className="text-[#555]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "newest" | "oldest")}
              className="bg-transparent border-none text-[12px] font-mono uppercase text-[#e8e4dc] focus:outline-none cursor-pointer"
              id="projects-sort-dropdown"
            >
              <option value="newest" className="bg-[#0a0a0a] text-[#888]">Newest</option>
              <option value="oldest" className="bg-[#0a0a0a] text-[#888]">Oldest</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Results */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="projects-render-grid">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="border border-[#161616] bg-[#0d0d0d] aspect-[3/4.2] flex flex-col justify-between group overflow-hidden cursor-pointer hover:border-[#c8a96e]/30 transition-all duration-300"
              id={`grid-card-${project.id}`}
            >
              {/* Thumbnail containing image */}
              <div className="relative flex-grow overflow-hidden bg-[#111]">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-50 group-hover:scale-105 group-hover:opacity-40 transition-all duration-500 ease-out"
                  id={`grid-img-${project.id}`}
                />
                <span className="absolute top-6 left-6 font-display italic text-[13px] text-[#444] group-hover:text-[#c8a96e] transition-colors">
                  {project.number}
                </span>
                <span className="absolute bottom-6 left-6 font-mono text-[9px] text-[#444] uppercase tracking-widest bg-[#0a0a0a] px-2 py-1 border border-[#1f1f1f]">
                  {project.year}
                </span>
              </div>

              {/* Text metadata */}
              <div className="p-6 border-t border-[#161616]" id={`grid-content-${project.id}`}>
                <span className="text-[10px] font-mono text-[#555] uppercase tracking-[0.15em] block mb-2">{project.category}</span>
                <div className="flex justify-between items-start gap-4">
                  <h3 className="font-display text-[19px] text-[#e8e4dc] font-normal leading-snug group-hover:text-[#c8a96e] transition-colors">{project.title}</h3>
                  <span className="text-[#333] group-hover:text-[#c8a96e] translate-y-1 transition-transform group-hover:-translate-y-0.5">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
                <p className="text-[12px] text-[#666] font-light mt-3 leading-relaxed line-clamp-2">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-24 text-center border border-dashed border-[#222]" id="projects-no-results">
          <Layers size={36} className="text-[#333] mx-auto mb-4" />
          <p className="text-[#888] font-display italic text-[16px]">No projects found matching the criteria.</p>
          <button 
            onClick={() => { setSearchQuery(""); setActiveSubFilter("all"); }}
            className="mt-4 px-4 py-2 font-mono text-[11px] text-[#c8a96e] border border-[#c8a96e] hover:bg-[#c8a96e] hover:text-[#0a0a0a] transition-all cursor-pointer"
            id="reset-filters-btn"
          >
            Clear current choices
          </button>
        </div>
      )}
    </div>
  );
}
