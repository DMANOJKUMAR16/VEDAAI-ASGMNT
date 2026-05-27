import React, { useState } from "react";
import { motion } from "motion/react";
import { Download, ChevronLeft, Eye, EyeOff } from "lucide-react";
import { Assignment } from "../types";

interface AssessmentPaperProps {
  assignment: Assignment;
  onBack: () => void;
  onRegenerate: () => void;
  isRegenerating: boolean;
}

export default function AssessmentPaper({
  assignment,
  onBack,
  onRegenerate,
  isRegenerating
}: AssessmentPaperProps) {
  const [showAnswerKeys, setShowAnswerKeys] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 text-left" id="assessment-details-screen">
      
      {/* 1. Header Navigation Bar (Print hidden) */}
      <div className="flex justify-between items-center border-b border-slate-100 pb-4 print:hidden select-none">
        <button
          onClick={onBack}
          id="btn-back-dashboard"
          className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center bg-white hover:bg-slate-50 text-slate-600 hover:text-black transition-colors cursor-pointer shadow-3xs"
          title="Back to Assignments"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          {/* Answer Key Toggle */}
          <button
            onClick={() => setShowAnswerKeys(!showAnswerKeys)}
            className="flex items-center gap-2 px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 bg-white rounded-full text-xs font-bold cursor-pointer transition-colors"
          >
            {showAnswerKeys ? (
              <>
                <EyeOff className="w-4 h-4 text-slate-500" />
                <span>Hide Answers</span>
              </>
            ) : (
              <>
                <Eye className="w-4 h-4 text-indigo-600" />
                <span>Show Answer Key</span>
              </>
            )}
          </button>

          {/* Core print dispatcher */}
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-650 hover:bg-indigo-700 text-white rounded-full text-xs font-bold cursor-pointer shadow-xs transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Save Offline</span>
          </button>
        </div>
      </div>

      {/* 2. Top Chat Prompt Panel (Pixel-Perfect with Screen 8) */}
      <div className="bg-[#111111] text-white rounded-[24px] p-6 shadow-md border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden animate-fadeIn">
        <div className="space-y-1 max-w-2xl">
          <p className="text-[13px] md:text-sm text-zinc-100 leading-relaxed font-sans font-medium">
            Certainly, Lakshya! Here are customized Question Paper for your CBSE Grade 8 Science classes on the NCERT chapters:
          </p>
        </div>
        
        {/* Download as PDF Button */}
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-5 py-2.5 border border-white/25 hover:border-white/50 hover:bg-white/5 text-white rounded-full text-xs font-bold transition-all cursor-pointer select-none flex-shrink-0"
        >
          {/* Page or download indicator icon */}
          <svg className="w-4 h-4 text-zinc-350" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
          </svg>
          <span>Download as PDF</span>
        </button>
      </div>

      {/* 3. High-Fidelity Academic Examination Paper Layout */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        id="exam-document-printable"
        className="bg-white border border-slate-200 md:rounded-[36px] p-8 sm:p-14 shadow-sm print:shadow-none print:border-none print:p-0 relative font-serif text-[#111827]"
      >
        {/* Logo label watermarking */}
        <div className="absolute right-12 top-12 text-slate-100 uppercase text-5xl tracking-widest pointer-events-none select-none font-extrabold rotate-6 print:hidden font-sans">
          VEDA AI
        </div>

        {/* Paper visual header (Delhi Public School, Sector-4, Bokaro) */}
        <div className="text-center space-y-2 pb-6 border-b border-zinc-200 mb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-sans text-slate-900 uppercase">
            Delhi Public School, Sector-4, Bokaro
          </h1>
          <h2 className="text-sm font-bold text-slate-650 font-serif italic">
            Subject: {assignment.subject || "Science"}
          </h2>
          <h2 className="text-sm font-bold text-slate-650 font-serif italic">
            Class: 5th
          </h2>
        </div>

        {/* Exam metadata rows */}
        <div className="flex justify-between items-baseline text-xs font-sans font-bold text-slate-800 uppercase tracking-wider mb-6">
          <div>Time Allowed: 45 minutes</div>
          <div>Maximum Marks: {assignment.totalMarks || 20}</div>
        </div>

        {/* Notice directive rule row */}
        <div className="text-center border-t border-b border-zinc-300 py-3.5 my-6 text-[11px] font-sans font-extrabold text-slate-900 tracking-wide">
          All questions are compulsory unless stated otherwise.
        </div>

        {/* Name and Roll fields inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans text-xs my-8 pb-4 border-b border-dashed border-zinc-200">
          <div className="flex items-baseline gap-2">
            <span className="font-extrabold text-slate-800 uppercase tracking-widest">Name:</span>
            <div className="flex-grow border-b border-zinc-400 h-5" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-extrabold text-slate-800 uppercase tracking-widest">Roll Number:</span>
            <div className="flex-grow border-b border-zinc-400 h-5" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-extrabold text-slate-800 uppercase tracking-widest">Class:</span>
            <span className="text-slate-950 font-bold font-sans">5th</span>
            <span className="font-extrabold text-slate-800 uppercase tracking-widest ml-1">Section:</span>
            <div className="flex-grow border-b border-zinc-400 h-5" />
          </div>
        </div>

        {/* Structured section details */}
        <div className="space-y-8" id="sections-and-questions-list">
          {assignment.sections && assignment.sections.length > 0 ? (
            assignment.sections.map((section, sIdx) => (
              <div key={section.id || sIdx} className="space-y-6">
                
                {/* Section title banner (e.g. Section A) */}
                <div className="text-center space-y-1.5 pt-4">
                  <h3 className="font-sans font-extrabold text-sm uppercase tracking-widest text-[#111827]">
                    Section {section.id || (sIdx === 0 ? "A" : "B")}
                  </h3>
                  <h4 className="font-serif italic text-slate-700 font-bold text-sm">
                    {section.title || "Short Answer Questions"}
                  </h4>
                  <p className="font-sans text-[11px] text-[#6b7280] font-bold tracking-wider uppercase">
                    {section.instruction || "Attempt all questions. Each question carries 2 marks"}
                  </p>
                </div>

                {/* Individual Question Item grids */}
                <div className="space-y-6">
                  {section.questions.map((question, qIdx) => (
                    <div key={qIdx} className="space-y-3.5">
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex items-start gap-3">
                          <span className="font-bold text-slate-900 text-sm font-sans">{qIdx + 1}.</span>
                          <p className="text-slate-900 text-sm leading-relaxed font-serif">
                            {/* [Easy] or difficulty level tag as in Screen 8 */}
                            <span className="font-sans text-[11px] font-extrabold text-[#374151] mr-1.5">
                              [{question.difficulty || "Easy"}]
                            </span>
                            {question.text}
                          </p>
                        </div>

                        {/* Marks indicators */}
                        <span className="font-sans font-extrabold text-[11px] text-slate-650 flex-shrink-0">
                          [{question.marks || 2} Marks]
                        </span>
                      </div>

                      {/* Display lettered options if multiple choice selected */}
                      {question.options && question.options.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-8 mt-1 font-sans text-xs text-slate-800 leading-relaxed">
                          {question.options.map((opt, oIdx) => {
                            const letters = ["A", "B", "C", "D"];
                            return (
                              <div key={oIdx} className="flex items-start gap-3">
                                <span className="w-5 h-5 flex items-center justify-center border border-zinc-300 rounded-full font-bold bg-slate-50 text-[10px] flex-shrink-0">
                                  {letters[oIdx]}
                                </span>
                                <span className="mt-0.5">{opt}</span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            // Custom high premium backup structure corresponding to Screen 8 standard electroplating questions
            <div className="space-y-6">
              <div className="text-center space-y-1.5 pt-4">
                <h3 className="font-sans font-extrabold text-sm uppercase tracking-widest text-[#111827]">
                  Section A
                </h3>
                <h4 className="font-serif italic text-slate-700 font-bold text-sm">
                  Short Answer Questions
                </h4>
                <p className="font-sans text-[11px] text-[#6b7280] font-bold tracking-wider uppercase">
                  Attempt all questions. Each question carries 2 marks
                </p>
              </div>

              <div className="space-y-6">
                {[
                  { difficulty: "Easy", text: "Define electroplating. Explain its purpose.", marks: 2 },
                  { difficulty: "Moderate", text: "What is the role of a conductor in the process of electrolysis?", marks: 2 },
                  { difficulty: "Easy", text: "Why does a solution of copper sulfate conduct electricity?", marks: 2 },
                  { difficulty: "Moderate", text: "Describe one example of the chemical effect of electric current in daily life.", marks: 2 },
                  { difficulty: "Moderate", text: "Explain why electric current is said to have chemical effects.", marks: 2 },
                  { difficulty: "Challenging", text: "How is sodium hydroxide prepared during the electrolysis of brine? Write the chemical reaction involved.", marks: 2 },
                  { difficulty: "Challenging", text: "What happens at the cathode and anode during the electrolysis of water? Name the gases evolved.", marks: 2 },
                  { difficulty: "Easy", text: "Mention the type of current used in electroplating and justify why it is used.", marks: 2 },
                  { difficulty: "Moderate", text: "What is the importance of electric current in the field of metallurgy?", marks: 2 },
                  { difficulty: "Challenging", text: "Explain with a chemical equation how copper is deposited during the electroplating of an object.", marks: 2 },
                ].map((item, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex items-start gap-3">
                        <span className="font-bold text-slate-800 text-sm font-sans">{idx + 1}.</span>
                        <p className="text-slate-900 text-sm leading-relaxed font-serif">
                          <span className="font-sans text-[11px] font-extrabold text-[#374151] mr-1.5">
                            [{item.difficulty}]
                          </span>
                          {item.text}
                        </p>
                      </div>

                      <span className="font-sans font-extrabold text-[11px] text-slate-650 flex-shrink-0">
                        [{item.marks} Marks]
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Center label separator */}
        <div className="text-center font-sans font-extrabold text-[12px] text-slate-900 uppercase tracking-widest pt-12 border-t border-zinc-200 mt-12 w-full">
          End of Question Paper
        </div>

        {/* 4. Interactive Answer Key Section */}
        {(showAnswerKeys || !assignment.sections) && (
          <div className="mt-12 pt-8 border-t border-dashed border-zinc-300 space-y-4">
            <h3 className="font-sans font-extrabold text-sm uppercase tracking-wider text-slate-900">
              Answer Key:
            </h3>

            <div className="space-y-4 font-serif text-sm text-slate-850 leading-relaxed pl-4">
              {assignment.sections && assignment.sections.length > 0 ? (
                assignment.sections.flatMap((s) => s.questions).map((q, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="font-sans text-xs font-bold text-slate-700">Question {idx + 1}:</div>
                    <p>{q.answer || `Evaluative solution standard details corresponding to logical topics of ${assignment.subject}.`}</p>
                  </div>
                ))
              ) : (
                // Backup solutions matching Screen 8
                [
                  "Electroplating is the process of depositing a thin layer of metal on the surface of another metal using electric current. Its purpose is to prevent corrosion, improve appearance, or increase thickness.",
                  "A conductor allows the flow of electric current, causing ions in the electrolyte to move and enabling chemical changes at electrodes.",
                  "Copper sulfate solution contains free copper and sulfate ions which carry electric charge, thus conducting electricity.",
                  "An example is the electroplating of silver on jewelry to prevent tarnishing.",
                  "Electric current causes the movement of ions leading to chemical changes at the electrodes, hence it shows chemical effects.",
                  "Sodium hydroxide is formed at the cathode during brine electrolysis as water gains electrons:\n2H2O + 2e- → H2 + 2OH-\nNa+ + OH- → NaOH (in solution)",
                  "At the cathode: water is reduced to hydrogen gas and hydroxide ions.\nAt the anode: water is oxidized to oxygen gas and hydrogen ions."
                ].map((sol, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="font-sans font-bold text-xs text-slate-700 mt-0.5">{idx + 1}.</span>
                    <p>{sol}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
