import { Landmark, Compass, Award, Building, BookOpen } from "lucide-react";
import { Review } from "../types";
import MandalaPattern from "./MandalaPattern";

interface HeritageAndReviewsProps {
  reviews: Review[];
}

export default function HeritageAndReviews({ reviews }: HeritageAndReviewsProps) {
  return (
    <section className="relative bg-[#FAF9F6] py-24 border-t border-[#C5A059]/25 overflow-hidden">
      
      {/* Absolute Background Torana and Mandala */}
      <MandalaPattern type="torana" size={400} className="absolute -top-10 right-20 text-stone-300 opacity-20" />
      <MandalaPattern type="mandala" size={500} className="absolute -bottom-40 -left-20 text-stone-300 opacity-15" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HERITAGE & TECH SECTION (Educational block) */}
        <div id="heritage" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-28">
          
          {/* Left Block: Craft summary with icons */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="text-[#C5A059] font-serif uppercase tracking-[0.25em] text-xs font-bold mb-2 block">
                Engineering for a Millennium
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-wider uppercase leading-tight font-[Cinzel] font-black">
                Ancient Heritage & Strict Shastric Code
              </h2>
              <div className="mt-4 w-20 h-0.5 bg-[#D4AF37]"></div>
              <p className="mt-6 text-stone-600 font-sans text-xs sm:text-sm leading-relaxed tracking-wide">
                We craft our temple creations through an exact combination of age-old hand-chiseling craftsmanship and rigorous structural checks. Under Shastric guidelines, we execute stone interlocking without steel support, yielding unmatched structural duration relative to contemporary steel/concrete models.
              </p>
            </div>

            {/* Pillar Grid Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div className="p-5 border border-[#C5A059]/10 bg-white rounded shadow-sm hover:border-[#D4AF37] transition-all">
                <Compass className="h-6 w-6 text-[#D4AF37] mb-3" />
                <h4 className="font-serif font-bold text-stone-900 text-sm uppercase tracking-wider font-[Cinzel] mb-1.5">
                  Vastu Orientation
                </h4>
                <p className="text-stone-500 font-sans text-[11px] leading-relaxed">
                  Magnetic alignment calculations corresponding to solar transits, ensuring holy cosmic compliance.
                </p>
              </div>

              <div className="p-5 border border-[#C5A059]/10 bg-white rounded shadow-sm hover:border-[#D4AF37] transition-all">
                <BookOpen className="h-6 w-6 text-[#D4AF37] mb-3" />
                <h4 className="font-serif font-bold text-stone-900 text-sm uppercase tracking-wider font-[Cinzel] mb-1.5">
                  Shilpa Shastra Proportions
                </h4>
                <p className="text-stone-500 font-sans text-[11px] leading-relaxed">
                  Geometrical equations regulating height, width, and pillar grids down to the millimetric scale, yielding perfect acoustics.
                </p>
              </div>

              <div className="p-5 border border-[#C5A059]/10 bg-white rounded shadow-sm hover:border-[#D4AF37] transition-all">
                <Award className="h-6 w-6 text-[#D4AF37] mb-3" />
                <h4 className="font-serif font-bold text-stone-900 text-sm uppercase tracking-wider font-[Cinzel] mb-1.5">
                  Select Sandstone & Marble
                </h4>
                <p className="text-stone-500 font-sans text-[11px] leading-relaxed">
                  Direct mine procurement of Jodhpur Pink Sandstone, Jaisalmer Golden Lithic, and Makrana pristine white marble.
                </p>
              </div>

              <div className="p-5 border border-[#C5A059]/10 bg-white rounded shadow-sm hover:border-[#D4AF37] transition-all">
                <Building className="h-6 w-6 text-[#D4AF37] mb-3" />
                <h4 className="font-serif font-bold text-stone-900 text-sm uppercase tracking-wider font-[Cinzel] mb-1.5">
                  Millennium Jointure
                </h4>
                <p className="text-stone-500 font-sans text-[11px] leading-relaxed">
                  Dry mortise-and-tenon interlocking stone joins. Resilient to structural decay, settling, and extreme seismology.
                </p>
              </div>

            </div>
          </div>

          {/* Right Block: Artistic visual showcase */}
          <div className="lg:col-span-5 relative">
            <div className="bg-stone-900 border-2 border-[#D4AF37] p-8 sm:p-12 text-center rounded-lg shadow-2xl relative overflow-hidden">
              <MandalaPattern type="shikhara" size={300} className="absolute inset-0 m-auto text-[#D4AF37] opacity-[0.05]" />
              
              <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-[#D4AF37]"></div>
              <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-[#D4AF37]"></div>
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-[#D4AF37]"></div>
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-[#D4AF37]"></div>

              <Landmark className="h-12 w-12 text-[#D4AF37] mx-auto mb-6 animate-pulse" />
              <h3 className="font-serif text-xl sm:text-2xl text-stone-100 font-bold uppercase tracking-widest font-[Cinzel] leading-tight">
                Our Millennium Promise
              </h3>
              <p className="text-[#D4AF37] font-serif uppercase tracking-[0.2em] text-[10px] font-semibold mt-2">
                1000-Year Certificate of Guarantee
              </p>
              <div className="mt-6 w-12 h-px bg-[#D4AF37]/50 mx-auto"></div>
              <p className="mt-6 text-stone-300 font-sans text-xs leading-relaxed tracking-wide">
                "Each temple crafted under chemical-free mineral interlocking is structurally certified to endure for ten centuries against weather weathering, heat contraction, and seismic shift. This represents the holy pledge of the Khimaj Guild of Traditional Craftsmen."
              </p>
              <div className="mt-8 font-serif text-[11px] text-[#D4AF37] tracking-[0.3em] uppercase">
                &bull; SHREEM KHIMAJ &bull;
              </div>
            </div>
          </div>

        </div>

        {/* CLIENT TRUST REVIEWS & TESTIMONIALS */}
        <div id="testimonials" className="border-t border-[#C5A059]/15 pt-20">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#C5A059] font-serif uppercase tracking-[0.2em] text-xs font-semibold block mb-2">
              Voice of the Trustees
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 tracking-wider uppercase leading-tight font-[Cinzel]">
              Client Appreciations & Devotions
            </h3>
            <div className="mt-3 flex items-center justify-center gap-1">
              <span className="w-8 h-px bg-[#D4AF37]"></span>
              <span className="w-1.5 h-1.5 bg-[#D4AF37] rotate-45"></span>
              <span className="w-8 h-px bg-[#D4AF37]"></span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {reviews.map((rev) => (
              <div 
                key={rev.id} 
                className="bg-white border border-[#C5A059]/20 p-6 sm:p-8 rounded relative shadow-md flex flex-col justify-between"
              >
                {/* Visual corners */}
                <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-[#C5A059]/40"></div>
                <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[#C5A059]/40"></div>

                <div>
                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <span key={i} className="text-[#D4AF37] text-md">★</span>
                    ))}
                  </div>

                  <p className="text-stone-700 font-sans text-xs sm:text-sm italic leading-relaxed tracking-wide mb-6">
                    "{rev.text}"
                  </p>
                </div>

                <div className="border-t border-[#C5A059]/10 pt-4 mt-auto">
                  <span className="block font-serif font-bold text-xs uppercase tracking-widest text-[#1A1A1A] font-[Cinzel]">
                    {rev.author}
                  </span>
                  <span className="block text-stone-500 text-[10px] font-sans uppercase tracking-wider font-semibold mt-0.5">
                    {rev.role}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
