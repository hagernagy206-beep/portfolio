import React, { useState } from "react";
import { COURSES, FAQS } from "../data";
import { BookOpen, GraduationCap, DollarSign, CalendarCheck, HelpCircle, ChevronDown, CheckCircle, Award, Eye, X } from "lucide-react";

interface StudentWork {
  id: string;
  title: string;
  studentName: string;
  courseId: string;
  courseTitle: string;
  software: string;
  image: string;
  description: string;
}

const STUDENT_WORKS: StudentWork[] = [
  {
    id: "st-1",
    title: "The Concrete Oasis Villa",
    studentName: "Eng. Sarah Ahmed",
    courseId: "corona-mastery",
    courseTitle: "3DS Max + Corona Mastery",
    software: "3DS Max / Corona Renderer / Photoshop CC",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200",
    description: "Exploring brutalist weights integrated with direct physical sunlight and custom light channels."
  },
  {
    id: "st-2",
    title: "Minimal Travertine Living",
    studentName: "Eng. Karim Sherif",
    courseId: "corona-mastery",
    courseTitle: "3DS Max + Corona Mastery",
    software: "3DS Max / Corona Renderer / Forest Pack",
    image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=1200",
    description: "An exhaustive photorealistic study of stone textures, soft ambient daylight bouncing, and custom fabrics."
  },
  {
    id: "st-3",
    title: "Contemporary Concrete Museum",
    studentName: "Eng. Nour El-Din",
    courseId: "corona-mastery",
    courseTitle: "3DS Max + Corona Mastery",
    software: "3DS Max / Corona Renderer / Quixel Megascans",
    image: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&q=80&w=1200",
    description: "Deep volumetric lighting study and shadow patterns falling on fair-faced concrete blocks."
  },
  {
    id: "st-4",
    title: "The Desert Mirror Pavilion",
    studentName: "Eng. Yasmin Ali",
    courseId: "corona-mastery",
    courseTitle: "3DS Max + Corona Mastery",
    software: "3DS Max / Corona Renderer / Photoshop CC",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
    description: "A photorealistic rendering of highly reflective glass facades reflecting white sand dunes."
  },
  {
    id: "st-5",
    title: "Parametric Living Facade",
    studentName: "Eng. Ahmed Abdelrahman",
    courseId: "corona-mastery",
    courseTitle: "3DS Max + Corona Mastery",
    software: "Rhino / 3DS Max / Corona Renderer",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    description: "Algorithmic screen facade panelization mapped into 3DS Max and rendered under realistic golden hour lighting."
  }
];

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
  const [activeStudentFilter, setActiveStudentFilter] = useState<string>("all");
  const [lightboxWork, setLightboxWork] = useState<StudentWork | null>(null);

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
      <div className="flex justify-center mb-24" id="courses-catalog-grid">
        {COURSES.map((course) => (
          <div
            key={course.id}
            className="border border-[#161616] bg-[#0d0d0d] p-8 flex flex-col justify-between relative group hover:border-[#c8a96e]/30 transition-all duration-300 max-w-2xl w-full"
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

      {/* 2.5 STUDENT WORKS GALLERY SECTION */}
      <section className="border-t border-[#1a1a1a] pt-20 pb-24 mb-24" id="student-gallery-section">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-12" id="student-gallery-header">
          <div>
            <span className="text-[#c8a96e] text-[10px] font-mono uppercase tracking-[0.2em] mb-3 inline-block flex items-center gap-2">
              <Award size={12} /> Elite Student Submissions
            </span>
            <h2 className="font-display text-3xl md:text-4xl text-[#e8e4dc] font-normal">
              Student Work Showcase
            </h2>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="student-works-grid">
          {STUDENT_WORKS.map((work) => (
            <div
              key={work.id}
              onClick={() => setLightboxWork(work)}
              className="group border border-[#161616] bg-[#0d0d0d] overflow-hidden relative cursor-pointer hover:border-[#c8a96e]/40 transition-all duration-300 flex flex-col justify-between"
              id={`student-card-${work.id}`}
            >
              {/* Image with scaling and hover overlays */}
              <div className="relative aspect-[3/2] overflow-hidden bg-[#070707]">
                <img
                  src={work.image}
                  alt={work.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Visual architectural blueprint lines element */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-90" />
                
                {/* Absolute overlay elements */}
                <div className="absolute top-3 right-3 bg-[#0a0a0a]/80 backdrop-blur-md border border-[#c8a96e]/20 px-2.5 py-1 text-[9px] font-mono text-[#c8a96e] uppercase tracking-wider">
                  {work.courseTitle}
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div className="text-left">
                    <span className="text-[10px] font-mono text-[#888] block mb-1">STUDENT DESIGN</span>
                    <span className="text-xs font-sans font-medium text-white tracking-wide">{work.studentName}</span>
                  </div>
                  <div className="p-2 rounded-none bg-[#c8a96e]/90 text-[#0a0a0a] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Eye size={14} />
                  </div>
                </div>
              </div>

              {/* Info panel */}
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-sans text-base text-[#e8e4dc] font-medium group-hover:text-[#c8a96e] transition-colors text-left mb-1">
                    {work.title}
                  </h3>
                  <p className="text-[12px] text-[#777] font-light leading-relaxed text-left line-clamp-3">
                    {work.description}
                  </p>
                </div>

                <div className="border-t border-[#151515] pt-4 mt-4 flex items-center justify-between text-[10px] font-mono text-[#555]">
                  <span className="bg-[#070707] px-2 py-0.5 border border-[#1a1a1a]">{work.software}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox / Modal view */}
        {lightboxWork && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050505]/95 backdrop-blur-md animate-fadeIn"
            id="student-lightbox"
            onClick={() => setLightboxWork(null)}
          >
            <div
              className="bg-[#0c0c0c] border border-[#222] max-w-4xl w-full relative overflow-hidden flex flex-col lg:flex-row"
              id="student-lightbox-content"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxWork(null)}
                className="absolute top-4 right-4 p-2.5 bg-[#0a0a0a]/80 border border-[#222] text-[#888] hover:text-white hover:border-[#c8a96e]/30 transition-all cursor-pointer z-10"
                id="lightbox-close-btn"
              >
                <X size={16} />
              </button>

              {/* Left Side: Image */}
              <div className="lg:w-3/5 aspect-[3/2] lg:aspect-auto lg:h-[500px] bg-[#070707] relative">
                <img
                  src={lightboxWork.image}
                  alt={lightboxWork.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Right Side: Details panel */}
              <div className="lg:w-2/5 p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#1a1a1a]">
                <div>
                  <div className="flex items-center gap-2 mb-6">
                    <span className="px-2.5 py-1 border border-[#c8a96e]/20 text-[#c8a96e] text-[9px] font-mono uppercase tracking-wider">
                      {lightboxWork.courseTitle}
                    </span>
                  </div>

                  <div className="mb-6">
                    <h3 className="font-sans text-2xl text-[#e8e4dc] font-medium text-left mb-2">
                      {lightboxWork.title}
                    </h3>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <span className="text-[10px] font-mono text-[#555] block mb-1">Student Name</span>
                      <span className="text-sm font-sans text-[#e8e4dc] font-medium">{lightboxWork.studentName}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-[#555] block mb-1">About Project</span>
                      <p className="text-xs text-[#888] font-light leading-relaxed">{lightboxWork.description}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#1a1a1a] pt-6 mt-6">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] font-mono text-[#555] uppercase tracking-wider">Software Stack</span>
                    <span className="text-[11px] font-mono text-[#c8a96e]">{lightboxWork.software}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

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
