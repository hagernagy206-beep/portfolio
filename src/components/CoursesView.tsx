import React, { useState } from "react";
import { COURSES, FAQS } from "../data";
import { BookOpen, GraduationCap, DollarSign, CalendarCheck, HelpCircle, ChevronDown, CheckCircle } from "lucide-react";

export default function CoursesView() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [enrolledCourse, setEnrolledCourse] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    level: "Beginner",
    aim: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-[#0a0a0a] min-h-screen pt-32 pb-24 px-6 md:px-12" id="courses-view">
      {/* Academy Banner Header */}
      <div className="max-w-4xl mb-16" id="academy-header">
        <span className="px-3 py-1 border border-[#c8a96e]/30 text-[#c8a96e] text-[10px] font-mono uppercase tracking-[0.2em] rounded-full mb-4 inline-block">
          Hager Nagy Academy
        </span>
        <h1 className="font-display text-4xl md:text-5xl text-[#e8e4dc] font-normal mb-6">
          Architectural Visualization & AI Design
        </h1>
        <p className="text-[14px] text-[#888] font-light leading-relaxed max-w-2xl">
          Empowering the next generation of visual render artists, architects, and designers with technical precision. Combine the physics of classical physically-based rendering engines with cutting-edge automated algorithms to construct elite portfolios.
        </p>
      </div>

      {/* Courses Catalog Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-24" id="courses-catalog-grid">
        {COURSES.map((course) => (
          <div
            key={course.id}
            className="border border-[#161616] bg-[#0d0d0d] p-8 flex flex-col justify-between relative group hover:border-[#c8a96e]/30 transition-all duration-300"
            id={`course-box-${course.id}`}
          >
            {/* Top Info */}
            <div>
              <div className="flex justify-between items-start gap-4 mb-6">
                <span className="text-[10px] font-mono text-[#555] uppercase tracking-wider bg-[#070707] border border-[#1f1f1f] px-2 py-1">
                  {course.level}
                </span>
                <span className="text-[#c8a96e] font-display text-[22px] font-medium font-mono">{course.price}</span>
              </div>

              <h2 className="font-display text-[22px] text-[#e8e4dc] mb-3 group-hover:text-[#c8a96e] transition-colors leading-tight">
                {course.title}
              </h2>
              <p className="text-[12px] text-[#c8a96e]/70 font-mono tracking-wide mb-6">✕ {course.duration}</p>
              <p className="text-[13px] text-[#777] font-light leading-relaxed mb-8">{course.description}</p>

              {/* Highlights section */}
              <div className="border-t border-[#1a1a1a] pt-6 mb-8" id={`course-syllabus-${course.id}`}>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#555] block mb-4">Core Curriculum:</span>
                <ul className="flex flex-col gap-3" id={`course-highlights-${course.id}`}>
                  {course.highlights.map((hlt, i) => (
                    <li key={i} className="text-[12px] text-[#888] font-light flex items-start gap-2 leading-relaxed">
                      <span className="text-[#c8a96e] mt-1 text-[10px]">•</span>
                      <span>{hlt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Application action button */}
            <button
              onClick={() => {
                setEnrolledCourse(course.title);
                const section = document.getElementById("enroll-section");
                if (section) section.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full text-center py-3 border border-[#333] hover:border-[#c8a96e] hover:bg-[#c8a96e] hover:text-[#0a0a0a] text-[11px] font-mono uppercase tracking-widest transition-all duration-300 cursor-pointer"
              id={`enroll-btn-${course.id}`}
            >
              Apply For Next Cohort
            </button>
          </div>
        ))}
      </div>

      {/* Academy Application Form */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-16 border-t border-b border-[#1a1a1a] mb-24 scroll-mt-24" id="enroll-section">
        <div id="enroll-info">
          <h2 className="font-display text-3xl text-[#e8e4dc] font-normal mb-6">Begin your mastery sequence</h2>
          <p className="text-[14px] text-[#888] font-light leading-relaxed mb-6">
            All Hager Nagy cohorts maintain small interactive groups to ensure complete portfolio design quality. Apply today to secure a seat, schedule your onboarding video call, and integrate elite production workflows.
          </p>
          <div className="flex flex-col gap-4 text-[13px] text-[#777]" id="enroll-highlights-list">
            <div className="flex items-center gap-3">
              <CalendarCheck size={16} className="text-[#c8a96e]" />
              <span>Next term commences on July 5, 2026</span>
            </div>
            <div className="flex items-center gap-3">
              <GraduationCap size={16} className="text-[#c8a96e]" />
              <span>Accredited certificate on portfolio sign-off</span>
            </div>
            <div className="flex items-center gap-3">
              <BookOpen size={16} className="text-[#c8a96e]" />
              <span>Lifelong access to 3D scene libraries & updates</span>
            </div>
          </div>
        </div>

        <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-8 relative" id="enroll-form-container">
          {submitted ? (
            <div className="h-full flex flex-col justify-center items-center text-center py-12 animate-fadeIn" id="enroll-success-message">
              <CheckCircle size={48} className="text-[#c8a96e] mb-4" />
              <h3 className="font-display text-[22px] text-[#e8e4dc] mb-2">Application Transmitted</h3>
              <p className="text-[13px] text-[#888] font-light max-w-sm leading-relaxed mb-6">
                Thank you, <strong className="text-[#c8a96e]">{formData.name}</strong>. Hager's team will verify your background and email you at <span className="text-white font-mono">{formData.email}</span> within 24 hours to schedule your introductory call.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: "", email: "", level: "Beginner", aim: "" });
                }}
                className="px-6 py-2.5 border border-[#333] hover:border-[#c8a96e] text-[11px] font-mono text-[#c8a96e] uppercase tracking-wider cursor-pointer"
                id="apply-again-btn"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleEnrollSubmit} className="flex flex-col gap-6" id="academy-application-form">
              <h3 className="text-[15px] font-mono text-[#e8e4dc] uppercase tracking-wider mb-2">Cohort Enrollment</h3>
              
              <div>
                <label className="text-[11px] font-mono text-[#555] uppercase tracking-wider block mb-2">Select Program *</label>
                <select
                  value={enrolledCourse}
                  onChange={(e) => setEnrolledCourse(e.target.value)}
                  className="w-full bg-[#070707] border border-[#222] text-[13px] text-[#e8e4dc] p-3 focus:outline-none focus:border-[#c8a96e] cursor-pointer"
                  id="form-course-select"
                  required
                >
                  <option value="">-- Choose a course --</option>
                  {COURSES.map((c) => (
                    <option key={c.id} value={c.title} className="bg-[#0a0a0a]">
                      {c.title} ({c.price})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-mono text-[#555] uppercase tracking-wider block mb-2">Full Name *</label>
                <input
                  type="text"
                  placeholder="Hager Nagy"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#070707] border border-[#222] text-[13px] text-[#e8e4dc] p-3 focus:outline-none focus:border-[#c8a96e]"
                  id="form-name-input"
                />
              </div>

              <div>
                <label className="text-[11px] font-mono text-[#555] uppercase tracking-wider block mb-2">Email Address *</label>
                <input
                  type="email"
                  placeholder="designer@concept.com"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#070707] border border-[#222] text-[13px] text-[#e8e4dc] p-3 focus:outline-none focus:border-[#c8a96e]"
                  id="form-email-input"
                />
              </div>

              <div>
                <label className="text-[11px] font-mono text-[#555] uppercase tracking-wider block mb-2">Prior Architectural 3D Experience</label>
                <div className="grid grid-cols-3 gap-2" id="form-experience-level">
                  {["Beginner", "Intermediate", "Advanced"].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setFormData({ ...formData, level: lvl })}
                      className={`py-2 text-[11px] font-mono border uppercase tracking-wider cursor-pointer ${
                        formData.level === lvl
                          ? "bg-[#c8a96e]/10 border-[#c8a96e] text-[#c8a96e]"
                          : "bg-[#070707] border-[#222] text-[#444] hover:text-white"
                      }`}
                      id={`form-level-btn-${lvl}`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-mono text-[#555] uppercase tracking-wider block mb-2">Portfolio Goals</label>
                <textarea
                  placeholder="What is your main objective? e.g. Freelancing, work at luxury firm, or learning SD/Midjourney pipelines..."
                  value={formData.aim}
                  onChange={(e) => setFormData({ ...formData, aim: e.target.value })}
                  rows={3}
                  className="w-full bg-[#070707] border border-[#222] text-[13px] text-[#e8e4dc] p-3 focus:outline-none focus:border-[#c8a96e] resize-none"
                  id="form-goals-textarea"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#c8a96e] text-[#0a0a0a] text-[11px] font-mono uppercase tracking-widest font-semibold hover:bg-[#d8b97e] transition-colors cursor-pointer mt-2"
                id="form-submit-btn"
              >
                Submit Application Verification
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Accordion FAQ Area */}
      <section id="faq-section">
        <div className="max-w-2xl mx-auto" id="faq-container">
          <h2 className="font-display text-2xl text-[#e8e4dc] text-center mb-12 font-normal flex items-center justify-center gap-2">
            <HelpCircle size={18} className="text-[#c8a96e]" /> Frequently Clarified Details
          </h2>
          <div className="flex flex-col border-t border-[#1a1a1a]" id="faq-accordion-list">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="border-b border-[#1a1a1a] py-6 cursor-pointer"
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                id={`faq-item-${idx}`}
              >
                <div className="flex justify-between items-center gap-4">
                  <h3 className="text-[14px] text-[#e8e4dc] font-sans font-light tracking-wide">{faq.question}</h3>
                  <ChevronDown
                    size={16}
                    className={`text-[#555] transition-transform duration-300 ${activeFaq === idx ? "rotate-180 text-[#c8a96e]" : ""}`}
                  />
                </div>
                <div className={`transition-all duration-300 overflow-hidden ${activeFaq === idx ? "max-h-40 opacity-100 mt-4" : "max-h-0 opacity-0"}`}>
                  <p className="text-[13px] text-[#777] font-light leading-relaxed pl-1">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
