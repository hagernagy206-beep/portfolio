import React, { useState, useMemo, useEffect } from "react";
import { Sparkles, Copy, Check, Eye, X, Search, Terminal, SlidersHorizontal, Cloud, Upload, ArrowLeft, Lock, ShieldAlert, Trash2, Plus } from "lucide-react";
import { initAuth, googleSignIn, logout, launchImagePicker } from "../lib/firebaseAuth";

interface AIWorkItem {
  id: string;
  title: string;
  category: string;
  tool: string;
  imageBefore: string;
  imageAfter: string;
  style: string;
  prompt: string;
  description: string;
  aspectRatio?: string;
  beforeLabel?: string;
  afterLabel?: string;
  moodboardImages?: string[];
}

const CATEGORIES = [
  { id: "ai_visualization", name: "AI Visualization" },
  { id: "interior", name: "Interior" },
  { id: "moodboard", name: "Moodboard" },
  { id: "renovation", name: "Renovation" },
  { id: "inpainting", name: "Inpainting" },
  { id: "outpainting", name: "Outpainting" },
  { id: "relighting", name: "Relighting" },
  { id: "upscale", name: "Upscale" },
  { id: "image_to_3d", name: "Image to 3D Model" },
  { id: "pencil_drawing", name: "Render to Pencil Drawing" },
  { id: "add_human", name: "Add Human" },
  { id: "animation", name: "Animation" }
];

const ORIGINAL_AI_WORKS_DATA: AIWorkItem[] = [
  // 1. AI Visualization
  {
    id: "v-w1",
    title: "Urban Block Masterplan Study",
    category: "ai_visualization",
    tool: "Midjourney v6 + ControlNet",
    imageBefore: "/src/assets/images/render_urban_masterplan_real_1783691237125.jpg",
    imageAfter: "/src/assets/images/sketch_urban_masterplan_real_1783691218948.jpg",
    style: "Urban Minimalism",
    prompt: "high-angle architectural clay model sketch of an urban layout with white modular block buildings, soft green forest trees, paths and roads, minimalist architectural modeling style, clean soft lighting, light gray and white paper-like texture, clay render, realistic textures",
    description: "An interactive study mapping white modular structural building blocks into a highly dense, lush park and urban masterplan environment.",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER (MODEL)"
  },
  {
    id: "v-w2",
    title: "Biophilic Canopy Pavilion",
    category: "ai_visualization",
    tool: "Midjourney v6",
    imageBefore: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&q=80&w=1200",
    style: "Biophilic Modernism",
    prompt: "organic biophilic architectural pavilion with custom structural glass canopy roof, wrapped seamlessly around massive old oak trees, steel structural struts and cedar wood columns, soft morning light filtering through forest canopy, hyper-realistic, volumetric light --ar 16:9",
    description: "Fusing parametric glass panels with mature natural trees, allowing organic geometry and structural engineering to blend flawlessly."
  },

  // 2. Interior
  {
    id: "i-w1",
    title: "Subterranean Slate Sanctuary",
    category: "interior",
    tool: "Stable Diffusion XL + ControlNet",
    imageBefore: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=1200",
    style: "Minimalist Subterranean",
    prompt: "architectural interior render of a raw dark slate living room, carved natural stone details, double-height ceiling with narrow slot skylight casting a sharp dramatic sunbeam, volumetric dust and light rays, quiet luxury aesthetic, 35mm lens --ar 16:9 --style raw",
    description: "A deep atmospheric interior study that uses slot lighting configurations to illuminate dark raw slate materials and micro-cement surfaces."
  },
  {
    id: "i-w2",
    title: "The Floating Travertine Zen Suite",
    category: "interior",
    tool: "Midjourney v6",
    imageBefore: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200",
    style: "Japandi Minimalism",
    prompt: "floating luxury bedroom pavilion made of polished beige travertine stone slabs, surrounded by quiet flat water reflecting pool, sliding wooden Shoji screens, warm dawn daylight, minimal elite zen design, captured on high-end architectural camera --ar 16:9",
    description: "Synthesizing Japanese wooden detailing with warm Italian Travertine slabs in an open floating concept surrounded by still water."
  },

  // 3. Moodboard
  {
    id: "m-w1",
    title: "Desert Minimalist Materials",
    category: "moodboard",
    tool: "Stable Diffusion XL",
    imageBefore: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1200",
    style: "Desert Tonal Palette",
    prompt: "Architectural material moodboard, textured raw sandstone, polished beige travertine, coarse linen fabric, natural oak timber blocks, warm studio lighting --ar 4:3",
    description: "A tactile combination of natural materials tailored for desert residential applications."
  },
  {
    id: "m-w2",
    title: "Modern Organic Palette",
    category: "moodboard",
    tool: "Midjourney v6",
    imageBefore: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=1200",
    style: "Tactile Organicism",
    prompt: "Interior design material board, matte white plaster, warm terracotta tile, raw walnut panel, brushed oil-rubbed bronze details, soft morning light filtering through forest --ar 4:3",
    description: "Blending earthy terracotta and dark walnut elements to create cozy, organic, high-contrast spaces."
  },

  // 4. Renovation
  {
    id: "r-w1",
    title: "Historic Warehouse Loft",
    category: "renovation",
    tool: "Midjourney v6 + IP-Adapter",
    imageBefore: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1200",
    style: "Industrial Chic",
    prompt: "Converting an old brick warehouse room into a high-end luxury loft with double-glazed steel frame windows, minimalist furniture, and polished concrete floor --ar 16:9",
    description: "Transforming historic raw masonry structures into high-end residential spaces while retaining industrial charm."
  },
  {
    id: "r-w2",
    title: "Mid-Century Kitchen Refit",
    category: "renovation",
    tool: "Stable Diffusion XL",
    imageBefore: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&q=80&w=1200",
    style: "Mid-Century Modern",
    prompt: "A beautiful mid-century modern kitchen, walnut cabinetry, terrazzo countertops, brass hardware, bright daylight --ar 16:9",
    description: "Reimagining classic mid-century culinary zones with contemporary built-in appliances and custom lighting systems."
  },

  // 5. Inpainting
  {
    id: "ip-w1",
    title: "Atrium Foliage Integration",
    category: "inpainting",
    tool: "Adobe Firefly + Stable Diffusion",
    imageBefore: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1200",
    style: "Biophilic Workspace",
    prompt: "Inpainted massive lush tropical indoor plants and creeping vines inside a modern corporate glass office lobby, volumetric lighting, photorealistic --ar 16:9",
    description: "Testing dynamic interior landscaping variants inside high-ceiling commercial spaces using localized inpainting."
  },
  {
    id: "ip-w2",
    title: "Furniture Seeding Study",
    category: "inpainting",
    tool: "Stable Diffusion Inpaint XL",
    imageBefore: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200",
    style: "Minimalist Placement",
    prompt: "Inpainted iconic minimalist designer leather lounge chair and sculptural floor lamp on a raw concrete background, high-end photography --ar 16:9",
    description: "Seeding custom loose furniture models into empty concrete spaces to analyze physical proportions and light integration."
  },

  // 6. Outpainting
  {
    id: "op-w1",
    title: "Cliffside Extension",
    category: "outpainting",
    tool: "Midjourney v6 + Outpainting",
    imageBefore: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=1200",
    style: "Cantilevered Tectonics",
    prompt: "Outpainted scenic landscape to reveal a stunning modern glass cantilevered villa extending over a dramatic coastal cliff, atmospheric evening light --ar 21:9",
    description: "Extending the physical architectural volume outwards to explore integration with sheer natural drop-offs."
  },
  {
    id: "op-w2",
    title: "Landscape Expansion",
    category: "outpainting",
    tool: "Stable Diffusion Outpaint",
    imageBefore: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=1200",
    style: "Alpine Panorama",
    prompt: "Outpainted scenic mountain shot into an ultra-wide panoramic alpine valley, nesting a cozy glass cabin into the tall pine forest, sunset, atmospheric mist --ar 21:9",
    description: "Expanding a focused perspective to understand the contextual visual relationships between structural modules and mountain ridge horizons."
  },

  // 7. Relighting
  {
    id: "rl-w1",
    title: "Dusk Transformation",
    category: "relighting",
    tool: "Stable Diffusion XL + LightControl",
    imageBefore: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
    style: "Cinematic Hour",
    prompt: "Relit modern architecture house at twilight, warm golden interior lighting glowing behind floor-to-ceiling glass, deep blue sky, soft ambient ground lighting --ar 16:9",
    description: "Simulating twilight illumination schemes to evaluate interior glow visibility and architectural facade lighting design."
  },
  {
    id: "rl-w2",
    title: "Cyberpunk Night Shift",
    category: "relighting",
    tool: "Midjourney v6",
    imageBefore: "https://images.unsplash.com/photo-1509316975850-ff9c5edd0cd9?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=1200",
    style: "Neon Cyberpunk",
    prompt: "Relit desert geometric structure at night under heavy rain, moody purple and cyan neon accent lights glowing from concrete crevices, highly detailed, realistic --ar 16:9",
    description: "Introducing high-contrast colored artificial lighting to generate speculative cybernetic desert structures."
  },

  // 8. Upscale
  {
    id: "u-w1",
    title: "Macro Texture Resolution",
    category: "upscale",
    tool: "Magnific AI + SUPIR",
    imageBefore: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=1200",
    style: "Tactile Realism",
    prompt: "Ultra-upscaled macro architectural details, showing deep physical texture on concrete grains, light wood fibers, and brushed metal joint alignments, crisp 8k --ar 16:9",
    description: "Enhancing low-resolution procedural outputs to high-fidelity material close-ups with micro-texture generation."
  },
  {
    id: "u-w2",
    title: "Facade Detail Enhancer",
    category: "upscale",
    tool: "Magnific AI",
    imageBefore: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
    style: "Crisp Glazing Details",
    prompt: "Highly detailed corporate building facade, showing crisp glass reflections, structural mullions, metallic brackets, and interior ceiling lighting fixtures, sharp ultra-high resolution --ar 16:9",
    description: "Regenerating architectural glass, joints, and micro-structures from blurred pixel data using intelligent upscaling."
  },

  // 9. Image to 3D Model
  {
    id: "3d-w1",
    title: "Clay Volumetric Solve",
    category: "image_to_3d",
    tool: "Tripo3D + Luma Genie",
    imageBefore: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
    style: "Clay Modeling",
    prompt: "3D clay voxel model layout of an organic curved structural pavilion, showing topological grid lines and isometric orthographic projection --ar 4:3",
    description: "Reconstructing spatial shapes and volumes from a single 2D image into a clean 3D clay prototype."
  },
  {
    id: "3d-w2",
    title: "Orthographic Structure Extrusion",
    category: "image_to_3d",
    tool: "Meshy + CSM",
    imageBefore: "https://images.unsplash.com/photo-1509316975850-ff9c5edd0cd9?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
    style: "3D Block-out",
    prompt: "Clean 3D mesh model of concrete villa volumes, wireframe overlay, rotating turntable presentation, white modeling style --ar 4:3",
    description: "Extruding orthographic elevations into modular 3D masses to quickly verify block proportions and spatial relations."
  },

  // 10. Render to Pencil Drawing
  {
    id: "pd-w1",
    title: "Monolithic Hand Sketch",
    category: "pencil_drawing",
    tool: "Stable Diffusion + Sketch-Line",
    imageBefore: "https://images.unsplash.com/photo-1472214222541-d510753a8707?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
    style: "Graphite Pencil Sketch",
    prompt: "A gorgeous, highly-detailed architectural graphite pencil drawing of a modern modular hillside house, hand-drawn lines, subtle paper texture, hatching shadows --ar 16:9",
    description: "Converting high-end photo-realistic architectural visualisations into classic graphite hand sketches."
  },
  {
    id: "pd-w2",
    title: "Gothic Arch Sketch",
    category: "pencil_drawing",
    tool: "Midjourney v6 --style raw",
    imageBefore: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200",
    style: "Architectural Charcoal Sketch",
    prompt: "Fine liner ink pen and charcoal architectural sketch of vertical ribbed columns, gothic spatial design, soft paper texture --ar 16:9",
    description: "Mapping lighting and shadows using expressive charcoal and ink textures over digital models."
  },

  // 11. Add Human
  {
    id: "ah-w1",
    title: "Public Plaza Activation",
    category: "add_human",
    tool: "Stable Diffusion XL + ControlNet IP-Adapter",
    imageBefore: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=1200",
    style: "Urban Entourage",
    prompt: "A bustling urban concrete plaza, populated with soft silhouettes and motion-blurred people walking, chatting, and sitting on integrated benches, bright afternoon sun --ar 16:9",
    description: "Adding realistic human scale figures with proper shadows and reflections into raw computer-generated urban settings."
  },
  {
    id: "ah-w2",
    title: "Scale Figures Integration",
    category: "add_human",
    tool: "Stable Diffusion Inpaint",
    imageBefore: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=1200",
    style: "Domestic Entourage",
    prompt: "Inpainted scale figures of a family enjoying the sunset on an elegant modern timber residential deck, warm glowing illumination, realistic silhouettes --ar 16:9",
    description: "Placing warm, lifelike domestic figures into empty residential designs to demonstrate standard spatial occupancy models."
  },

  // 12. Animation
  {
    id: "an-w1",
    title: "Facade Kinematics",
    category: "animation",
    tool: "Runway Gen-2 + Luma Dream Machine",
    imageBefore: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200",
    style: "Responsive Facade Video",
    prompt: "Smooth looping architectural animation of a smart skyscraper facade, kinetic louvers slowly opening and closing in wave patterns as shadows move --ar 16:9",
    description: "Generating dynamic multi-frame footage showing responsive louvers adjusting to environmental change."
  },
  {
    id: "an-w2",
    title: "Ambient Flow",
    category: "animation",
    tool: "Pika Labs + Runway Gen-2",
    imageBefore: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1200",
    imageAfter: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=1200",
    style: "Living Reflections Video",
    prompt: "Ambient cinematic architectural camera fly-through of a glass water pavilion, soft wind ripples on still pool, clouds slowly drifting overhead --ar 16:9",
    description: "Adding temporal motion elements such as liquid ripples, wind breeze, and tree rustles to static rendering sheets."
  }
];

