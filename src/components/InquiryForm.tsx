import React, { useState } from "react";
import { Mail, Phone, Instagram, Send, Info, CheckCircle, MessageSquare } from "lucide-react";
import { SiteSettings } from "../types";

interface InquiryFormProps {
  settings: SiteSettings;
}

export default function InquiryForm({ settings }: InquiryFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    requirements: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      setErrorMessage("Please supply your Name and Phone Number so we can get in touch.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        setSuccessMessage(data.message || "Your inquiry has been logged. Our temple design leads will reach out shortly.");
        setFormData({ name: "", email: "", phone: "", requirements: "" });
      } else {
        setErrorMessage(data.error || "Failed to submit inquiry. Please try again.");
      }
    } catch (err) {
      setErrorMessage("Internal connection failure. Please review your network or contact us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Compose dynamic WhatsApp links with custom traditional prefilled greetings
  const whatsappQuery = `Pranam Khimaj Temple Team, I am interested in seeking structural architecture consulting. Please guide me.`;
  const whatsappUrl = `https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(whatsappQuery)}`;

  return (
    <section id="inquiry-section" className="relative py-24 bg-[#FCFBF9] border-t border-[#C5A059]/20 overflow-hidden">
      
      {/* Structural Golden Line Pillars */}
      <div className="absolute left-10 top-0 bottom-0 w-px bg-[#D4AF37]/5 hidden lg:block"></div>
      <div className="absolute right-10 top-0 bottom-0 w-px bg-[#D4AF37]/5 hidden lg:block"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Traditional Credentials & Immediate Action Handles */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-[#C5A059] font-serif uppercase tracking-[0.2em] text-xs font-semibold mb-2 block">
                Vedic Collaboration
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-wider uppercase leading-tight font-[Cinzel]">
                Connect With Us
              </h2>
              <div className="mt-3 w-20 h-0.5 bg-[#D4AF37]"></div>
              <p className="mt-5 text-stone-600 font-sans text-xs sm:text-sm leading-relaxed tracking-wide">
                Whether you seek restoration of ancient sacred structures, intricate custom mandiras, or grand scale millennium-grade shrines, our design masters are prepared to consult.
              </p>
            </div>

            {/* Direct Connect Pills */}
            <div className="space-y-4">
              
              {/* Direct Phone */}
              <a 
                href={`tel:${settings.contactPhone}`}
                className="flex items-center gap-4 p-4 rounded bg-white border border-[#C5A059]/10 hover:border-[#D4AF37] transition-all group"
              >
                <div className="h-10 w-10 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-stone-950 transition-colors">
                  <Phone className="h-4.5 w-4.5" />
                </div>
                <div>
                  <span className="block text-[9px] text-stone-400 uppercase tracking-widest font-semibold">Direct Call Line</span>
                  <span className="block font-serif text-sm font-bold text-stone-900 tracking-wider mt-0.5">
                    {settings.contactPhone}
                  </span>
                </div>
              </a>

              {/* Official Email */}
              <a 
                href={`mailto:${settings.contactEmail}`}
                className="flex items-center gap-4 p-4 rounded bg-white border border-[#C5A059]/10 hover:border-[#D4AF37] transition-all group"
              >
                <div className="h-10 w-10 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-stone-950 transition-colors">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div>
                  <span className="block text-[9px] text-stone-400 uppercase tracking-widest font-semibold">Official Correspondence</span>
                  <span className="block font-sans text-xs font-bold text-stone-800 tracking-wide mt-0.5">
                    {settings.contactEmail}
                  </span>
                </div>
              </a>

              {/* Instagram Handle */}
              <a 
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded bg-white border border-[#C5A059]/10 hover:border-[#D4AF37] transition-all group"
              >
                <div className="h-10 w-10 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-stone-950 transition-colors">
                  <Instagram className="h-4.5 w-4.5" />
                </div>
                <div>
                  <span className="block text-[9px] text-stone-400 uppercase tracking-widest font-semibold">Digital Heritage Portfolio</span>
                  <span className="block font-sans text-xs font-semibold text-[#C5A059] tracking-wide mt-0.5 hover:underline">
                    @khimaj_temple_construction
                  </span>
                </div>
              </a>

            </div>

            {/* Traditional Guidelines Note */}
            <div className="p-4 bg-stone-100 border-l-2 border-[#D4AF37] text-[11px] text-stone-600 font-sans leading-relaxed">
              <span className="font-serif font-bold text-[#D4AF37] uppercase tracking-wider block mb-1">
                Consultation Standards
              </span>
              Detailed blueprints, soil testing results, and scriptural site criteria are provided exclusively after formal verification of credentialed shrine trustees.
            </div>

          </div>

          {/* Right Column: Connect Form */}
          <div className="lg:col-span-7 bg-white border border-[#C5A059]/25 p-6 sm:p-10 rounded-lg shadow-xl relative">
            
            {/* Decorative Golden Corner Accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#D4AF37]"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#D4AF37]"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#D4AF37]"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#D4AF37]"></div>

            <div className="mb-6">
              <h3 className="font-serif font-semibold text-lg text-stone-900 tracking-wider uppercase font-[Cinzel]">
                Submit Inquiry Blueprint
              </h3>
              <p className="text-stone-500 text-xs font-sans mt-1">
                Securely state your construction parameters below.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-[10px] font-sans font-bold uppercase tracking-widest text-stone-500 mb-1.5">
                    Your Name (Mahant / Trustee) *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Mahant Rajeshwar Ji"
                    className="w-full bg-stone-50 border border-stone-200 focus:border-[#D4AF37] focus:bg-white rounded px-4 py-3 font-sans text-xs sm:text-sm text-stone-800 transition-colors focus:outline-none"
                  />
                </div>

                {/* Telephone */}
                <div>
                  <label htmlFor="phone" className="block text-[10px] font-sans font-bold uppercase tracking-widest text-stone-500 mb-1.5">
                    Direct Contact Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 94142 81894"
                    className="w-full bg-stone-50 border border-stone-200 focus:border-[#D4AF37] focus:bg-white rounded px-4 py-3 font-sans text-xs sm:text-sm text-stone-800 transition-colors focus:outline-none"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label htmlFor="email" className="block text-[10px] font-sans font-bold uppercase tracking-widest text-stone-500 mb-1.5">
                  Official Email Address (Optional)
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. office@shrietrust.org"
                  className="w-full bg-stone-50 border border-stone-200 focus:border-[#D4AF37] focus:bg-white rounded px-4 py-3 font-sans text-xs sm:text-sm text-stone-800 transition-colors focus:outline-none"
                />
              </div>

              {/* Project Requirements */}
              <div>
                <label htmlFor="requirements" className="block text-[10px] font-sans font-bold uppercase tracking-widest text-stone-500 mb-1.5">
                  Demanded Architectural Specifications & Space Parameters *
                </label>
                <textarea
                  id="requirements"
                  name="requirements"
                  required
                  rows={4}
                  value={formData.requirements}
                  onChange={handleChange}
                  placeholder="Explain requested stone types, area of layout, heights, Shikhara tiers, town/village site, or custom requirements..."
                  className="w-full bg-stone-50 border border-stone-200 focus:border-[#D4AF37] focus:bg-white rounded px-4 py-3 font-sans text-xs sm:text-sm text-stone-800 transition-colors focus:outline-none resize-none"
                ></textarea>
              </div>

              {/* Feedback displays */}
              {errorMessage && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded flex items-center gap-2 font-sans">
                  <Info className="h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {successMessage && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded flex gap-2.5 font-sans">
                  <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold">Inquiry Processed</span>
                    <span className="block mt-0.5">{successMessage}</span>
                  </div>
                </div>
              )}

              {/* Submit CTA button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="gold-shimmer relative w-full bg-stone-900 border border-[#D4AF37] hover:bg-[#D4AF37] hover:text-stone-950 font-serif font-semibold text-xs text-[#D4AF37] uppercase tracking-widest py-3.5 px-6 rounded transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Send className="h-3.5 w-3.5" />
                {isSubmitting ? "Broadcasting secure data..." : "Transmit Architectural Request"}
              </button>

            </form>

          </div>

        </div>
      </div>

      {/* FLOATING WHATSAPP CHAT WIDGET - Lower Right */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center border border-white hover:bg-[#128C7E] group"
        title="Direct WhatsApp Helpline"
      >
        <MessageSquare className="h-6 w-6" />
        <span className="absolute right-14 bg-stone-900 border border-[#D4AF37] text-[#D4AF37] text-[10px] font-sans font-bold px-3 py-1.5 rounded-md uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
          WhatsApp Guru Help
        </span>
      </a>

    </section>
  );
}
