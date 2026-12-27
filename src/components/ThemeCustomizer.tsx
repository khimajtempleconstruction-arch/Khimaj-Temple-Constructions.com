import React, { useState, useEffect } from "react";
import { Palette, Sun, Moon, Sparkles, Check, Sliders } from "lucide-react";

// Pre-curated traditional color palettes for Light mode
const LIGHT_PRESETS = [
  { name: "Gold Shikhara", hex: "#D4AF37", desc: "Sacred gold luminance" },
  { name: "Jodhpur Sandstone", hex: "#C57A59", desc: "Traditional pink sandstone tint" },
  { name: "Vedic Saffron", hex: "#E65F2B", desc: "Energy of the holy flame" },
  { name: "Makrana Obsidian", hex: "#4A5568", desc: "Prastara stone structure gray" },
  { name: "Temple Forest", hex: "#2B705C", desc: "Holy tulsi leaf green" },
];

// Pre-curated traditional color palettes for Dark mode
const DARK_PRESETS = [
  { name: "Cosmic Amber", hex: "#E6C65B", desc: "Ethereal temple twilight glow" },
  { name: "Agni Saffron", hex: "#FF7E47", desc: "Ascending flame radiance" },
  { name: "Pink Sands", hex: "#D98D8D", desc: "Dusk on pink sandstone" },
  { name: "Celestial Blue", hex: "#63B3ED", desc: "Infinity sky vault" },
  { name: "Vedic Emerald", hex: "#48BB78", desc: "Prana life force green" },
];

// Utility to darken/lighten custom colors for hover variants
function adjustHexColor(hex: string, percent: number): string {
  try {
    let num = parseInt(hex.replace("#", ""), 16),
      amt = Math.round(2.55 * percent),
      R = (num >> 16) + amt,
      G = ((num >> 8) & 0x00ff) + amt,
      B = (num & 0x0000ff) + amt;
    
    R = Math.max(0, Math.min(255, R));
    G = Math.max(0, Math.min(255, G));
    B = Math.max(0, Math.min(255, B));
    
    return "#" + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
  } catch (e) {
    return hex;
  }
}

