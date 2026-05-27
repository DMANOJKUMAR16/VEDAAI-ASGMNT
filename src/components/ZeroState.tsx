import React from "react";
import { motion } from "motion/react";
import { Plus } from "lucide-react";

interface ZeroStateProps {
  onStartCreation: () => void;
}

export default function ZeroState({ onStartCreation }: ZeroStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      id="zero-state-dashboard"
      className="flex flex-col items-center justify-center py-16 px-4 md:py-24 text-center select-none"
    >
      {/* Pixel-Perfect Representation of VedaAI's Magnifying Glass "No Assignments" Illustration */}
      <div className="relative w-64 h-64 mb-6 flex items-center justify-center">
        {/* Soft circle background container */}
        <div className="absolute inset-0 m-auto w-52 h-52 bg-[#ebf1f6]/70 rounded-full" />

        {/* Dynamic high-contrast Vector elements as depicted in PDF export */}
        <svg viewBox="0 0 200 200" className="w-56 h-56 relative z-10 overflow-visible">
          {/* Decorative Sparkle Stars */}
          <path
            d="M 120 25 L 122 32 L 129 34 L 122 36 L 120 43 L 118 36 L 111 34 L 118 32 Z"
            fill="#a5b4fc"
            className="animate-pulse"
          />
          <path
            d="M 35 125 L 37 131 L 43 133 L 37 135 L 35 141 L 33 135 L 27 133 L 33 131 Z"
            fill="#2563eb"
            className="animate-bounce"
            style={{ animationDuration: "3s" }}
          />
          
          {/* Dotted spiral/lasso curve drawn like a stroke */}
          <path
            d="M 130 65 C 110 50, 100 85, 80 75 C 60 65, 30 115, 65 105"
            fill="none"
            stroke="#111827"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="4 4"
            className="opacity-75"
          />

          {/* Blue solid bubble dot */}
          <circle cx="165" cy="115" r="5" fill="#3b82f6" />

          {/* Dotted menu/option floating block helper */}
          <g transform="translate(135, 75)">
            <rect width="36" height="18" rx="5" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
            <circle cx="10" cy="9" r="2.5" fill="#94a3b8" />
            <circle cx="26" cy="9" r="2.5" fill="#cbd5e1" />
          </g>

          {/* Document page illustration sheet */}
          <g transform="translate(72, 78) rotate(-5)">
            <rect width="48" height="64" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" className="shadow-md" />
            {/* Mock text lines on paper */}
            <line x1="8" y1="12" x2="32" y2="12" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
            <line x1="8" y1="20" x2="40" y2="20" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
            <line x1="8" y1="28" x2="40" y2="28" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
            <line x1="8" y1="36" x2="24" y2="36" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
            <line x1="8" y1="44" x2="36" y2="44" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
            <line x1="8" y1="52" x2="32" y2="52" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Magnifying Glass looking glass focusing over document */}
          <g transform="translate(45, 45)">
            {/* Magnifying visual lens outline shadow */}
            <circle cx="80" cy="80" r="32" fill="#ffffff" stroke="#cbd5e1" strokeWidth="4" className="shadow-lg" />
            
            {/* Thick soft red inner warning X */}
            <circle cx="80" cy="80" r="16" fill="#fee2e2" />
            
            {/* Crisp Clean Red X Symbol */}
            <path
              d="M 74 74 L 86 86 M 86 74 L 74 86"
              stroke="#ef4444"
              strokeWidth="4"
              strokeLinecap="round"
            />
            
            {/* Magnifying Glass stem / handle */}
            <path
              d="M 103 103 L 124 124"
              stroke="#cbd5e1"
              strokeWidth="10"
              strokeLinecap="round"
            />
            {/* Glass handle inner accent strip */}
            <path
              d="M 104 104 L 123 123"
              stroke="#94a3b8"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>

      {/* Primary title - human-readable & consistent with zero state OCR */}
      <h2 className="text-2xl md:text-3xl font-extrabold text-[#111827] tracking-tight font-sans">
        No assignments yet
      </h2>

      {/* Subtext describing core tasks */}
      <p className="text-[#888888] font-sans text-sm font-normal max-w-lg leading-relaxed mt-3 px-2">
        Create your first assignment to start collecting and grading student submissions. You can set up rubrics, define marking criteria, and let AI assist with grading.
      </p>

      {/* Big bold CTA pill button centered */}
      <motion.button
        id="btn-new-assessment"
        onClick={onStartCreation}
        whileTap={{ scale: 0.98 }}
        className="mt-8 flex items-center justify-center gap-2 px-7 py-3.5 bg-[#111111] hover:bg-black text-white rounded-full text-xs font-bold transition-all shadow-md cursor-pointer border border-[#333333]"
      >
        <Plus className="w-4 h-4 stroke-[3px]" />
        <span>Create Your First Assignment</span>
      </motion.button>
    </motion.div>
  );
}
