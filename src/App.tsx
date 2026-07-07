import React, { useState } from "react";
import { ActiveTab, Project } from "./types";
import Ticker from "./components/Ticker";
import Navigation from "./components/Navigation";
import HomeView from "./components/HomeView";
import ProjectsView from "./components/ProjectsView";
import CoursesView from "./components/CoursesView";
import AIStudioView from "./components/AIStudioView";
import ProjectDetailModal from "./components/ProjectDetailModal";
import Footer from "./components/Footer";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("home");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-[#e8e4dc] selection:bg-[#c8a96e] selection:text-[#0a0a0a] relative overflow-hidden">
      {/* Blueprint Grid Background Overlay from Artistic Flair theme */}
      <div className="absolute inset-0 bg-blueprint opacity-5 pointer-events-none z-0" />

      {/* 1. SCROLLING TICKER */}
      <Ticker />

      {/* 2. NAVIGATION BAR */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* 3. DYNAMIC PAGES VIEW WRAPPER */}
      <main className="w-full relative" id="layout-viewports">
        {activeTab === "home" && (
          <HomeView 
            setActiveTab={setActiveTab} 
            onSelectProject={handleSelectProject} 
          />
        )}
        {activeTab === "architecture" && (
          <ProjectsView 
            type="architecture" 
            onSelectProject={handleSelectProject} 
          />
        )}
        {activeTab === "interior" && (
          <ProjectsView 
            type="interior" 
            onSelectProject={handleSelectProject} 
          />
        )}
        {activeTab === "courses" && (
          <CoursesView />
        )}
        {activeTab === "ai-studio" && (
          <AIStudioView />
        )}
      </main>

      {/* 4. FOOTER CREDITS */}
      <Footer />

      {/* 5. SELECTION DETAIL MODAL PORTAL */}
      <ProjectDetailModal 
        project={selectedProject} 
        onClose={handleCloseProject} 
      />
    </div>
  );
}
