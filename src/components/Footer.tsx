import Link from "next/link";
import { ArrowUpRight, Camera, Briefcase, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <span className="font-heading text-3xl font-bold tracking-tighter text-ivory">
                ELITE<span className="text-gold">.</span>
              </span>
            </Link>
            <p className="text-white/60 max-w-sm">
              Crafting premium futuristic interiors for the elite. Based in Kondapur, Hyderabad, we transform spaces into architectural masterpieces.
            </p>
            <div className="flex gap-4">
              <a href="#" className="interactive w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold transition-colors">
                <Camera className="w-4 h-4" />
              </a>
              <a href="#" className="interactive w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold transition-colors">
                <Briefcase className="w-4 h-4" />
              </a>
              <a href="#" className="interactive w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold transition-colors">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-heading text-ivory mb-6">Navigation</h4>
            <ul className="space-y-4">
              {["Home", "About", "Services", "Portfolio", "3D Experience"].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(' ', '-')}`} className="interactive text-white/60 hover:text-gold transition-colors flex items-center group">
                    {item}
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading text-ivory mb-6">Information</h4>
            <ul className="space-y-4">
              {["Process", "Testimonials", "Blog", "FAQ", "Contact"].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase()}`} className="interactive text-white/60 hover:text-gold transition-colors flex items-center group">
                    {item}
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading text-ivory mb-6">Contact</h4>
            <ul className="space-y-4 text-white/60">
              <li>Level 5, Signature Tower</li>
              <li>Kondapur, Hyderabad</li>
              <li>Telangana 500084</li>
              <li className="pt-4">
                <a href="mailto:hello@eliteinteriors.com" className="interactive text-gold hover:text-ivory transition-colors">
                  hello@eliteinteriors.com
                </a>
              </li>
              <li>
                <a href="tel:+919876543210" className="interactive hover:text-gold transition-colors">
                  +91 98765 43210
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-sm text-white/40">
          <p>&copy; {new Date().getFullYear()} Elite Interiors. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="interactive hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="interactive hover:text-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
