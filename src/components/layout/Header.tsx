"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Volume2, VolumeX, Sparkles } from "lucide-react";
import { useState } from "react";
import { useSound } from "./SoundContext";
import CurvedRingArchive from "@/components/3d/CurvedRingArchive";
import CitySelector from "@/components/layout/CitySelector";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [showStoryModal, setShowStoryModal] = useState(false);
  const { isMuted, toggleMute } = useSound();

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 text-secondary bg-primary/40 backdrop-blur-md border-b border-secondary/5 px-6 py-4">
        <nav className="flex justify-between items-center max-w-7xl mx-auto">
          <Link href="/" className="flex items-center gap-2.5 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <motion.img
              src="/logo.png"
              alt="NACL Logo"
              className="w-7 h-7 rounded-full object-cover border border-secondary/10 group-hover:scale-105 transition-transform duration-300"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            />
            <motion.div 
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-2.5xl font-black tracking-tighter text-white group-hover:text-accent transition-colors"
            >
              NACL
            </motion.div>
          </Link>
          
          <div className="flex items-center gap-3 sm:gap-6">
            <div className="hidden md:flex gap-6 items-center font-medium">
              <Link href="/events" className="text-additional hover:text-accent transition-colors">
                Experiences
              </Link>
              <Link href="/community" className="text-additional hover:text-accent transition-colors">
                Community
              </Link>
            </div>

            {/* City Hub Selector */}
            <CitySelector />

            {/* Top Right Story Tag Button (Desktop Only) */}
            <button
              onClick={() => setShowStoryModal(true)}
              className="hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all duration-300 bg-accent/15 border-accent/40 text-accent hover:bg-accent hover:text-primary shadow-sm min-h-[40px]"
              title="Open Curved Ring Archive Story"
            >
              <Sparkles size={14} className="animate-spin-slow" />
              <span>Story</span>
            </button>

            {/* Top Right Sound Toggle Button (Desktop Only) */}
            <button 
              onClick={toggleMute}
              className={`hidden md:flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all duration-300 min-h-[40px] ${
                isMuted 
                  ? "bg-secondary/10 hover:bg-accent/20 border-secondary/20 hover:border-accent text-secondary hover:text-accent shadow-sm"
                  : "bg-accent/20 border-accent/60 text-accent shadow-[0_0_15px_rgba(255,107,0,0.2)]"
              }`}
              title={isMuted ? "Turn Peaceful Sound On" : "Mute Peaceful Sound"}
            >
              {isMuted ? (
                <>
                  <VolumeX size={16} className="text-additional/80" />
                  <span className="hidden lg:inline">Sound Off</span>
                </>
              ) : (
                <>
                  <Volume2 size={16} className="text-accent animate-pulse" />
                  <span className="hidden lg:inline text-accent">Sound On</span>
                </>
              )}
            </button>

            {/* Mobile Hamburger Toggle (Phones & Tablets) */}
            <button 
              className="md:hidden z-50 min-w-[48px] min-h-[48px] flex items-center justify-center rounded-full hover:bg-secondary/10 text-white transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Slide-Out Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed inset-0 bg-primary/98 backdrop-blur-2xl z-40 flex flex-col justify-between p-8 pt-28 text-white overflow-y-auto"
            >
              {/* Drawer Top Branding */}
              <div className="space-y-6 max-w-sm mx-auto w-full text-center">
                <span className="text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-accent/20 text-accent border border-accent/30">
                  NACL Navigation Drawer
                </span>
                
                <div className="flex flex-col gap-4 w-full">
                  <Link 
                    href="/" 
                    className="w-full min-h-[52px] flex items-center justify-center rounded-2xl bg-secondary/5 hover:bg-accent/20 border border-secondary/10 hover:border-accent/40 text-lg font-bold transition-all"
                    onClick={() => setIsOpen(false)}
                  >
                    Home
                  </Link>

                  <Link 
                    href="/events" 
                    className="w-full min-h-[52px] flex items-center justify-center rounded-2xl bg-secondary/5 hover:bg-accent/20 border border-secondary/10 hover:border-accent/40 text-lg font-bold transition-all"
                    onClick={() => setIsOpen(false)}
                  >
                    Experiences
                  </Link>

                  <Link 
                    href="/community" 
                    className="w-full min-h-[52px] flex items-center justify-center rounded-2xl bg-secondary/5 hover:bg-accent/20 border border-secondary/10 hover:border-accent/40 text-lg font-bold transition-all"
                    onClick={() => setIsOpen(false)}
                  >
                    Community
                  </Link>

                  <button 
                    onClick={() => { setIsOpen(false); setShowStoryModal(true); }}
                    className="w-full min-h-[52px] flex items-center justify-center gap-2.5 rounded-2xl bg-accent text-primary font-extrabold text-base uppercase tracking-wider shadow-lg hover:bg-white transition-colors"
                  >
                    <Sparkles size={18} /> Story Archive
                  </button>

                  <button 
                    onClick={toggleMute}
                    className="w-full min-h-[48px] flex items-center justify-center gap-2 rounded-2xl border border-secondary/15 text-additional hover:text-white text-xs font-bold transition-colors"
                  >
                    {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} className="text-accent animate-pulse" />}
                    <span>{isMuted ? "Enable Ambient Sound" : "Mute Ambient Sound"}</span>
                  </button>
                </div>
              </div>

              {/* Drawer Bottom Footer Info */}
              <div className="text-center pt-8 border-t border-secondary/10 text-xs text-additional/60 space-y-2 max-w-sm mx-auto w-full">
                <p className="font-semibold text-white">NaCl Active Culture Club</p>
                <p className="text-[10px]">Bangalore · Mumbai · Coimbatore</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Story Modal - Curved Ring Archive */}
      <AnimatePresence>
        {showStoryModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-2xl flex flex-col"
          >
            {/* Modal Header */}
            <div className="absolute top-6 right-6 z-[110] flex items-center gap-4">
              <button
                onClick={() => setShowStoryModal(false)}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-widest border border-white/20 backdrop-blur-md transition-all duration-300"
              >
                <X size={16} /> Close Story
              </button>
            </div>

            <div className="flex-1 w-full h-full">
              <CurvedRingArchive theme="dark" accent="orange" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
