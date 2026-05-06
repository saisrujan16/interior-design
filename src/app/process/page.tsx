import CTA from "@/components/CTA";
import Process from "@/components/home/Process";

export default function ProcessPage() {
  return (
    <>
      <section className="pt-40 pb-10 bg-obsidian relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl">
            <span className="text-gold tracking-[0.2em] uppercase text-sm mb-6 block">Our Methodology</span>
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-8">
              THE ART OF <span className="text-white/50 italic">EXECUTION</span>
            </h1>
            <p className="text-xl text-ivory/70 font-light leading-relaxed">
              We approach every project with scientific precision and artistic vision. Our proprietary methodology ensures that from the initial concept to the final handover, the process is as flawless as the finished masterpiece.
            </p>
          </div>
        </div>
      </section>

      {/* Reuse the highly animated Process component from the home page */}
      <Process />
      
      <CTA />
    </>
  );
}