const TITLE_LOOKUPS: Record<string, string[]> = {
  ai_visualization: [
    "Urban Block Masterplan Study", "Biophilic Canopy Pavilion", "Parametric Wave Envelope",
    "Monolithic Desert Skyscraper", "Floating Ocean Biosphere", "Geometric Bamboo Canopy",
    "Helix Botanical Research Tower", "Minimalist Concrete Lake Pier", "Ethereal Glass Dome Atrium",
    "Sustainable Forest Canopy Hub", "Crystalline Exhibition Pavilion", "Kinetic Shadow Plaza",
    "Subterranean Stone Amphitheater", "Pneumatic Timber Shell Grid", "Brutalist Cliffside Art Gallery",
    "Origami Sculptural Gateway", "Dynamic Water Wave Pavilion", "Terraced Hanging Garden Estate",
    "Faceted Stainless Steel Arch", "Voxelized Urban Cloud Block"
  ],
  interior: [
    "Subterranean Slate Sanctuary", "The Floating Travertine Zen Suite", "Brutalist Concrete Lounge Suite",
    "Earthy Terracotta Spa Bathroom", "Neo-Classical Archway Library", "Minimalist Oak Kitchen Oasis",
    "Japandi Tatami Tea Room", "Industrial Red Brick Warehouse Loft", "Wabi-Sabi Clay Plaster Bedroom",
    "Retro Velvet Saloon Lounge", "Sunlit Marble Atrium Lobby", "Monochrome Slate Hydrotherapy Spa",
    "Curved Limestone Reading Alcove", "Cedar Wood Modular Sauna", "Floating Glass Dining Oasis",
    "Microcement Architectural Studio", "Warm Terrazzo Residential Corridor", "Polished Limestone Reception Foyer",
    "Velvet Acoustic Listening Cinema", "Nordic Birch Loft Lounge Space"
  ],
  moodboard: [
    "Desert Minimalist Materials", "Modern Organic Palette", "Coastal Linen & Weathered Oak",
    "Industrial Steel & Aged Brick", "Warm Mediterranean Clay & Plaster", "Brutalist Concrete & Raw Brass",
    "Lush Forest Biophilic Palette", "Nordic Cozy Bouclé & Wool", "Art Deco Velvet & Gold Accent",
    "Minimalist Microcement & Zinc Panel", "Wabi-Sabi Raw Timber & Stone", "Monochrome Slate & Dark Metal",
    "Tropical Bamboo & Woven Rattan", "Futuristic Chrome & Matte Acrylic", "Earthy Ochre & Red Terracotta",
    "High-Contrast Onyx & Travertine", "Serene Sage & Limestone Palette", "Luxury Silk & Calacatta Marble",
    "Midnight Basalt & Bronze Accents", "Organic Cork & Hemp Fiber"
  ],
  renovation: [
    "Historic Warehouse Loft Conversion", "Mid-Century Kitchen Refit", "Old Barn Timber Residence",
    "Victorian Parlor Room Renewal", "Modernist Concrete Atrium Revival", "Dated Suburban Bathroom Edit",
    "Industrial Distillery Cultural Hub", "Shed to Guest Cabin Retreat", "Art Deco Theatre Foyer Refurb",
    "1970s Garage Concrete Studio", "Traditional Stone Farmhouse Kitchen", "Historic Monastic Library Restructure",
    "Suburban Attic Playroom Conversion", "Old Water Mill Lounge Refit", "Retro Diner Neon Lounge Renewal",
    "Basement Stone Wine Cellar Conversion", "Vintage Glass Conservatory Restoration", "Brutalist Bunker Art Gallery",
    "Derelict Brick Factory Office Layout", "Rustic Cobble Stable Lounge Refurb"
  ],
  inpainting: [
    "Atrium Foliage Integration", "Furniture Seeding Study", "Sofa Replacement Session",
    "Skylight Fitting Structural Edit", "Art Piece Modern Gallery Inpaint", "Lighting Fixture Insertion Study",
    "Indoor Water Fountain Seeding", "Fireplace Hearth Stone Infill", "Staircase Balustrade Steel Edit",
    "Kitchen Island Travertine Replacement", "Office Desk Modular Partition", "Courtyard Tree Selection Insertion",
    "Ceiling Timber Louver Fitting", "Window Scenic View Replacement", "Botanical Moss Wall Panel Seeding",
    "Custom Bookshelf Fitting Alignment", "Rug Textured Fabric Substitution", "Acoustic Felt Panel Addition",
    "Main Entrance Door Hardware Refit", "Decorative Concrete Sculpture Seeding"
  ],
  outpainting: [
    "Cliffside Extension", "Landscape Expansion", "Horizon Pine Forest Extrapolate",
    "Ocean Shore Panoramic Extension", "Desert Sand Dunes Uncrop", "Alpine Mountain Peak Extension",
    "Lake House Exterior Border Expand", "Skyline Border Outpaint View", "Canyon Gorge Outer Render Extent",
    "Meadow Pathway Fill-out Study", "Cityscape Boundary Horizontal Stretch", "Rooftop Terrace Panoramic Uncrop",
    "Tropical Beach Shoreline Stretch", "River Valley Scenic Outpaint", "Icelandic Volcanic Plains Expand",
    "Dense Bamboo Jungle Canvas Fill", "Suburban Garden Fencing Border", "Ancient Stone Ruins Outer Scope",
    "Snowy Alpine Ridge Horizon", "Infinite Saharan Dunes Horizon"
  ],
  relighting: [
    "Dusk Transformation", "Cyberpunk Night Shift", "Golden Hour Radiance Study",
    "Moody Rainy Afternoon Glow", "High-Contrast Noon Sun Shadows", "Misty Morning Illumination",
    "Dramatic Skylight Sunbeam Study", "Fluorescent Neon Cyberpunk Relight", "Warm Candlelight Cozy Atmosphere",
    "Underwater Blue Glow Luminescence", "Direct Sunset Flare Vignette", "Soft Overcast Studio Diffusion",
    "Chiaroscuro Dark Shadow Play", "LED Strip Geometric Accent Frame", "Biomorphic Fiberoptic Glow Study",
    "Nordic Winter Twilight Fade", "Ethereal Moonlight Ocean Shine", "Industrial Sodium Vapor Amber Shift",
    "Sunset Silhouette Backlight Array", "Prismatic Glass Refraction Glow"
  ],
  upscale: [
    "Macro Texture Resolution", "Facade Detail Enhancer", "Concrete Grain Resolution Zoom",
    "Polished Travertine Micro-Veining", "Linen Weave Thread Precision", "Rust & Corrugated Steel Joints",
    "Timber Grain Fiber Expansion", "Glass Edge Refraction Detail", "Terrazzo Cement Speckle Quality",
    "Leather Chair Hide Pore Resolution", "Brushed Bronze Bracket Joint Close-up", "Plaster Stucco Wall Texture Zoom",
    "Calacatta Marble Gray Veining Detail", "Cork Panel Micro-Cellular Texture", "Carbon Fiber Grid Structural Weave",
    "Zinc Roof Seam Alignment Sharpness", "Clay Roof Tile Porosity Zoom", "Anodized Aluminum Shimmer Contrast",
    "Slate Layering Flake Resolution", "Rattan Basketry Micro-Weave Highlight"
  ],
  image_to_3d: [
    "Clay Volumetric Solve", "Orthographic Structure Extrusion", "Saddle Roof Voxelized Block-out",
    "Helix Column Mesh Turntable", "Dome Shell Mesh Retopology", "Parametric Facade Mesh Grid",
    "Minimalist Chair Quadmesh Output", "Organic Vase Ceramic Topology", "Modular Box Voxel Assembly",
    "Staircase Spiral Volumetric Solve", "Curved Structural Wall Pointcloud", "Archway Volumetric Mesh Grid",
    "Cantilever Beam Point Extrusion", "Subterranean Cave Voxel Space", "Tensile Membrane Mesh Wireframe",
    "Bento Grid Volumetric Block-out", "Abstract Geometric Massing Study", "Monolithic Arch Turntable Scan",
    "Origami Facade Quadmesh Study", "Tower Envelope Spatial Solves"
  ],
  pencil_drawing: [
    "Monolithic Hand Sketch", "Gothic Arch Sketch", "Fineliner Plan View Outline",
    "Charcoal Facade Shadow Sketch", "Watercolor Wash Facade Elevation", "Sepia Architectural Draft",
    "Minimalist Ink Pen Perspective", "Graphite Masterplan Study", "Cross-hatched Canopy Detail",
    "Colored Pencil Interior Lounge", "Architectural Blueprint Grid Sketch", "Sanguine Outline Contour Study",
    "Expressionist Line Drawing Draft", "Stipple Texture Column Shading", "Drafting Pen Cross-section Sketch",
    "Loose Charcoal Concept Study", "Industrial Grid Drafting Line", "Symmetrical Elevation Ink Draft",
    "Atmospheric Graphite Wash Horizon", "Isometric Clay & Ink Hand Sketch"
  ],
  add_human: [
    "Public Plaza Activation", "Scale Figures Integration", "Lobby Silhouette Placements",
    "Terrace Gathering Lounge Activity", "Exhibition Crowd Flow Study", "Dining Group Furniture Seeding",
    "Leisure Pool Scale Silhouettes", "Sidewalk Pedestrian Motion Blur", "Co-working Space Modular Activity",
    "Reading Nook Silent Silhouette", "Gallery Visitor Scale Placement", "Atrium Dynamic Circulation Path",
    "Playground Active Children Scale", "Rooftop Party Crowd Entourage", "Outdoor Market Hustle Entourage",
    "Corridor Walking Silhouettes Study", "Yoga Deck Peaceful Scale Figures", "Theater Seated Crowd Scale",
    "Amphitheater Active Audience Plot", "Residential Balcony Sunset Lounge"
  ],
  animation: [
    "Facade Kinematics", "Ambient Flow", "Volumetric Fog Fly-through",
    "Kinetic Roof Opening Sequence", "Water Ripple Pool Reflections", "Day-to-Night Time-lapse Study",
    "Sun Path Dynamic Shadow Play", "Wind Canopy Fabric Flutter", "Parametric Panel Twist Movement",
    "Subterranean Liquid Flow Loop", "Drone Orbit Facade Scan", "Autumn Leaf Fall Drift Sequence",
    "Interlocking Cog Rotating Joint", "Mist Rising Over Alpine Ridge", "Traffic Light Trail Urban Orbit",
    "Sliding Wall Partition Sequence", "Rain Droplet Glass Splash Animation", "Snow Accumulation Render Loop",
    "Foliage Breeze Rustle Loop", "Geometric Extrusion Growth Loop"
  ]
};

