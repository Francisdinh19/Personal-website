"use client";

import { useState, useRef } from "react";
import Image from "next/image";

interface HardwareProject {
  title: string;
  description: string;
  tools: string[];
  highlights: string[];
  images: { src: string; alt: string; caption: string }[];
  assemblyImage: string;
  document?: string;
  viewerLabel?: string;
}

interface SoftwareProject {
  title: string;
  description: string;
  tech: string[];
  highlights: string[];
  coverImage?: string;
  link?: string;
  repo?: string;
  document?: string;
  documentLabel?: string;
}

const hardwareProjects: HardwareProject[] = [
  {
    title: "Pizza Cutter",
    description:
      "Full mechanical assembly of a pizza cutter designed from scratch in Autodesk Inventor. Each component — blade, arm, handle, guard, cap, and rivet — was individually modeled as a parametric part, then assembled with proper constraints and fit tolerances.",
    tools: ["Autodesk Inventor", "CAD Modeling", "Assembly Constraints", "Parametric Design"],
    highlights: [
      "6 individually modeled components",
      "Textured wood-grain handle with ergonomic ribbing",
      "Blade mounted via rivet through arm bracket",
      "Full assembly with mating constraints",
    ],
    assemblyImage: "/projects/pizza-cutter/asmPizzaCutterAssembly.iam.png",
    document: "/projects/pizza-cutter/PizzaCutterDocument.pdf",
    images: [
      { src: "/projects/pizza-cutter/prtHandle.ipt.png", alt: "Handle part", caption: "Handle" },
      { src: "/projects/pizza-cutter/prtBlade.ipt.png", alt: "Blade part", caption: "Blade" },
      { src: "/projects/pizza-cutter/prtArm.ipt.png", alt: "Arm part", caption: "Arm" },
      { src: "/projects/pizza-cutter/prtGuard.ipt.png", alt: "Guard part", caption: "Guard" },
      { src: "/projects/pizza-cutter/prtCap.ipt.png", alt: "Cap part", caption: "Cap" },
      { src: "/projects/pizza-cutter/prtRivet.ipt.png", alt: "Rivet part", caption: "Rivet" },
    ],
  },
  {
    title: "Delirium Device",
    description:
      "An Arduino-based cognitive monitoring system designed to combat Hospital-Induced Delirium (HID). The device runs a Simon Says memory game while simultaneously tracking environmental stressors — noise and light levels — and detecting patient emotions via webcam using face-api.js. All data streams live to a web dashboard over serial communication, giving caregivers real-time visibility into cognitive performance and environmental risk factors.",
    tools: ["Arduino Uno", "C++", "JavaScript", "face-api.js", "Serial Communication", "React", "Sound Sensor", "Photoresistor"],
    highlights: [
      "Simon Says game engine on Arduino for cognitive stimulation",
      "Real-time sound & light monitoring with delirium-threshold alerting",
      "Webcam emotion detection (fear/surprise) correlated with game scores",
      "Live serial data piped to web dashboard with graphed trends",
      "Caregiver alert system for early cognitive decline detection",
      "Built with a 4-person team, completed November 2025",
    ],
    viewerLabel: "Device Viewer",
    assemblyImage: "/projects/delirium-device/slide-01.png",
    document: "/projects/delirium-device/DeleriumDevicePortfolio.pdf",
    images: Array.from({ length: 15 }, (_, i) => ({
      src: `/projects/delirium-device/slide-${String(i + 1).padStart(2, "0")}.png`,
      alt: `Slide ${i + 1}`,
      caption: `Slide ${i + 1}`,
    })),
  },
  {
    title: "BILD House Design Competition",
    description:
      "Personal entry for the 2023/2024 BILD Calgary Region House Design Competition. A fully drafted two-floor residential design totalling 3,569 ft² — including floor plans, site plan, elevation drawings, and interior/exterior perspective renders. The home features a master suite, two guest bedrooms, kids' bedrooms, an exercise room, game room with wet bar, hot tub, fire pit, and pool.",
    tools: ["AutoCAD", "Architectural Drafting", "Floor Planning", "Perspective Rendering"],
    highlights: [
      "2,225 ft² lower floor + 1,344 ft² upper floor",
      "Full site plan with pool, hot tub, and fire pit",
      "South-west elevation and interior perspective renders",
      "BILD Calgary Region House Design Competition entry",
    ],
    assemblyImage: "/projects/bild-house/cover.png",
    document: "/projects/bild-house/BildHouseDesign.pdf",
    images: [],
  },
  {
    title: "Residential House Design (Revit)",
    description:
      "Full architectural documentation of a single-family home modelled in Autodesk Revit. The project delivers a complete sheet set including a 3D exterior concept, interior kitchen render, southeast isometric view, dimensioned floor plan with door and window schedules, and south/east elevations with cross-sections — matching professional architectural drawing standards.",
    tools: ["Autodesk Revit", "BIM", "Architectural Documentation", "3D Rendering"],
    highlights: [
      "Full Revit BIM model with 3D exterior and interior renders",
      "Dimensioned floor plan with door & window schedules",
      "South and East elevation + section drawings",
      "Southeast isometric view at 1/32\" scale",
      "Rooms: Kitchen, Living/Dining, 3 Bedrooms, Garage",
    ],
    assemblyImage: "/projects/revit-house/cover.png",
    document: "/projects/revit-house/ArchitecturalHouseDesign.pdf",
    images: [],
  },
  {
    title: "Clothing Rack",
    description:
      "Freestanding clothing rack modeled in Autodesk Inventor. Features a dual hanging rod configuration for separating garment types, a structural center divider, and a bottom shelf for shoes or folded items. Designed with realistic proportions for a standard retail or home wardrobe setup.",
    tools: ["Autodesk Inventor", "CAD Modeling", "Parametric Design"],
    highlights: [
      "Dual hanging rods for garment organization",
      "Center divider panel for structural rigidity",
      "Integrated bottom shelf",
      "Modeled to realistic furniture dimensions",
    ],
    assemblyImage: "/projects/clothing-rack/MainShape.ipt.png",
    images: [],
  },
  {
    title: "IKEA Kallax Shelf",
    description:
      "Parametric 5×5 shelf unit modeled after the IKEA Kallax series in Autodesk Inventor. The 25-compartment grid structure was built using precise panel thicknesses and internal divider spacing matching real-world specifications, demonstrating accurate replication of commercial furniture geometry.",
    tools: ["Autodesk Inventor", "CAD Modeling", "Parametric Design"],
    highlights: [
      "25-compartment 5×5 grid layout",
      "Accurate panel thickness and divider spacing",
      "Modeled after IKEA Kallax specifications",
      "Demonstrates parametric repetition techniques",
    ],
    assemblyImage: "/projects/ikea-shelf/prtIkeaShelf5x5.ipt.png",
    images: [],
  },
];

