import React from 'react';
import { School, MapPin, Heart, Presentation } from "lucide-react";
import { motion } from "framer-motion";

export default function ImpactSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-[#0A0A0A] to-[#0F0F0F] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-[#D4AF37]/5 rounded-full blur-3xl" />
      
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#D4AF37] text-sm font-medium tracking-wider uppercase">Proven Track Record</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mt-4 mb-6">
              Educating the Next Generation of
              <span className="block text-[#D4AF37]">Global Leaders</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              We believe in giving back. Through our complimentary seminar series, we've been privileged to 
              introduce blockchain and digital asset technologies to students across Grenada, preparing 
              them for the digital economy of tomorrow.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              Beyond our educational outreach, we actively deliver presentations and consultations for 
              businesses, organizations, and events—bringing Web3 expertise wherever it's needed.
            </p>

            {/* Stats cards */}
            <div className="grid grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                <School className="w-7 h-7 text-[#D4AF37] mb-3" />
                <div className="text-2xl font-bold text-white mb-1">8</div>
                <div className="text-xs text-gray-500">Institutions</div>
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                <Presentation className="w-7 h-7 text-[#D4AF37] mb-3" />
                <div className="text-2xl font-bold text-white mb-1">10+</div>
                <div className="text-xs text-gray-500">Presentations</div>
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                <Heart className="w-7 h-7 text-[#D4AF37] mb-3" />
                <div className="text-2xl font-bold text-white mb-1">100%</div>
                <div className="text-xs text-gray-500">Complimentary</div>
              </div>
            </div>
          </motion.div>

          {/* Institutions list */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/10 to-transparent rounded-3xl" />
            <div className="relative p-8 md:p-10 rounded-3xl border border-[#D4AF37]/20 bg-[#0A0A0A]/80 backdrop-blur">
              <div className="flex items-center gap-3 mb-8">
                <MapPin className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-white font-medium">Grenada, Caribbean</span>
              </div>

              <h3 className="text-xl font-semibold text-white mb-6">Institutions Reached</h3>
              
              <div className="space-y-4">
                <div>
                  <p className="text-[#D4AF37] text-sm font-medium mb-3">High Schools (6)</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "J.W Fletcher Catholic Secondary School (JWFCSS)", 
                      "St. Andrew's Anglican Secondary School (SAASS)", 
                      "Presentation Brothers College (PBC)", 
                      "St. Joseph's Convent Grenville (SJCG)", 
                      "Grenada Christian Academy (GCA)", 
                      "Grenville Secondary School (GSS)"
                    ].map((school, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1.5 rounded-full bg-white/5 text-gray-400 text-xs"
                      >
                        {school}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5">
                  <p className="text-[#D4AF37] text-sm font-medium mb-3">Tertiary Institutions (2)</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "St. George's University (SGU)", 
                      "T.A. Marryshow Community College (TAMCC)"
                    ].map((school, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1.5 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] text-xs border border-[#D4AF37]/20"
                      >
                        {school}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5">
                <p className="text-gray-500 text-sm italic">
                  "Empowering the next generation with blockchain knowledge."
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}