import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";

export default function BookConsultationPage() {
  return (
    <div className="pt-32 pb-20 bg-black min-h-screen relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 mask-image-linear-left pointer-events-none">
        <Image 
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury Architecture"
          fill
          className="object-cover object-center"
          sizes="50vw"
          priority
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-2xl mb-16">
          <span className="text-gold tracking-[0.2em] uppercase text-sm mb-6 block">Exclusive Service</span>
          <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-tight">
            BOOK A PRIVATE <br />
            <span className="text-gold italic">CONSULTATION</span>
          </h1>
          <p className="text-xl text-ivory/70 font-light">
            Take the first step towards realizing your architectural vision. Provide us with a brief overview of your project, and our principal architect will be in touch.
          </p>
        </div>

        <div className="max-w-2xl glass p-8 md:p-12 rounded-3xl border-white/5">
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
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm text-ivory/60 uppercase tracking-widest">Email</label>
                <Input type="email" className="bg-black/50 border-white/10 focus-visible:ring-gold h-12" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-ivory/60 uppercase tracking-widest">Phone Number</label>
                <Input type="tel" className="bg-black/50 border-white/10 focus-visible:ring-gold h-12" placeholder="+91" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-ivory/60 uppercase tracking-widest">Project Type</label>
              <select className="flex h-12 w-full items-center justify-between rounded-md border border-white/10 bg-black/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold disabled:cursor-not-allowed disabled:opacity-50 appearance-none text-ivory">
                <option value="" disabled selected>Select an option</option>
                <option value="residential">Luxury Residential</option>
                <option value="commercial">Commercial Space</option>
                <option value="hospitality">Hospitality</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-ivory/60 uppercase tracking-widest">Estimated Budget (INR)</label>
              <select className="flex h-12 w-full items-center justify-between rounded-md border border-white/10 bg-black/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold disabled:cursor-not-allowed disabled:opacity-50 appearance-none text-ivory">
                <option value="" disabled selected>Select an option</option>
                <option value="50l-1cr">50L - 1Cr</option>
                <option value="1cr-5cr">1Cr - 5Cr</option>
                <option value="5cr+">5Cr+</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-ivory/60 uppercase tracking-widest">Project Details</label>
              <Textarea className="bg-black/50 border-white/10 focus-visible:ring-gold min-h-[150px]" placeholder="Location, timeline, and vision..." />
            </div>

            <Button className="w-full bg-gold text-obsidian hover:bg-ivory h-14 text-lg mt-8">
              Submit Request
            </Button>
            <p className="text-center text-xs text-ivory/40 mt-4">
              Your information is strictly confidential.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