const softwareProjects: SoftwareProject[] = [
  {
    title: "AI Room Visualizer",
    description:
      "A production AI interior-design tool embedded in the Robindesbois.com e-commerce ecosystem. Customers photograph a room, select a product from the live catalog, and receive a photorealistic AI-composited image showing the product placed in their room — in under 60 seconds. Serves five language markets with zero-friction deep-linking from product pages.",
    tech: ["React 18", "Vite", "Node.js", "Gemini API", "PostgreSQL", "JavaScript"],
    highlights: [
      "Sole engineer — architecture, full front-end, API layer, and deployment",
      "Stateless backend via n8n workflows — no custom server",
      "Client-side circuit breaker, LRU search cache, and image compression (30× payload reduction)",
      "Typed quota error handling with localized messaging in 5 languages",
      "AI prompt engineering for multi-image positional input to Gemini",
      "URL deep-link auto-selection with variant/combination resolution",
    ],
    link: "https://furniture-ai.robindesbois.com/",
    document: "/projects/robindesbois-ai/Robindesbois_AI_Technical_Deep_Dive.docx",
    documentLabel: "Technical Deep Dive",
  },
];

function HardwareCard({ project }: { project: HardwareProject }) {
  const [activeImage, setActiveImage] = useState<string>(project.assemblyImage);
  const [activeCaption, setActiveCaption] = useState<string>("Assembly");
  const [activeView, setActiveView] = useState<"cad" | "document">("cad");
  const cardRef = useRef<HTMLDivElement>(null);

  function switchView(view: "cad" | "document") {
    // Preserve scroll position — prevent the layout shift from jumping the page
    const scrollY = window.scrollY;
    setActiveView(view);
    requestAnimationFrame(() => window.scrollTo({ top: scrollY, behavior: "instant" }));
  }

  return (
    <div ref={cardRef} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
      {/* Tab bar */}
      {project.document && (
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 bg-gray-50/60">
          <div className="flex gap-0.5 p-0.5 bg-gray-100 rounded-lg">
            <button
              onClick={() => switchView("cad")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeView === "cad"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {project.viewerLabel ?? "CAD Viewer"}
            </button>
            <button
              onClick={() => switchView("document")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeView === "document"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Technical Document
            </button>
          </div>
          <a
            href={project.document}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-900 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Open PDF
          </a>
        </div>
      )}

      {/* CAD view — hidden via CSS, never unmounted, so no scroll jump */}
      <div className={activeView === "cad" ? "block" : "hidden"}>
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr]">
          <div className="bg-gray-50 flex flex-col items-center justify-center p-8 gap-4 min-h-96">
            <div className="relative w-full aspect-square max-w-lg">
              <Image
                src={activeImage}
                alt={activeCaption}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 90vw, 480px"
              />
            </div>
            <span className="text-xs text-gray-400 font-mono uppercase tracking-widest">
              {activeCaption}
            </span>
            <div className="flex flex-wrap justify-center gap-1.5">
              <button
                onClick={() => { setActiveImage(project.assemblyImage); setActiveCaption("Assembly"); }}
                className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                  activeImage === project.assemblyImage
                    ? "bg-gray-900 text-white"
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
              >
                Assembly
              </button>
              {project.images.map((img) => (
                <button
                  key={img.src}
                  onClick={() => { setActiveImage(img.src); setActiveCaption(img.caption); }}
                  className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                    activeImage === img.src
                      ? "bg-gray-900 text-white"
                      : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}
                >
                  {img.caption}
                </button>
              ))}
            </div>
            {project.images.length > 0 && (
              <p className="text-[10px] text-gray-400 italic">click to select a view</p>
            )}
          </div>

          <div className="p-7 flex flex-col justify-between gap-5">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gray-400">
                Hardware · CAD
              </span>
              <h3 className="text-xl font-semibold text-gray-900 mt-2 mb-2">{project.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{project.description}</p>
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">Highlights</p>
              <ul className="space-y-1">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-gray-400 shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span key={tool} className="px-3 py-1 bg-gray-50 border border-gray-200 rounded-full text-xs text-gray-600">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Document view — hidden via CSS, never unmounted */}
      <div className={activeView === "document" ? "block" : "hidden"}>
        <iframe
          src={project.document}
          className="w-full h-[700px]"
          title={`${project.title} Technical Document`}
        />
      </div>
    </div>
  );
}