const UNSPLASH_IMAGES = [
  "photo-1600585154340-be6161a56a0c",
  "photo-1600607687939-ce8a6c25118c",
  "photo-1600566753376-12c8ab7fb75b",
  "photo-1600210492486-724fe5c67fb0",
  "photo-1618219908412-a29a1bb7b86e",
  "photo-1513519245088-0e12902e5a38",
  "photo-1505691938895-1758d7feb511",
  "photo-1556911220-e15b29be8c8f",
  "photo-1556912172-45b7abe8b7e1",
  "photo-1497366216548-37526070297c",
  "photo-1497366811353-6870744d04b2",
  "photo-1486406146926-c627a92ad1ab",
  "photo-1542314831-068cd1dbfeeb",
  "photo-1580587771525-78b9dba3b914",
  "photo-1504280390367-361c6d9f38f4",
  "photo-1613977257363-707ba9348227",
  "photo-1600596542815-ffad4c1539a9",
  "photo-1512917774080-9991f1c4c750",
  "photo-1448375240586-882707db888b",
  "photo-1508962914676-134849a727f0",
  "photo-1600585154526-990dced4db0d",
  "photo-1600210491892-03d54c0aaf87",
  "photo-1600210492493-0946911123ea",
  "photo-1600573472591-ee6b68d14c68",
  "photo-1600566753190-17f0baa2a6c3",
  "photo-1600566752355-35792bedcfea",
  "photo-1600607687920-4e2a09cf159d",
  "photo-1600566753086-00f18fb6b3ea",
  "photo-1600047509807-ba8f99d2cdde",
  "photo-1600585154363-67eb9e2e2099",
  "photo-1600566752229-127a2c28859c",
  "photo-1600607687644-c7171b42498f",
  "photo-1600566753151-384129cf5675",
  "photo-1600585154166-d889754f9302",
  "photo-1600585154026-48f00ad524ef",
  "photo-1600585154084-4e5ec0c38898",
  "photo-1507525428034-b723cf961d3e",
  "photo-1513694203232-719a280e022f",
  "photo-1584622650111-993a426fbf0a",
  "photo-1470071459604-3b5ec3a7fe05",
  "photo-1464822759023-fed622ff2c3b",
  "photo-1509316975850-ff9c5edd0cd9",
  "photo-1472214222541-d510753a8707",
  "photo-1449034446853-66c86144b0ad",
  "photo-1600596542815-ffad4c1539a9"
];

const getToolForCategory = (catId: string, idx: number): string => {
  const tools: Record<string, string[]> = {
    ai_visualization: ["Midjourney v6", "Stable Diffusion XL", "DALL-E 3", "Midjourney v6 + ControlNet"],
    interior: ["Midjourney v6", "Stable Diffusion XL + ControlNet", "Adobe Firefly", "Stable Diffusion XL"],
    moodboard: ["Stable Diffusion XL", "Midjourney v6", "Adobe Firefly", "DALL-E 3"],
    renovation: ["Midjourney v6 + ControlNet", "Stable Diffusion XL", "Adobe Firefly", "Stable Diffusion XL + ControlNet"],
    inpainting: ["Stable Diffusion Inpaint XL", "Adobe Firefly + Stable Diffusion", "Midjourney Inpaint", "Stable Diffusion Inpaint"],
    outpainting: ["Stable Diffusion Outpaint", "Midjourney v6 + Outpainting", "DALL-E 3 Outpaint", "Stable Diffusion Outpaint XL"],
    relighting: ["Stable Diffusion XL + LightControl", "Midjourney v6", "Adobe Firefly Relight", "Stable Diffusion Relight"],
    upscale: ["Magnific AI", "Magnific AI + SUPIR", "Topaz Gigapixel AI", "Magnific AI"],
    image_to_3d: ["Tripo3D + Luma Genie", "Meshy + CSM", "Tripo3D", "Luma Genie"],
    pencil_drawing: ["Stable Diffusion + Sketch-Line", "Midjourney v6 --style raw", "Stable Diffusion Sketch", "Midjourney v6"],
    add_human: ["Stable Diffusion XL + ControlNet IP-Adapter", "Stable Diffusion Inpaint", "Midjourney v6 + Blend", "Stable Diffusion XL + ControlNet"],
    animation: ["Runway Gen-3 Alpha", "Luma Dream Machine", "Pika Labs + Runway Gen-2", "Runway Gen-2 + Luma Dream Machine"]
  };
  const list = tools[catId] || ["Midjourney v6"];
  return list[idx % list.length];
};

const getStyleForCategory = (catId: string, idx: number): string => {
  const styles: Record<string, string[]> = {
    ai_visualization: ["Parametric Modernism", "Organic Biophilic", "Brutalist Minimalist", "Futuristic Glass", "Clay Modeling"],
    interior: ["Japandi Cozy", "Quiet Luxury Limestone", "Warm Terracotta", "Atmospheric Raw Slate", "Minimalist Oak", "Wabi-Sabi Plaster"],
    moodboard: ["Earthy Terrazzo Palette", "Coastal Calming Tones", "Industrial Steel & Brick", "Desert Sandstone Tonal", "Cozy Bouclé Accent"],
    renovation: ["Industrial Loft Conversion", "Modernist Atrium Refit", "Farmhouse Timber Renewal", "Victorian Elegance Restore", "Art Deco Heritage Renewal"],
    inpainting: ["Foliage Seeding Layout", "Loose Furniture Fitting", "Skylight Fitting Layout", "Acoustic Felt Integration", "Modern Sculpture Insertion"],
    outpainting: ["Panoramic Horizon Extension", "Scenic Mountain Uncrop", "Coastal Cliffside Extension", "Canyon Gorge Extent", "Desert Dunes Horizon Extension"],
    relighting: ["Twilight Golden Hour Glow", "Cyberpunk Neon Ambience", "Chiaroscuro Side Shadow Play", "LED Strip Geometric Accent", "Ethereal Moonlight Shine"],
    upscale: ["Macro Cement Texture Resolution", "Linen Thread Fabric Quality", "Rust & Steel Joint Precision", "Polished Travertine Micro-Veining"],
    image_to_3d: ["Voxelized Clay Modeling", "Isometric Turntable Mesh", "Quadmesh Extrusion Topology", "Pointcloud Voxel Space", "Dome Shell Mesh Retopology"],
    pencil_drawing: ["Graphite Hand-Drawn Sketch", "Charcoal Expressionist Draft", "Fineliner Blueprint Plot", "Ink Pen Cross-Section", "Watercolor Wash Elevation"],
    add_human: ["Active Plaza Silhouette Entourage", "Domestic Leisure Scale Figure", "Motion Blurred Pedestrian Flow", "Exhibition Crowd Flow Study"],
    animation: ["Responsive Facade Motion Loop", "Camera Fly-through Video", "Time-lapse Shadow Path Animation", "Water Ripple Reflections Video"]
  };
  const list = styles[catId] || ["Architectural Modernism"];
  return list[idx % list.length];
};

const getPromptForCategory = (catId: string, title: string, style: string, tool: string, idx: number): string => {
  const prompts: Record<string, string[]> = {
    ai_visualization: [
      `A high-end architectural rendering of ${title}, styled in ${style} with gorgeous atmospheric lighting, materials such as raw wood and brushed concrete, utilizing ${tool} --ar 16:9`,
      `Conceptual design study of ${title}, presenting a grand scale ${style} concept, soft afternoon sun rays casting long volumetric shadows, clean render by ${tool} --ar 16:9`
    ],
    interior: [
      `Luxury interior visualization of ${title}, styled in ${style}, showing pristine custom furniture, material tactile textures of slate and microcement, warm diffuse lighting, rendered with ${tool} --ar 16:9`,
      `Cozy premium atmospheric room study of ${title}, elegant minimal design, soft side daylight filtering through sliding doors, photorealistic concept by ${tool}`
    ],
    moodboard: [
      `A highly tactile architectural material board of ${title} with ${style} concept, compiles sandstone blocks, fabric samples, wood finishes, soft professional studio lighting, 8k --ar 4:3`,
      `Design layout moodboard of ${title}, styled with ${style}, showcasing marble slabs, brass accents, linen fabrics, clean presentation, by ${tool} --ar 4:3`
    ]
  };
  const list = prompts[catId] || [
    `A gorgeous architectural design concept study of ${title}, presenting ${style} architecture with photorealistic textures, dynamic atmospheric lighting, rendered using ${tool} --ar 16:9`,
    `A detailed conceptual model showing ${title} structure, designed with ${style}, showing incredible material realism and sharp joint connections, high resolution by ${tool} --ar 16:9`
  ];
  return list[idx % list.length];
};

const getDescriptionForCategory = (catId: string, title: string, style: string, idx: number): string => {
  const descs: Record<string, string[]> = {
    ai_visualization: [
      `Exploring large-scale physical massing and parametric forms for ${title} using volumetric computational lighting.`,
      `An ecological structural study on ${title} evaluating the visual cohesion of modern glass and raw materials.`
    ],
    interior: [
      `A high-fidelity interior lounge concept studying the tactile feedback of micro-cement and customized lighting layouts.`,
      `Integrating Japandi and minimalist concepts inside ${title} to maximize spatial comfort and direct natural lighting.`
    ]
  };
  const list = descs[catId] || [
    `A professional study of ${title} implementing ${style} design to evaluate structural spatial balance and premium material interactions.`,
    `Analyzing shadow positioning, material grain layout, and physical proportions for the ${title} model.`
  ];
  return list[idx % list.length];
};

