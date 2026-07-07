import React, { useState } from "react";
import { ActiveTab } from "../types";
import { Menu, X, Sparkles } from "lucide-react";

interface NavigationProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Navigation({ activeTab, setActiveTab }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const links: { id: ActiveTab; label: string; highlight?: boolean }[] = [
    { id: "home", label: "Home" },
    { id: "architecture", label: "Architecture" },
    { id: "interior", label: "Interior" },
    { id: "courses", label: "Academy" },
    { id: "ai-studio", label: "AI Studio ✦", highlight: true }
  ];

  const handleNavClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-[37px] left-0 w-full z-40 bg-gradient-to-b from-[#0a0a0a]/90 via-[#0a0a0a]/65 to-transparent backdrop-blur-sm px-6 md:px-12 py-5 flex justify-between items-center border-b border-[#1f1f1f]/20">
      <a 
        href="#" 
        onClick={(e) => { e.preventDefault(); handleNavClick("home"); }}
        className="flex items-center gap-3 group"
        id="navbar-logo"
      >
        {/* Architectural custom geometric "HN" Monogram Logo from the brand assets */}
        <svg 
          viewBox="0 0 100 100" 
          className="w-5 h-5 text-[#e8e4dc] group-hover:text-[#c8a96e] transition-colors"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* H Left Column */}
          <polygon points="15,27 27,15 27,65 15,77" />
          {/* Middle Column (common to H and N) */}
          <polygon points="47,18 59,6 59,88 47,100" />
          {/* Right Column of N */}
          <polygon points="79,29 91,17 91,81 79,93" />
          {/* H Crossbar */}
          <polygon points="27,42 47,42 47,52 27,52" />
          {/* N Diagonal */}
          <polygon points="57,36 79,62 79,74 57,48" />
        </svg>

        <span className="text-xs uppercase tracking-[0.3em] font-medium text-[#e8e4dc] group-hover:text-[#c8a96e] transition-colors">
          Hager Nagy <span className="text-[#c8a96e] font-light">/</span> Architect
        </span>
      </a>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-8" id="desktop-links">
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => handleNavClick(link.id)}
            className={`text-[12px] uppercase tracking-wider transition-colors relative py-1 cursor-pointer font-sans ${
              activeTab === link.id
                ? link.highlight
                  ? "text-[#c8a96e] font-semibold"
                  : "text-[#e8e4dc] font-medium"
                : "text-[#888] hover:text-[#e8e4dc]"
            }`}
            id={`nav-btn-${link.id}`}
          >
            {link.label}
            {activeTab === link.id && (
              <span className={`absolute bottom-0 left-0 w-full h-[1px] ${link.highlight ? "bg-[#c8a96e]" : "bg-[#e8e4dc]"}`} />
            )}
            {link.highlight && activeTab !== link.id && (
              <span className="absolute -top-1 -right-2 w-1.5 h-1.5 bg-[#c8a96e] rounded-full animate-ping" />
            )}
          </button>
        ))}
      </div>

      {/* Mobile Toggle */}
      <button 
        className="md:hidden text-[#e8e4dc] hover:text-[#c8a96e] p-1 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Menu"
        id="mobile-menu-toggle"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div 
          className="absolute top-full left-0 w-full bg-[#0d0d0d] border-b border-[#1a1a1a] flex flex-col p-6 gap-4 md:hidden animate-fadeIn"
          id="mobile-dropdown-menu"
        >
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`text-[13px] uppercase tracking-wide py-2 text-left cursor-pointer border-b border-[#1f1f1f]/50 flex items-center justify-between ${
                activeTab === link.id
                  ? "text-[#c8a96e] font-medium"
                  : "text-[#888] hover:text-[#e8e4dc]"
              }`}
              id={`mobile-nav-btn-${link.id}`}
            >
              <span>{link.label}</span>
              {link.highlight && <Sparkles size={14} className="text-[#c8a96e]" />}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
