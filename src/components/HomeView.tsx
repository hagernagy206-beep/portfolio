import React, { useState, useEffect } from "react";
import { Project, ActiveTab } from "../types";
import { motion } from "motion/react";
import { ArrowUpRight, ArrowRight, ShieldCheck, Cpu, Layers, HardHat, Settings, X, Upload } from "lucide-react";
import { launchImagePicker } from "../lib/firebaseAuth";
// @ts-ignore
import hagerPortrait from "../assets/images/regenerated_image_1781817746292.png";

interface HomeViewProps {
  setActiveTab: (tab: ActiveTab) => void;
  onSelectProject: (project: Project) => void;
  projects: Project[];
  homeContent: any;
  onUpdateHomeContent: (newContent: any) => void;
  isAuthorizedAdmin: boolean;
  user: any;
  accessToken: string | null;
  activeSubTab?: "showcase" | "editor";
  setActiveSubTab?: (tab: "showcase" | "editor") => void;
}

export default function HomeView({ 
  setActiveTab, 
  onSelectProject, 
  projects, 
  homeContent, 
  onUpdateHomeContent,
  isAuthorizedAdmin,
  user,
  accessToken,
  activeSubTab: propActiveSubTab,
  setActiveSubTab: propSetActiveSubTab
}: HomeViewProps) {
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  const [localActiveSubTab, setLocalActiveSubTab] = useState<"showcase" | "editor">("showcase");
  const activeSubTab = propActiveSubTab !== undefined ? propActiveSubTab : localActiveSubTab;
  const setActiveSubTab = propSetActiveSubTab !== undefined ? propSetActiveSubTab : setLocalActiveSubTab;

  // Form states initialized from prop values
  const [editTagline, setEditTagline] = useState(homeContent.tagline);
  const [editHeroTitle, setEditHeroTitle] = useState(homeContent.heroTitle);
  const [editHeroSubtitle, setEditHeroSubtitle] = useState(homeContent.heroSubtitle);
  
  const [editStat1Value, setEditStat1Value] = useState(homeContent.stat1Value);
  const [editStat1Label, setEditStat1Label] = useState(homeContent.stat1Label);
  const [editStat2Value, setEditStat2Value] = useState(homeContent.stat2Value);
  const [editStat2Label, setEditStat2Label] = useState(homeContent.stat2Label);
  const [editStat3Value, setEditStat3Value] = useState(homeContent.stat3Value);
  const [editStat3Label, setEditStat3Label] = useState(homeContent.stat3Label);

  const [editAboutTitle, setEditAboutTitle] = useState(homeContent.aboutTitle);
  const [editAboutText1, setEditAboutText1] = useState(homeContent.aboutText1);
  const [editAboutText2, setEditAboutText2] = useState(homeContent.aboutText2);

  const [service1Title, setService1Title] = useState(homeContent.services?.[0]?.title || "");
  const [service1Desc, setService1Desc] = useState(homeContent.services?.[0]?.desc || "");
  const [service2Title, setService2Title] = useState(homeContent.services?.[1]?.title || "");
  const [service2Desc, setService2Desc] = useState(homeContent.services?.[1]?.desc || "");
  const [service3Title, setService3Title] = useState(homeContent.services?.[2]?.title || "");
  const [service3Desc, setService3Desc] = useState(homeContent.services?.[2]?.desc || "");
  const [service4Title, setService4Title] = useState(homeContent.services?.[3]?.title || "");
  const [service4Desc, setService4Desc] = useState(homeContent.services?.[3]?.desc || "");

  // Synchronize form values only once when transitioning into the editor mode
  useEffect(() => {
    if (activeSubTab === "editor") {
      setEditTagline(homeContent.tagline || "");
      setEditHeroTitle(homeContent.heroTitle || "");
      setEditHeroSubtitle(homeContent.heroSubtitle || "");
      setEditStat1Value(homeContent.stat1Value || "");
      setEditStat1Label(homeContent.stat1Label || "");
      setEditStat2Value(homeContent.stat2Value || "");
      setEditStat2Label(homeContent.stat2Label || "");
      setEditStat3Value(homeContent.stat3Value || "");
      setEditStat3Label(homeContent.stat3Label || "");
      setEditAboutTitle(homeContent.aboutTitle || "");
      setEditAboutText1(homeContent.aboutText1 || "");
      setEditAboutText2(homeContent.aboutText2 || "");
      setService1Title(homeContent.services?.[0]?.title || "");
      setService1Desc(homeContent.services?.[0]?.desc || "");
      setService2Title(homeContent.services?.[1]?.title || "");
      setService2Desc(homeContent.services?.[1]?.desc || "");
      setService3Title(homeContent.services?.[2]?.title || "");
      setService3Desc(homeContent.services?.[2]?.desc || "");
      setService4Title(homeContent.services?.[3]?.title || "");
      setService4Desc(homeContent.services?.[3]?.desc || "");
    }
  }, [activeSubTab]);

  // Real-time auto-synchronization to parent state so changes reflect instantly on Showcase View
  useEffect(() => {
    if (activeSubTab === "editor") {
      onUpdateHomeContent({
        tagline: editTagline,
        heroTitle: editHeroTitle,
        heroSubtitle: editHeroSubtitle,
        portraitImage: homeContent.portraitImage,
        stat1Value: editStat1Value,
        stat1Label: editStat1Label,
        stat2Value: editStat2Value,
        stat2Label: editStat2Label,
        stat3Value: editStat3Value,
        stat3Label: editStat3Label,
        aboutTitle: editAboutTitle,
        aboutText1: editAboutText1,
        aboutText2: editAboutText2,
        services: [
          { title: service1Title, desc: service1Desc },
          { title: service2Title, desc: service2Desc },
          { title: service3Title, desc: service3Desc },
          { title: service4Title, desc: service4Desc }
        ]
      });
    }
  }, [
    editTagline,
    editHeroTitle,
    editHeroSubtitle,
    editStat1Value,
    editStat1Label,
    editStat2Value,
    editStat2Label,
    editStat3Value,
    editStat3Label,
    editAboutTitle,
    editAboutText1,
    editAboutText2,
    service1Title,
    service1Desc,
    service2Title,
    service2Desc,
    service3Title,
    service3Desc,
    service4Title,
    service4Desc
  ]);

  const handleSaveHomeContent = () => {
    onUpdateHomeContent({
      tagline: editTagline,
      heroTitle: editHeroTitle,
      heroSubtitle: editHeroSubtitle,
      portraitImage: homeContent.portraitImage,
      stat1Value: editStat1Value,
      stat1Label: editStat1Label,
      stat2Value: editStat2Value,
      stat2Label: editStat2Label,
      stat3Value: editStat3Value,
      stat3Label: editStat3Label,
      aboutTitle: editAboutTitle,
      aboutText1: editAboutText1,
      aboutText2: editAboutText2,
      services: [
        { title: service1Title, desc: service1Desc },
        { title: service2Title, desc: service2Desc },
        { title: service3Title, desc: service3Desc },
        { title: service4Title, desc: service4Desc }
      ]
    });
    setIsEditModalOpen(false);
    if (setActiveSubTab) {
      setActiveSubTab("showcase");
    }
  };

  const handleUploadPortraitFromDevice = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Url = event.target?.result as string;
      if (base64Url) {
        onUpdateHomeContent({ ...homeContent, portraitImage: base64Url });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUploadPortraitFromDrive = async () => {
    let token = accessToken;
    if (!token) {
      alert("Please authenticate or connect Google Drive in the portal (bottom-right lock button) to select from Drive.");
      return;
    }
    try {
      launchImagePicker(token, (url) => {
        onUpdateHomeContent({ ...homeContent, portraitImage: url });
      });
    } catch (err) {
      console.error("Launch picker failed:", err);
    }
  };

  const servicesList = [
    {
      title: homeContent.services?.[0]?.title || "Architectural Planning",
      icon: <Layers size={18} className="text-[#c8a96e]" />,
      desc: homeContent.services?.[0]?.desc || "Comprehensive space allocation, volumetric analysis, and site planning. We design modern villas, premium complexes, and ecological retreats that fit seamlessly into their surroundings."
    },
    {
      title: homeContent.services?.[1]?.title || "Interior Sanctuary Design",
      icon: <HardHat size={18} className="text-[#c8a96e]" />,
      desc: homeContent.services?.[1]?.desc || "Creating master suites, bespoke wellness spa centers, and warm living rooms utilizing tactical materials, custom light pathways, and high-frequency tactile acoustics."
    },
    {
      title: homeContent.services?.[2]?.title || "Hyper-Realistic 3D Renders",
      icon: <Cpu size={18} className="text-[#c8a96e]" />,
      desc: homeContent.services?.[2]?.desc || "Providing photorealistic visualizations using 3DS Max and Corona Render, with precise physical materials setting (refraction index, micro-materials sheens, global skylights)."
    },
    {
      title: homeContent.services?.[3]?.title || "AI Workflows & Academy",
      icon: <ShieldCheck size={18} className="text-[#c8a96e]" />,
      desc: homeContent.services?.[3]?.desc || "Teaching student circles to integrate ControlNet depth structures, Midjourney and custom architectural Stable Diffusion prompts into production-grade pipelines."
    }
  ];

  // We display the first 3 projects from the dynamic projects state
  const homeFeaturedProjects = projects.slice(0, 3);

  return (
    <div className="w-full bg-[#0a0a0a]" id="home-view">
      {/* admin status bar / tab navigation */}
      {isAuthorizedAdmin && (
        <div className="max-w-7xl mx-auto pt-28 px-6 md:px-12 flex justify-start gap-4 border-b border-[#1a1a1a]" id="home-sub-tabs">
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
            onClick={() => {
              // Pre-populate editor states
              setEditTagline(homeContent.tagline);
              setEditHeroTitle(homeContent.heroTitle);
              setEditHeroSubtitle(homeContent.heroSubtitle);
              setEditStat1Value(homeContent.stat1Value);
              setEditStat1Label(homeContent.stat1Label);
              setEditStat2Value(homeContent.stat2Value);
              setEditStat2Label(homeContent.stat2Label);
              setEditStat3Value(homeContent.stat3Value);
              setEditStat3Label(homeContent.stat3Label);
              setEditAboutTitle(homeContent.aboutTitle);
              setEditAboutText1(homeContent.aboutText1);
              setEditAboutText2(homeContent.aboutText2);
              setService1Title(homeContent.services?.[0]?.title || "");
              setService1Desc(homeContent.services?.[0]?.desc || "");
              setService2Title(homeContent.services?.[1]?.title || "");
              setService2Desc(homeContent.services?.[1]?.desc || "");
              setService3Title(homeContent.services?.[2]?.title || "");
              setService3Desc(homeContent.services?.[2]?.desc || "");
              setService4Title(homeContent.services?.[3]?.title || "");
              setService4Desc(homeContent.services?.[3]?.desc || "");
              setActiveSubTab("editor");
            }}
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

      {isAuthorizedAdmin && activeSubTab === "editor" ? (
        <div className="max-w-5xl mx-auto pt-12 pb-16 px-6 md:px-12 text-left" id="home-studio-inline-editor">
          {/* Editor Header Banner */}
          <div className="bg-[#12120e] border border-[#c8a96e]/20 p-6 rounded-sm mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 animate-fadeIn">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#c8a96e] animate-pulse" />
                <span className="text-[11px] font-mono text-[#c8a96e] uppercase tracking-[0.2em] font-bold">Studio Hub / لوحة إدارة المحتوى</span>
              </div>
              <h2 className="font-display text-2xl text-white font-normal mb-1">Hager Nagy Workspace</h2>
              <p className="text-xs text-[#aaa] font-light leading-relaxed max-w-2xl">
                This exclusive workspace tab is active for <strong className="text-[#c8a96e]">{user?.email || "hagernagy2626@gmail.com"}</strong>. Use the form below to customize written details, stats, or imagery across your Home screen.
              </p>
            </div>
            <button
              onClick={handleSaveHomeContent}
              className="px-6 py-3 bg-[#c8a96e] hover:bg-[#b0925c] text-black text-xs font-mono font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer flex items-center gap-2 shadow-lg shadow-[#c8a96e]/10 animate-pulse"
            >
              <span>Apply Changes / حفظ التعديلات</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Form Fields */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Section 1: Hero */}
              <div className="bg-[#0d0d0d] border border-[#1a1a1a] p-6 space-y-4 rounded-sm">
                <span className="text-[11px] font-mono text-[#c8a96e] uppercase tracking-wider block border-b border-[#222] pb-2 font-bold">
                  1. Hero Section Details / تفاصيل قسم الترحيب
                </span>
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-[#666] uppercase font-semibold">Hero Tagline / العنوان الفرعي الصغير</label>
                  <input 
                    type="text" 
                    value={editTagline} 
                    onChange={(e) => setEditTagline(e.target.value)}
                    className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-3 text-white focus:outline-none rounded-xs font-sans w-full"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-[#666] uppercase font-semibold">Hero Title / العنوان الرئيسي (Use \n for line breaks)</label>
                  <textarea 
                    rows={4}
                    value={editHeroTitle} 
                    onChange={(e) => setEditHeroTitle(e.target.value)}
                    className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-3 text-white focus:outline-none rounded-xs font-sans leading-relaxed w-full"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-[#666] uppercase font-semibold">Hero Subtitle / نص المقدمة</label>
                  <textarea 
                    rows={3}
                    value={editHeroSubtitle} 
                    onChange={(e) => setEditHeroSubtitle(e.target.value)}
                    className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-3 text-white focus:outline-none rounded-xs font-sans leading-relaxed w-full"
                  />
                </div>
              </div>

              {/* Section 2: Biography */}
              <div className="bg-[#0d0d0d] border border-[#1a1a1a] p-6 space-y-4 rounded-sm">
                <span className="text-[11px] font-mono text-[#c8a96e] uppercase tracking-wider block border-b border-[#222] pb-2 font-bold">
                  2. Biography & About Me / السيرة الذاتية ورؤيتك المعمارية
                </span>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-[#666] uppercase font-semibold">Biography Title / عنوان السيرة</label>
                  <input 
                    type="text" 
                    value={editAboutTitle} 
                    onChange={(e) => setEditAboutTitle(e.target.value)}
                    className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-3 text-white focus:outline-none rounded-xs font-sans w-full"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono text-[#666] uppercase font-semibold">Philosophy Paragraph / فقرة الفلسفة والتصميم</label>
                    <textarea 
                      rows={6}
                      value={editAboutText1} 
                      onChange={(e) => setEditAboutText1(e.target.value)}
                      className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-3 text-white focus:outline-none rounded-xs font-sans leading-relaxed w-full"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono text-[#666] uppercase font-semibold">Education & Academy / فقرة التدريس والأكاديمية</label>
                    <textarea 
                      rows={6}
                      value={editAboutText2} 
                      onChange={(e) => setEditAboutText2(e.target.value)}
                      className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-3 text-white focus:outline-none rounded-xs font-sans leading-relaxed w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Statistics */}
              <div className="bg-[#0d0d0d] border border-[#1a1a1a] p-6 space-y-4 rounded-sm">
                <span className="text-[11px] font-mono text-[#c8a96e] uppercase tracking-wider block border-b border-[#222] pb-2 font-bold">
                  3. Key Statistics Counters / مؤشرات وإحصائيات العمل
                </span>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Stat 1 */}
                  <div className="bg-[#080808] p-4 border border-[#1a1a1a] rounded-sm space-y-2">
                    <span className="text-[9px] font-mono text-[#c8a96e] block uppercase font-bold">Statistic 01</span>
                    <input 
                      type="text" 
                      value={editStat1Value} 
                      onChange={(e) => setEditStat1Value(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2 text-white w-full font-mono rounded-xs"
                      placeholder="e.g. +30"
                    />
                    <input 
                      type="text" 
                      value={editStat1Label} 
                      onChange={(e) => setEditStat1Label(e.target.value)}
                      className="bg-black border border-[#222] text-[10px] p-2 text-[#888] w-full font-mono rounded-xs"
                      placeholder="Label / الوصف"
                    />
                  </div>

                  {/* Stat 2 */}
                  <div className="bg-[#080808] p-4 border border-[#1a1a1a] rounded-sm space-y-2">
                    <span className="text-[9px] font-mono text-[#c8a96e] block uppercase font-bold">Statistic 02</span>
                    <input 
                      type="text" 
                      value={editStat2Value} 
                      onChange={(e) => setEditStat2Value(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2 text-white w-full font-mono rounded-xs"
                      placeholder="e.g. 3 Years"
                    />
                    <input 
                      type="text" 
                      value={editStat2Label} 
                      onChange={(e) => setEditStat2Label(e.target.value)}
                      className="bg-black border border-[#222] text-[10px] p-2 text-[#888] w-full font-mono rounded-xs"
                      placeholder="Label / الوصف"
                    />
                  </div>

                  {/* Stat 3 */}
                  <div className="bg-[#080808] p-4 border border-[#1a1a1a] rounded-sm space-y-2">
                    <span className="text-[9px] font-mono text-[#c8a96e] block uppercase font-bold">Statistic 03</span>
                    <input 
                      type="text" 
                      value={editStat3Value} 
                      onChange={(e) => setEditStat3Value(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2 text-white w-full font-mono rounded-xs"
                      placeholder="e.g. +100"
                    />
                    <input 
                      type="text" 
                      value={editStat3Label} 
                      onChange={(e) => setEditStat3Label(e.target.value)}
                      className="bg-black border border-[#222] text-[10px] p-2 text-[#888] w-full font-mono rounded-xs"
                      placeholder="Label / الوصف"
                    />
                  </div>
                </div>
              </div>

              {/* Section 4: Services */}
              <div className="bg-[#0d0d0d] border border-[#1a1a1a] p-6 space-y-4 rounded-sm">
                <span className="text-[11px] font-mono text-[#c8a96e] uppercase tracking-wider block border-b border-[#222] pb-2 font-bold">
                  4. Custom Services Provided / تفاصيل الخدمات المقدمة
                </span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Service 1 */}
                  <div className="bg-[#080808] p-4 border border-[#151515] rounded-sm space-y-2">
                    <span className="text-[9px] font-mono text-[#c8a96e] block uppercase font-bold">Service 01</span>
                    <input 
                      type="text" 
                      value={service1Title} 
                      onChange={(e) => setService1Title(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2.5 text-white w-full rounded-xs font-sans font-medium"
                    />
                    <textarea 
                      rows={3}
                      value={service1Desc} 
                      onChange={(e) => setService1Desc(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2.5 text-[#888] w-full rounded-xs font-sans leading-relaxed"
                    />
                  </div>

                  {/* Service 2 */}
                  <div className="bg-[#080808] p-4 border border-[#151515] rounded-sm space-y-2">
                    <span className="text-[9px] font-mono text-[#c8a96e] block uppercase font-bold">Service 02</span>
                    <input 
                      type="text" 
                      value={service2Title} 
                      onChange={(e) => setService2Title(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2.5 text-white w-full rounded-xs font-sans font-medium"
                    />
                    <textarea 
                      rows={3}
                      value={service2Desc} 
                      onChange={(e) => setService2Desc(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2.5 text-[#888] w-full rounded-xs font-sans leading-relaxed"
                    />
                  </div>

                  {/* Service 3 */}
                  <div className="bg-[#080808] p-4 border border-[#151515] rounded-sm space-y-2">
                    <span className="text-[9px] font-mono text-[#c8a96e] block uppercase font-bold">Service 03</span>
                    <input 
                      type="text" 
                      value={service3Title} 
                      onChange={(e) => setService3Title(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2.5 text-white w-full rounded-xs font-sans font-medium"
                    />
                    <textarea 
                      rows={3}
                      value={service3Desc} 
                      onChange={(e) => setService3Desc(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2.5 text-[#888] w-full rounded-xs font-sans leading-relaxed"
                    />
                  </div>

                  {/* Service 4 */}
                  <div className="bg-[#080808] p-4 border border-[#151515] rounded-sm space-y-2">
                    <span className="text-[9px] font-mono text-[#c8a96e] block uppercase font-bold">Service 04</span>
                    <input 
                      type="text" 
                      value={service4Title} 
                      onChange={(e) => setService4Title(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2.5 text-white w-full rounded-xs font-sans font-medium"
                    />
                    <textarea 
                      rows={3}
                      value={service4Desc} 
                      onChange={(e) => setService4Desc(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2.5 text-[#888] w-full rounded-xs font-sans leading-relaxed"
                    />
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Imagery Coverage */}
            <div className="space-y-8">
              
              <div className="bg-[#0d0d0d] border border-[#1a1a1a] p-6 space-y-4 rounded-sm sticky top-24 text-left">
                <span className="text-[11px] font-mono text-[#c8a96e] uppercase tracking-wider block border-b border-[#222] pb-2 font-bold">
                  Portrait Image / الصورة الشخصية
                </span>
                
                <div className="relative w-full aspect-[4/5] bg-black border border-[#222] rounded-sm overflow-hidden group">
                  <img 
                    src={homeContent.portraitImage || hagerPortrait}
                    alt="Hager Nagy Portrait"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  
                  <div className="absolute inset-0 bg-black/75 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-[9px] font-mono text-[#c8a96e] uppercase tracking-wider font-bold">Upload portrait / رفع صورة</span>
                    <div className="flex gap-2">
                      <label className="p-2 bg-[#111] hover:bg-[#222] border border-[#333] hover:border-[#c8a96e]/50 text-white rounded-sm text-[10px] font-mono cursor-pointer flex items-center gap-1.5 uppercase transition-colors">
                        <Upload size={11} className="text-[#c8a96e]" />
                        <span>Device</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => {
                            if (e.target.files?.[0]) {
                              handleUploadPortraitFromDevice(e.target.files[0]);
                            }
                          }}
                        />
                      </label>
                      <button
                        onClick={handleUploadPortraitFromDrive}
                        className="p-2 bg-[#111] hover:bg-[#222] border border-[#333] hover:border-[#c8a96e]/50 text-white rounded-sm text-[10px] font-mono cursor-pointer flex items-center gap-1.5 uppercase transition-colors"
                      >
                        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M19.35 15.4H4.65L2 19.8H16.7L19.35 15.4Z" fill="#1A73E8" />
                          <path d="M7.35 15.4L14.7 2.6H19.35L12 15.4H7.35Z" fill="#34A853" />
                          <path d="M4.65 15.4L2 19.8L9.3 7.1L12 2.6H7.35L4.65 15.4Z" fill="#FBBC05" />
                        </svg>
                        <span>Drive</span>
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col gap-2 pt-1" id="portrait-direct-upload-buttons">
                  <label className="w-full py-2.5 bg-[#111] hover:bg-[#1a1a1a] border border-[#222] hover:border-[#c8a96e]/40 text-[#c8a96e] hover:text-white rounded-xs text-[10px] font-mono cursor-pointer flex items-center justify-center gap-2 uppercase transition-all">
                    <Upload size={12} />
                    <span>Upload From Device / رفع صورة من الجهاز</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={(e) => {
                        if (e.target.files?.[0]) {
                          handleUploadPortraitFromDevice(e.target.files[0]);
                        }
                      }}
                    />
                  </label>
                  
                  <button
                    onClick={handleUploadPortraitFromDrive}
                    className="w-full py-2.5 bg-[#111] hover:bg-[#1a1a1a] border border-[#222] hover:border-[#c8a96e]/40 text-white rounded-xs text-[10px] font-mono flex items-center justify-center gap-2 uppercase transition-all"
                  >
                    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.35 15.4H4.65L2 19.8H16.7L19.35 15.4Z" fill="#1A73E8" />
                      <path d="M7.35 15.4L14.7 2.6H19.35L12 15.4H7.35Z" fill="#34A853" />
                      <path d="M4.65 15.4L2 19.8L9.3 7.1L12 2.6H7.35L4.65 15.4Z" fill="#FBBC05" />
                    </svg>
                    <span>Upload From Drive / Google Drive</span>
                  </button>
                </div>
                
                <p className="text-[11px] text-[#666] leading-relaxed">
                  Upload a new render cover or professional photography. Resizes automatically to retain architectural golden ratio frames.
                </p>

                <div className="pt-4 border-t border-[#1a1a1a]">
                  <button
                    onClick={handleSaveHomeContent}
                    className="w-full py-3 bg-[#c8a96e] hover:bg-[#b0925c] text-black text-xs font-mono font-bold uppercase tracking-widest transition-all cursor-pointer shadow-lg shadow-[#c8a96e]/10 flex items-center justify-center gap-2 animate-pulse"
                  >
                    <span>Save & Go Live / حفظ ونشر التعديلات</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      ) : (
        <>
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
            {homeContent.tagline}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#e8e4dc] leading-[1.05] mb-8 font-light tracking-tight whitespace-pre-line">
            {homeContent.heroTitle}
          </h1>
          <p className="text-sm text-[#888] font-light leading-relaxed max-w-[380px] mb-10" id="hero-subtitle">
            {homeContent.heroSubtitle}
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
            <div className="relative w-full max-w-[340px] aspect-[4/5] overflow-hidden border border-[#222] shadow-[0_0_50px_rgba(0,0,0,0.8)] rounded-sm group">
              <img 
                src={homeContent.portraitImage || hagerPortrait}
                alt="Hager Nagy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                id="hero-portrait-image"
              />

              {isAuthorizedAdmin && (
                <div className="absolute inset-0 bg-black/80 flex flex-col justify-center items-center gap-2.5 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-[9px] font-mono text-[#c8a96e] uppercase tracking-wider font-semibold">CHANGE PORTRAIT PHOTO</span>
                  <div className="flex gap-2">
                    <label className="p-2 bg-[#111] hover:bg-[#222] border border-[#333] hover:border-[#c8a96e]/50 text-white rounded-sm text-[10px] font-mono cursor-pointer flex items-center gap-1.5 uppercase transition-colors">
                      <Upload size={11} className="text-[#c8a96e]" />
                      <span>Device</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={(e) => {
                          if (e.target.files?.[0]) {
                            handleUploadPortraitFromDevice(e.target.files[0]);
                          }
                        }}
                      />
                    </label>
                    <button
                      onClick={handleUploadPortraitFromDrive}
                      className="p-2 bg-[#111] hover:bg-[#222] border border-[#333] hover:border-[#c8a96e]/50 text-white rounded-sm text-[10px] font-mono cursor-pointer flex items-center gap-1.5 uppercase transition-colors"
                    >
                      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19.35 15.4H4.65L2 19.8H16.7L19.35 15.4Z" fill="#1A73E8" />
                        <path d="M7.35 15.4L14.7 2.6H19.35L12 15.4H7.35Z" fill="#34A853" />
                        <path d="M4.65 15.4L2 19.8L9.3 7.1L12 2.6H7.35L4.65 15.4Z" fill="#FBBC05" />
                      </svg>
                      <span>Drive</span>
                    </button>
                  </div>
                </div>
              )}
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
          <span className="font-display text-4xl text-[#e8e4dc] font-light group-hover:text-[#c8a96e] group-hover:scale-105 transition-all duration-300 select-none">{homeContent.stat1Value}</span>
          <span className="text-[9px] uppercase tracking-widest text-[#555] font-mono">{homeContent.stat1Label}</span>
        </div>
        <div className="p-8 md:p-12 text-center flex flex-col justify-center items-center gap-2 group" id="stat-experience">
          <span className="font-display text-4xl text-[#e8e4dc] font-light group-hover:text-[#c8a96e] group-hover:scale-105 transition-all duration-300 select-none">{homeContent.stat2Value}</span>
          <span className="text-[9px] uppercase tracking-widest text-[#555] font-mono">{homeContent.stat2Label}</span>
        </div>
        <div className="p-8 md:p-12 text-center flex flex-col justify-center items-center gap-2 group" id="stat-students">
          <span className="font-display text-4xl text-[#e8e4dc] font-light group-hover:text-[#c8a96e] group-hover:scale-105 transition-all duration-300 select-none">{homeContent.stat3Value}</span>
          <span className="text-[9px] uppercase tracking-widest text-[#555] font-mono">{homeContent.stat3Label}</span>
        </div>
      </section>

      {/* 3. ABOUT + SERVICES ACCORDION */}
      <section className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#1a1a1a] border-b border-[#1a1a1a]" id="about-section">
        {/* Column 1: Editorial bio */}
        <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center text-left" id="about-philosophy">
          <h2 className="font-display text-3xl md:text-4xl text-[#e8e4dc] leading-tight mb-8 font-normal">
            {homeContent.aboutTitle}
          </h2>
          <p className="text-[14px] text-[#888] font-light leading-relaxed max-w-md mb-6 whitespace-pre-line">
            {homeContent.aboutText1}
          </p>
          <p className="text-[14px] text-[#888] font-light leading-relaxed max-w-md mb-8 whitespace-pre-line">
            {homeContent.aboutText2}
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
        <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center text-left" id="services-section">
          <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#555] mb-8">What I Do</h3>
          <div className="flex flex-col gap-1 w-full" id="services-accordion">
            {servicesList.map((service, index) => (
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
        </>
      )}

      {/* 5. HOME PAGE EDITOR MODAL */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-[#050505]/95 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-[#0c0c0c] border border-[#222] max-w-4xl w-full h-[85vh] flex flex-col justify-between overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-[#1f1f1f]">
              <div className="flex items-center gap-2">
                <Settings size={15} className="text-[#c8a96e]" />
                <span className="text-[11px] font-mono text-[#c8a96e] uppercase tracking-[0.15em] font-bold">Home Studio Editor</span>
              </div>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="text-[#666] hover:text-white transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Scroll Content */}
            <div className="flex-grow p-6 overflow-y-auto space-y-8 scrollbar-thin text-left">
              
              {/* HERO DETAILS */}
              <div className="space-y-4">
                <span className="text-[10px] font-mono text-[#c8a96e] uppercase tracking-wider block border-b border-[#1a1a1a] pb-1.5 font-bold">1. Hero Section Details</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono text-[#666] uppercase">Hero Tagline</label>
                    <input 
                      type="text" 
                      value={editTagline} 
                      onChange={(e) => setEditTagline(e.target.value)}
                      className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-2.5 text-white focus:outline-none rounded-xs font-sans"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono text-[#666] uppercase">Hero Title</label>
                    <textarea 
                      rows={2}
                      value={editHeroTitle} 
                      onChange={(e) => setEditHeroTitle(e.target.value)}
                      className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-2.5 text-white focus:outline-none rounded-xs font-sans whitespace-pre-line"
                      placeholder="Use \n for new lines"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-[#666] uppercase">Hero Subtitle</label>
                  <textarea 
                    rows={2}
                    value={editHeroSubtitle} 
                    onChange={(e) => setEditHeroSubtitle(e.target.value)}
                    className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-2.5 text-white focus:outline-none rounded-xs font-sans leading-relaxed"
                  />
                </div>
              </div>

              {/* BIO & TEXTS */}
              <div className="space-y-4">
                <span className="text-[10px] font-mono text-[#c8a96e] uppercase tracking-wider block border-b border-[#1a1a1a] pb-1.5 font-bold">2. Biography & About Me</span>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-[#666] uppercase">About Title</label>
                  <input 
                    type="text" 
                    value={editAboutTitle} 
                    onChange={(e) => setEditAboutTitle(e.target.value)}
                    className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-2.5 text-white focus:outline-none rounded-xs font-sans w-full"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono text-[#666] uppercase">Philosophy Paragraph 1</label>
                    <textarea 
                      rows={5}
                      value={editAboutText1} 
                      onChange={(e) => setEditAboutText1(e.target.value)}
                      className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-2.5 text-white focus:outline-none rounded-xs font-sans leading-relaxed"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono text-[#666] uppercase">Education Paragraph 2</label>
                    <textarea 
                      rows={5}
                      value={editAboutText2} 
                      onChange={(e) => setEditAboutText2(e.target.value)}
                      className="bg-[#080808] border border-[#222] focus:border-[#c8a96e] text-xs p-2.5 text-white focus:outline-none rounded-xs font-sans leading-relaxed"
                    />
                  </div>
                </div>
              </div>

              {/* STATS COUNT */}
              <div className="space-y-4">
                <span className="text-[10px] font-mono text-[#c8a96e] uppercase tracking-wider block border-b border-[#1a1a1a] pb-1.5 font-bold">3. Stats Counters</span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Stat 1 */}
                  <div className="bg-[#080808] p-3 border border-[#1a1a1a] rounded-sm space-y-2">
                    <span className="text-[9px] font-mono text-[#c8a96e] block uppercase">Stat Counter 1</span>
                    <input 
                      type="text" 
                      value={editStat1Value} 
                      onChange={(e) => setEditStat1Value(e.target.value)}
                      placeholder="+30"
                      className="bg-black border border-[#222] text-xs p-1.5 text-white w-full font-mono rounded-xs"
                    />
                    <input 
                      type="text" 
                      value={editStat1Label} 
                      onChange={(e) => setEditStat1Label(e.target.value)}
                      placeholder="Label"
                      className="bg-black border border-[#222] text-[10px] p-1.5 text-[#888] w-full font-mono rounded-xs"
                    />
                  </div>
                  {/* Stat 2 */}
                  <div className="bg-[#080808] p-3 border border-[#1a1a1a] rounded-sm space-y-2">
                    <span className="text-[9px] font-mono text-[#c8a96e] block uppercase">Stat Counter 2</span>
                    <input 
                      type="text" 
                      value={editStat2Value} 
                      onChange={(e) => setEditStat2Value(e.target.value)}
                      placeholder="3 Years"
                      className="bg-black border border-[#222] text-xs p-1.5 text-white w-full font-mono rounded-xs"
                    />
                    <input 
                      type="text" 
                      value={editStat2Label} 
                      onChange={(e) => setEditStat2Label(e.target.value)}
                      placeholder="Label"
                      className="bg-black border border-[#222] text-[10px] p-1.5 text-[#888] w-full font-mono rounded-xs"
                    />
                  </div>
                  {/* Stat 3 */}
                  <div className="bg-[#080808] p-3 border border-[#1a1a1a] rounded-sm space-y-2">
                    <span className="text-[9px] font-mono text-[#c8a96e] block uppercase">Stat Counter 3</span>
                    <input 
                      type="text" 
                      value={editStat3Value} 
                      onChange={(e) => setEditStat3Value(e.target.value)}
                      placeholder="+100"
                      className="bg-black border border-[#222] text-xs p-1.5 text-white w-full font-mono rounded-xs"
                    />
                    <input 
                      type="text" 
                      value={editStat3Label} 
                      onChange={(e) => setEditStat3Label(e.target.value)}
                      placeholder="Label"
                      className="bg-black border border-[#222] text-[10px] p-1.5 text-[#888] w-full font-mono rounded-xs"
                    />
                  </div>
                </div>
              </div>

              {/* SERVICES LIST */}
              <div className="space-y-4">
                <span className="text-[10px] font-mono text-[#c8a96e] uppercase tracking-wider block border-b border-[#1a1a1a] pb-1.5 font-bold">4. Custom Services Details</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Service 1 */}
                  <div className="bg-[#080808] p-4 border border-[#151515] rounded-sm space-y-2">
                    <span className="text-[9px] font-mono text-[#c8a96e] block uppercase font-bold">Service 01</span>
                    <input 
                      type="text" 
                      value={service1Title} 
                      onChange={(e) => setService1Title(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2 text-white w-full rounded-xs font-sans"
                    />
                    <textarea 
                      rows={3}
                      value={service1Desc} 
                      onChange={(e) => setService1Desc(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2 text-[#888] w-full rounded-xs font-sans leading-relaxed"
                    />
                  </div>
                  {/* Service 2 */}
                  <div className="bg-[#080808] p-4 border border-[#151515] rounded-sm space-y-2">
                    <span className="text-[9px] font-mono text-[#c8a96e] block uppercase font-bold">Service 02</span>
                    <input 
                      type="text" 
                      value={service2Title} 
                      onChange={(e) => setService2Title(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2 text-white w-full rounded-xs font-sans"
                    />
                    <textarea 
                      rows={3}
                      value={service2Desc} 
                      onChange={(e) => setService2Desc(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2 text-[#888] w-full rounded-xs font-sans leading-relaxed"
                    />
                  </div>
                  {/* Service 3 */}
                  <div className="bg-[#080808] p-4 border border-[#151515] rounded-sm space-y-2">
                    <span className="text-[9px] font-mono text-[#c8a96e] block uppercase font-bold">Service 03</span>
                    <input 
                      type="text" 
                      value={service3Title} 
                      onChange={(e) => setService3Title(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2 text-white w-full rounded-xs font-sans"
                    />
                    <textarea 
                      rows={3}
                      value={service3Desc} 
                      onChange={(e) => setService3Desc(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2 text-[#888] w-full rounded-xs font-sans leading-relaxed"
                    />
                  </div>
                  {/* Service 4 */}
                  <div className="bg-[#080808] p-4 border border-[#151515] rounded-sm space-y-2">
                    <span className="text-[9px] font-mono text-[#c8a96e] block uppercase font-bold">Service 04</span>
                    <input 
                      type="text" 
                      value={service4Title} 
                      onChange={(e) => setService4Title(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2 text-white w-full rounded-xs font-sans"
                    />
                    <textarea 
                      rows={3}
                      value={service4Desc} 
                      onChange={(e) => setService4Desc(e.target.value)}
                      className="bg-black border border-[#222] text-xs p-2 text-[#888] w-full rounded-xs font-sans leading-relaxed"
                    />
                  </div>
                </div>
              </div>

            </div>

            {/* Modal Footer actions */}
            <div className="flex gap-3 justify-end items-center px-6 py-4 border-t border-[#1f1f1f] bg-[#070707]">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="px-4 py-2 border border-[#222] hover:bg-[#111] text-[#999] hover:text-white text-xs font-mono rounded-sm transition-colors cursor-pointer uppercase"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveHomeContent}
                className="px-5 py-2 bg-[#c8a96e] hover:bg-[#b0925c] text-black text-xs font-mono font-bold rounded-sm transition-all cursor-pointer uppercase flex items-center gap-1.5"
              >
                <span>Save Dynamic Content</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
