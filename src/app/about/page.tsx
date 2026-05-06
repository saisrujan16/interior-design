import Image from "next/image";
import CTA from "@/components/CTA";

export default function AboutPage() {
  return (
    <>
      <section className="pt-40 pb-20 bg-obsidian relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl">
            <span className="text-gold tracking-[0.2em] uppercase text-sm mb-6 block">Our Heritage</span>
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-8">
              PIONEERING <span className="text-white/50 italic">FUTURISTIC</span> LUXURY
            </h1>
            <p className="text-xl text-ivory/70 font-light leading-relaxed">
              Founded in Kondapur, Hyderabad, Elite Interiors was born from a vision to disrupt traditional interior design. We merge avant-garde architectural principles with state-of-the-art materials to create environments that belong in the future.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-black">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="aspect-square bg-neutral-900 rounded-3xl relative overflow-hidden flex items-center justify-center border border-white/10">
              <Image 
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1200"
                alt="Elite Interiors Studio"
                fill
                className="object-cover opacity-80"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <span className="text-gold font-heading text-4xl opacity-50 relative z-10 bottom-8 absolute">Studio Elite</span>
            </div>
            <div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">The Philosophy</h2>
              <p className="text-ivory/60 leading-relaxed mb-6">
                We believe that true luxury is invisible. It’s felt in the seamless integration of technology, the perfect acoustic balance of a room, and the intuitive flow of a space. Our designs are not just visually stunning; they are engineered for exceptional living.
              </p>
              <p className="text-ivory/60 leading-relaxed">
                By utilizing parametric design techniques and sourcing the rarest materials globally, our team of visionary architects and master craftsmen ensure that every project is a unique masterpiece, unrepeatable and entirely bespoke.
              </p>
              
              <div className="grid grid-cols-2 gap-8 mt-12">
                <div>
                  <h4 className="text-4xl font-bold text-gold mb-2">15+</h4>
                  <p className="text-sm uppercase tracking-widest text-ivory/50">Years of Mastery</p>
                </div>
                <div>
                  <h4 className="text-4xl font-bold text-gold mb-2">200+</h4>
                  <p className="text-sm uppercase tracking-widest text-ivory/50">Elite Projects</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
