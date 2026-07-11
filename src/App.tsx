import React, { useState, useEffect, useMemo } from "react";
import { ActiveTab, Project } from "./types";
import Ticker from "./components/Ticker";
import Navigation from "./components/Navigation";
import HomeView from "./components/HomeView";
import ProjectsView from "./components/ProjectsView";
import CoursesView from "./components/CoursesView";
import AIStudioView from "./components/AIStudioView";
import AIWorksView from "./components/AIWorksView";
import ProjectDetailModal from "./components/ProjectDetailModal";
import Footer from "./components/Footer";
import { ALL_PROJECTS } from "./data";
import { initAuth, googleSignIn, logout } from "./lib/firebaseAuth";
import { Lock, Unlock, Settings, LogOut, Check, SlidersHorizontal, Sparkles } from "lucide-react";
// @ts-ignore
import hagerPortrait from "./assets/images/regenerated_image_1781817746292.png";

const DEFAULT_HOME_CONTENT = {
  tagline: "Architect & Visualiser",
  heroTitle: "Bridging\nArchitecture,\n3D Art\n& AI Innovation",
  heroSubtitle: "Architect, 3D Artist, and AI Instructor. I blend computational intelligence with spatial design to create next-generation visualizations and empower designers worldwide.",
  portraitImage: "", 
  stat1Value: "+30",
  stat1Label: "AI Workflows Developed",
  stat2Value: "3 Years",
  stat2Label: "Professional Practice",
  stat3Value: "+100",
  stat3Label: "Academy Students",
  aboutTitle: "Where architecture meets structural intelligence.",
  aboutText1: "Everything is linked. I integrate architectural masterplanning, meticulous interior material studies, and advanced computer-generation workflows into a single cohesive process. By solving technical rendering variables along with architectural scale details, layouts emerge flawlessly and stay unified.",
  aboutText2: "As an educator, I provide professional 3D and rendering knowledge to students around the globe, empowering render artists to produce realistic reflections, ambient depth shadows, and robust generative AI templates.",
  services: [
    {
      title: "Architectural Planning",
      desc: "Comprehensive space allocation, volumetric analysis, and site planning. We design modern villas, premium complexes, and ecological retreats that fit seamlessly into their surroundings."
    },
    {
      title: "Interior Sanctuary Design",
      desc: "Creating master suites, bespoke wellness spa centers, and warm living rooms utilizing tactical materials, custom light pathways, and high-frequency tactile acoustics."
    },
    {
      title: "Hyper-Realistic 3D Renders",
      desc: "Providing photorealistic visualizations using 3DS Max and Corona Render, with precise physical materials setting (refraction index, micro-materials sheens, global skylights)."
    },
    {
      title: "AI Workflows & Academy",
      desc: "Teaching student circles to integrate ControlNet depth structures, Midjourney and custom architectural Stable Diffusion prompts into production-grade pipelines."
    }
  ]
};

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("home");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Dynamic projects list with persistence
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem("hager_nagy_projects");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn("Failed to load projects from localStorage:", e);
    }
    return ALL_PROJECTS;
  });

  // Dynamic Home Page content with persistence
  const [homeContent, setHomeContent] = useState(() => {
    try {
      const saved = localStorage.getItem("hager_nagy_home_content");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object" && parsed.heroTitle) {
          return { ...DEFAULT_HOME_CONTENT, ...parsed };
        }
      }
    } catch (e) {
      console.warn("Failed to load home content from localStorage:", e);
    }
    return DEFAULT_HOME_CONTENT;
  });

  // Dynamic navigation tabs with persistence
  const [navTabs, setNavTabs] = useState<{ id: ActiveTab; label: string; highlight?: boolean }[]>(() => {
    const defaultTabs = [
      { id: "home", label: "Home" },
      { id: "architecture", label: "Architecture" },
      { id: "interior", label: "Visualization" },
      { id: "ai-works", label: "AI Works", highlight: true },
      { id: "courses", label: "Academy" },
      { id: "ai-studio", label: "AI Lab" }
    ];
    try {
      const saved = localStorage.getItem("hager_nagy_nav_tabs");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // If the "interior" tab is found with label "Interior", rename it to "Visualization"
          return parsed.map((tab: any) => {
            if (tab.id === "interior" && (tab.label === "Interior" || tab.label === "interior")) {
              return { ...tab, label: "Visualization" };
            }
            return tab;
          });
        }
      }
    } catch (e) {
      console.warn("Failed to load nav tabs:", e);
    }
    return defaultTabs;
  });

  const handleUpdateNavTabs = (newTabs: { id: ActiveTab; label: string; highlight?: boolean }[]) => {
    setNavTabs(newTabs);
    try {
      localStorage.setItem("hager_nagy_nav_tabs", JSON.stringify(newTabs));
    } catch (e) {
      console.warn("Failed to save nav tabs:", e);
    }
  };

  // Global Auth states
  const [user, setUser] = useState<any>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isPortalOpen, setIsPortalOpen] = useState(false);
  const [isAdminEditMode, setIsAdminEditMode] = useState(false);
  const [homeSubTab, setHomeSubTab] = useState<"showcase" | "editor">("showcase");
  const [newTabName, setNewTabName] = useState("");

  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, token) => {
        setUser(currentUser);
        setAccessToken(token);
      },
      () => {
        setUser(null);
        setAccessToken(null);
        setIsAdminEditMode(false);
      }
    );
    return () => {
      if (typeof unsubscribe === "function") unsubscribe();
    };
  }, []);

  const isAuthorizedAdmin = useMemo(() => {
    return !!(user && user.email === "hagernagy2626@gmail.com");
  }, [user]);

  // Turn off edit mode if admin logs out or shifts email
  useEffect(() => {
    if (!isAuthorizedAdmin) {
      setIsAdminEditMode(false);
    }
  }, [isAuthorizedAdmin]);

  const handleUpdateProjects = (newProjects: Project[]) => {
    setProjects(newProjects);
    try {
      localStorage.setItem("hager_nagy_projects", JSON.stringify(newProjects));
    } catch (e) {
      console.warn("Failed to save projects to localStorage:", e);
    }
  };

  const handleUpdateHomeContent = (newContent: typeof DEFAULT_HOME_CONTENT) => {
    setHomeContent(newContent);
    try {
      localStorage.setItem("hager_nagy_home_content", JSON.stringify(newContent));
    } catch (e) {
      console.warn("Failed to save home content to localStorage:", e);
    }
  };

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-[#e8e4dc] selection:bg-[#c8a96e] selection:text-[#0a0a0a] relative overflow-hidden pb-16">
      {/* Blueprint Grid Background Overlay from Artistic Flair theme */}
      <div className="absolute inset-0 bg-blueprint opacity-5 pointer-events-none z-0" />

      {/* 1. SCROLLING TICKER */}
      <Ticker />

      {/* 2. NAVIGATION BAR */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} navTabs={navTabs} />

      {/* 3. DYNAMIC PAGES VIEW WRAPPER */}
      <main className="w-full relative" id="layout-viewports">
        {activeTab === "home" && (
          <HomeView 
            setActiveTab={setActiveTab} 
            onSelectProject={handleSelectProject}
            projects={projects}
            homeContent={homeContent}
            onUpdateHomeContent={handleUpdateHomeContent}
            isAuthorizedAdmin={isAuthorizedAdmin}
            user={user}
            accessToken={accessToken}
            activeSubTab={homeSubTab}
            setActiveSubTab={setHomeSubTab}
          />
        )}
        {activeTab === "architecture" && (
          <ProjectsView 
            type="architecture" 
            onSelectProject={handleSelectProject} 
            projects={projects}
            onUpdateProjects={handleUpdateProjects}
            isAuthorizedAdmin={isAuthorizedAdmin}
            user={user}
            accessToken={accessToken}
          />
        )}
        {activeTab === "interior" && (
          <ProjectsView 
            type="interior" 
            onSelectProject={handleSelectProject} 
            projects={projects}
            onUpdateProjects={handleUpdateProjects}
            isAuthorizedAdmin={isAuthorizedAdmin}
            user={user}
            accessToken={accessToken}
          />
        )}
        {activeTab === "courses" && (
          <CoursesView />
        )}
        {activeTab === "ai-works" && (
          <AIWorksView />
        )}
        {activeTab === "ai-studio" && (
          <AIStudioView />
        )}
        {!["home", "architecture", "interior", "courses", "ai-works", "ai-studio"].includes(activeTab) && (
          <ProjectsView 
            type={activeTab as any} 
            onSelectProject={handleSelectProject} 
            projects={projects}
            onUpdateProjects={handleUpdateProjects}
            isAuthorizedAdmin={isAuthorizedAdmin}
            user={user}
            accessToken={accessToken}
          />
        )}
      </main>

      {/* 4. FOOTER CREDITS */}
      <Footer />

      {/* 5. SELECTION DETAIL MODAL PORTAL */}
      <ProjectDetailModal 
        project={selectedProject ? projects.find(p => p.id === selectedProject.id) || selectedProject : null} 
        onClose={handleCloseProject} 
      />

      {/* 6. FLOATING STUDIO ADMIN CONTROLLER */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3" id="global-admin-portal">
        {isPortalOpen && (
          <div className="bg-[#0c0c09] border border-[#c8a96e]/30 shadow-[0_4px_30px_rgba(200,169,110,0.15)] rounded-sm p-5 w-80 text-left animate-fadeIn">
            <div className="flex justify-between items-center border-b border-[#222] pb-3 mb-3">
              <span className="text-[10px] font-mono text-[#c8a96e] uppercase tracking-[0.2em] font-bold">STUDIO GATEWAY</span>
              <button 
                onClick={() => setIsPortalOpen(false)}
                className="text-[#666] hover:text-white text-xs font-mono"
              >
                CLOSE
              </button>
            </div>

            {isAuthorizedAdmin ? (
              <div className="flex flex-col gap-4">
                <div className="bg-[#12120e] p-3 border border-[#c8a96e]/15 rounded-sm">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[11px] font-mono text-[#e8e4dc] font-semibold">AUTHORIZED ADMIN ACTIVE</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#666] block leading-none">EMAIL ACCOUNT:</span>
                  <span className="text-xs font-mono text-[#c8a96e] font-medium break-all">{user.email}</span>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-[9px] font-mono text-[#555] uppercase tracking-wider block">EDIT MODE SELECTION:</span>
                  <button
                    onClick={() => {
                      const nextMode = !isAdminEditMode;
                      setIsAdminEditMode(nextMode);
                      if (nextMode) {
                        setActiveTab("home");
                        setHomeSubTab("editor");
                      }
                    }}
                    className={`w-full py-2 px-3 text-xs font-mono rounded-xs transition-all flex items-center justify-center gap-2 border cursor-pointer ${
                      isAdminEditMode
                        ? "bg-[#c8a96e] border-[#c8a96e] text-black font-bold shadow-md shadow-[#c8a96e]/10 animate-pulse"
                        : "bg-[#111] hover:bg-[#151515] border-[#222] text-[#c8a96e] hover:text-white"
                    }`}
                  >
                    <SlidersHorizontal size={12} />
                    <span>{isAdminEditMode ? "EDITING MODE: ACTIVE" : "ACTIVATE EDIT MODE"}</span>
                  </button>
                </div>

                {/* Dynamic Tab Manager */}
                <div className="border-t border-[#222]/80 pt-3 flex flex-col gap-2">
                  <span className="text-[9px] font-mono text-[#555] uppercase tracking-wider block">NAVIGATION TABS MANAGER:</span>
                  
                  {/* Tabs List with Delete Button */}
                  <div className="space-y-1.5 max-h-36 overflow-y-auto scrollbar-thin pr-1">
                    {navTabs.map((tab) => (
                      <div key={tab.id} className="flex justify-between items-center bg-[#111] border border-[#222] px-2 py-1.5 rounded-sm">
                        <span className="text-[11px] font-mono text-[#e8e4dc] uppercase tracking-wider truncate max-w-[150px]">
                          {tab.label}
                        </span>
                        {/* Protect home tab from deletion */}
                        {tab.id !== "home" && (
                          <button
                            onClick={() => {
                              const updated = navTabs.filter(t => t.id !== tab.id);
                              handleUpdateNavTabs(updated);
                              if (activeTab === tab.id) {
                                setActiveTab("home");
                              }
                            }}
                            className="text-[#666] hover:text-red-400 p-0.5 transition-colors cursor-pointer"
                            title={`Delete ${tab.label} tab`}
                          >
                            <span className="text-[10px] font-mono hover:text-red-400 text-[#444] px-1 block">✕</span>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Add New Tab Form */}
                  <div className="flex gap-1.5 mt-1">
                    <input
                      type="text"
                      placeholder="NEW TAB NAME..."
                      value={newTabName}
                      onChange={(e) => setNewTabName(e.target.value)}
                      className="bg-black border border-[#222] text-[10px] font-mono text-white p-2 rounded-xs flex-grow focus:outline-none focus:border-[#c8a96e] uppercase"
                    />
                    <button
                      onClick={() => {
                        if (!newTabName.trim()) return;
                        const formattedId = newTabName.trim().toLowerCase().replace(/\s+/g, "-");
                        // check if already exists
                        if (navTabs.some(t => t.id === formattedId)) {
                          alert("A tab with this name already exists!");
                          return;
                        }
                        const newTab = {
                          id: formattedId,
                          label: newTabName.trim(),
                        };
                        const updated = [...navTabs, newTab];
                        handleUpdateNavTabs(updated);
                        setActiveTab(formattedId);
                        setNewTabName("");
                      }}
                      className="px-3 bg-[#c8a96e] hover:bg-[#b0925c] text-black text-[10px] font-mono font-bold uppercase rounded-xs cursor-pointer transition-colors"
                    >
                      ADD
                    </button>
                  </div>
                </div>

                {/* Prominent Done Button */}
                <button
                  onClick={() => {
                    setHomeSubTab("showcase");
                    setIsAdminEditMode(false);
                    setIsPortalOpen(false);
                  }}
                  className="w-full py-3 bg-[#c8a96e] hover:bg-[#b0925c] text-black text-xs font-mono font-bold uppercase tracking-widest transition-all rounded-xs cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-[#c8a96e]/20 border border-[#c8a96e] hover:scale-[1.02] duration-200"
                  id="done-editing-btn"
                >
                  <Check size={14} />
                  <span>Done / إنهاء وحفظ</span>
                </button>

                <button
                  onClick={async () => {
                    await logout();
                    setUser(null);
                    setAccessToken(null);
                    setIsAdminEditMode(false);
                    setIsPortalOpen(false);
                  }}
                  className="w-full py-2 bg-red-950/20 hover:bg-red-900/40 border border-red-500/20 hover:border-red-500 text-red-200 text-xs font-mono rounded-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 uppercase font-medium"
                >
                  <LogOut size={12} />
                  <span>Log Out Portal</span>
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <p className="text-[11px] text-[#888] font-light leading-relaxed font-sans">
                  Google Account login is required to unlock inline text editing and image uploading across <strong className="text-white font-medium">Home, Architecture, and Interior</strong> tabs.
                </p>

                {user && (
                  <div className="p-2.5 bg-red-950/25 border border-red-500/15 rounded-sm text-center">
                    <span className="text-[9px] font-mono text-red-400 block uppercase font-bold mb-1">Access Denied</span>
                    <span className="text-[10px] font-mono text-[#aaa] block leading-snug break-all">{user.email}</span>
                  </div>
                )}

                <button
                  onClick={async () => {
                    try {
                      const res = await googleSignIn();
                      if (res) {
                        setUser(res.user);
                        setAccessToken(res.accessToken);
                        if (res.user.email === "hagernagy2626@gmail.com") {
                          setIsAdminEditMode(true);
                          setActiveTab("home");
                          setHomeSubTab("editor");
                        }
                      }
                    } catch (err) {
                      console.error("Sign in failed:", err);
                    }
                  }}
                  className="w-full py-2.5 bg-[#c8a96e] hover:bg-[#b0925c] text-black text-xs font-mono font-bold uppercase tracking-wider rounded-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#c8a96e]/10"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
                  </svg>
                  <span>Log in with Google</span>
                </button>
              </div>
            )}
          </div>
        )}

        <button
          onClick={() => {
            setIsPortalOpen(!isPortalOpen);
            if (isAuthorizedAdmin) {
              setActiveTab("home");
              setHomeSubTab("editor");
              setIsAdminEditMode(true);
            }
          }}
          className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 shadow-lg cursor-pointer ${
            isAuthorizedAdmin
              ? isAdminEditMode
                ? "bg-[#c8a96e] border-[#c8a96e] text-black shadow-[#c8a96e]/30 scale-105"
                : "bg-[#0c0c09] border-[#c8a96e]/40 text-[#c8a96e] hover:border-[#c8a96e] shadow-black/80"
              : "bg-[#0c0c09] border-[#222] text-[#555] hover:text-white hover:border-[#c8a96e]/30 shadow-black/80"
          }`}
          title={isAuthorizedAdmin ? (isAdminEditMode ? "Studio Edit Mode Active" : "Open Studio Admin Portal") : "Log in to Studio Admin"}
        >
          {isAuthorizedAdmin ? (
            isAdminEditMode ? <SlidersHorizontal size={18} className="animate-pulse" /> : <Unlock size={18} />
          ) : (
            <Lock size={18} />
          )}
        </button>
      </div>
    </div>
  );
}
