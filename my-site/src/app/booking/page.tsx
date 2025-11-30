// src/app/booking/page.tsx
import { createClient } from '@supabase/supabase-js';
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ArrowLeft, CalendarIcon, CheckCircle, Loader2 } from "lucide-react";
import Link from 'next/link';
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

// Simple page URL helper (fixes the red line on createPageUrl)
const createPageUrl = (page: "Home" | "Booking") => {
  return page === "Home" ? "/" : "/booking";
};

// Supabase client – reads from .env.local or Vercel
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const services = [
  { value: "consultation", label: "Strategy Consultation" },
  { value: "web3-setup", label: "Web3 Setup & Configuration" },
  { value: "seminar", label: "Seminar" },
  { value: "workshop", label: "Workshop" },
  { value: "one-on-one", label: "One-on-One Session" },
  { value: "panel-discussion", label: "Panel Discussion / Speaking" }
];

const clientTypes = [
  { value: "individual", label: "Individual" },
  { value: "business", label: "Business" },
  { value: "non-profit", label: "Non-Profit Organization" },
  { value: "educational", label: "Educational Institution" }
];

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
];

export default function Booking() {
  const [formData, setFormData] = useState({
    client_name: '',
    email: '',
    phone: '',
    client_type: '',
    service: '',
    preferred_date: null as Date | null,
    preferred_time: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (field: keyof typeof formData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('bookings')
        .insert({
          client_name: formData.client_name,
          email: formData.email,
          phone: formData.phone || null,
          client_type: formData.client_type || null,
          service: formData.service,
          preferred_date: formData.preferred_date ? format(formData.preferred_date, 'yyyy-MM-dd') : null,
          preferred_time: formData.preferred_time || null,
          message: formData.message || null,
          status: 'pending'
        });

      if (error) throw error;

      setIsSuccess(true);
    } catch (err) {
      console.error('Booking failed:', err);
      alert('Submission failed. Please try again or email us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] relative">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <div className="relative z-10 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <Link href={createPageUrl("Home")} className="inline-flex items-center gap-2 text-gray-400 hover:text-[#D4AF37] transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8962E] flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-black" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">Booking Confirmed!</h2>
              <p className="text-gray-400 mb-8 max-w-md mx-auto">
                Thank you! We’ll review your request and contact you within 24–48 hours.
              </p>
              <Link href={createPageUrl("Home")}>
                <Button className="bg-[#D4AF37] hover:bg-[#B8962E] text-black font-semibold rounded-full px-8">
                  Return Home
                </Button>
              </Link>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-center mb-12">
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6929b3b1f01c6ee702edc1ac/d02c6b216_FoxwiseConsultancyLightGold.png"
                  alt="Foxwise Consultancy"
                  className="h-16 mx-auto mb-6"
                />
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Book a Consultation</h1>
                <p className="text-gray-400 max-w-xl mx-auto">
                  Select your preferred service and date, and we’ll get in touch.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* === Your Information === */}
                <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.02]">
                  <h2 className="text-xl font-semibold text-white mb-6">Your Information</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-gray-300">Full Name *</Label>
                      <Input required value={formData.client_name} onChange={(e) => handleChange('client_name', e.target.value)} className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-[#D4AF37]" placeholder="Enter your full name" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-gray-300">Email Address *</Label>
                      <Input type="email" required value={formData.email} onChange={(e) => handleChange('email', e.target.value)} className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-[#D4AF37]" placeholder="your@email.com" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-gray-300">Phone Number</Label>
                      <Input value={formData.phone} onChange={(e) => handleChange('phone', e.target.value)} className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-[#D4AF37]" placeholder="+1 (473) 000-0000" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-gray-300">Client Type *</Label>
                      <Select value={formData.client_type} onValueChange={(v) => handleChange('client_type', v)}>
                        <SelectTrigger className="bg-white/5 border-white/10 text-white focus:ring-[#D4AF37]">
                          <SelectValue placeholder="Select client type" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#1A1A1A] border-white/10">
                          {clientTypes.map(type => (
                            <SelectItem key={type.value} value={type.value} className="text-white hover:bg-[#D4AF37]/20">
                              {type.label}
                            </SelectItem>
                          ))}
