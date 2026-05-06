import CTA from "@/components/CTA";
import Testimonials from "@/components/home/Testimonials";

export default function TestimonialsPage() {
  return (
    <>
      <section className="pt-40 pb-10 bg-black relative overflow-hidden">
        {/* Abstract Background Gradient */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-gold/10 via-black to-black pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-4xl">
            <span className="text-gold tracking-[0.2em] uppercase text-sm mb-6 block">Client Testimonials</span>
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-8 text-ivory">
              VOICES OF <span className="text-white/50 italic">EXCELLENCE</span>
            </h1>
            <p className="text-xl text-ivory/70 font-light leading-relaxed">
              Discover how Elite Interiors has transformed ordinary spaces into extraordinary architectural masterpieces, directly from the visionaries who experience our work every day.
            </p>
          </div>
        </div>
      </section>

      {/* Reuse the Testimonials component from the home page */}
      <Testimonials />
      
      <CTA />
    </>
  );
}
