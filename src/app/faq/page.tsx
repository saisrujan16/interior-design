"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import CTA from "@/components/CTA";

const faqs = [
  {
    question: "What is your typical project timeline?",
    answer: "Our turnkey residential projects typically range from 4 to 6 months, while commercial suites may take 3 to 5 months. The exact timeline is meticulously mapped out during the Blueprint Phase, ensuring absolute transparency and zero delays."
  },
  {
    question: "Do you handle execution or just the design?",
    answer: "We are an end-to-end turnkey architectural firm. We handle everything from the initial spatial planning and 3D VR simulations to material procurement, structural engineering, and final execution. You deal with one elite team."
  },
  {
    question: "How do you source your materials and furniture?",
    answer: "We source our materials globally, partnering with exclusive quarries in Italy for marble, and premium fabricators in Germany for bespoke hardware. Our furniture is custom-crafted specifically for your spatial dimensions to guarantee absolute uniqueness."
  },
  {
    question: "Is it possible to view my project in VR before construction?",
    answer: "Absolutely. As part of 'The Simulation' phase, we provide hyper-realistic VR walkthroughs. This allows you to experience the lighting, spatial flow, and material textures of your future space before a single brick is laid."
  },
  {
    question: "What is your consultation process?",
    answer: "It begins with an exclusive discovery session with our lead architects. We discuss your lifestyle, aesthetic aspirations, and spatial requirements. From there, we develop a preliminary architectural blueprint tailored to your exact vision."
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <section className="pt-40 pb-32 bg-black min-h-screen relative overflow-hidden">
        
        {/* Abstract Background Gradient */}
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-gold/5 via-black to-black pointer-events-none" />

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <span className="text-gold tracking-[0.2em] uppercase text-sm mb-6 block">Inquiries</span>
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-8 text-ivory">
              COMMON <span className="text-white/50 italic">QUESTIONS</span>
            </h1>
            <p className="text-xl text-ivory/70 font-light leading-relaxed max-w-2xl mx-auto">
              Clarity is the ultimate luxury. Here are the answers to the most frequent inquiries regarding our architectural process.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              
              return (
                <div 
                  key={index} 
                  className={`glass rounded-2xl border transition-all duration-500 overflow-hidden ${
                    isOpen ? "border-gold/30 bg-white/5" : "border-white/5 bg-transparent hover:border-white/20 hover:bg-white/5"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full px-8 py-6 flex justify-between items-center text-left focus:outline-none interactive"
                  >
                    <span className={`font-heading text-xl md:text-2xl transition-colors duration-300 ${isOpen ? "text-gold" : "text-ivory"}`}>
                      {faq.question}
                    </span>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 flex-shrink-0 ml-4 ${isOpen ? "border-gold bg-gold text-black" : "border-white/20 text-ivory"}`}>
                      {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                    </div>
                  </button>
                  
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                      >
                        <div className="px-8 pb-8 text-ivory/60 leading-relaxed text-lg">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      
      <CTA />
    </>
  );
}
