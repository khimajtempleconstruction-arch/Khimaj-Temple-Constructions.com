import { useState } from "react";
import { FolderHeart, MapPin, Calendar, Layers, X, ChevronLeft, ChevronRight, HardHat } from "lucide-react";
import { Project } from "../types";
import MandalaPattern from "./MandalaPattern";

interface ProjectShowcaseProps {
  projects: Project[];
}

export default function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<"completed" | "ongoing">("completed");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Filter projects based on tab
  const filteredProjects = projects.filter((p) => p.category === activeCategory);

  const openAlbum = (project: Project) => {
    setSelectedProject(project);
    setActiveImageIdx(0);
  };

  const closeAlbum = () => {
    setSelectedProject(null);
  };

  const nextImage = () => {
    if (!selectedProject) return;
    setActiveImageIdx((prev) => (prev + 1) % selectedProject.images.length);
  };

  const prevImage = () => {
    if (!selectedProject) return;
    setActiveImageIdx((prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length);
  };

  return (
    <section id="portfolio" className="relative py-24 bg-[#FAF9F6] overflow-hidden">
      {/* Background Ornate Mandala */}
      <MandalaPattern type="mandala" size={500} className="absolute -top-40 -left-40 text-stone-300 opacity-20" />
      <MandalaPattern type="shikhara" size={600} className="absolute -bottom-80 -right-20 text-stone-300 opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-[#C5A059] font-serif uppercase tracking-[0.25em] text-xs font-semibold mb-2 flex items-center justify-center gap-2">
            <span className="w-6 h-px bg-[#C5A059]"></span>
            Sacred Masterpieces
            <span className="w-6 h-px bg-[#C5A059]"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-wider uppercase leading-tight font-[Cinzel]">
            Architectural Portfolios
          </h2>
          <p className="mt-3 text-stone-600 font-sans text-xs sm:text-sm tracking-wide max-w-xl mx-auto">
            Explore our monumental stone and marble collections built under Nagari architecture style. Underpinned by sacred Shastras code geometry.
          </p>

          {/* Golden Section Line under Title */}
          <div className="mt-4 flex items-center justify-center gap-1.5">
            <span className="w-12 h-px bg-[#D4AF37]"></span>
            <span className="w-2.5 h-2.5 bg-[#D4AF37] rotate-45"></span>
            <span className="w-12 h-px bg-[#D4AF37]"></span>
          </div>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-md p-1 bg-stone-150 border border-stone-200">
            <button
              onClick={() => setActiveCategory("completed")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded font-sans text-xs font-bold uppercase tracking-widest transition-all ${
                activeCategory === "completed"
                  ? "bg-[#D4AF37] text-stone-950 shadow-md"
                  : "text-stone-600 hover:text-[#C5A059]"
              }`}
            >
              <FolderHeart className="h-4 w-4" />
              Completed Shrines
            </button>
            <button
              onClick={() => setActiveCategory("ongoing")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded font-sans text-xs font-bold uppercase tracking-widest transition-all ${
                activeCategory === "ongoing"
                  ? "bg-[#D4AF37] text-stone-950 shadow-md"
                  : "text-stone-600 hover:text-[#C5A059]"
              }`}
            >
              <HardHat className="h-4 w-4" />
              Active Construction Sites
            </button>
          </div>
        </div>

        {/* Portfolio Showcase Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20 bg-stone-50 border border-stone-200/50 rounded-lg max-w-lg mx-auto">
            <Layers className="h-10 w-10 text-[#C5A059]/40 mx-auto mb-3" />
            <p className="font-serif text-sm text-stone-500 uppercase tracking-widest">
              No project shrines categorized in this drawer yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => openAlbum(project)}
                className="group cursor-pointer bg-white border border-[#C5A059]/10 rounded shadow-md overflow-hidden hover:shadow-xl hover:border-[#C5A059]/55 transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between"
              >
                {/* Image Section with grid security watermark */}
                <div className="relative overflow-hidden aspect-[4/3] bg-stone-100 watermark-overlay">
                  <img
                    src={project.coverImage}
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Decorative corner borders */}
                  <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#D4AF37] z-20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#D4AF37] z-20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#D4AF37] z-20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#D4AF37] z-20 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                  <div className="absolute bottom-3 right-3 bg-stone-900/85 px-2 py-1 rounded text-[9px] uppercase tracking-widest text-[#D4AF37] font-semibold border border-[#D4AF37]/30 z-20">
                    {project.completionYear}
                  </div>
                </div>

                {/* Info Section */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1 text-[#C5A059] font-sans font-medium text-[10px] uppercase tracking-wider mb-2">
                      <MapPin className="h-3 w-3" />
                      {project.location}
                    </div>
                    <h3 className="font-serif font-bold text-lg text-stone-900 group-hover:text-[#C5A059] transition-colors leading-snug tracking-wider uppercase font-[Cinzel] mb-3">
                      {project.name}
                    </h3>
                    <p className="text-stone-600 font-sans text-xs leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between text-stone-500 hover:text-stone-900 text-[11px] font-sans font-bold uppercase tracking-widest">
                    <span>View Architectural Album</span>
                    <span className="text-[#C5A059] font-semibold group-hover:translate-x-1 transition-transform inline-block">
                      →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Dynamic Album Modal Viewer */}
      {selectedProject && (
        <div className="fixed inset-0 bg-stone-950/95 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-[#D4AF37]/40 w-full max-w-5xl rounded shadow-2xl overflow-hidden flex flex-col lg:flex-row relative max-h-[92vh]">
            
            {/* Close Button */}
            <button
              onClick={closeAlbum}
              className="absolute top-4 right-4 text-stone-400 hover:text-[#D4AF37] p-2 bg-stone-950/80 hover:bg-stone-950 rounded-full border border-stone-800 transition-all z-30"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left Column: Heavy watermark-secured Image Gallery */}
            <div className="w-full lg:w-3/5 bg-stone-950 relative flex flex-col justify-between min-h-[40vh] lg:min-h-[55vh]">
              
              {/* Image viewer with rigorous grid security overlays */}
              <div className="flex-1 relative overflow-hidden flex items-center justify-center bg-stone-950 px-4 watermark-overlay no-select">
                <img
                  src={selectedProject.images[activeImageIdx]}
                  alt={`${selectedProject.name} detail ${activeImageIdx + 1}`}
                  className="max-w-full max-h-[45vh] lg:max-h-[50vh] object-contain shadow-2xl rounded border border-[#C5A059]/10"
                  referrerPolicy="no-referrer"
                />

                {/* Absolute Anti-Theft Watermark Screen Over the interactive picture */}
                <div className="absolute inset-0 z-20 pointer-events-none border-4 border-[#D4AF37]/10 flex items-center justify-center">
                  <div className="bg-stone-950/25 px-4 py-1.5 border border-[#D4AF37]/10 rounded text-[10px] font-serif text-[#D4AF37]/40 uppercase tracking-widest text-center select-none">
                    Khimaj Temple Blueprints &bull; Unauthorized Save Forbidden
                  </div>
                </div>
              </div>

              {/* Slider Arrows */}
              {selectedProject.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full border border-stone-800 text-stone-100 hover:text-[#D4AF37] bg-stone-950/60 transition-all z-25"
                    aria-label="Prev Image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full border border-stone-800 text-stone-100 hover:text-[#D4AF37] bg-stone-950/60 transition-all z-25"
                    aria-label="Next Image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              {/* Gallery Image Index Indicator */}
              <div className="bg-stone-950 px-6 py-3 border-t border-stone-800 flex items-center justify-between text-[11px] font-sans text-stone-400 font-medium">
                <span>Site Photo {activeImageIdx + 1} of {selectedProject.images.length}</span>
                <div className="flex gap-1">
                  {selectedProject.images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`h-1 cursor-pointer transition-all ${
                        idx === activeImageIdx ? "w-4 bg-[#D4AF37]" : "w-1.5 bg-stone-700"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Project Architectural Specifications */}
            <div className="w-full lg:w-2/5 p-6 lg:p-8 flex flex-col justify-between bg-stone-900 overflow-y-auto">
              <div>
                <div className="flex items-center gap-1.5 text-[#D4AF37] font-sans text-[10px] uppercase tracking-widest font-bold mb-3">
                  <MapPin className="h-3.5 w-3.5" />
                  {selectedProject.location}
                </div>
                
                <h3 className="font-serif text-xl sm:text-2xl text-stone-50 tracking-wider uppercase font-[Cinzel] leading-tight border-b border-[#D4AF37]/20 pb-4 mb-4">
                  {selectedProject.name}
                </h3>

                <div className="space-y-4 mb-6">
                  {/* Scope Details List */}
                  <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 text-stone-400" />
                    <div>
                      <span className="block text-[10px] text-stone-400 uppercase tracking-wider">Scheduled Target</span>
                      <span className="block text-xs font-serif text-[#D4AF37] font-medium uppercase">
                        {selectedProject.category === "completed" ? "Completed in" : "Nearing Completion"} &bull; {selectedProject.completionYear}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Layers className="h-4 w-4 text-stone-400" />
                    <div>
                      <span className="block text-[10px] text-stone-400 uppercase tracking-wider">Material & Core Method</span>
                      <span className="block text-xs text-stone-200">
                        Sandstone & pure Indian marble interlocking masonry (no steel/mortar structure).
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-stone-400 font-serif text-xs uppercase tracking-wider">
                    Architectural Chronicles:
                  </h4>
                  <p className="text-stone-300 font-sans text-xs leading-relaxed max-h-[22vh] overflow-y-auto pr-2">
                    {selectedProject.description}
                  </p>
                </div>
              </div>

              {/* Protective Disclaimer footer inside modal */}
              <div className="mt-8 pt-6 border-t border-stone-800 text-[10px] text-stone-500 font-sans leading-relaxed">
                <span className="text-[#D4AF37] block font-semibold mb-1 font-serif uppercase tracking-widest">
                  Content Secrecy Policy
                </span>
                Any attempt to save or capture files inside this album triggering IP alerts will blacklist communication. Digital stamps enabled.
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}
