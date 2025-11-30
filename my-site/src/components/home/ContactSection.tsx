import React from 'react';
import { Mail, Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section className="py-24 bg-[#0A0A0A] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#D4AF37] text-sm font-medium tracking-wider uppercase">Get In Touch</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4 mb-6">
            Let's Connect
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Ready to explore the world of blockchain and digital assets? 
            We're here to guide you every step of the way.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {/* Email Card */}
          <motion.a
            href="mailto:renardbeharry@foxwiseconsultancy.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-[#D4AF37]/30 transition-all duration-500 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Mail className="w-8 h-8 text-[#D4AF37]" />
            </div>
            <h3 className="text-white font-semibold mb-2">Email Us</h3>
            <p className="text-[#D4AF37] text-sm break-all">
              renardbeharry@foxwiseconsultancy.com
            </p>
          </motion.a>

          {/* Phone Card */}
          <motion.a
            href="tel:+14734106004"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-[#D4AF37]/30 transition-all duration-500 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Phone className="w-8 h-8 text-[#D4AF37]" />
            </div>
            <h3 className="text-white font-semibold mb-2">Call Us</h3>
            <p className="text-[#D4AF37] text-sm">
              1 (473) 410-6004
            </p>
          </motion.a>

          {/* Book Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group p-8 rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#D4AF37]/10 to-transparent text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#B8962E] flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <ArrowRight className="w-8 h-8 text-black" />
            </div>
            <h3 className="text-white font-semibold mb-4">Book a Session</h3>
            <Link to={createPageUrl("Booking")}>
              <Button className="bg-[#D4AF37] hover:bg-[#B8962E] text-black font-semibold rounded-full px-6">
                Schedule Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}