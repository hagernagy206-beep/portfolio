import React, { useState } from "react";
import { Mail, Check, Copy, ArrowUpRight, Instagram, Linkedin } from "lucide-react";

const BehanceIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className="inline-block transition-colors duration-200"
  >
    <path d="M8.228 15.01c.414 0 .804-.047 1.157-.134.34-.085.632-.224.863-.41.22-.178.388-.413.498-.696.11-.284.164-.627.164-1.025 0-.374-.055-.7-.164-.97a1.916 1.916 0 0 0-.485-.68 2.062 2.062 0 0 0-.825-.417c-.328-.088-.718-.133-1.157-.133H5.21v4.465h3.018zm-.336-6.108c.374 0 .717-.038 1.01-.109.283-.071.523-.186.707-.338.175-.145.305-.337.38-.567.075-.23.116-.513.116-.838 0-.317-.034-.582-.103-.787a1.442 1.442 0 0 0-.314-.546 1.576 1.576 0 0 0-.547-.336c-.23-.08-.518-.119-.85-.119H5.21v3.642H7.892zm14.152.12h-6.208V10.1h6.208V9.022zm-3.153 1.832c.683 0 1.258.102 1.703.303.444.202.793.483 1.033.834.24.351.401.767.477 1.238.075.47.096.97.061 1.488H15.82a2.82 2.82 0 0 0 .39 1.254c.22.348.513.618.868.802.355.183.774.275 1.244.275.46 0 .848-.071 1.15-.21a2.11 2.11 0 0 0 .764-.564l1.378.966c-.443.593-1.02 1.054-1.716 1.369-.696.315-1.521.472-2.454.472-1.002 0-1.85-.184-2.522-.547a4.274 4.274 0 0 1-1.688-1.54c-.426-.653-.642-1.443-.642-2.355 0-.912.22-1.703.655-2.355a4.34 4.34 0 0 1 1.71-1.527c.706-.354 1.535-.533 2.47-.533zm.061 1.157c-.452 0-.834.073-1.134.218-.3.146-.533.348-.691.597-.158.25-.255.539-.286.86h4.314a2.215 2.215 0 0 0-.253-.873 1.733 1.733 0 0 0-.67-.614c-.314-.158-.707-.238-1.18-.238zM9.467 6.425c.873 0 1.58.196 2.11.581.53.385.91 1.011 1.135 1.86a6.83 6.83 0 0 1 .184 1.637v5.992c0 .943-.22 1.7-.655 2.247-.436.547-1.11.821-2.008.821H1.5V5h7.967v1.425z" />
  </svg>
);

const WhatsAppIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className="inline-block transition-colors duration-200"
  >
    <path d="M12.012 2C6.48 2 2 6.48 2 12.012c0 1.81.48 3.52 1.32 5.01L2 22l5.12-1.33c1.44.78 3.06 1.21 4.89 1.21 5.53 0 10.012-4.48 10.012-10.012C22.022 6.48 17.54 2 12.012 2zm5.79 13.91c-.24.67-1.41 1.24-1.95 1.31-.54.07-1.12.11-1.73-.09-.37-.12-.86-.29-1.48-.56-2.61-1.13-4.29-3.79-4.42-3.96-.13-.17-1.04-1.39-1.04-2.65s.66-1.88.89-2.12c.24-.24.52-.3.69-.3.17 0 .34 0 .49.01.16.01.37-.06.58.45.21.51.73 1.78.79 1.91.06.13.1.28.01.46-.09.18-.13.29-.27.46-.14.17-.3.38-.43.51-.15.15-.31.31-.13.62.18.31.8 1.31 1.71 2.12.78.69 1.43.91 1.74 1.07.31.15.49.13.67-.08.18-.21.79-.91.99-1.22.21-.31.41-.26.69-.15.28.11 1.78.84 2.09.99.31.15.52.23.59.36.08.13.08.77-.16 1.44z" />
  </svg>
);

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const emailVal = "hagernagy206@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailVal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socials = [
    {
      name: "WhatsApp",
      href: "https://wa.me/201028483211",
      icon: <WhatsAppIcon size={20} />
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/hagernagy00/",
      icon: <Linkedin size={20} />
    },
    {
      name: "Behance",
      href: "https://www.behance.net/Hagernagy00",
      icon: <BehanceIcon size={20} />
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/hn.space.arch/",
      icon: <Instagram size={20} />
    }
  ];

  return (
    <footer className="bg-[#0a0a0a] border-t border-[#1a1a1a] px-6 md:px-12 py-16 md:py-20 flex flex-col gap-12 z-10 relative" id="app-footer">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 md:gap-12">
        {/* Contact Panel */}
        <div className="flex flex-col select-none" id="footer-contact">
          <p className="text-xs font-mono uppercase tracking-wider text-[#777] mb-3 flex items-center gap-2 font-medium">
            <Mail size={13} className="text-[#c8a96e] mr-1" /> Contact Us
          </p>
          <div className="flex items-center gap-3">
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${emailVal}`}
              target="_blank"
              rel="noopener noreferrer"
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

        {/* Social Links Row */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3" id="footer-social-links">
          {socials.map((lnk) => (
            <a
              key={lnk.name}
              href={lnk.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group text-xs sm:text-sm font-mono uppercase tracking-[0.15em] text-[#888] hover:text-[#c8a96e] transition-colors flex items-center gap-2"
              id={`footer-social-${lnk.name.toLowerCase()}`}
            >
              <span className="text-[#666] group-hover:text-[#c8a96e] transition-colors duration-200">
                {lnk.icon}
              </span>
              <span>{lnk.name}</span>
              <ArrowUpRight size={13} className="opacity-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          ))}
        </div>
      </div>

      {/* Copyright Line */}
      <div className="border-t border-[#141414] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] font-mono text-[#444] uppercase tracking-widest" id="footer-copyright-panel">
        <div id="footer-copyright-tag">
          © {new Date().getFullYear()} Hager Nagy Studio
        </div>
      </div>
    </footer>
  );
}
