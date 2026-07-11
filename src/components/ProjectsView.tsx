import React, { useState, useMemo } from "react";
import { Project } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { Search, SlidersHorizontal, ArrowUpRight, Grid3X3, Layers, Plus, Trash2, Edit2, X, Upload } from "lucide-react";
import { launchImagePicker } from "../lib/firebaseAuth";

interface ProjectsViewProps {
  type: "architecture" | "interior";
  onSelectProject: (project: Project) => void;
  projects: Project[];
  onUpdateProjects: (newProjects: Project[]) => void;
  isAuthorizedAdmin: boolean;
  user: any;
  accessToken: string | null;
}

export default function ProjectsView({ 
  type, 
  onSelectProject, 
  projects, 
  onUpdateProjects,
  isAuthorizedAdmin,
  user,
  accessToken
}: ProjectsViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSubFilter, setActiveSubFilter] = useState("all");
  const [sortBy, setSortBy] = useState<"newest" | "oldest">("newest");
  const [activeSubTab, setActiveSubTab] = useState<"showcase" | "editor">("showcase");

  // Project currently being edited in the modal
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editFeatures, setEditFeatures] = useState("");
  const [editSoftwares, setEditSoftwares] = useState("");

  // Card confirming deletion
  const [deletingProjectId, setDeletingProjectId] = useState<string | null>(null);

  // Determine subfilters on the fly
  const subFilters = useMemo(() => {
    const list = new Set<string>();
    projects.forEach((p) => {
      // Filter primarily by main category ("architecture" or "interior")
      const lowerCat = p.category.toLowerCase();
      if (lowerCat.includes(type)) {
        // Extract subcategory (e.g., "Architecture · Residential" -> "Residential")
        const parts = p.category.split("·");
        if (parts[1]) list.add(parts[1].trim());
      }
    });
    return ["all", ...Array.from(list)];
  }, [type, projects]);

  // Filter & sort list of projects
  const filteredProjects = useMemo(() => {
    let result = projects.filter((p) => {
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
  }, [type, activeSubFilter, sortBy, searchQuery, projects]);

  // Handle adding a brand new project
  const handleAddNewProject = () => {
    const newProj: Project = {
      id: "project-" + Date.now(),
      number: String(projects.length + 1).padStart(2, '0'),
      title: "New Monolithic Space",
      category: type === "architecture" ? "Architecture · Residential" : "Interior · Contemporary",
      year: new Date().getFullYear().toString(),
      description: "A gorgeous design concept highlighting tactile finishes and structural play.",
      details: "Located in a scenic context, this designed space explores the intersections of light, raw materiality, and balanced volumes.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
      features: [
        "Raw textured micro-cement panels",
        "Concealed architectural LED strip systems",
        "Polished floor screeds"
      ],
      renderingSoftwares: ["3DS Max", "Corona Renderer", "Photoshop CC"]
    };

    const updated = [newProj, ...projects];
    onUpdateProjects(updated);
    
    // Autoopen modal for editing this newly added project
    openEditModal(newProj);
  };

  const openEditModal = (proj: Project) => {
    setEditingProject(proj);
    setEditFeatures(proj.features ? proj.features.join("\n") : "");
    setEditSoftwares(proj.renderingSoftwares ? proj.renderingSoftwares.join("\n") : "");
  };

  const handleSaveProject = () => {
    if (!editingProject) return;

    const updated = projects.map(p => {
      if (p.id === editingProject.id) {
        return {
          ...editingProject,
          features: editFeatures.split("\n").map(f => f.trim()).filter(Boolean),
          renderingSoftwares: editSoftwares.split("\n").map(s => s.trim()).filter(Boolean)
        };
      }
      return p;
    });

    onUpdateProjects(updated);
    setEditingProject(null);
  };

  const handleDeleteProject = (id: string) => {
    const updated = projects.filter(p => p.id !== id);
    onUpdateProjects(updated);
    setDeletingProjectId(null);
  };

  const handleUploadProjectImageFromDevice = (file: File) => {
    if (!editingProject) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Url = event.target?.result as string;
      if (base64Url) {
        setEditingProject({ ...editingProject, image: base64Url });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUploadProjectImageFromDrive = async () => {
    if (!editingProject) return;
    let token = accessToken;
    if (!token) {
      alert("Please connect to Google Drive via the bottom-right lock portal first.");
      return;
    }
    try {
      launchImagePicker(token, (url) => {
        setEditingProject({ ...editingProject, image: url });
      });
    } catch (err) {
      console.error("Launch picker failed:", err);
    }
  };

  return (
    <div className="w-full bg-[#0a0a0a] min-h-screen pt-32 pb-24 px-6 md:px-12 text-left" id="projects-view">
      {/* admin status bar / tab navigation */}
      {isAuthorizedAdmin && (
        <div className="max-w-7xl mx-auto mb-10 flex justify-start gap-4 border-b border-[#1a1a1a]" id="projects-sub-tabs">
          <button
            onClick={() => setActiveSubTab("showcase")}
            className={`pb-3 text-xs font-mono uppercase tracking-[0.2em] font-bold border-b-2 transition-all cursor-pointer ${
              activeSubTab === "showcase"
                ? "border-[#c8a96e] text-white"
                : "border-transparent text-[#555] hover:text-[#999]"
            }`}
          >
            Showcase View / المعرض
          </button>
          <button
            onClick={() => setActiveSubTab("editor")}
            className={`pb-3 text-xs font-mono uppercase tracking-[0.2em] font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
              activeSubTab === "editor"
                ? "border-[#c8a96e] text-[#c8a96e]"
                : "border-transparent text-[#555] hover:text-[#999]"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#c8a96e] inline-block animate-pulse" />
            Studio Control Panel / لوحة التحكم
          </button>
        </div>
      )}

      {/* View Header */}
      <div className="max-w-4xl mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6" id="projects-header">
        <div>
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#c8a96e] mb-3 block font-semibold">DESIGN PORTFOLIO</span>
          <h1 className="font-display text-4xl md:text-5xl text-[#e8e4dc] font-normal mb-4 capitalize">
            {type === "interior" ? "visualization" : type} portfolio
          </h1>
          <p className="text-[14px] text-[#888] font-light leading-relaxed max-w-xl">
            Explorations in light, geometric weights, and sensory layout configurations. Crafted using high-fidelity simulations and designed to foster balanced human presence.
          </p>
        </div>

        {isAuthorizedAdmin && (
          <button
            onClick={handleAddNewProject}
            className="px-5 py-3 bg-[#c8a96e] hover:bg-[#b0925c] text-black text-[11px] font-mono font-bold tracking-wider rounded-sm transition-all flex items-center gap-1.5 cursor-pointer shadow-md shadow-[#c8a96e]/10 uppercase font-semibold"
          >
            <Plus size={13} className="stroke-[3]" />
            <span>Add New {type === "interior" ? "Visualization" : type} Model</span>
          </button>
        )}
      </div>

      {activeSubTab === "editor" ? (
        <div className="max-w-7xl mx-auto pt-6 pb-12 text-left" id="projects-studio-manager">
          <div className="bg-[#12120e] border border-[#c8a96e]/20 p-6 rounded-sm mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 animate-fadeIn">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#c8a96e] animate-pulse" />
                <span className="text-[11px] font-mono text-[#c8a96e] uppercase tracking-[0.2em] font-bold">{type === "interior" ? "Visualization" : type} Studio Panel / لوحة تعديل المشاريع</span>
              </div>
              <h2 className="font-display text-2xl text-white font-normal mb-1">Hager Nagy Workspace</h2>
              <p className="text-xs text-[#aaa] font-light leading-relaxed max-w-2xl">
                Add, remove, or modify project details for your <strong className="text-[#c8a96e] uppercase">{type === "interior" ? "Visualization" : type}</strong> tab. Click any card to edit its titles, year, features, softwares, or upload its photo cover.
              </p>
            </div>
            <button
              onClick={handleAddNewProject}
              className="px-6 py-3 bg-[#c8a96e] hover:bg-[#b0925c] text-black text-xs font-mono font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer flex items-center gap-2 shadow-lg shadow-[#c8a96e]/10"
            >
              <Plus size={14} className="stroke-[3]" />
              <span>Add New Model / إضافة مشروع جديد</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.filter(p => p.category.toLowerCase().includes(type)).map((project, idx) => (
              <div 
                key={project.id}
                className="border border-[#222]/60 hover:border-[#c8a96e]/30 bg-[#0c0c0c] flex flex-col justify-between rounded-sm overflow-hidden relative group transition-all"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-black">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-80" 
                  />
                  <div className="absolute top-3 left-3 bg-black/70 px-2 py-1 border border-[#222] rounded-xs font-mono text-[9px] uppercase tracking-wider text-[#c8a96e]">
                    {project.number || `0${idx + 1}`}
                  </div>
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => openEditModal(project)}
                      className="px-3 py-1.5 bg-[#c8a96e] hover:bg-[#b0925c] text-black text-[10px] font-mono font-bold uppercase rounded-sm cursor-pointer transition-colors"
                    >
                      Edit details
                    </button>
                    <button
                      onClick={() => setDeletingProjectId(project.id)}
                      className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-[10px] font-mono font-bold uppercase rounded-sm cursor-pointer transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                
                <div className="p-5 text-left border-t border-[#1a1a1a]">
                  <span className="text-[9px] font-mono text-[#555] uppercase tracking-wider block mb-1">{project.category}</span>
                  <h3 className="font-sans text-sm text-[#e8e4dc] font-medium leading-snug line-clamp-1">{project.title}</h3>
                  <p className="text-[11px] text-[#666] font-light mt-1.5 line-clamp-2 leading-relaxed">{project.description}</p>
                  
                  <div className="flex gap-2 mt-4 pt-4 border-t border-[#111] justify-between items-center">
                    <span className="text-[10px] font-mono text-[#444] uppercase">Year: {project.year}</span>
                    <button
                      onClick={() => openEditModal(project)}
                      className="text-[10px] font-mono text-[#c8a96e] hover:text-white uppercase tracking-wider flex items-center gap-1 transition-colors"
                    >
                      Modify ⚡
                    </button>
                  </div>
                </div>

                {deletingProjectId === project.id && (
                  <div className="absolute inset-0 bg-black/95 z-10 p-5 flex flex-col justify-center items-center text-center gap-4 animate-fadeIn">
                    <Trash2 size={24} className="text-red-500" />
                    <span className="text-[10px] font-mono text-red-500 uppercase tracking-widest font-bold">CONFIRM DELETION</span>
                    <p className="text-[11px] text-[#aaa] font-light leading-relaxed max-w-[200px]">
                      Are you absolutely sure you want to delete this study card permanently?
                    </p>
                    <div className="flex gap-2 w-full max-w-[200px]">
                      <button
                        onClick={() => handleDeleteProject(project.id)}
                        className="flex-grow py-2 bg-red-600 hover:bg-red-700 text-white text-[10px] font-mono uppercase tracking-wider rounded-xs cursor-pointer font-bold transition-all"
                      >
                        Yes, Delete
                      </button>
                      <button
                        onClick={() => setDeletingProjectId(null)}
                        className="flex-grow py-2 bg-[#111] hover:bg-[#1a1a1a] border border-[#222] text-[#888] hover:text-white text-[10px] font-mono uppercase tracking-wider rounded-xs cursor-pointer transition-all"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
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
          {filteredProjects.map((project) => {
            const isDeletingThis = deletingProjectId === project.id;
            return (
              <div
                key={project.id}
                className="border border-[#161616] bg-[#0d0d0d] aspect-[3/4.2] flex flex-col justify-between group overflow-hidden relative hover:border-[#c8a96e]/30 transition-all duration-300"
                id={`grid-card-${project.id}`}
              >
                {/* Deletion Confirmation Overlay */}
                {isDeletingThis ? (
                  <div className="absolute inset-0 bg-[#0c0c0ced]/95 backdrop-blur-md z-30 p-6 flex flex-col justify-center items-center text-center gap-4 animate-fadeIn">
                    <Trash2 size={28} className="text-red-500 animate-bounce" />
                    <span className="text-[10px] font-mono text-red-500 uppercase tracking-widest font-bold">CONFIRM DELETION</span>
                    <p className="text-[11px] text-[#aaa] font-light leading-relaxed max-w-[200px]">
                      Are you absolutely sure you want to delete this study card permanently?
                    </p>
                    <div className="flex gap-2 w-full max-w-[200px]">
                      <button
                        onClick={() => handleDeleteProject(project.id)}
                        className="flex-grow py-2 bg-red-600 hover:bg-red-700 text-white text-[10px] font-mono uppercase tracking-wider rounded-xs cursor-pointer font-bold transition-all"
                      >
                        Yes, Delete
                      </button>
                      <button
                        onClick={() => setDeletingProjectId(null)}
                        className="flex-grow py-2 bg-[#111] hover:bg-[#1a1a1a] border border-[#222] text-[#888] hover:text-white text-[10px] font-mono uppercase tracking-wider rounded-xs cursor-pointer transition-all"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : null}

                {/* Thumbnail containing image */}
                <div 
                  className="relative flex-grow overflow-hidden bg-[#111] cursor-pointer"
                  onClick={() => onSelectProject(project)}
                >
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

                  {/* Admin inline hover buttons */}
                  {isAuthorizedAdmin && (
                    <div className="absolute top-6 right-6 flex gap-1.5 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openEditModal(project);
                        }}
                        className="p-1.5 bg-black/85 border border-[#c8a96e]/30 text-[#c8a96e] hover:text-white hover:bg-black rounded-xs cursor-pointer transition-colors"
                        title="Edit study"
                      >
                        <Edit2 size={11} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeletingProjectId(project.id);
                        }}
                        className="p-1.5 bg-black/85 border border-red-500/30 text-red-400 hover:text-white hover:bg-red-900 rounded-xs cursor-pointer transition-colors"
                        title="Delete study"
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  )}
                </div>

                {/* Text metadata */}
                <div 
                  className="p-6 border-t border-[#161616] cursor-pointer" 
                  id={`grid-content-${project.id}`}
                  onClick={() => onSelectProject(project)}
                >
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
            );
          })}

          {/* Admin Dashed Add Project Card */}
          {isAuthorizedAdmin && (
            <div 
              onClick={handleAddNewProject}
              className="border border-dashed border-[#c8a96e]/20 hover:border-[#c8a96e]/60 bg-[#090907] flex flex-col justify-center items-center p-6 rounded-sm text-center min-h-[320px] transition-all duration-300 cursor-pointer group animate-fadeIn"
            >
              <div className="w-10 h-10 bg-[#c8a96e]/5 border border-[#c8a96e]/15 rounded-full flex items-center justify-center mb-3 text-[#c8a96e] group-hover:scale-105 transition-transform">
                <Plus size={16} />
              </div>
              <span className="text-[9px] font-mono text-[#c8a96e]/70 uppercase tracking-widest block mb-1">STUDIO WORKSPACE</span>
              <h4 className="font-sans text-xs text-[#e8e4dc] font-medium group-hover:text-white transition-colors">
                + Add New Project Card
              </h4>
              <p className="text-[10px] font-mono text-[#555] max-w-[170px] mt-1.5 leading-relaxed">
                Create and define a brand new {type === "interior" ? "Visualization" : type} visualization slot.
              </p>
            </div>
          )}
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
        </>
      )}

      {/* PROJECT EDITOR MODAL */}
      {editingProject && (
        <div className="fixed inset-0 bg-[#050505]/95 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-[#0c0c0c] border border-[#222] max-w-4xl w-full h-[85vh] flex flex-col justify-between overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-[#1f1f1f]">
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={15} className="text-[#c8a96e]" />
                <span className="text-[11px] font-mono text-[#c8a96e] uppercase tracking-[0.15em] font-bold">Project File Studio Editor</span>
              </div>
              <button 
                onClick={() => setEditingProject(null)}
                className="text-[#666] hover:text-white transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-grow p-6 overflow-y-auto space-y-6 text-left scrollbar-thin">
              
              {/* IMAGE SECTOR */}
              <div className="space-y-3">
                <span className="text-[10px] font-mono text-[#c8a96e] block uppercase tracking-wider font-semibold border-b border-[#1a1a1a] pb-1">1. Study Cover Picture</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                  <div className="bg-[#080808] border border-[#222] aspect-[3/2] rounded-sm overflow-hidden flex items-center justify-center relative">
                    <img 
                      src={editingProject.image} 
                      alt="Project Cover" 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="col-span-2 flex flex-col gap-2">
                    <span className="text-[10px] font-mono text-[#666] uppercase">UPLOAD PORTFOLIO COVER</span>
                    <p className="text-[11px] text-[#888] leading-relaxed">Choose a clean daylight render or schematic drawing to showcase on the project card.</p>
                    <div className="flex gap-2.5 mt-1">
                      <label className="py-2 px-4 bg-[#111] hover:bg-[#1a1a1a] border border-[#222] hover:border-[#c8a96e]/30 text-xs font-mono text-[#888] hover:text-[#c8a96e] rounded-xs cursor-pointer flex items-center gap-1.5 transition-all">
                        <Upload size={12} className="text-[#c8a96e]" />
                        <span>DEVICE UPLOAD</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => {
                            if (e.target.files?.[0]) {
                              handleUploadProjectImageFromDevice(e.target.files[0]);
                            }
                          }}
                        />
                      </label>
                      <button
                        onClick={handleUploadProjectImageFromDrive}
                        className="py-2 px-4 bg-[#111] hover:bg-[#1a1a1a] border border-[#222] hover:border-[#c8a96e]/30 text-xs font-mono text-[#888] hover:text-[#c8a96e] rounded-xs cursor-pointer flex items-center gap-1.5 transition-all"
                      >
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M19.35 15.4H4.65L2 19.8H16.7L19.35 15.4Z" fill="#1A73E8" />
                          <path d="M7.35 15.4L14.7 2.6H19.35L12 15.4H7.35Z" fill="#34A853" />
                          <path d="M4.65 15.4L2 19.8L9.3 7.1L12 2.6H7.35L4.65 15.4Z" fill="#FBBC05" />
                        </svg>
                        <span>DRIVE PICKER</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* CORE METADATA */}
              <div className="space-y-4">
                <span className="text-[10px] font-mono text-[#c8a96e] block uppercase tracking-wider font-semibold border-b border-[#1a1a1a] pb-1">2. Core Visual Details</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono text-[#666] uppercase">Project Number</label>
                    <input 
                      type="text" 
                      value={editingProject.number} 
                      onChange={(e) => setEditingProject({ ...editingProject, number: e.target.value })}
                      className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-2 text-white focus:outline-none rounded-xs font-mono"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5 md:col-span-2">
                    <label className="text-[10px] font-mono text-[#666] uppercase">Project Title</label>
                    <input 
                      type="text" 
                      value={editingProject.title} 
                      onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                      className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-2 text-white focus:outline-none rounded-xs"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono text-[#666] uppercase">Year</label>
                    <input 
                      type="text" 
                      value={editingProject.year} 
                      onChange={(e) => setEditingProject({ ...editingProject, year: e.target.value })}
                      className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-2 text-white focus:outline-none rounded-xs font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono text-[#666] uppercase">Category (Use " · " divider)</label>
                    <input 
                      type="text" 
                      value={editingProject.category} 
                      onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                      className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-2 text-white focus:outline-none rounded-xs"
                      placeholder="Architecture · Residential"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono text-[#666] uppercase">Short Description (Grid Card)</label>
                    <input 
                      type="text" 
                      value={editingProject.description} 
                      onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                      className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-2 text-white focus:outline-none rounded-xs"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-[#666] uppercase">Full Narrative Details (Lightbox View)</label>
                  <textarea 
                    rows={4}
                    value={editingProject.details} 
                    onChange={(e) => setEditingProject({ ...editingProject, details: e.target.value })}
                    className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-2.5 text-white focus:outline-none rounded-xs leading-relaxed"
                  />
                </div>
              </div>

              {/* FEATURES & SOFTWARES LIST */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-[#c8a96e] uppercase font-bold">3. Study Highlights (One per line)</label>
                  <textarea 
                    rows={4}
                    value={editFeatures} 
                    onChange={(e) => setEditFeatures(e.target.value)}
                    className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-2.5 text-white focus:outline-none rounded-xs font-mono leading-relaxed"
                    placeholder="e.g. Timber-textured concrete slabs"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-[#c8a96e] uppercase font-bold">4. Software Stack tags (One per line)</label>
                  <textarea 
                    rows={4}
                    value={editSoftwares} 
                    onChange={(e) => setEditSoftwares(e.target.value)}
                    className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-2.5 text-white focus:outline-none rounded-xs font-mono leading-relaxed"
                    placeholder="e.g. 3DS Max 2026"
                  />
                </div>
              </div>

            </div>

            {/* Modal Footer actions */}
            <div className="flex gap-3 justify-end items-center px-6 py-4 border-t border-[#1f1f1f] bg-[#070707]">
              <button
                onClick={() => setEditingProject(null)}
                className="px-4 py-2 border border-[#222] hover:bg-[#111] text-[#999] hover:text-white text-xs font-mono rounded-sm transition-colors cursor-pointer uppercase"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProject}
                className="px-5 py-2 bg-[#c8a96e] hover:bg-[#b0925c] text-black text-xs font-mono font-bold rounded-sm transition-all cursor-pointer uppercase flex items-center gap-1.5"
              >
                <span>Save Project Study</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
