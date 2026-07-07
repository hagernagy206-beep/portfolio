import React, { useState } from "react";
import { Mail, Check, Copy, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const emailVal = "hagernagy2626@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailVal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socials = [
    { name: "Instagram", href: "https://instagram.com" },
    { name: "Behance", href: "https://behance.net" },
    { name: "LinkedIn", href: "https://linkedin.com" },
    { name: "WhatsApp", href: "https://wa.me" }
  ];

  return (
    <footer className="bg-[#0a0a0a] border-t border-[#1a1a1a] px-6 md:px-12 py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-end z-10 relative" id="app-footer">
      {/* Contact Panel */}
      <div className="flex flex-col select-none" id="footer-contact">
        <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#555] mb-3 flex items-center gap-1.5">
          <Mail size={12} className="text-[#c8a96e]" /> Let's work together
        </p>
        <div className="flex items-center gap-3">
          <a
            href={`mailto:${emailVal}`}
            className="font-display text-2xl sm:text-3xl text-[#e8e4dc] hover:text-[#c8a96e] italic transition-all leading-none border-b border-dashed border-[#333] pb-1 hover:border-[#c8a96e]"
            id="footer-email-link"
          >
            {emailVal}
          </a>
          <button
            onClick={handleCopyEmail}
            className="p-2 border border-[#222] bg-[#0c0c0c] text-[#555] hover:text-[#c8a96e] hover:border-[#c8a96e]/30 transition-all cursor-pointer"
            id="footer-copy-email-btn"
            title="Copy email address"
          >
            {copied ? <Check size={14} className="text-[#c8a96e]" /> : <Copy size={14} />}
          </button>
        </div>
      </div>

      {/* Social & copyright indices */}
      <div className="flex flex-col items-start md:items-end gap-6" id="footer-social-panel">
        <div className="flex flex-wrap gap-x-6 gap-y-3" id="footer-social-links">
          {socials.map((lnk) => (
            <a
              key={lnk.name}
              href={lnk.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#555] hover:text-[#c8a96e] transition-colors flex items-center gap-1"
              id={`footer-social-${lnk.name.toLowerCase()}`}
            >
              {lnk.name} <ArrowUpRight size={10} className="opacity-45" />
            </a>
          ))}
        </div>
        <div className="text-[9px] font-mono text-[#444] uppercase tracking-widest" id="footer-copyright-tag">
          © {new Date().getFullYear()} Hager Nagy Studio
        </div>
      </div>
    </footer>
  );
}
