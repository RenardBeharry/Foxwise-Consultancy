import React from 'react';
import { 
  MessageSquare, 
  Settings, 
  Users, 
  GraduationCap, 
  User, 
  Mic 
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: MessageSquare,
    title: "Strategy Consultations",
    description: "Expert guidance on blockchain system strategies and technology implementation for your organization.",
    features: ["Technology Assessment", "Roadmap Planning", "Risk Analysis"]
  },
  {
    icon: Settings,
    title: "Web3 Setup & Configuration",
    description: "Complete walkthrough and setup of Web3 technologies, wallets, and decentralized applications.",
    features: ["Wallet Setup", "DApp Integration", "Security Best Practices"]
  },
  {
    icon: GraduationCap,
    title: "Seminars & Workshops",
    description: "Educational sessions designed to demystify blockchain and digital assets for any audience.",
    features: ["Group Training", "Hands-on Labs", "Custom Curriculum"]
  },
  {
    icon: User,
    title: "One-on-One Sessions",
    description: "Personalized coaching tailored to your specific needs and learning pace.",
    features: ["Flexible Scheduling", "Personalized Content", "Follow-up Support"]
  },
  {
    icon: Mic,
    title: "Panel Discussions",
    description: "Available as a speaker or presenter for events, conferences, and industry panels.",
    features: ["Keynote Speaking", "Panel Moderation", "Q&A Sessions"]
  },
  {
    icon: Users,
    title: "Corporate Training",
    description: "Comprehensive training programs for teams and organizations of all sizes.",
    features: ["Team Workshops", "Executive Briefings", "Ongoing Consultation"]
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-[#0A0A0A] relative">
      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#D4AF37] text-sm font-medium tracking-wider uppercase">What We Offer</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4 mb-6">
            Our Services
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Comprehensive blockchain and digital asset consultancy services for businesses, 
            individuals, non-profits, and educational institutions.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-[#D4AF37]/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-[#D4AF37]/30 transition-all duration-500 h-full">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-7 h-7 text-[#D4AF37]" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-[#D4AF37] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-center gap-2 text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client types */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 text-center"
        >
          <p className="text-gray-500 mb-6">Services available to:</p>
          <div className="flex flex-wrap justify-center gap-4">
            {["Businesses", "Individuals", "Non-Profits", "Educational Institutions"].map((type, idx) => (
              <span 
                key={idx}
                className="px-5 py-2 rounded-full border border-[#D4AF37]/20 text-[#D4AF37]/80 text-sm"
              >
                {type}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}