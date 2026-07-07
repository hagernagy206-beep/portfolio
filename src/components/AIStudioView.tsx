import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { Sparkles, MessageSquare, Compass, Send, Check, Copy, AlertCircle, RefreshCw } from "lucide-react";

export default function AIStudioView() {
  // Chat State
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hi, I am Hager Nagy's AI Design twin. I can guide you through setting up Corona physical materials, troubleshooting interior lighting noise, establishing HDRIs, or explaining complex generative design pipelines. Go ahead and Ask me anything!",
      timestamp: new Date(),
    },
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [chatError, setChatError] = useState("");
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Prompt Crafter State
  const [concept, setConcept] = useState("");
  const [style, setStyle] = useState("Minimalist Brutalism");
  const [lighting, setLighting] = useState("Golden Hour Sunset");
  const [isCrafting, setIsCrafting] = useState(false);
  const [craftedResult, setCraftedResult] = useState<{ prompt: string; guide: string } | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  // Scroll chat messages to bottom
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isChatLoading]);

  // Pre-made Prompt Suggestions for Chat
  const chatSuggestions = [
    { label: "Glass refract parameters", prompt: "What are the exact material refraction and IOR settings for a photorealistic architectural glass panel in Corona Renderer?" },
    { label: "Indoor render lighting noise", prompt: "My indoor bedroom renders are covered in grey speckles and lighting noise in Corona Render. How do I fix this?" },
    { label: "Golden Hour setup tips", prompt: "Give me your step-by-step sun and fog settings to create a warm, cinematic twilight atmosphere in a 3DS Max scene." },
  ];

  // Send message to server backend API
  const handleSendMessage = async (customPrompt?: string) => {
    const textToSend = customPrompt || chatInput;
    if (!textToSend.trim() || isChatLoading) return;

    // Append user message local state
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      content: textToSend,
      timestamp: new Date(),
    };
    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setChatError("");
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...chatMessages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error("Oops, failed to reach the AI server. Check your backend log details.");
      }

      const data = await response.json();
      setChatMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          role: "assistant",
          content: data.text,
          timestamp: new Date(),
        },
      ]);
    } catch (err: any) {
      console.error(err);
      setChatError(err.message || "Could not retrieve answer. Please make sure the server is healthy.");
    } finally {
      setIsChatLoading(false);
    }
  };

  // Crafter form submission
  const handleCraftPrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!concept.trim() || isCrafting) return;

    setIsCrafting(true);
    setCraftedResult(null);

    try {
      const response = await fetch("/api/gemini/prompt-craft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          concept,
          type: "Residential Interior",
          style,
          lighting,
        }),
      });

      if (!response.ok) throw new Error("Could not construct blueprint.");

      const data = await response.json();
      setCraftedResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsCrafting(false);
    }
  };

  // Copy crafted raw prompt to clipboard
  const handleCopyPrompt = () => {
    if (!craftedResult) return;
    navigator.clipboard.writeText(craftedResult.prompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  return (
    <div className="w-full bg-[#0a0a0a] min-h-screen pt-32 pb-24 px-6 md:px-12" id="ai-studio-view">
      {/* Page Header */}
      <div className="max-w-4xl mb-12" id="ai-studio-header">
        <span className="px-3 py-1 border border-[#c8a96e]/30 text-[#c8a96e] text-[10px] font-mono uppercase tracking-[0.2em] rounded-full mb-4 inline-block">
          Interactive Design Playground
        </span>
        <h1 className="font-display text-4xl md:text-5xl text-[#e8e4dc] font-normal mb-4">
          AI Rendering Laboratory
        </h1>
        <p className="text-[14px] text-[#888] font-light leading-relaxed max-w-xl">
          Fusing AI generative prompts with classical physical rules. Query rendering models, solve texturing configurations, and craft high-fidelity prompts instantly.
        </p>
      </div>

      {/* Main Two Panels Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="ai-studio-grid">
        {/* PANEL 1: AI COACH CHAT (Left side, takes 7 columns) */}
        <div className="lg:col-span-7 border border-[#1a1a1a] bg-[#0d0d0d] flex flex-col h-[640px]" id="coach-chat-panel">
          {/* Box Header */}
          <div className="p-4 border-b border-[#1a1a1a] bg-[#111] flex items-center justify-between" id="chat-header">
            <div className="flex items-center gap-3">
              <MessageSquare size={16} className="text-[#c8a96e]" />
              <span className="text-[12px] font-mono uppercase tracking-wider text-[#e8e4dc]">Render Coach Twin</span>
            </div>
            <span className="w-2 h-2 rounded-full bg-[#c8a96e] animate-pulse" />
          </div>

          {/* Quick suggestions header */}
          <div className="p-3 bg-[#0a0a0a] border-b border-[#171717] flex flex-wrap gap-2 items-center" id="suggestion-pills-bar">
            <span className="text-[9px] font-mono text-[#555] uppercase tracking-wider mr-1">Suggestions:</span>
            {chatSuggestions.map((sug, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSendMessage(sug.prompt)}
                disabled={isChatLoading}
                className="text-[10px] font-mono bg-[#111] border border-[#222] text-[#888] hover:text-[#c8a96e] hover:border-[#c8a96e]/40 px-2.5 py-1 transition-all cursor-pointer disabled:opacity-50"
                id={`chat-suggestion-${i}`}
              >
                {sug.label}
              </button>
            ))}
          </div>

          {/* Messages Feed */}
          <div className="flex-grow p-6 overflow-y-auto flex flex-col gap-5 bg-[#0a0a0a]/45" id="chat-messages-container">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col max-w-[85%] ${msg.role === "user" ? "self-end items-end" : "self-start items-start"}`}
                id={`msg-node-${msg.id}`}
              >
                <span className="text-[9px] font-mono text-[#444] tracking-wider mb-1 uppercase">
                  {msg.role === "user" ? "You" : "Hager.AI"}
                </span>
                <div
                  className={`p-4 text-[13px] font-light leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-[#c8a96e]/10 border border-[#c8a96e]/30 text-[#e8e4dc]"
                      : "bg-[#0d0d0d] border border-[#161616] text-[#b0aba0]"
                  }`}
                  id={`msg-bubble-${msg.id}`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isChatLoading && (
              <div className="self-start flex flex-col items-start" id="chat-typing-indicator">
                <span className="text-[9px] font-mono text-[#444] tracking-wider mb-1 uppercase">Hager.AI</span>
                <div className="bg-[#0d0d0d] border border-[#161616] px-4 py-3 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-[#c8a96e] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 bg-[#c8a96e] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 bg-[#c8a96e] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}

            {/* Error node */}
            {chatError && (
              <div className="p-3 bg-red-950/20 border border-red-900/30 text-red-500 text-[12px] flex items-center gap-2" id="chat-error-message">
                <AlertCircle size={14} />
                <span>{chatError}</span>
              </div>
            )}

            <div ref={chatBottomRef} />
          </div>

          {/* Form Message input */}
          <form
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
            className="p-4 border-t border-[#1a1a1a] bg-[#111] flex gap-3"
            id="chat-input-form"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask about physical material IOR parameters, daylight shaders..."
              className="flex-grow bg-[#070707] border border-[#222] text-[13px] px-4 py-3 text-[#e8e4dc] focus:outline-none focus:border-[#c8a96e] placeholder-[#444]"
              id="chat-input-text"
              disabled={isChatLoading}
            />
            <button
              type="submit"
              disabled={!chatInput.trim() || isChatLoading}
              className="bg-[#c8a96e] hover:bg-[#d8b97e] disabled:bg-[#222] disabled:text-[#555] text-[#0a0a0a] px-5 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Send message"
              id="chat-send-btn"
            >
              <Send size={14} />
            </button>
          </form>
        </div>

        {/* PANEL 2: PROMPT CRAFTER (Right side, takes 5 columns) */}
        <div className="lg:col-span-5 border border-[#1a1a1a] bg-[#0d0d0d] p-6 h-[640px] flex flex-col justify-between" id="prompt-crafter-panel">
          <div>
            {/* Box Header */}
            <div className="flex items-center gap-3 mb-6" id="crafter-header">
              <Sparkles size={16} className="text-[#c8a96e]" />
              <span className="text-[12px] font-mono uppercase tracking-wider text-[#e8e4dc]">Render Blueprint Crafter</span>
            </div>

            <form onSubmit={handleCraftPrompt} className="flex flex-col gap-4" id="prompt-generator-form">
              <div>
                <label className="text-[10px] font-mono text-[#555] uppercase tracking-wider block mb-2">Space Definition</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. minimalist study containing concrete blocks and reflecting pools"
                  value={concept}
                  onChange={(e) => setConcept(e.target.value)}
                  className="w-full bg-[#070707] border border-[#222] text-[13px] text-[#e8e4dc] p-3 focus:outline-none focus:border-[#c8a96e] placeholder-[#333]"
                  id="crafter-concept-input"
                />
              </div>

              <div className="grid grid-cols-2 gap-3" id="crafter-attributes-row">
                <div>
                  <label className="text-[10px] font-mono text-[#555] uppercase tracking-wider block mb-2">Architectural Style</label>
                  <select
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="w-full bg-[#070707] border border-[#222] text-[12px] text-[#e8e4dc] p-2.5 focus:outline-none focus:border-[#c8a96e]"
                    id="crafter-style-select"
                  >
                    <option>Minimalist Brutalism</option>
                    <option>Scandinavian Warmth</option>
                    <option>Modern Japandi</option>
                    <option>Futuristic Parametric</option>
                    <option>Classic Travertine Loft</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-mono text-[#555] uppercase tracking-wider block mb-2">Lighting & Fog</label>
                  <select
                    value={lighting}
                    onChange={(e) => setLighting(e.target.value)}
                    className="w-full bg-[#070707] border border-[#222] text-[12px] text-[#e8e4dc] p-2.5 focus:outline-none focus:border-[#c8a96e]"
                    id="crafter-lighting-select"
                  >
                    <option>Golden Hour Sunset</option>
                    <option>Misty Twilight Overcast</option>
                    <option>Shadow-Rich Noon</option>
                    <option>Cinematic Blue Hour</option>
                    <option>Deep Subterranean Spotlights</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={!concept.trim() || isCrafting}
                className="w-full py-3 mt-2 bg-[#111] hover:bg-[#c8a96e] hover:text-[#0a0a0a] text-[#c8a96e] text-[11px] font-mono uppercase tracking-widest border border-[#c8a96e]/30 hover:border-transparent transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                id="crafter-submit-btn"
              >
                {isCrafting ? (
                  <>
                    <RefreshCw size={12} className="animate-spin" /> Materializing...
                  </>
                ) : (
                  <>
                    <Compass size={13} /> Assemble Corona Blueprint
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Dynamic generated output details */}
          <div className="flex-grow mt-6 overflow-y-auto border-t border-[#1a1a1a]/60 pt-5 justify-end" id="crafter-result-section">
            {craftedResult ? (
              <div className="flex flex-col gap-4 h-full" id="crafter-result-box">
                {/* Visual rendering text block prompt */}
                <div className="bg-[#0e0d0b] border border-[#222]/30 p-4 relative" id="crafted-prompt-card">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-mono text-[#c8a96e] uppercase tracking-widest">Midjourney 3D Prompt:</span>
                    <button
                      onClick={handleCopyPrompt}
                      className="text-[#6)6] hover:text-[#c8a96e] p-1 cursor-pointer transition-colors"
                      id="copy-prompt-btn"
                      aria-label="Copy prompt"
                    >
                      {copiedPrompt ? <Check size={12} className="text-[#c8a96e]" /> : <Copy size={12} />}
                    </button>
                  </div>
                  <p className="text-[11px] text-[#888] italic select-all leading-relaxed font-light">{craftedResult.prompt}</p>
                </div>

                {/* Physics settings guide scroll panel */}
                <div className="flex-grow overflow-y-auto bg-[#070707] border border-[#161616] p-4 text-[12px] text-[#777] leading-relaxed font-light" id="crafted-guide-card">
                  <span className="text-[10px] font-mono text-[#555] uppercase tracking-wider block mb-2 border-b border-[#1a1a1a] pb-1.5">Corona Shader Setup:</span>
                  <div className="whitespace-pre-wrap font-mono text-[10px] text-[#777] leading-relaxed">{craftedResult.guide}</div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col justify-center items-center text-center text-[#333]" id="crafter-empty-slate">
                <Compass size={36} className="mb-3 opacity-30 text-[#888]" />
                <p className="text-[12px] italic text-[#444]">Enter your architectural concept above to compound render prompts & material specifications</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
