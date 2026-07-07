import React from "react";

export default function Ticker() {
  return (
    <div className="bg-[#141414] text-[#888] py-2.5 overflow-hidden border-b border-[#222] fixed top-0 w-full z-50 select-none">
      <div className="flex gap-16 whitespace-nowrap animate-scroll font-mono text-[10px] uppercase tracking-[0.2em]">
        <span>Architecture</span>
        <span className="text-[#c8a96e]">●</span>
        <span>Interior Design</span>
        <span className="text-[#c8a96e]">●</span>
        <span className="italic font-serif normal-case tracking-normal text-[#c8a96e]">Available for projects</span>
        <span className="text-[#c8a96e]">●</span>
        <span>ComfyUI</span>
        <span className="text-[#c8a96e]">●</span>
        <span>Automatic 1111</span>

        {/* Double for continuous scroll effect */}
        <span className="text-[#c8a96e]">●</span>
        <span>Architecture</span>
        <span className="text-[#c8a96e]">●</span>
        <span>Interior Design</span>
        <span className="text-[#c8a96e]">●</span>
        <span className="italic font-serif normal-case tracking-normal text-[#c8a96e]">Available for projects</span>
        <span className="text-[#c8a96e]">●</span>
        <span>ComfyUI</span>
        <span className="text-[#c8a96e]">●</span>
        <span>Automatic 1111</span>
      </div>
    </div>
  );
}
