import { useState, useEffect } from "react";
import { Landmark, Shield, Mail, Phone, Compass, ArrowUp, KeyRound } from "lucide-react";
import { SiteSettings, Project, Inquiry } from "./types";
import SecurityWrapper from "./components/SecurityWrapper";
import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import ProjectShowcase from "./components/ProjectShowcase";
import HeritageAndReviews from "./components/HeritageAndReviews";
import InquiryForm from "./components/InquiryForm";
import AdminPanel from "./components/AdminPanel";
import MandalaPattern from "./components/MandalaPattern";
import ThemeCustomizer from "./components/ThemeCustomizer";

export default function App() {
  const [activeView, setActiveView] = useState<"home" | "admin">("home");
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load datasets on start
  const refreshData = async () => {
    try {
      // 1. Fetch public settings
      const settingsResp = await fetch("/api/settings");
      if (settingsResp.ok) {
        const sData = await settingsResp.json();
        setSettings(sData);
      }

      // 2. Fetch public projects
      const projectsResp = await fetch("/api/projects");
      if (projectsResp.ok) {
        const pData = await projectsResp.json();
        setProjects(pData);
      }

      // 3. Fetch inquiries conditionally if admin session exists
      const token = localStorage.getItem("khimaj_admin_token");
      if (token) {
        const inqResp = await fetch("/api/inquiries", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        if (inqResp.ok) {
          const iData = await inqResp.json();
          setInquiries(iData);
        }
      }
    } catch (err) {
      console.error("Failed loading data matrices:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, [activeView]);

  // Back to top scroll auxiliary trigger
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Quick router handling based on url hash and path redirects
  useEffect(() => {
    const handleNavigation = () => {
      const isPathAdmin = window.location.pathname === "/admin" || window.location.hash === "#admin";
      if (isPathAdmin) {
        setActiveView("admin");
      } else {
        setActiveView("home");
      }
    };
    
    window.addEventListener("hashchange", handleNavigation);
    window.addEventListener("popstate", handleNavigation);
    
    // Initial check
    handleNavigation();
    
    return () => {
      window.removeEventListener("hashchange", handleNavigation);
      window.removeEventListener("popstate", handleNavigation);
    };
  }, []);

  const navigateToAdmin = () => {
    window.history.pushState(null, "", "/admin");
    setActiveView("admin");
  };

  const navigateToHome = () => {
    window.history.pushState(null, "", "/");
    setActiveView("home");
  };

  if (isLoading || !settings) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center font-serif text-stone-800">
        <Landmark className="h-10 w-10 text-[#C5A059] animate-spin mb-4" />
        <h2 className="text-sm uppercase tracking-[0.3em] font-bold font-[Cinzel] text-stone-700">
          Khimaj Temple Construction
        </h2>
        <span className="text-[10px] text-[#C5A059] uppercase tracking-widest mt-1">
          Assembling Sacred Portals...
        </span>
      </div>
    );
  }

  return (
    <SecurityWrapper>
      <div className="min-h-screen bg-[#FAF9F6] flex flex-col justify-between selection:bg-[#D4AF37]/30">
        
        {/* Header/Navigation */}
        <Navbar
          settings={settings}
          onAdminClick={navigateToAdmin}
          isAdminView={activeView === "admin"}
          onBackToHome={navigateToHome}
        />

        {/* Root views layout switcher */}
        <main className="flex-grow">
          {activeView === "home" ? (
            /* PUBLIC HOMEPAGE */
            <div className="animate-fade-in">
              {/* Grand Cinematic Header Slider */}
              <HeroSlider slides={settings.heroSlides} />

              {/* Dynamic Portfolios and Architectural Albums */}
              <ProjectShowcase projects={projects} />

              {/* Shastric Code features / Client Testimonials */}
              <HeritageAndReviews reviews={settings.reviews} />

              {/* Inquiry and WhatsApp Form section */}
              <InquiryForm settings={settings} />
            </div>
          ) : (
            /* ADMIN MANAGEMENT DESK */
            <div className="bg-[#FAF9F6]/50 min-h-[90vh]">
              <AdminPanel
                settings={settings}
                projects={projects}
                inquiries={inquiries}
                onRefreshData={refreshData}
                onClose={navigateToHome}
              />
            </div>
          )}
        </main>

        {/* ROYAL WATERMARKED FOOTER PANEL */}
        <footer className="bg-stone-900 border-t border-[#C5A059]/40 text-stone-300 py-16 px-4 no-select relative overflow-hidden">
          
          <MandalaPattern type="mandala" size={350} className="absolute -bottom-20 -right-20 text-stone-700 opacity-20" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 text-center sm:text-left">
            
            {/* Cell 1: Branding block */}
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center justify-center sm:justify-start gap-2.5 cursor-pointer">
                <div className="h-10 w-10 rounded-full border border-[#D4AF37] bg-stone-950 flex items-center justify-center p-0.5">
                  <Landmark className="text-[#D4AF37] h-5 w-5" />
                </div>
                <div>
                  <span className="block font-serif font-black text-stone-50 text-base tracking-wider leading-tight uppercase font-[Cinzel]">
                    Khimaj
                  </span>
                  <span className="block text-[8px] text-[#D4AF37] tracking-[0.2em] uppercase font-bold">
                    Temple Construction
                  </span>
                </div>
              </div>
              <p className="text-stone-400 font-sans text-xs sm:text-sm leading-relaxed max-w-sm">
                Architectural legacies, pink stone structures, and marble shrines designed to persist for multiple generations. Bound strictly under ancient Vastu Shilpa rules.
              </p>
            </div>

            {/* Cell 2: Quick Jump connections */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="font-serif font-semibold text-xs tracking-widest text-[#D4AF37] uppercase font-[Cinzel] mb-3">
                Information Portals
              </h4>
              <div className="space-y-2 text-xs font-sans text-stone-400">
                <p className="flex items-center justify-center sm:justify-start gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                  <span>Call: {settings.contactPhone}</span>
                </p>
                <p className="flex items-center justify-center sm:justify-start gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                  <span>Mail: {settings.contactEmail}</span>
                </p>
                <p className="flex items-center justify-center sm:justify-start gap-2">
                  <Compass className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                  <span>Code: Nagari Veda Masonry System</span>
                </p>
              </div>
            </div>

            {/* Cell 3: Credentials summary */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="font-serif font-semibold text-xs tracking-widest text-[#D4AF37] uppercase font-[Cinzel] mb-3">
                Aesthetic Assets Secrecy
              </h4>
              <p className="text-stone-500 font-sans text-[11px] leading-relaxed">
                {settings.disclaimer}
              </p>
              <div className="flex items-center justify-center sm:justify-start gap-2 text-[10px] text-[#D4AF37] font-semibold bg-stone-950/40 p-2.5 rounded border border-[#D4AF37]/10 w-fit">
                <Shield className="h-3.5 w-3.5" />
                <span>ANTI-PIRACY ACTIVE &bull; IP SECURED</span>
              </div>
            </div>

          </div>

          {/* Under Line credits */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-stone-800 text-center text-[10px] text-stone-500 font-sans flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>
              &copy; {new Date().getFullYear()} Khimaj Temple Construction. All Traditional Rights Reserved.
            </p>
            <div className="flex items-center gap-4">
              <button 
                onClick={scrollToTop}
                className="flex items-center gap-1 hover:text-[#D4AF37] uppercase text-[9px] font-bold tracking-widest transition-colors cursor-pointer"
              >
                Ascend to Top
                <ArrowUp className="h-3 w-3" />
              </button>
            </div>
          </div>

        </footer>

        {/* Dynamic theme mode and custom dynamic color customizer */}
        <ThemeCustomizer />

      </div>
    </SecurityWrapper>
  );
}
