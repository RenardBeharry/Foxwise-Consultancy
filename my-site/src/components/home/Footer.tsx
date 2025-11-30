import React from 'react';
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Instagram, Facebook, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 bg-[#050505] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6929b3b1f01c6ee702edc1ac/d02c6b216_FoxwiseConsultancyLightGold.png"
                alt="Foxwise Consultancy"
                className="h-10"
              />
            </div>

            {/* Links */}
            <div className="flex items-center gap-8">
              <a href="#services" className="text-gray-400 hover:text-[#D4AF37] text-sm transition-colors">
                Services
              </a>
              <Link to={createPageUrl("Booking")} className="text-gray-400 hover:text-[#D4AF37] text-sm transition-colors">
                Book Consultation
              </Link>
              <a href="mailto:renardbeharry@foxwiseconsultancy.com" className="text-gray-400 hover:text-[#D4AF37] text-sm transition-colors">
                Contact
              </a>
            </div>

            {/* Social Media */}
            <div className="flex items-center gap-4">
              <a 
                href="https://www.instagram.com/foxwiseconsultancy?igsh=MWVnazVpOXV2eWMxMQ%3D%3D&utm_source=qr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://www.facebook.com/profile.php?id=61581916233400" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="https://www.linkedin.com/company/foxwiseconsultancy/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center pt-6 border-t border-white/5">
            <p className="text-gray-600 text-sm">
              © {new Date().getFullYear()} Foxwise Consultancy. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}