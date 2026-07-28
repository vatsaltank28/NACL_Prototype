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
          
          <div className="flex items-center gap-2 sm:gap-6">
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

            {/* Top Right Story Tag Button (Desktop & Tablet) */}
            <button
              onClick={() => setShowStoryModal(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all duration-300 bg-accent/15 border-accent/40 text-accent hover:bg-accent hover:text-primary shadow-sm hover:shadow-accent/30"
              title="Open Curved Ring Archive Story"
            >
              <Sparkles size={14} className="animate-spin-slow" />
              <span>Story</span>
            </button>

            {/* Top Right Sound Toggle Button (Desktop & Tablet) */}
            <button 
              onClick={toggleMute}
              className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-300 ${
                isMuted 
                  ? "bg-secondary/10 hover:bg-accent/20 border-secondary/20 hover:border-accent text-secondary hover:text-accent shadow-sm"
                  : "bg-accent/20 border-accent/60 text-accent shadow-[0_0_15px_rgba(255,107,0,0.2)]"
              }`}
              title={isMuted ? "Turn Peaceful Sound On" : "Mute Peaceful Sound"}
            >
              {isMuted ? (
                <>
                  <VolumeX size={16} className="text-additional/80" />
                  <span className="hidden md:inline">Sound Off</span>
                </>
              ) : (
                <>
                  <Volume2 size={16} className="text-accent animate-pulse" />
                  <span className="hidden md:inline text-accent">Sound On</span>
                </>
              )}
            </button>

            <button 
              className="md:hidden z-50 p-2 hover:bg-secondary/10 rounded-full text-white"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed inset-0 bg-primary/95 backdrop-blur-xl z-40 flex flex-col justify-center items-center text-xl gap-6 px-6"
            >
              <Link href="/events" className="hover:text-accent transition-colors font-bold text-2xl" onClick={() => setIsOpen(false)}>
                Experiences
              </Link>
              <Link href="/community" className="hover:text-accent transition-colors font-bold text-2xl" onClick={() => setIsOpen(false)}>
                Community
              </Link>

              <button 
                onClick={() => { setIsOpen(false); setShowStoryModal(true); }}
                className="flex items-center gap-2.5 px-6 py-3 rounded-full bg-accent text-primary font-extrabold hover:bg-white transition-colors text-lg uppercase tracking-wider shadow-lg"
              >
                <Sparkles size={18} /> Story Archive
              </button>

              <button 
                onClick={toggleMute}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold border border-secondary/20 text-additional hover:text-white"
              >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} className="text-accent" />}
                <span>{isMuted ? "Turn Ambient Sound On" : "Ambient Sound Active"}</span>
              </button>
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