const generateFullWorksData = (): AIWorkItem[] => {
  const finalWorks: AIWorkItem[] = [];
  
  CATEGORIES.forEach((cat, catIdx) => {
    // Find default items for this category
    const defaultForCat = ORIGINAL_AI_WORKS_DATA.filter(item => item.category === cat.id).map(item => {
      if (item.category === "moodboard") {
        const isM1 = item.id === "m-w1";
        const imgList = isM1 ? [
          "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1200",
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200",
          "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&q=80&w=1200",
          "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=1200"
        ] : [
          "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200",
          "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=1200",
          "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=1200",
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=1200"
        ];
        return { ...item, moodboardImages: imgList };
      }
      return item;
    });
    
    // Add default items
    finalWorks.push(...defaultForCat);
    
    // Generate additional items up to 20
    const countNeeded = 20 - defaultForCat.length;
    const titlesList = TITLE_LOOKUPS[cat.id] || [];
    
    // Generated ones from index 3 up to 20.
    const startNum = defaultForCat.length + 1;
    
    for (let i = startNum; i <= 20; i++) {
      const itemIdx = i - 1; // 0-indexed for titles
      const title = titlesList[itemIdx] || `${cat.name} Concept Study ${i}`;
      
      const tool = getToolForCategory(cat.id, itemIdx);
      const style = getStyleForCategory(cat.id, itemIdx);
      const prompt = getPromptForCategory(cat.id, title, style, tool, itemIdx);
      const description = getDescriptionForCategory(cat.id, title, style, itemIdx);
      
      const imgBeforeIdx = (catIdx * 13 + itemIdx * 7) % UNSPLASH_IMAGES.length;
      let imgAfterIdx = (catIdx * 13 + itemIdx * 7 + 3) % UNSPLASH_IMAGES.length;
      if (imgBeforeIdx === imgAfterIdx) {
        imgAfterIdx = (imgAfterIdx + 1) % UNSPLASH_IMAGES.length;
      }
      
      const imageBefore = `https://images.unsplash.com/${UNSPLASH_IMAGES[imgBeforeIdx]}?auto=format&fit=crop&q=80&w=1200`;
      const imageAfter = `https://images.unsplash.com/${UNSPLASH_IMAGES[imgAfterIdx]}?auto=format&fit=crop&q=80&w=1200`;
      
      let prefix = "gen";
      if (cat.id === "ai_visualization") prefix = "v";
      else if (cat.id === "interior") prefix = "i";
      else if (cat.id === "moodboard") prefix = "m";
      else if (cat.id === "renovation") prefix = "r";
      else if (cat.id === "inpainting") prefix = "ip";
      else if (cat.id === "outpainting") prefix = "op";
      else if (cat.id === "relighting") prefix = "rl";
      else if (cat.id === "upscale") prefix = "u";
      else if (cat.id === "image_to_3d") prefix = "3d";
      else if (cat.id === "pencil_drawing") prefix = "pd";
      else if (cat.id === "add_human") prefix = "ah";
      else if (cat.id === "animation") prefix = "an";

      let moodboardImages: string[] | undefined = undefined;
      if (cat.id === "moodboard") {
        const indices = [
          (catIdx * 19 + itemIdx * 3) % UNSPLASH_IMAGES.length,
          (catIdx * 19 + itemIdx * 3 + 4) % UNSPLASH_IMAGES.length,
          (catIdx * 19 + itemIdx * 3 + 8) % UNSPLASH_IMAGES.length,
          (catIdx * 19 + itemIdx * 3 + 12) % UNSPLASH_IMAGES.length
        ];
        const uniqueIndices = Array.from(new Set(indices));
        moodboardImages = uniqueIndices.map(idx => `https://images.unsplash.com/${UNSPLASH_IMAGES[idx]}?auto=format&fit=crop&q=80&w=1200`);
      }
      
      finalWorks.push({
        id: `${prefix}-w${i}`,
        title,
        category: cat.id,
        tool,
        imageBefore,
        imageAfter,
        style,
        prompt,
        description,
        moodboardImages
      });
    }
  });
  
  return finalWorks;
};

const AI_WORKS_DATA: AIWorkItem[] = generateFullWorksData();

const getBeforeLabel = (work: AIWorkItem) => {
  if (work.beforeLabel !== undefined) {
    return work.beforeLabel;
  }
  return "BEFORE";
};

const getAfterLabel = (work: AIWorkItem) => {
  if (work.afterLabel !== undefined) {
    return work.afterLabel;
  }
  return "AFTER";
};

// Bento category box with cross-fade animation of its projects
interface CategoryCardProps {
  key?: string;
  id: string;
  name: string;
  projects: AIWorkItem[];
  onSelect: (id: string) => void;
}

