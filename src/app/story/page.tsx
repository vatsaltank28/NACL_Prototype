"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const CurvedRingArchive = dynamic(
  () => import("@/components/3d/CurvedRingArchive"),
  {
    ssr: false,
    loading: () => (
      <div className="relative w-full h-screen bg-black flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full border-2 border-accent border-t-transparent animate-spin" />
          <span className="text-xs font-bold uppercase tracking-widest text-accent animate-pulse">
            Initializing 3D Archive...
          </span>
        </div>
      </div>
    ),
  }
);

export default function StoryPage() {
  return (
    <main className="relative w-full h-screen bg-black overflow-hidden">
      <div className="absolute top-6 left-6 z-50">
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-widest border border-white/20 backdrop-blur-md transition-all"
        >
          <ArrowLeft size={16} /> Back to NACL
        </Link>
      </div>

      <CurvedRingArchive theme="dark" accent="orange" />
    </main>
  );
}
