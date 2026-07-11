import { Project, Course } from "./types";

export const PROJECTS: Project[] = [
  {
    id: "residential-villa",
    number: "01",
    title: "Brutal Obsidian Villa",
    category: "Architecture · Residential",
    year: "2026",
    description: "A series of intersecting architectural raw concrete weights in a stark rocky landscape, featuring water frames.",
    details: "Located in a desolate desert valley basin, this private villa explores intersecting raw timber-form concrete panels and natural cedar slabs. Broad custom-glazed elements melt away to marry the minimalist lounge directly with the exterior reflecting mirror pools.",
    image: "/src/assets/images/project_residential_villa_1781814201818.jpg",
    features: [
      "Timber-textured board-formed concrete slabs",
      "Natural warm cedar ceiling panels",
      "Perimeter infinity reflecting reflection pools",
      "Underfloor ecological cooling lines"
    ],
    renderingSoftwares: ["3DS Max 2026", "Corona Renderer 11", "Adobe Photoshop CC"]
  },
  {
    id: "bed-suite",
    number: "02",
    title: "Sanctuary Master Cabin",
    category: "Interior · Contemporary",
    year: "2025",
    description: "A warm neutral master bedroom containing rich wood detailing, integrated LED lighting coves, and scenic vistas.",
    details: "Formulated as an immersive personal retreat, this contemporary suite highlights tactile materiality. Vertical fluted oak lining is coupled with raw concrete and micro-cement surfaces, while concealed LED coves cast smooth indirect ambient light gradients.",
    image: "/src/assets/images/project_contemporary_interior_1781814216440.jpg",
    features: [
      "Tactile custom fluted oak woodwork",
      "Seamless neutral micro-cement floors",
      "Smart-controlled architectural lighting coves",
      "Linen textured wall coverings"
    ],
    renderingSoftwares: ["3DS Max 2025", "Corona Renderer 11", "Midjourney AI (Early Ideation)"]
  },
  {
    id: "museum-pavilion",
    number: "03",
    title: "Monolithic Art Pavilion",
    category: "Architecture · Commercial",
    year: "2026",
    description: "A minimalist gallery space defined by a deep floating roof plane and evening water reflections.",
    details: "A dramatic public art pavilion nestled on a coastal cliff edge. Constructed from cast-in-place concrete cubes, the design relies on horizontal cantilever volumes that protect internal delicate artworks while reflecting the deep sunset colors on surrounding waters.",
    image: "/src/assets/images/project_commercial_museum_1781814233781.jpg",
    features: [
      "Dramatic 8-meter cantilevered concrete beams",
      "Minimal frame high-transmission glazed windows",
      "Bespoke polished concrete terrazzo flooring",
      "Submerged landscape exterior lighting"
    ],
    renderingSoftwares: ["3DS Max 2026", "Corona Renderer 12", "Midjourney v6 Integration"]
  }
];

export const ALL_PROJECTS: Project[] = [
  ...PROJECTS,
  {
    id: "travertine-loft",
    number: "04",
    title: "Travertine Minimalist Loft",
    category: "Interior · Contemporary",
    year: "2025",
    description: "Warm raw stone surfaces harmonizing with brass hardware and high-contrast furniture details.",
    details: "An open-sky urban loft that leverages block-cut Italian Travertine limestone. High ceilings, raw brass partitions, and tailored lighting make this minimalist interior a testament to tactile design.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800",
    features: [
      "Honated Italian Travertine slabs",
      "Acoustic felt sound-damping walls",
      "Bespoke untreated solid brass fixtures",
      "Double-height spatial glass facade"
    ],
    renderingSoftwares: ["3DS Max", "Corona Renderer 10", "Photoshop CC"]
  },
  {
    id: "concrete-hq",
    number: "05",
    title: "Spine Creative Office",
    category: "Architecture · Commercial",
    year: "2026",
    description: "A monolithic structural workspace with integrated interior tropical skylight atrium.",
    details: "Designed as a creative collaborative hub, this commercial headquarter features concrete structural pillars supporting a vast central greenhouse roof, flooding the co-working levels with structured overhead daylight.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
    features: [
      "Pristine architectural fair-faced concrete",
      "Central dynamic climate greenhouse framework",
      "Permeable low-emission glass curtain elements",
      "Restorative indoor native plant installations"
    ],
    renderingSoftwares: ["3DS Max 2026", "Corona Renderer 12", "Anima (Crowd Setup)"]
  },
  {
    id: "mineralic-spa",
    number: "06",
    title: "Mineralic Thermal Sanctuary",
    category: "Interior · Contemporary",
    year: "2025",
    description: "A subterranean wellness center working with thermal acoustics, dark granite basalt, and linear waterfalls.",
    details: "Carved into natural basalt strata, this water sanctuary embraces shadow. Strategically placed slit skylights allow daylight rays to refract off steam mist and clean flowing spring structures.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800",
    features: [
      "Extruded dark raw volcanic basalt tiles",
      "Integrated smart aroma mist diffusers",
      "Solf linear acoustical soundscapes",
      "Direct vertical skylight slots"
    ],
    renderingSoftwares: ["3DS Max", "Corona Renderer 11", "Adobe Photoshop CC"]
  }
];

export const COURSES: Course[] = [
  {
    id: "corona-mastery",
    title: "Complete 3DS Max + Corona Renderer Mastery",
    tagline: "Unlocking the secrets to hyper-realistic architectural & interior lighting",
    duration: "8-Week Intensive Course",
    price: "$299",
    level: "All Levels",
    description: "Go from flat models to breathtaking photorealistic visualization. We cover architectural modeling, accurate material setups (glossiness, complex textures, refraction IOR, fabric sheens), advanced Corona lighting rigs (skies, portals, HDRIs), interior denoising, camera composition, and industry-standard post-production workflows.",
    highlights: [
      "Master photorealistic daylighting & night rendering structures",
      "Design elite materials from scratch (fabrics, metals, concrete, glass)",
      "60+ high-definition on-demand video lessons & files assets",
      "Direct 1-on-1 portfolio review feedback sessions from Hager Nagy",
      "Lifelong admission to premium Architect Student Telegram Circles"
    ]
  }
];

export const FAQS = [
  {
    question: "Do I need previous experience with 3DS Max to join the course?",
    answer: "No! The Complete 3DS Max + Corona Renderer Mastery is designed from the ground up, starting with modeling fundamentals and basic interface navigation before advancing step-by-step into hyper-realistic lighting, texturing, and rendering parameters."
  },
  {
    question: "What hardware spec is recommended for rendering in Corona?",
    answer: "Corona relies heavily on CPU processing, meaning a modern multi-core processor (such as AMD Ryzen 7/9 or Intel Core i7/i9) combined with at least 16GB RAM is ideal. An decent graphics card is helpful for real-time viewport workflows, but CPU is the true workhorse."
  },
  {
    question: "Do I get lifetime access to the courses?",
    answer: "Absolutely. Once enrolled, you receive permanent lifetime access to all core lectures, downloadable 3D render files, custom material presets, post-processing Photoshop PSDs, and all future curriculum updates."
  }
];