function CategoryCard({ id, name, projects, onSelect }: CategoryCardProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [nextIdx, setNextIdx] = useState<number | null>(null);
  const [isFading, setIsFading] = useState(false);

  // Cross-fade between random projects' finished images
  useEffect(() => {
    if (projects.length <= 1) return;
    
    const interval = setInterval(() => {
      let randIdx = currentIdx;
      while (randIdx === currentIdx && projects.length > 1) {
        randIdx = Math.floor(Math.random() * projects.length);
      }
      
      setNextIdx(randIdx);
      setIsFading(true);
      
      const timeout = setTimeout(() => {
        setCurrentIdx(randIdx);
        setNextIdx(null);
        setIsFading(false);
      }, 1000);
      
      return () => clearTimeout(timeout);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [currentIdx, projects]);

  const currentImg = projects[currentIdx]?.imageAfter || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600";
  const nextImg = nextIdx !== null ? (projects[nextIdx]?.imageAfter || "") : "";

  return (
    <div 
      onClick={() => onSelect(id)}
      className="group relative bg-[#0d0d0d] border border-[#141414] hover:border-[#c8a96e]/50 cursor-pointer overflow-hidden transition-all duration-300 flex flex-col h-[270px] rounded-sm shadow-md animate-fadeIn"
      id={`category-card-${id}`}
    >
      {/* Dynamic Showcase cross-fade Box */}
      <div className="relative h-[190px] w-full bg-[#070707] overflow-hidden select-none">
        {/* Layer 1: Current Image */}
        <img
          src={currentImg}
          alt={`${name} Showcase`}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Layer 2: Next Image (fades in) */}
        {nextImg && (
          <img
            src={nextImg}
            alt={`${name} Showcase Next`}
            referrerPolicy="no-referrer"
            className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 transition-opacity duration-1000 ${
              isFading ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Small labels shown */}
        <div className="absolute bottom-2.5 left-2.5 bg-black/85 backdrop-blur-sm px-2 py-0.5 border border-white/5 text-[8px] font-mono text-white/75 select-none z-10 pointer-events-none">
          {projects[nextIdx ?? currentIdx]?.style || "AI DESIGN"}
        </div>
        <div className="absolute bottom-2.5 right-2.5 bg-[#c8a96e]/95 px-2 py-0.5 text-[8px] font-mono text-black font-semibold select-none z-10 pointer-events-none">
          {projects[nextIdx ?? currentIdx]?.tool.split(" ")[0] || "AI"}
        </div>

        {/* Decorative corner icon */}
        <div className="absolute top-3 right-3 p-1.5 bg-black/80 border border-[#c8a96e]/20 text-[#c8a96e] rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Sparkles size={11} className="animate-pulse" />
        </div>
      </div>

      {/* Info bottom panel */}
      <div className="p-4 flex-grow flex flex-col justify-between items-start text-left border-t border-[#141414]">
        <div>
          <h3 className="font-sans text-[13px] text-[#e8e4dc] font-medium group-hover:text-[#c8a96e] transition-colors mb-0.5">
            {name}
          </h3>
          <p className="font-mono text-[9px] text-[#555] uppercase tracking-wider">
            {projects.length} {projects.length === 1 ? "Project" : "Projects"}
          </p>
        </div>
        
        <span className="text-[9px] font-mono text-[#c8a96e]/70 group-hover:text-[#c8a96e] transition-colors flex items-center gap-1 mt-2.5">
          ENTER CATEGORY →
        </span>
      </div>
    </div>
  );
}

// Project card with random continuous cross-fade between BEFORE and AFTER images
interface ProjectGridCardProps {
  work: AIWorkItem;
  onClick: () => void;
  isAdminMode: boolean;
  studentName: string;
  onDelete?: () => void;
  key?: React.Key;
}

function ProjectGridCard({ work, onClick, isAdminMode, studentName, onDelete }: ProjectGridCardProps) {
  const [isShowingAfter, setIsShowingAfter] = useState(() => Math.random() > 0.5);
  const [aspectRatio, setAspectRatio] = useState<number | null>(null);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  const intervalDuration = useMemo(() => 4000 + Math.random() * 3000, []); // 4s to 7s

  useEffect(() => {
    const initialDelay = Math.random() * 3000;
    let interval: NodeJS.Timeout;
    
    const timeout = setTimeout(() => {
      // Toggle state at the interval
      interval = setInterval(() => {
        setIsShowingAfter((prev) => !prev);
      }, intervalDuration);
    }, initialDelay);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [intervalDuration]);

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.naturalWidth && img.naturalHeight) {
      setAspectRatio(img.naturalWidth / img.naturalHeight);
    }
  };

  return (
    <div 
      onClick={onClick}
      className="group relative bg-[#0d0d0d] border border-[#141414] hover:border-[#c8a96e]/40 cursor-pointer overflow-hidden transition-all duration-300 flex flex-col rounded-sm shadow-md h-full animate-fadeIn"
      id={`project-card-${work.id}`}
    >
      {/* Live crossfading image container */}
      <div 
        className="relative w-full bg-[#070707] overflow-hidden select-none"
        style={{ aspectRatio: aspectRatio ? `${aspectRatio}` : "1.5" }}
      >
        {work.category === "moodboard" ? (
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-[1px] bg-[#141414] transition-transform duration-700 group-hover:scale-102">
            {(work.moodboardImages && work.moodboardImages.length > 0 ? work.moodboardImages : [work.imageBefore, work.imageAfter]).slice(0, 4).map((img, i) => (
              <div key={i} className="relative w-full h-full bg-[#070707] overflow-hidden">
                <img
                  src={img}
                  alt={`${work.title} - ${i}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            {/* Pad with empty divs if less than 4 images */}
            {(() => {
              const count = (work.moodboardImages && work.moodboardImages.length > 0 ? work.moodboardImages : [work.imageBefore, work.imageAfter]).length;
              if (count < 4) {
                return Array.from({ length: 4 - count }).map((_, i) => (
                  <div key={`empty-${i}`} className="w-full h-full bg-[#0a0a0a] border border-[#141414]/20" />
                ));
              }
              return null;
            })()}
          </div>
        ) : (
          <>
            {/* Layer 1: BEFORE Image */}
            <img
              src={work.imageBefore}
              alt={`${work.title} - Before`}
              referrerPolicy="no-referrer"
              onLoad={handleImageLoad}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
            />

            {/* Layer 2: AFTER Image (fades in over the top) */}
            <img
              src={work.imageAfter}
              alt={`${work.title} - After`}
              referrerPolicy="no-referrer"
              onLoad={handleImageLoad}
              className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-102 transition-opacity duration-[1200ms] ease-in-out ${
                isShowingAfter ? "opacity-100" : "opacity-0"
              }`}
            />
          </>
        )}

        {/* Floating crossfading labels in top-left */}
        <div className="absolute top-2.5 left-2.5 z-10 pointer-events-none">
          {work.category === "moodboard" ? (
            <span className="bg-[#c8a96e]/95 text-black px-2 py-0.5 text-[8px] font-mono font-bold tracking-wider rounded-xs uppercase">
              MOODBOARD
            </span>
          ) : (
            <div className="relative h-5 min-w-[50px]">
              {/* BEFORE label */}
              <span 
                className={`absolute left-0 top-0 bg-black/85 backdrop-blur-sm px-2 py-0.5 border border-white/5 text-[8px] font-mono text-white/70 tracking-wider rounded-xs transition-opacity duration-[1200ms] ease-in-out ${
                  !isShowingAfter ? "opacity-100" : "opacity-0"
                }`}
              >
                {work.beforeLabel || "BEFORE"}
              </span>
              
              {/* AFTER label */}
              <span 
                className={`absolute left-0 top-0 bg-[#c8a96e]/95 text-black px-2 py-0.5 text-[8px] font-mono font-bold tracking-wider rounded-xs transition-opacity duration-[1200ms] ease-in-out ${
                  isShowingAfter ? "opacity-100" : "opacity-0"
                }`}
              >
                {work.afterLabel || "AFTER"}
              </span>
            </div>
          )}
        </div>

        {/* Engine tag in top-right */}
        <div className={`absolute top-2.5 ${isAdminMode ? "right-10" : "right-2.5"} z-10 pointer-events-none transition-all`}>
          <span className="bg-black/75 backdrop-blur-sm border border-[#c8a96e]/10 text-[#c8a96e] px-1.5 py-0.5 text-[8px] font-mono rounded-xs">
            {work.tool.split(" ")[0]}
          </span>
        </div>

        {/* Delete button in top-right corner */}
        {isAdminMode && (
          <button
            title="Delete Study Tab"
            onClick={(e) => {
              e.stopPropagation();
              setShowConfirmDelete(true);
            }}
            className="absolute top-2.5 right-2.5 z-20 p-1.5 bg-[#0e0c0c] hover:bg-red-950 border border-red-500/20 hover:border-red-500 text-[#888] hover:text-red-400 rounded-xs transition-all shadow-md cursor-pointer"
          >
            <Trash2 size={10} />
          </button>
        )}

        {/* Interactive Hover overlay */}
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="bg-black/95 border border-[#c8a96e]/30 px-3 py-1.5 rounded-sm flex items-center gap-1.5 text-[10px] font-mono text-[#c8a96e]">
            {isAdminMode ? <SlidersHorizontal size={11} className="animate-pulse" /> : <Eye size={11} />}
            <span>{isAdminMode ? "STUDIO EDIT" : "VIEW STUDY"}</span>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Overlay Panel */}
      {showConfirmDelete && (
        <div 
          onClick={(e) => e.stopPropagation()} 
          className="absolute inset-0 bg-[#120505]/95 z-30 flex flex-col justify-center items-center p-4 text-center border border-red-500/30 animate-fadeIn"
        >
          <div className="w-9 h-9 bg-red-950/40 border border-red-500/20 rounded-full flex items-center justify-center mb-2.5 text-red-500">
            <Trash2 size={15} />
          </div>
          <span className="text-[9px] font-mono text-red-400 uppercase tracking-widest mb-1 block">CONFIRM DELETE</span>
          <h5 className="font-sans text-[11px] text-white/90 font-light mb-4 max-w-[170px] leading-relaxed">
            Are you sure you want to delete this study tab?
          </h5>
          <div className="flex gap-2 w-full justify-center">
            <button
              onClick={() => {
                onDelete?.();
                setShowConfirmDelete(false);
              }}
              className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-[9px] font-mono rounded-xs transition-colors cursor-pointer uppercase font-semibold"
            >
              Delete
            </button>
            <button
              onClick={() => setShowConfirmDelete(false)}
              className="px-3 py-1.5 bg-[#111] hover:bg-[#181818] border border-[#222] text-[#888] hover:text-white text-[9px] font-mono rounded-xs transition-colors cursor-pointer uppercase"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Info bottom panel: Only student name and tools/engine used */}
      <div className="p-4 flex-grow flex flex-col justify-between border-t border-[#141414] text-left">
        <div>
          <span className="text-[8px] font-mono text-[#c8a96e] block uppercase tracking-[0.15em] mb-1">
            STUDENT NAME
          </span>
          <h4 className="font-sans text-[12px] text-[#e8e4dc] font-medium group-hover:text-[#c8a96e] transition-colors line-clamp-1">
            {studentName}
          </h4>
        </div>

        <div className="flex items-center justify-between border-t border-[#141414]/50 pt-3 mt-3">
          <div className="flex flex-col">
            <span className="text-[8px] font-mono text-[#555] uppercase tracking-wider mb-0.5">
              USED TOOLS
            </span>
            <span className="text-[10px] font-mono text-[#bbb] truncate max-w-[150px]">
              {work.tool}
            </span>
          </div>
          <span className="text-[8px] font-mono text-[#c8a96e]/60 group-hover:text-[#c8a96e] transition-colors shrink-0">
            {isAdminMode ? "EDIT →" : "INTERACT →"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function AIWorksView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeSubTab, setActiveSubTab] = useState<string>("");
  const [selectedWork, setSelectedWork] = useState<AIWorkItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lightboxSliderPos, setLightboxSliderPos] = useState(50);
  const [isAdminMode, setIsAdminMode] = useState<boolean>(false);
  const [lightboxAspect, setLightboxAspect] = useState<number | null>(null);
  const [activeMoodboardImgIdx, setActiveMoodboardImgIdx] = useState<number>(0);

  // Embedded project slider pos for active view
  const [embeddedSliderPos, setEmbeddedSliderPos] = useState(50);

  // Editable Student Name state with persistence
  const [studentName, setStudentName] = useState(() => {
    try {
      return localStorage.getItem("hager_nagy_student_name") || "Hager Nagy";
    } catch (e) {
      return "Hager Nagy";
    }
  });

  // Keep track of image loaded aspect ratio for lightbox
  useEffect(() => {
    if (selectedWork) {
      if (selectedWork.aspectRatio) {
        const match = selectedWork.aspectRatio.match(/aspect-\[(\d+)\/(\d+)\]/);
        if (match) {
          setLightboxAspect(parseInt(match[1]) / parseInt(match[2]));
          return;
        }
      }
      setLightboxAspect(null);
    }
  }, [selectedWork]);

  // Reset lightbox confirmation and moodboard image index when selectedWork changes
  useEffect(() => {
    setIsConfirmingDelete(false);
    setActiveMoodboardImgIdx(0);
  }, [selectedWork]);

  const handleLightboxImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.naturalWidth && img.naturalHeight) {
      setLightboxAspect(img.naturalWidth / img.naturalHeight);
    }
  };

  // Authenticated state for Google Drive
  const [user, setUser] = useState<any>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const isAuthorizedAdmin = useMemo(() => {
    return !!(user && user.email === "hagernagy2626@gmail.com");
  }, [user]);

  const showAdminInterface = useMemo(() => {
    return isAdminMode && isAuthorizedAdmin;
  }, [isAdminMode, isAuthorizedAdmin]);

  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  // Stateful works list with persistence (preserves defaults and custom additions/deletions)
  const [works, setWorks] = useState<AIWorkItem[]>(() => {
    try {
      const saved = localStorage.getItem("hager_nagy_ai_works");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn("localStorage is not accessible or failed to parse:", e);
    }
    return AI_WORKS_DATA;
  });

  const handleAddNewWork = (category: string) => {
    const newId = `custom-w-${Date.now()}`;
    const newWork: AIWorkItem = {
      id: newId,
      title: "New AI Study",
      category: category,
      tool: "Midjourney v6",
      imageBefore: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
      imageAfter: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200",
      style: "Modern Architecture",
      prompt: "Add your generative prompt here...",
      description: "Edit description details...",
      beforeLabel: "BEFORE",
      afterLabel: "AFTER",
      moodboardImages: category === "moodboard" ? [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200"
      ] : undefined
    };

    setWorks((prev) => {
      const updated = [newWork, ...prev];
      try {
        localStorage.setItem("hager_nagy_ai_works", JSON.stringify(updated));
      } catch (err) {
        console.warn("Failed to write to localStorage:", err);
      }
      return updated;
    });

    // Automatically open the lightbox for editing the newly created item
    setSelectedWork(newWork);
    setLightboxSliderPos(50);
  };

  const handleUpdateMoodboardImages = (workId: string, images: string[]) => {
    setWorks((prev) => {
      const updated = prev.map((w) => {
        if (w.id === workId) {
          return { ...w, moodboardImages: images };
        }
        return w;
      });
      try {
        localStorage.setItem("hager_nagy_ai_works", JSON.stringify(updated));
      } catch (err) {
        console.warn("Failed to write to localStorage:", err);
      }
      return updated;
    });
  };

  const handleDeleteWork = (workId: string) => {
    setWorks((prev) => {
      const updated = prev.filter((w) => w.id !== workId);
      try {
        localStorage.setItem("hager_nagy_ai_works", JSON.stringify(updated));
      } catch (err) {
        console.warn("Failed to write to localStorage:", err);
      }
      return updated;
    });

    // Close the lightbox if the deleted work was open
    if (selectedWork?.id === workId) {
      setSelectedWork(null);
    }
  };

  // Handle inline updates of any field for a project
  const handleUpdateField = (workId: string, field: "title" | "tool" | "description" | "prompt" | "beforeLabel" | "afterLabel" | "imageBefore" | "imageAfter", value: string) => {
    setWorks((prev) => {
      const updated = prev.map((w) => {
        if (w.id === workId) {
          return { ...w, [field]: value };
        }
        return w;
      });
      try {
        localStorage.setItem("hager_nagy_ai_works", JSON.stringify(updated));
      } catch (err) {
        console.warn("Failed to write to localStorage:", err);
      }
      return updated;
    });
  };

  // Get active workspace projects (filtered by selected category)
  const categoryProjects = useMemo(() => {
    if (activeCategory === "all") return works;
    return works.filter((w) => w.category === activeCategory);
  }, [works, activeCategory]);

  // Handle auto-selection of first project when category shifts
  useEffect(() => {
    if (activeCategory !== "all") {
      const projs = works.filter((w) => w.category === activeCategory);
      if (projs.length > 0) {
        setActiveSubTab(projs[0].id);
      }
    } else {
      setActiveSubTab("");
    }
  }, [activeCategory, works]);

  // Active project item
  const activeProject = useMemo(() => {
    if (!activeSubTab) return null;
    return works.find((w) => w.id === activeSubTab) || null;
  }, [activeSubTab, works]);

  // Set up Firebase Auth listener
  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, token) => {
        setUser(currentUser);
        setAccessToken(token);
      },
      () => {
        setUser(null);
        setAccessToken(null);
      }
    );
    return () => {
      if (typeof unsubscribe === "function") unsubscribe();
    };
  }, []);

  const handleCopyPrompt = (id: string, text: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleUploadFromDrive = async (workId: string, type: "before" | "after", e: React.MouseEvent) => {
    e.stopPropagation();
    let token = accessToken;
    if (!token) {
      try {
        const res = await googleSignIn();
        if (res) {
          setUser(res.user);
          setAccessToken(res.accessToken);
          token = res.accessToken;
        }
      } catch (err) {
        console.error("Sign in failed:", err);
        alert("Failed to connect to Google Drive. Please try again.");
        return;
      }
    }

    if (token) {
      try {
        launchImagePicker(token, (url) => {
          handleUpdateField(workId, type === "before" ? "imageBefore" : "imageAfter", url);
        }, () => {
          console.log("Picker cancelled");
        });
      } catch (err) {
        console.error("Launch picker failed:", err);
      }
    }
  };

  const handleUploadFromDevice = (workId: string, type: "before" | "after", file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Url = event.target?.result as string;
      if (base64Url) {
        handleUpdateField(workId, type === "before" ? "imageBefore" : "imageAfter", base64Url);
      }
    };
    reader.readAsDataURL(file);
  };

  // Globally search Categories that match our search term
  const searchedCategories = useMemo(() => {
    if (!searchQuery.trim()) return CATEGORIES;
    const query = searchQuery.toLowerCase();
    
    // Find category IDs that have at least one matching project
    const matchingCatIds = new Set<string>();
    works.forEach((w) => {
      const matchesTitle = w.title.toLowerCase().includes(query);
      const matchesPrompt = w.prompt.toLowerCase().includes(query);
      const matchesStyle = w.style.toLowerCase().includes(query);
      if (matchesTitle || matchesPrompt || matchesStyle) {
        matchingCatIds.add(w.category);
      }
    });

    return CATEGORIES.filter((cat) => matchingCatIds.has(cat.id) || cat.name.toLowerCase().includes(query));
  }, [works, searchQuery]);

  return (
    <div className="w-full bg-[#0a0a0a] min-h-screen pt-32 pb-24 px-6 md:px-12" id="ai-works-view">
      {/* Page Header */}
      <div className="max-w-4xl mb-10 animate-fadeIn animate-duration-500" id="ai-works-header">
        <span className="px-3 py-1 border border-[#c8a96e]/30 text-[#c8a96e] text-[10px] font-mono uppercase tracking-[0.2em] rounded-full mb-4 inline-block">
          Generative Architecture Portfolio
        </span>
        <h1 className="font-display text-4xl md:text-5xl text-[#e8e4dc] font-normal mb-4">
          AI Generated Works
        </h1>
        <p className="text-[14px] text-[#888] font-light leading-relaxed max-w-xl">
          Curated collection of generative design studies utilizing modern AI platforms to construct rapid, photorealistic architectural concepts, material blueprints, and volumetric structures.
        </p>
      </div>

      {/* Workspace Switcher */}
      <div className="max-w-7xl mx-auto border-b border-[#161616] pb-6 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 flex-wrap animate-fadeIn">
        <div className="text-left">
          <span className="text-[9px] font-mono text-[#555] block uppercase tracking-wider">WORKSPACE VIEW</span>
          <span className="text-xs text-[#999] font-light">
            {isAdminMode ? "Manage and edit categories & projects" : "Original interface shown to public"}
          </span>
        </div>
        <div className="flex bg-[#0a0a0a] border border-[#1f1f1f] p-1 rounded-sm">
          <button
            onClick={() => setIsAdminMode(false)}
            className={`px-4 py-2 text-[11px] font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer rounded-sm ${
              !isAdminMode
                ? "bg-[#c8a96e] text-black font-semibold"
                : "text-[#666] hover:text-[#bbb]"
            }`}
          >
            PUBLIC VIEW
          </button>
          <button
            onClick={() => setIsAdminMode(true)}
            className={`px-4 py-2 text-[11px] font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer rounded-sm flex items-center gap-1.5 ${
              isAdminMode
                ? "bg-[#161616] border border-[#c8a96e]/20 text-[#c8a96e] font-semibold"
                : "text-[#666] hover:text-[#bbb]"
            }`}
          >
            <SlidersHorizontal size={11} />
            STUDIO UPLOADER
          </button>
        </div>
      </div>

      {isAdminMode && !isAuthorizedAdmin ? (
        /* SECURITY BARRIER: AUTHORIZATION REQUIRED OR ACCESS DENIED */
        <div className="max-w-xl mx-auto my-12 p-8 md:p-10 bg-[#0d0d0d] border border-[#c8a96e]/30 shadow-[0_0_50px_rgba(200,169,110,0.03)] rounded-sm text-center animate-fadeIn" id="studio-auth-barrier">
          {!user ? (
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-[#c8a96e]/10 border border-[#c8a96e]/20 rounded-full flex items-center justify-center mb-6 text-[#c8a96e]">
                <Lock size={26} className="animate-pulse" />
              </div>
              <span className="text-[10px] font-mono text-[#c8a96e] uppercase tracking-[0.2em] mb-2 block">STUDIO SECURITY PORTAL</span>
              <h3 className="text-xl text-white font-sans font-light mb-4">Authentication Required</h3>
              <p className="text-xs text-[#888] font-light leading-relaxed mb-8 max-w-sm">
                Access to the Studio Uploader workspace is strictly restricted. Please authenticate using the designated administrator Google Account to customize student details and upload new models.
              </p>
              <button
                onClick={async () => {
                  try {
                    const res = await googleSignIn();
                    if (res) {
                      setUser(res.user);
                      setAccessToken(res.accessToken);
                    }
                  } catch (err) {
                    console.error("Sign in failed:", err);
                  }
                }}
                className="w-full sm:w-auto px-6 py-3 bg-[#c8a96e] hover:bg-[#b0925c] text-black text-xs font-mono font-semibold uppercase tracking-wider rounded-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#c8a96e]/10"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
                </svg>
                <span>AUTHENTICATE WITH GOOGLE</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-red-950/20 border border-red-500/20 rounded-full flex items-center justify-center mb-6 text-red-500">
                <ShieldAlert size={26} />
              </div>
              <span className="text-[10px] font-mono text-red-500 uppercase tracking-[0.2em] mb-2 block">ACCESS DENIED</span>
              <h3 className="text-xl text-white font-sans font-light mb-4">Unauthorized Account</h3>
              <p className="text-xs text-[#888] font-light leading-relaxed mb-6 max-w-sm font-sans">
                The authenticated Google Account (<span className="text-[#e8e4dc] font-mono font-medium">{user.email}</span>) is not authorized to view or edit the Studio workspace.
              </p>
              <div className="bg-black/50 p-4 border border-[#1a1a1a] rounded-sm mb-8 text-left w-full">
                <span className="text-[9px] font-mono text-[#555] uppercase tracking-wider block mb-1">AUTHORIZED ADMIN EMAIL</span>
                <span className="text-xs font-mono text-[#c8a96e]">hagernagy2626@gmail.com</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
                <button
                  onClick={async () => {
                    await logout();
                    setUser(null);
                    setAccessToken(null);
                    try {
                      const res = await googleSignIn();
                      if (res) {
                        setUser(res.user);
                        setAccessToken(res.accessToken);
                      }
                    } catch (err) {
                      console.error("Sign in failed:", err);
                    }
                  }}
                  className="px-5 py-2.5 bg-[#111] hover:bg-[#181818] border border-[#222] text-[#c8a96e] hover:text-white text-xs font-mono rounded-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>SWITCH ACCOUNT</span>
                </button>
                <button
                  onClick={() => setIsAdminMode(false)}
                  className="px-5 py-2.5 bg-[#161616] hover:bg-[#222] text-[#888] hover:text-white text-xs font-mono rounded-sm transition-all cursor-pointer"
                >
                  RETURN TO PUBLIC VIEW
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <>
          {/* Studio Mode Guide Banner */}
          {isAdminMode && isAuthorizedAdmin && (
            <div className="max-w-7xl mx-auto mb-8 p-5 bg-[#12120e] border border-[#c8a96e]/20 rounded-sm animate-fadeIn flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
              <div className="flex-grow text-left">
                <span className="text-[10px] font-mono text-[#c8a96e] block uppercase tracking-[0.15em] mb-1">STUDIO CONTROLS</span>
                <p className="text-[13px] text-[#aaa] font-light leading-relaxed mb-4">
                  Welcome to Studio Mode! Here you can customize the student name, modify the AI tool names, prompts, descriptions, and labels for any project, and upload before/after images directly from your device or Google Drive.
                </p>
                
                {/* Student Name Editor Field */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-black/40 p-3 border border-[#1a1a1a] rounded-sm max-w-md">
                  <span className="text-[10px] font-mono text-[#666] uppercase tracking-wider flex-shrink-0">STUDENT NAME:</span>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => {
                      const val = e.target.value;
                      setStudentName(val);
                      try {
                        localStorage.setItem("hager_nagy_student_name", val);
                      } catch (err) {
                        console.warn(err);
                      }
                    }}
                    className="flex-grow bg-[#0c0c0c] border border-[#222] focus:border-[#c8a96e] text-xs px-2.5 py-1.5 text-white focus:outline-none rounded-sm font-sans"
                    placeholder="Edit Student Name"
                  />
                </div>
              </div>
              <div className="flex-shrink-0 flex items-center gap-2 px-3 py-1.5 bg-[#c8a96e]/10 border border-[#c8a96e]/30 text-[#c8a96e] text-xs font-mono rounded-sm">
                <span>STUDIO ACTIVE</span>
                <div className="w-1.5 h-1.5 bg-[#c8a96e] rounded-full animate-pulse" />
              </div>
            </div>
          )}

          {/* Main Container */}
          <div className="max-w-7xl mx-auto">
        
        {/* VIEW 1: CATEGORIES GRID */}
        {activeCategory === "all" ? (
          <div className="animate-fadeIn">
            {/* Control bar: Search and Google Drive status */}
            <div className="border border-[#111] bg-[#0d0d0d]/80 backdrop-blur-sm p-5 mb-8 flex flex-col md:flex-row justify-between items-center gap-4 rounded-sm">
              <div className="text-left w-full md:w-auto">
                <span className="text-[10px] font-mono text-[#c8a96e] block uppercase tracking-wider mb-0.5">CATEGORIES PORTFOLIO</span>
                <span className="text-xs text-[#555] font-mono">SELECT A METHODOLOGY TO LAUNCH SLIDER WORKSPACE</span>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full md:w-auto justify-end">
                {/* Connected Drive Status inside control bar */}
                {isAdminMode && (
                  <div className="flex items-center" id="drive-auth-status">
                    {user ? (
                      <div className="flex items-center gap-3 bg-[#111] border border-[#222] px-3.5 py-1.5 rounded-sm">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-mono text-[#888]">{user.displayName || user.email}</span>
                        <button 
                          onClick={async () => {
                            await logout();
                            setUser(null);
                            setAccessToken(null);
                          }} 
                          className="text-[#c8a96e] hover:text-white transition-colors text-[8px] font-mono px-2 py-0.5 bg-[#161616] border border-[#222] rounded-sm"
                        >
                          DISCONNECT
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={async () => {
                          try {
                            const res = await googleSignIn();
                            if (res) {
                              setUser(res.user);
                              setAccessToken(res.accessToken);
                            }
                          } catch (err) {
                            console.error("Manual sign in failed:", err);
                          }
                        }}
                        className="flex items-center gap-2 px-3 py-1.5 bg-[#111] hover:bg-[#1a1a1a] border border-[#222] hover:border-[#c8a96e]/30 text-[10px] font-mono text-[#c8a96e] cursor-pointer transition-colors rounded-sm"
                      >
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M19.35 15.4H4.65L2 19.8H16.7L19.35 15.4Z" fill="#1A73E8" />
                          <path d="M7.35 15.4L14.7 2.6H19.35L12 15.4H7.35Z" fill="#34A853" />
                          <path d="M4.65 15.4L2 19.8L9.3 7.1L12 2.6H7.35L4.65 15.4Z" fill="#FBBC05" />
                        </svg>
                        <span>DRIVE</span>
                      </button>
                    )}
                  </div>
                )}

                {/* Global Search */}
                <div className="relative w-full sm:w-60">
                  <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#444]" />
                  <input
                    type="text"
                    placeholder="Search all categories..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#070707] border border-[#1b1b1b] text-xs py-2 pl-9 pr-3 text-[#e8e4dc] focus:outline-none focus:border-[#c8a96e] placeholder-[#444] rounded-sm font-mono"
                  />
                </div>
              </div>
            </div>

            {/* 12 Category Squares Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" id="ai-works-grid">
              {searchedCategories.map((cat) => {
                const catProjects = works.filter((w) => w.category === cat.id);
                return (
                  <CategoryCard
                    key={cat.id}
                    id={cat.id}
                    name={cat.name}
                    projects={catProjects}
                    onSelect={setActiveCategory}
                  />
                );
              })}
            </div>
          </div>
        ) : (
          /* VIEW 2: CATEGORY SPECIFIC WORKSPACE (LIVE PROJECTS GRID) */
          <div className="animate-fadeIn text-left">
            {/* Back to main list button */}
            <button
              onClick={() => setActiveCategory("all")}
              className="flex items-center gap-2 mb-6 px-4 py-2 bg-[#0d0d0d] hover:bg-[#121212] border border-[#1a1a1a] hover:border-[#c8a96e]/30 text-xs font-mono text-[#888] hover:text-[#c8a96e] transition-all cursor-pointer rounded-sm self-start"
            >
              <ArrowLeft size={13} />
              <span>← BACK TO ALL CATEGORIES</span>
            </button>

            {/* Active Category Title Header */}
            <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono text-[#c8a96e] block uppercase tracking-[0.2em] mb-1">SELECTED METHODOLOGY</span>
                <h2 className="text-2xl md:text-3xl text-white font-sans font-normal">
                  {CATEGORIES.find((c) => c.id === activeCategory)?.name || activeCategory}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {showAdminInterface && (
                  <button
                    onClick={() => handleAddNewWork(activeCategory)}
                    className="px-4 py-2 bg-[#c8a96e] hover:bg-[#b0925c] text-black text-[11px] font-mono font-bold tracking-wider rounded-sm transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <Plus size={12} className="stroke-[3]" />
                    <span>ADD STUDY TAB</span>
                  </button>
                )}
                <span className="text-[10px] font-mono text-[#555] uppercase tracking-wider bg-[#090909] border border-[#111] px-3 py-1.5 rounded-sm">
                  {categoryProjects.length} STUDY FILES LOADED
                </span>
              </div>
            </div>

            {/* Responsive Live Project Grid */}
            {categoryProjects.length === 0 && !showAdminInterface ? (
              <div className="text-center py-16 text-[#444] font-mono text-xs border border-dashed border-[#222] rounded-sm">
                NO PROJECTS DEFINED FOR THIS CATEGORY YET
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12 animate-fadeIn" id="category-projects-grid">
                {categoryProjects.map((proj) => (
                  <ProjectGridCard
                    key={proj.id}
                    work={proj}
                    onClick={() => {
                      setSelectedWork(proj);
                      setLightboxSliderPos(50);
                    }}
                    isAdminMode={showAdminInterface}
                    studentName={studentName}
                    onDelete={() => handleDeleteWork(proj.id)}
                  />
                ))}

                {/* Add New Study Tab Dashed Card */}
                {showAdminInterface && (
                  <div 
                    onClick={() => handleAddNewWork(activeCategory)}
                    className="group relative bg-[#090907] border border-dashed border-[#c8a96e]/20 hover:border-[#c8a96e]/60 cursor-pointer overflow-hidden transition-all duration-300 flex flex-col justify-center items-center p-6 rounded-sm text-center min-h-[220px] shadow-sm animate-fadeIn"
                  >
                    <div className="w-10 h-10 bg-[#c8a96e]/5 border border-[#c8a96e]/15 rounded-full flex items-center justify-center mb-3 text-[#c8a96e] group-hover:scale-105 transition-transform duration-300">
                      <Plus size={16} />
                    </div>
                    <span className="text-[9px] font-mono text-[#c8a96e]/70 uppercase tracking-[0.15em] mb-1">STUDIO UPLOADER</span>
                    <h4 className="font-sans text-xs text-[#e8e4dc] font-medium group-hover:text-white transition-colors">
                      + Add New Study Tab
                    </h4>
                    <p className="text-[10px] font-mono text-[#555] max-w-[170px] mt-1.5 leading-relaxed">
                      Create and customize a brand new card in this category.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </>)}

      {/* Lightbox Details Modal */}
      {selectedWork && (() => {
        const isPortrait = lightboxAspect !== null && lightboxAspect < 1;
        const workToUse = works.find((w) => w.id === selectedWork.id) || selectedWork;
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050505]/95 backdrop-blur-md animate-fadeIn"
            id="ai-works-lightbox"
            onClick={() => setSelectedWork(null)}
          >
            <div
              className={`bg-[#0c0c0c] border border-[#222] ${
                showAdminInterface ? "max-w-5xl" : isPortrait ? "max-w-sm" : "max-w-3xl"
              } w-full relative overflow-hidden flex flex-col`}
              id="ai-works-lightbox-content"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedWork(null)}
                className="absolute top-4 right-4 p-2.5 bg-[#0a0a0a]/80 border border-[#222] text-[#888] hover:text-white hover:border-[#c8a96e]/30 transition-all cursor-pointer z-50 rounded-sm"
                id="lightbox-close-btn"
              >
                <X size={16} />
              </button>

              <div className={`grid grid-cols-1 ${showAdminInterface ? "md:grid-cols-12" : ""} w-full`}>
                {/* Left Side: Slider comparison */}
                <div className={`${showAdminInterface ? "md:col-span-7 border-b md:border-b-0 md:border-r border-[#1a1a1a]" : "w-full"}`}>
                  {workToUse.category === "moodboard" ? (
                    <div 
                      className="relative w-full bg-[#070707] overflow-hidden select-none flex flex-col justify-between"
                      style={{ minHeight: "410px" }}
                    >
                      {/* Large Active Image display */}
                      <div className="relative w-full flex-grow flex items-center justify-center bg-[#050505] p-2 min-h-[350px]">
                        {(() => {
                          const mImages = workToUse.moodboardImages && workToUse.moodboardImages.length > 0 ? workToUse.moodboardImages : [workToUse.imageBefore, workToUse.imageAfter];
                          const activeImgSrc = mImages[activeMoodboardImgIdx] || mImages[0] || "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200";
                          return (
                            <img
                              src={activeImgSrc}
                              alt={`${workToUse.title} - Active`}
                              referrerPolicy="no-referrer"
                              className="max-h-[350px] w-full object-contain rounded-xs transition-all duration-300"
                            />
                          );
                        })()}
                        <div className="absolute top-4 left-4 bg-black/85 backdrop-blur-sm border border-white/5 text-[8.5px] font-mono text-white/70 tracking-wider px-2 py-1 rounded-xs uppercase">
                          IMAGE {activeMoodboardImgIdx + 1} OF {(() => {
                            const mImages = workToUse.moodboardImages && workToUse.moodboardImages.length > 0 ? workToUse.moodboardImages : [workToUse.imageBefore, workToUse.imageAfter];
                            return mImages.length;
                          })()}
                        </div>
                      </div>

                      {/* Horizontal Thumbnails list */}
                      <div className="p-3 bg-[#0a0a0a] border-t border-[#161616] flex items-center justify-center gap-2 flex-wrap max-h-[80px] overflow-y-auto">
                        {(workToUse.moodboardImages && workToUse.moodboardImages.length > 0 ? workToUse.moodboardImages : [workToUse.imageBefore, workToUse.imageAfter]).map((img, idx) => (
                          <button
                            key={idx}
                            onClick={() => setActiveMoodboardImgIdx(idx)}
                            className={`w-14 h-11 border transition-all overflow-hidden relative cursor-pointer ${
                              activeMoodboardImgIdx === idx 
                                ? "border-[#c8a96e] scale-105 shadow-md" 
                                : "border-[#222] hover:border-[#444] hover:scale-102"
                            }`}
                          >
                            <img
                              src={img}
                              alt={`Thumbnail ${idx + 1}`}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    /* Image side with interactive before/after slider */
                    <div 
                      className="relative w-full bg-[#070707] overflow-hidden select-none group"
                      style={{ aspectRatio: lightboxAspect ? `${lightboxAspect}` : "1.5" }}
                    >
                      {/* Before Image */}
                      <img
                        src={workToUse.imageBefore}
                        alt={`${workToUse.title} - Before`}
                        referrerPolicy="no-referrer"
                        onLoad={handleLightboxImageLoad}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      
                      {/* After Image with clip path */}
                      <img
                        src={workToUse.imageAfter}
                        alt={`${workToUse.title} - After`}
                        referrerPolicy="no-referrer"
                        onLoad={handleLightboxImageLoad}
                        className="absolute inset-0 w-full h-full object-cover"
                        style={{ clipPath: `inset(0 ${100 - lightboxSliderPos}% 0 0)` }}
                      />

                      {/* Vertical handle line */}
                      <div 
                        className="absolute top-0 bottom-0 w-[2px] bg-white z-20 pointer-events-none"
                        style={{ left: `${lightboxSliderPos}%` }}
                      />

                      {/* Slider thumb handle circle */}
                      <div 
                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-[#0a0a0a] flex items-center justify-center cursor-ew-resize shadow-[0_0_20px_rgba(0,0,0,0.5)] border border-gray-300 z-30 pointer-events-none"
                        style={{ left: `${lightboxSliderPos}%` }}
                      >
                        <span className="text-sm font-bold font-sans tracking-tight">↔</span>
                      </div>

                      {/* Transparent Range Input Overlay for control */}
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={lightboxSliderPos}
                        onChange={(e) => setLightboxSliderPos(Number(e.target.value))}
                        className="absolute inset-0 opacity-0 cursor-ew-resize z-40 w-full h-full"
                      />

                      {/* Before / After labels */}
                      <div 
                        className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm border border-white/10 text-white text-[10px] font-mono px-2 py-1 select-none z-10 pointer-events-none transition-opacity duration-300"
                        style={{ opacity: lightboxSliderPos > 40 ? 0 : 1 }}
                      >
                        {getBeforeLabel(workToUse)}
                      </div>
                      <div 
                        className="absolute top-4 right-16 bg-[#c8a96e]/80 backdrop-blur-sm border border-[#c8a96e]/30 text-black text-[10px] font-mono px-2 py-1 select-none z-10 pointer-events-none transition-opacity duration-300"
                        style={{ opacity: lightboxSliderPos < 60 ? 0 : 1 }}
                      >
                        {getAfterLabel(workToUse)}
                      </div>
                    </div>
                  )}

                  {/* System Prompt Copy box under image when NOT in admin mode */}
                  {!showAdminInterface && (
                    <div className="p-4 bg-[#090909] border-t border-[#151515] text-left">
                      <span className="text-[8px] font-mono text-[#555] block uppercase tracking-wider mb-1">GENERATIVE PROMPT:</span>
                      <p className="text-[11px] font-mono text-[#888] bg-black/50 p-2.5 border border-[#1a1a1a] select-all truncate rounded-sm mb-2 leading-relaxed">
                        {workToUse.prompt}
                      </p>
                      <div className="flex justify-end">
                        <button
                          onClick={(e) => handleCopyPrompt(workToUse.id, workToUse.prompt, e)}
                          className="px-2.5 py-1.5 bg-[#111] hover:bg-[#181818] border border-[#222] text-[9px] font-mono text-[#888] hover:text-[#c8a96e] rounded-sm transition-all flex items-center gap-1 cursor-pointer"
                        >
                          {copiedId === workToUse.id ? (
                            <>
                              <Check size={10} className="text-[#c8a96e]" />
                              <span>COPIED!</span>
                            </>
                          ) : (
                            <>
                              <Copy size={10} />
                              <span>COPY PROMPT</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Side: Studio Editor panel (Only visible in Admin Mode) */}
                {showAdminInterface && (
                  <div className="md:col-span-5 p-5 bg-[#0e0e0b] flex flex-col gap-4 text-left md:max-h-[480px] overflow-y-auto border-t md:border-t-0 border-[#1a1a1a] scrollbar-thin">
                    <div className="flex items-center gap-2 border-b border-[#222] pb-2">
                      <Sparkles size={12} className="text-[#c8a96e]" />
                      <span className="text-[10px] font-mono text-[#c8a96e] uppercase tracking-wider font-bold">STUDIO LIVE EDITOR</span>
                    </div>

                    {/* Image uploads */}
                    {workToUse.category === "moodboard" ? (
                      <div className="flex flex-col gap-3">
                        <span className="text-[10px] font-mono text-[#c8a96e] uppercase tracking-wider font-bold">MANAGE MOODBOARD IMAGES ({(workToUse.moodboardImages || []).length}):</span>
                        
                        {/* Scrollable grid of current images */}
                        <div className="grid grid-cols-2 gap-2 max-h-[140px] overflow-y-auto p-1.5 bg-black/40 border border-[#1a1a1a] rounded-sm">
                          {(workToUse.moodboardImages && workToUse.moodboardImages.length > 0 ? workToUse.moodboardImages : [workToUse.imageBefore, workToUse.imageAfter]).map((img, idx) => (
                            <div key={idx} className="relative group/thumb w-full h-16 border border-[#222] overflow-hidden bg-[#0a0a0a] rounded-xs">
                              <img
                                src={img}
                                alt={`Manage Image ${idx + 1}`}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                              <button
                                onClick={() => {
                                  const currentImages = workToUse.moodboardImages && workToUse.moodboardImages.length > 0 ? workToUse.moodboardImages : [workToUse.imageBefore, workToUse.imageAfter];
                                  const newImages = currentImages.filter((_, i) => i !== idx);
                                  if (activeMoodboardImgIdx >= newImages.length) {
                                    setActiveMoodboardImgIdx(Math.max(0, newImages.length - 1));
                                  }
                                  handleUpdateMoodboardImages(workToUse.id, newImages);
                                }}
                                className="absolute inset-0 bg-red-950/90 flex items-center justify-center opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-200 text-red-200 text-[10px] font-mono uppercase font-semibold cursor-pointer"
                                title="Delete this image"
                              >
                                <Trash2 size={12} className="mr-1" />
                                <span>DELETE</span>
                              </button>
                            </div>
                          ))}
                          {(!workToUse.moodboardImages || workToUse.moodboardImages.length === 0) && (
                            <div className="col-span-2 text-center py-4 text-[10px] font-mono text-[#444] italic">
                              No custom images. Add some below!
                            </div>
                          )}
                        </div>

                        {/* Upload Controls */}
                        <div className="bg-[#111] p-2.5 border border-[#1a1a1a] rounded-sm">
                          <span className="text-[9px] font-mono text-[#555] font-bold uppercase block mb-2">ADD IMAGE TO THIS TAB:</span>
                          <div className="grid grid-cols-2 gap-2">
                            {/* Device */}
                            <label className="flex items-center justify-center gap-1.5 py-2 px-1 bg-[#161616] hover:bg-[#202020] border border-[#2d2d2d] hover:border-[#c8a96e]/30 text-[10px] font-mono text-[#888] hover:text-[#c8a96e] transition-all cursor-pointer rounded-sm">
                              <Upload size={12} className="text-[#c8a96e]" />
                              <span>UPLOAD FILE</span>
                              <input 
                                type="file" 
                                accept="image/*" 
                                className="hidden" 
                                onChange={(e) => {
                                  if (e.target.files?.[0]) {
                                    const reader = new FileReader();
                                    reader.onload = (event) => {
                                      const base64Url = event.target?.result as string;
                                      if (base64Url) {
                                        const currentImages = workToUse.moodboardImages && workToUse.moodboardImages.length > 0 ? workToUse.moodboardImages : [workToUse.imageBefore, workToUse.imageAfter];
                                        const newImages = [...currentImages, base64Url];
                                        handleUpdateMoodboardImages(workToUse.id, newImages);
                                        setActiveMoodboardImgIdx(newImages.length - 1);
                                      }
                                    };
                                    reader.readAsDataURL(e.target.files[0]);
                                  }
                                }}
                              />
                            </label>

                            {/* Drive */}
                            <button
                              onClick={async (e) => {
                                e.stopPropagation();
                                let token = accessToken;
                                if (!token) {
                                  try {
                                    const res = await googleSignIn();
                                    if (res) {
                                      setUser(res.user);
                                      setAccessToken(res.accessToken);
                                      token = res.accessToken;
                                    }
                                  } catch (err) {
                                    console.error("Sign in failed:", err);
                                    alert("Failed to connect to Google Drive.");
                                    return;
                                  }
                                }
                                if (token) {
                                  launchImagePicker(token, (url) => {
                                    const currentImages = workToUse.moodboardImages && workToUse.moodboardImages.length > 0 ? workToUse.moodboardImages : [workToUse.imageBefore, workToUse.imageAfter];
                                    const newImages = [...currentImages, url];
                                    handleUpdateMoodboardImages(workToUse.id, newImages);
                                    setActiveMoodboardImgIdx(newImages.length - 1);
                                  }, () => {
                                    console.log("Picker cancelled");
                                  });
                                }
                              }}
                              className="flex items-center justify-center gap-1.5 py-2 px-1 bg-[#161616] hover:bg-[#202020] border border-[#2d2d2d] hover:border-[#c8a96e]/30 text-[10px] font-mono text-[#888] hover:text-[#c8a96e] transition-all cursor-pointer rounded-sm"
                            >
                              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M19.35 15.4H4.65L2 19.8H16.7L19.35 15.4Z" fill="#1A73E8" />
                                <path d="M7.35 15.4L14.7 2.6H19.35L12 15.4H7.35Z" fill="#34A853" />
                                <path d="M4.65 15.4L2 19.8L9.3 7.1L12 2.6H7.35L4.65 15.4Z" fill="#FBBC05" />
                              </svg>
                              <span>FROM DRIVE</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1">
                          <span className="text-[9px] font-mono text-[#555] font-semibold uppercase">BEFORE IMAGE:</span>
                          
                          {/* Device upload */}
                          <label className="flex items-center justify-center gap-1 py-1.5 px-2 bg-[#111] hover:bg-[#181818] border border-[#222] hover:border-[#c8a96e]/30 text-[10px] font-mono text-[#888] hover:text-[#c8a96e] transition-all cursor-pointer rounded-sm">
                            <Upload size={11} className="text-[#c8a96e]" />
                            <span>DEVICE</span>
                            <input 
                              type="file" 
                              accept="image/*" 
                              className="hidden" 
                              onChange={(e) => {
                                if (e.target.files?.[0]) {
                                  handleUploadFromDevice(workToUse.id, "before", e.target.files[0]);
                                }
                              }}
                            />
                          </label>

                          {/* Drive upload */}
                          <button
                            onClick={(e) => handleUploadFromDrive(workToUse.id, "before", e)}
                            className="flex items-center justify-center gap-1.5 py-1.5 px-2 bg-[#111] hover:bg-[#181818] border border-[#222] hover:border-[#c8a96e]/30 text-[10px] font-mono text-[#888] hover:text-[#c8a96e] transition-all cursor-pointer rounded-sm"
                          >
                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M19.35 15.4H4.65L2 19.8H16.7L19.35 15.4Z" fill="#1A73E8" />
                              <path d="M7.35 15.4L14.7 2.6H19.35L12 15.4H7.35Z" fill="#34A853" />
                              <path d="M4.65 15.4L2 19.8L9.3 7.1L12 2.6H7.35L4.65 15.4Z" fill="#FBBC05" />
                            </svg>
                            <span>DRIVE</span>
                          </button>
                        </div>

                        <div className="flex flex-col gap-1">
                          <span className="text-[9px] font-mono text-[#555] font-semibold uppercase">AFTER IMAGE:</span>
                          
                          {/* Device upload */}
                          <label className="flex items-center justify-center gap-1 py-1.5 px-2 bg-[#111] hover:bg-[#181818] border border-[#222] hover:border-[#c8a96e]/30 text-[10px] font-mono text-[#888] hover:text-[#c8a96e] transition-all cursor-pointer rounded-sm">
                            <Upload size={11} className="text-[#c8a96e]" />
                            <span>DEVICE</span>
                            <input 
                              type="file" 
                              accept="image/*" 
                              className="hidden" 
                              onChange={(e) => {
                                if (e.target.files?.[0]) {
                                  handleUploadFromDevice(workToUse.id, "after", e.target.files[0]);
                                }
                              }}
                            />
                          </label>

                          {/* Drive upload */}
                          <button
                            onClick={(e) => handleUploadFromDrive(workToUse.id, "after", e)}
                            className="flex items-center justify-center gap-1.5 py-1.5 px-2 bg-[#111] hover:bg-[#181818] border border-[#222] hover:border-[#c8a96e]/30 text-[10px] font-mono text-[#888] hover:text-[#c8a96e] transition-all cursor-pointer rounded-sm"
                          >
                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M19.35 15.4H4.65L2 19.8H16.7L19.35 15.4Z" fill="#1A73E8" />
                              <path d="M7.35 15.4L14.7 2.6H19.35L12 15.4H7.35Z" fill="#34A853" />
                              <path d="M4.65 15.4L2 19.8L9.3 7.1L12 2.6H7.35L4.65 15.4Z" fill="#FBBC05" />
                            </svg>
                            <span>DRIVE</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Edit Project Title */}
                    <div className="flex flex-col gap-1">
                      <span className="text-[9px] font-mono text-[#555] uppercase tracking-wider font-bold">PROJECT TITLE:</span>
                      <input
                        type="text"
                        value={workToUse.title}
                        onChange={(e) => handleUpdateField(workToUse.id, "title", e.target.value)}
                        className="w-full bg-[#070707] border border-[#222] text-xs py-1.5 px-2.5 text-[#e8e4dc] focus:outline-none focus:border-[#c8a96e] rounded-sm"
                        placeholder="Project title..."
                      />
                    </div>

                    {/* Edit Tool */}
                    <div className="flex flex-col gap-1">
                      <span className="text-[9px] font-mono text-[#555] uppercase tracking-wider font-bold">ENGINE TOOL:</span>
                      <input
                        type="text"
                        value={workToUse.tool}
                        onChange={(e) => handleUpdateField(workToUse.id, "tool", e.target.value)}
                        className="w-full bg-[#070707] border border-[#222] text-xs py-1.5 px-2.5 text-[#e8e4dc] focus:outline-none focus:border-[#c8a96e] font-mono rounded-sm"
                        placeholder="e.g. Midjourney v6"
                      />
                    </div>

                    {/* Edit Description */}
                    <div className="flex flex-col gap-1">
                      <span className="text-[9px] font-mono text-[#555] uppercase tracking-wider font-bold">SPECIFICATION:</span>
                      <textarea
                        value={workToUse.description}
                        onChange={(e) => handleUpdateField(workToUse.id, "description", e.target.value)}
                        className="w-full bg-[#070707] border border-[#222] text-xs py-1.5 px-2.5 text-[#e8e4dc] focus:outline-none focus:border-[#c8a96e] rounded-sm resize-none h-14"
                        placeholder="Explain study details..."
                      />
                    </div>

                    {/* Edit Prompt */}
                    <div className="flex flex-col gap-1">
                      <span className="text-[9px] font-mono text-[#555] uppercase tracking-wider font-bold">EDIT SYSTEM PROMPT:</span>
                      <textarea
                        value={workToUse.prompt}
                        onChange={(e) => handleUpdateField(workToUse.id, "prompt", e.target.value)}
                        className="w-full bg-[#070707] border border-[#222] text-[10px] py-1.5 px-2.5 text-[#e8e4dc] focus:outline-none focus:border-[#c8a96e] font-mono rounded-sm resize-none h-16"
                        placeholder="Raw text prompt..."
                      />
                    </div>

                    {/* Before / After custom labels */}
                    {workToUse.category !== "moodboard" && (
                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1">
                          <span className="text-[9px] font-mono text-[#555] uppercase tracking-wider font-bold">BEFORE LABEL:</span>
                          <input
                            type="text"
                            value={workToUse.beforeLabel || "BEFORE"}
                            onChange={(e) => handleUpdateField(workToUse.id, "beforeLabel", e.target.value)}
                            className="w-full bg-[#070707] border border-[#222] text-xs py-1.5 px-2.5 text-[#e8e4dc] focus:outline-none focus:border-[#c8a96e] font-mono rounded-sm"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-[9px] font-mono text-[#555] uppercase tracking-wider font-bold">AFTER LABEL:</span>
                          <input
                            type="text"
                            value={workToUse.afterLabel || "AFTER"}
                            onChange={(e) => handleUpdateField(workToUse.id, "afterLabel", e.target.value)}
                            className="w-full bg-[#070707] border border-[#222] text-xs py-1.5 px-2.5 text-[#e8e4dc] focus:outline-none focus:border-[#c8a96e] font-mono rounded-sm"
                          />
                        </div>
                      </div>
                    )}

                    {/* Delete Study Section */}
                    <div className="mt-4 pt-4 border-t border-red-500/15">
                      {isConfirmingDelete ? (
                        <div className="bg-red-950/30 border border-red-500/25 p-3 rounded-sm animate-fadeIn text-center">
                          <p className="text-[10px] text-red-200 font-sans mb-3">Are you absolutely sure you want to delete this entire study tab? This action is permanent.</p>
                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => {
                                handleDeleteWork(workToUse.id);
                                setIsConfirmingDelete(false);
                              }}
                              className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-[10px] font-mono rounded-xs transition-colors cursor-pointer uppercase font-semibold"
                            >
                              Yes, Delete
                            </button>
                            <button
                              onClick={() => setIsConfirmingDelete(false)}
                              className="px-3 py-1.5 bg-[#111] hover:bg-[#181818] border border-[#222] text-[#888] hover:text-white text-[10px] font-mono rounded-xs transition-colors cursor-pointer uppercase"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => setIsConfirmingDelete(true)}
                          className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-red-950/20 hover:bg-red-900/60 border border-red-500/20 hover:border-red-500 text-red-200 hover:text-white text-[11px] font-mono rounded-sm transition-all cursor-pointer uppercase font-medium"
                        >
                          <Trash2 size={12} />
                          <span>Delete Entire Study</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Student Name and Project Title at the bottom only as requested */}
              <div className="p-6 bg-[#0c0c0c] border-t border-[#1a1a1a] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="text-left flex-grow">
                  <span className="text-[10px] font-mono text-[#555] uppercase tracking-wider block mb-1">PROJECT TITLE</span>
                  <h4 className="text-sm text-[#e8e4dc] font-sans font-medium mb-1.5">{workToUse.title}</h4>
                  {workToUse.description && (
                    <p className="text-xs text-[#888] font-light leading-relaxed max-w-xl">{workToUse.description}</p>
                  )}
                  <div className="flex gap-2 mt-2">
                    <span className="text-[9px] font-mono bg-[#111] border border-[#222] px-2 py-0.5 text-[#c8a96e] rounded-sm">{workToUse.tool}</span>
                    <span className="text-[9px] font-mono bg-[#111] border border-[#222] px-2 py-0.5 text-[#666] rounded-sm">{workToUse.style}</span>
                  </div>
                </div>
                
                <div className="flex flex-col items-start sm:items-end flex-shrink-0 self-stretch justify-between">
                  <div>
                    <span className="text-[9px] font-mono text-[#c8a96e] uppercase tracking-[0.2em] mb-1 block">Student Name</span>
                    <span className="text-base text-[#e8e4dc] font-sans font-medium tracking-wide">{studentName}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