function SoftwareCard({ project }: { project: SoftwareProject }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Cover image */}
      {project.coverImage && (
        <div className="relative w-full h-52 bg-gray-50">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            className="object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      )}

      <div className="p-7 flex flex-col gap-5">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">Software · Web</p>
          <h4 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h4>
          <p className="text-sm text-gray-500 leading-relaxed">{project.description}</p>
        </div>

        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">Highlights</p>
          <ul className="space-y-1">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-gray-600">
                <span className="mt-1.5 w-1 h-1 rounded-full bg-gray-400 shrink-0" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="px-3 py-1 bg-gray-50 border border-gray-200 rounded-full text-xs text-gray-600">
              {t}
            </span>
          ))}
        </div>

        {/* Action links */}
        <div className="flex flex-wrap gap-3 pt-1">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              View Live
            </a>
          )}
          {project.document && (
            <a
              href={project.document}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {project.documentLabel ?? "Technical Docs"}
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function SoftwarePlaceholder() {
  return (
    <div className="border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center py-16 text-center px-8 h-full min-h-48">
      <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center mb-3">
        <span className="text-gray-400 text-lg leading-none">+</span>
      </div>
      <p className="text-gray-400 text-sm">Software projects coming soon</p>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <p className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">Work</p>
        <h2 className="text-4xl font-semibold text-gray-900">Projects</h2>
      </div>

      {/* Two-column layout: Software left, Hardware right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* Software column */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-widest">Software</h3>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <div className="space-y-6">
            {softwareProjects.length > 0 ? (
              softwareProjects.map((p) => <SoftwareCard key={p.title} project={p} />)
            ) : (
              <SoftwarePlaceholder />
            )}
          </div>
        </div>

        {/* Hardware column */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-widest">Hardware</h3>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <div className="space-y-6">
            {hardwareProjects.map((p) => (
              <HardwareCard key={p.title} project={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