export default function ThemeCustomizer() {
  const [isOpen, setIsOpen] = useState(false);
  const [themeMode, setThemeMode] = useState<"light" | "dark">("light");
  const [lightColor, setLightColor] = useState("#D4AF37");
  const [darkColor, setDarkColor] = useState("#E6C65B");
  const [isCustomPicker, setIsCustomPicker] = useState(false);

  // Initialize and load themes from localStorage on load
  useEffect(() => {
    const savedMode = localStorage.getItem("khimaj_theme_mode") as "light" | "dark" | null;
    const savedLightColor = localStorage.getItem("khimaj_light_color");
    const savedDarkColor = localStorage.getItem("khimaj_dark_color");

    if (savedMode) {
      setThemeMode(savedMode);
    }
    if (savedLightColor) {
      setLightColor(savedLightColor);
    }
    if (savedDarkColor) {
      setDarkColor(savedDarkColor);
    }
  }, []);

  // Update DOM when variables change
  useEffect(() => {
    const root = document.documentElement;
    
    // Toggle dark-theme class on documentElement
    if (themeMode === "dark") {
      root.classList.add("dark-theme");
    } else {
      root.classList.remove("dark-theme");
    }

    // Set variable colors
    const activeAccent = themeMode === "light" ? lightColor : darkColor;
    // Calculate a hover variant (darker for light, lighter for dark)
    const activeHover = adjustHexColor(activeAccent, themeMode === "light" ? -12 : 12);

    root.style.setProperty("--theme-accent", activeAccent);
    root.style.setProperty("--theme-accent-hover", activeHover);

    // Persist configurations
    localStorage.setItem("khimaj_theme_mode", themeMode);
    localStorage.setItem("khimaj_light_color", lightColor);
    localStorage.setItem("khimaj_dark_color", darkColor);
  }, [themeMode, lightColor, darkColor]);

  // Handle preset clicks
  const selectPreset = (hex: string) => {
    if (themeMode === "light") {
      setLightColor(hex);
    } else {
      setDarkColor(hex);
    }
  };

  const activeColor = themeMode === "light" ? lightColor : darkColor;
  const presets = themeMode === "light" ? LIGHT_PRESETS : DARK_PRESETS;

  return (
    <div className="fixed bottom-6 left-6 z-40 font-sans">
      
      {/* Floating Shringar Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="gold-shimmer relative bg-stone-900 text-[#D4AF37] p-4 rounded-full shadow-2xl border-2 border-[#D4AF37]/50 hover:bg-stone-800 transition-all active:scale-95 flex items-center justify-center group"
        title="Aesthetic Theme Shringar"
        id="theme-customizer-btn"
      >
        <Palette className="h-6 w-6 animate-pulse" />
        <span className="absolute left-16 bg-stone-900 border border-[#D4AF37] text-[#D4AF37] text-[10px] font-sans font-bold px-3 py-1.5 rounded-md uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
          Custom Shringar
        </span>
      </button>

      {/* Slide-Up Customizer Dashboard */}
      {isOpen && (
        <div className="absolute bottom-18 left-0 w-80 bg-white border-2 border-[#D4AF37] rounded-lg shadow-2xl overflow-hidden p-6 text-stone-800 transition-all z-50 animate-fade-in dark-theme:bg-stone-900 dark-theme:text-stone-100">
          
          {/* Ornamental Frame Corners */}
          <div className="absolute top-1 right-1 w-3 h-3 border-t border-r border-[#D4AF37]"></div>
          <div className="absolute bottom-1 left-1 w-3 h-3 border-b border-l border-[#D4AF37]"></div>

          <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4.5 w-4.5 text-[#D4AF37]" />
              <span className="font-serif font-bold text-xs uppercase tracking-widest text-[#1a1a1a] dark-theme:text-stone-50 font-[Cinzel]">
                Aesthetic Shringar
              </span>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-stone-400 hover:text-stone-900 text-xs font-bold leading-none select-none"
            >
              ✕
            </button>
          </div>

          <p className="text-[10px] text-stone-500 mb-4 leading-relaxed tracking-wide">
            Calibrate the cosmic essence and dynamic color of this sacred portal.
          </p>

          {/* Theme Mode Toggle (Light/Dark) */}
          <div className="mb-5">
            <span className="block text-[9px] font-bold text-stone-400 uppercase tracking-widest mb-2">
              Choose Essence Modality
            </span>
            <div className="grid grid-cols-2 gap-2 bg-stone-100 p-1 rounded border border-stone-200">
              
              <button
                onClick={() => setThemeMode("light")}
                className={`flex items-center justify-center gap-1.5 py-1.5 rounded text-[10px] font-bold uppercase tracking-widest transition-all ${
                  themeMode === "light"
                    ? "bg-white text-stone-950 shadow-sm border border-[#D4AF37]/30"
                    : "text-stone-500 hover:text-stone-800"
                }`}
              >
                <Sun className="h-3.5 w-3.5 text-amber-500" />
                Light (Day)
              </button>

              <button
                onClick={() => setThemeMode("dark")}
                className={`flex items-center justify-center gap-1.5 py-1.5 rounded text-[10px] font-bold uppercase tracking-widest transition-all ${
                  themeMode === "dark"
                    ? "bg-stone-800 text-[#D4AF37] shadow-sm border border-[#D4AF37]/30"
                    : "text-stone-500 hover:text-stone-800"
                }`}
              >
                <Moon className="h-3.5 w-3.5 text-indigo-400" />
                Dark (Night)
              </button>

            </div>
          </div>

          {/* Dynamic Preset selection */}
          <div className="mb-5">
            <span className="block text-[9px] font-bold text-stone-400 uppercase tracking-widest mb-2">
              Select Shastric Preset Tones
            </span>
            <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
              {presets.map((preset) => (
                <button
                  key={preset.hex}
                  onClick={() => {
                    selectPreset(preset.hex);
                    setIsCustomPicker(false);
                  }}
                  className={`w-full flex items-center justify-between p-2 rounded border transition-all text-left ${
                    activeColor === preset.hex && !isCustomPicker
                      ? "border-[#D4AF37] bg-stone-50 shadow-sm"
                      : "border-stone-100 hover:border-stone-300 bg-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span 
                      className="h-3.5 w-3.5 rounded-full border border-stone-300 shrink-0 shadow-inner"
                      style={{ backgroundColor: preset.hex }}
                    />
                    <div>
                      <span className="block text-[10px] font-bold text-stone-800 leading-tight">
                        {preset.name}
                      </span>
                      <span className="block text-[8px] text-stone-400 mt-0.5 leading-none">
                        {preset.desc}
                      </span>
                    </div>
                  </div>
                  {activeColor === preset.hex && !isCustomPicker && (
                    <Check className="h-3 w-3 text-[#D4AF37] shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Fully Custom Color Picker option */}
          <div className="border-t border-stone-200 pt-3">
            <button
              onClick={() => setIsCustomPicker(!isCustomPicker)}
              className="flex items-center gap-1.5 w-full text-left text-xs text-stone-600 hover:text-stone-900 font-semibold uppercase tracking-wider mb-2.5"
            >
              <Sliders className="h-3.5 w-3.5" />
              <span>Define Dynamic Color HEX</span>
            </button>

            {isCustomPicker || !presets.some(p => p.hex === activeColor) ? (
              <div className="flex items-center gap-3 bg-stone-50 p-2.5 rounded border border-stone-200">
                <input
                  type="color"
                  value={activeColor}
                  onChange={(e) => {
                    if (themeMode === "light") {
                      setLightColor(e.target.value);
                    } else {
                      setDarkColor(e.target.value);
                    }
                  }}
                  className="w-10 h-10 border border-stone-300 rounded cursor-pointer shrink-0 bg-transparent"
                />
                <div className="flex-grow">
                  <span className="block text-[9px] text-stone-400 uppercase tracking-widest font-semibold">Active Color Hex</span>
                  <input
                    type="text"
                    value={activeColor.toUpperCase()}
                    onChange={(e) => {
                      const value = e.target.value;
                      if (/^#[0-9A-F]{6}$/i.test(value)) {
                        if (themeMode === "light") {
                          setLightColor(value);
                        } else {
                          setDarkColor(value);
                        }
                      }
                    }}
                    maxLength={7}
                    className="w-full text-xs font-bold font-mono tracking-wider text-stone-800 bg-white border border-stone-200 rounded px-2 py-1 mt-1 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>
            ) : null}
          </div>

          {/* Settings disclaimer */}
          <div className="text-[8px] text-stone-400 mt-4 text-center">
            Aesthetic preferences are saved securely to your device.
          </div>

        </div>
      )}

    </div>
  );
}
