import { useState } from "react";
import { Menu, X, Landmark, ShieldCheck } from "lucide-react";
import { SiteSettings } from "../types";

interface NavbarProps {
  settings: SiteSettings;
  onAdminClick: () => void;
  isAdminView: boolean;
  onBackToHome: () => void;
}

export default function Navbar({ settings, onAdminClick, isAdminView, onBackToHome }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (isAdminView) {
      onBackToHome();
      // Allow transition first before scrolling
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#C5A059]/20 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand/Logo Section */}
          <div 
            onClick={onBackToHome} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            {settings.logoUrl ? (
              <img 
                src={settings.logoUrl} 
                alt={settings.companyName} 
                className="h-14 w-15 object-contain border border-[#C5A059]/30 rounded-full p-0.5 bg-stone-900 shadow-md group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  // Fallback if logo fails
                  (e.target as HTMLImageElement).src = "/uploads/logo_placeholder.svg";
                }}
              />
            ) : (
              <div className="h-12 w-12 rounded-full border-2 border-[#D4AF37] bg-stone-900 flex items-center justify-center">
                <Landmark className="text-[#D4AF37] h-6 w-6" />
              </div>
            )}
            <div>
              <span className="block font-serif font-bold text-[#1A1A1A] text-base sm:text-lg tracking-wider group-hover:text-[#C5A059] transition-colors leading-tight uppercase font-[Cinzel]">
                Khimaj
              </span>
              <span className="block font-sans text-[9px] text-[#C5A059] tracking-[0.25em] -mt-0.5 uppercase font-semibold">
                Temple Construction
              </span>
            </div>
          </div>

          {/* Desktop Nav Actions */}
          {!isAdminView ? (
            <nav className="hidden md:flex items-center gap-8">
              <button 
                onClick={() => scrollToSection("hero")} 
                className="text-stone-700 hover:text-[#C5A059] font-sans font-medium text-xs tracking-widest uppercase transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("portfolio")} 
                className="text-stone-700 hover:text-[#C5A059] font-sans font-medium text-xs tracking-widest uppercase transition-colors"
              >
                Portfolios
              </button>
              <button 
                onClick={() => scrollToSection("heritage")} 
                className="text-stone-700 hover:text-[#C5A059] font-sans font-medium text-xs tracking-widest uppercase transition-colors"
              >
                Heritage & Tech
              </button>
              <button 
                onClick={() => scrollToSection("testimonials")} 
                className="text-stone-700 hover:text-[#C5A059] font-sans font-medium text-xs tracking-widest uppercase transition-colors"
              >
                Testimonials
              </button>
            </nav>
          ) : (
            <div className="hidden md:flex items-center gap-4">
              <button 
                onClick={onBackToHome}
                className="text-stone-700 hover:text-[#C5A059] font-sans font-medium text-xs tracking-widest uppercase transition-colors"
              >
                ← Back to Website
              </button>
              <span className="px-3 py-1 text-[10px] font-serif border border-[#D4AF37] text-[#D4AF37] uppercase rounded bg-[#D4AF37]/5 font-semibold tracking-wider">
                Console Active
              </span>
            </div>
          )}

          {/* Get In Touch CTA - Scrolls to Inquiry */}
          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection("inquiry-section")}
              className="gold-shimmer relative px-5 py-2.5 border border-[#D4AF37] hover:bg-[#D4AF37] text-[#D4AF37] hover:text-stone-950 font-serif font-semibold text-xs uppercase tracking-widest transition-all duration-300 rounded shadow-sm hover:shadow-[#D4AF37]/20"
            >
              Get In Touch
            </button>
          </div>

          {/* Mobile Hamburguer */}
          <div className="flex md:hidden items-center gap-3">
            {isAdminView && (
              <span className="text-[9px] font-sans border border-[#D4AF37] text-[#D4AF37] px-2 py-0.5 rounded uppercase">
                Admin
              </span>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-stone-800 hover:text-[#C5A059] focus:outline-none p-1.5 border border-stone-200 rounded"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 bg-[#FAF9F6] shadow-xl py-4 animate-fade-in">
          <div className="px-4 space-y-3">
            {!isAdminView ? (
              <>
                <button
                  onClick={() => scrollToSection("hero")}
                  className="block w-full text-left py-2 text-stone-800 hover:text-[#C5A059] font-sans font-medium text-xs uppercase tracking-wider"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("portfolio")}
                  className="block w-full text-left py-2 text-stone-800 hover:text-[#C5A059] font-sans font-medium text-xs uppercase tracking-wider"
                >
                  Portfolios
                </button>
                <button
                  onClick={() => scrollToSection("heritage")}
                  className="block w-full text-left py-2 text-stone-800 hover:text-[#C5A059] font-sans font-medium text-xs uppercase tracking-wider"
                >
                  Heritage & Code
                </button>
                <button
                  onClick={() => scrollToSection("testimonials")}
                  className="block w-full text-left py-2 text-stone-800 hover:text-[#C5A059] font-sans font-medium text-xs uppercase tracking-wider"
                >
                  Testimonials
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onBackToHome();
                  }}
                  className="block w-full text-left py-2 text-stone-800 hover:text-[#C5A059] font-sans font-semibold text-xs uppercase tracking-wider"
                >
                  ← Back to Public Website
                </button>
              </>
            )}

            <button
              onClick={() => scrollToSection("inquiry-section")}
              className="block w-full text-center py-2.5 border border-[#D4AF37] text-[#D4AF37] font-serif text-xs uppercase tracking-widest font-semibold rounded bg-[#D4AF37]/5"
            >
              Get In Touch
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
