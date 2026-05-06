import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-20 bg-obsidian min-h-screen relative overflow-hidden">
      
      {/* Premium Office Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <Image 
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=2000"
          alt="Premium Office Interior"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-3xl mb-16">
          <span className="text-gold tracking-[0.2em] uppercase text-sm mb-6 block">Get in Touch</span>
          <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6">
            CONNECT WITH <span className="text-white/50 italic">ELITE</span>
          </h1>
          <p className="text-xl text-ivory/70 font-light">
            We are available for select projects globally, with our primary operations based in Hyderabad.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="glass p-8 md:p-12 rounded-3xl border-white/5">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-ivory/60 uppercase tracking-widest">First Name</label>
                  <Input className="bg-black/50 border-white/10 focus-visible:ring-gold h-12" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-ivory/60 uppercase tracking-widest">Last Name</label>
                  <Input className="bg-black/50 border-white/10 focus-visible:ring-gold h-12" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-ivory/60 uppercase tracking-widest">Email</label>
                <Input type="email" className="bg-black/50 border-white/10 focus-visible:ring-gold h-12" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-ivory/60 uppercase tracking-widest">Subject</label>
                <Input className="bg-black/50 border-white/10 focus-visible:ring-gold h-12" placeholder="Project Inquiry" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-ivory/60 uppercase tracking-widest">Message</label>
                <Textarea className="bg-black/50 border-white/10 focus-visible:ring-gold min-h-[150px]" placeholder="Tell us about your space..." />
              </div>
              <Button className="w-full bg-gold text-obsidian hover:bg-ivory h-14 text-lg mt-4">
                Send Message
              </Button>
            </form>
          </div>

          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-heading font-bold mb-6 text-gold">Studio Address</h3>
              <div className="flex items-start gap-4 text-ivory/70">
                <MapPin className="w-6 h-6 text-gold shrink-0 mt-1" />
                <p className="text-lg leading-relaxed">
                  Level 5, Signature Tower<br />
                  Botanical Garden Road, Kondapur<br />
                  Hyderabad, Telangana 500084<br />
                  India
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-heading font-bold mb-6 text-gold">Contact Details</h3>
              <div className="space-y-4">
                <a href="mailto:hello@eliteinteriors.com" className="flex items-center gap-4 text-ivory/70 hover:text-gold transition-colors text-lg">
                  <Mail className="w-6 h-6 shrink-0" />
                  hello@eliteinteriors.com
                </a>
                <a href="tel:+919876543210" className="flex items-center gap-4 text-ivory/70 hover:text-gold transition-colors text-lg">
                  <Phone className="w-6 h-6 shrink-0" />
                  +91 98765 43210
                </a>
              </div>
            </div>

            <div className="p-8 border border-gold/20 rounded-2xl bg-gold/5 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/10 via-transparent to-transparent" />
              <h4 className="font-heading font-bold text-xl mb-2 relative z-10">Private Consultations</h4>
              <p className="text-ivory/60 mb-6 relative z-10">Prefer a dedicated one-on-one session with our lead architects?</p>
              <a href="/book-consultation" className="inline-flex items-center justify-center font-medium h-10 px-4 py-2 border border-gold text-gold hover:bg-gold hover:text-obsidian rounded-md relative z-10 transition-colors">Book Now</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
