import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { Calendar, Plus, X, UploadCloud, Mic } from "lucide-react";

interface QuestionTypeRow {
  type: string;
  count: number;
  marks: number;
}

interface AssignmentFormProps {
  onSubmit: (data: {
    title: string;
    subject: string;
    dueDate: string;
    questionTypes: string[];
    numQuestions: number;
    totalMarks: number;
    additionalInstructions: string;
    materialText: string;
    materialFileName: string;
  }) => void;
  onCancel: () => void;
  isSubmitting: boolean;
}

export default function AssignmentForm({ onSubmit, onCancel, isSubmitting }: AssignmentFormProps) {
  // Hardcoded initial items exactly from Screen 6 screenshot
  const [rows, setRows] = useState<QuestionTypeRow[]>([
    { type: "Multiple Choice Questions", count: 4, marks: 1 },
    { type: "Short Questions", count: 3, marks: 2 },
    { type: "Diagram/Graph-Based Questions", count: 5, marks: 5 },
    { type: "Numerical Problems", count: 5, marks: 5 }
  ]);

  const [title, setTitle] = useState("Quiz on Electricity");
  const [subject, setSubject] = useState("Science");

  // Set default due date to 21-06-2025 as in page 3/5 screenshots
  const [dueDate, setDueDate] = useState("2025-06-21");
  const [additionalInstructions, setAdditionalInstructions] = useState("");
  const [materialText, setMaterialText] = useState("");
  const [materialFileName, setMaterialFileName] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const availableOptions = [
    "Multiple Choice Questions",
    "Short Questions",
    "Diagram/Graph-Based Questions",
    "Numerical Problems",
    "Long Questions",
    "True/False Questions",
    "Fill in the Blanks"
  ];

  // Calculated totals
  const totalQuestions = rows.reduce((acc, row) => acc + row.count, 0);
  const totalMarks = rows.reduce((acc, row) => acc + (row.count * row.marks), 0);

  const updateRow = (index: number, key: keyof QuestionTypeRow, value: any) => {
    const updated = [...rows];
    updated[index] = { ...updated[index], [key]: value };
    setRows(updated);
  };

  const addRow = () => {
    // Add default row not present in current selection if possible
    const currentTypes = rows.map((r) => r.type);
    const unusedType = availableOptions.find((opt) => !currentTypes.includes(opt)) || "Long Questions";
    setRows([...rows, { type: unusedType, count: 1, marks: 5 }]);
  };

  const removeRow = (index: number) => {
    if (rows.length > 1) {
      setRows(rows.filter((_, i) => i !== index));
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setMaterialFileName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        setMaterialText(event.target?.result as string || "");
      };
      reader.readAsText(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMaterialFileName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        setMaterialText(event.target?.result as string || "");
      };
      reader.readAsText(file);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In VedaAI, title & subject are auto-extracted from uploaded reference guide files or criteria.
    // We send defaults so structural validation parses, and our AI updates them to look beautiful!
    onSubmit({
      title,
      subject,
      dueDate,
      questionTypes: rows.map((r) => r.type),
      numQuestions: totalQuestions,
      totalMarks: totalMarks,
      additionalInstructions,
      materialText: materialText || "Syllabus on electricity, electrolysis, electroplating and electric current effects.", // Safe backup context for high quality results
      materialFileName: materialFileName || "quiz_reference.txt"
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      {/* Page Header (Matching Screen 6 perfectly) */}
      <div className="flex items-center gap-3 border-b border-slate-100 pb-5 text-left">
        <span className="w-4 h-4 bg-emerald-500 rounded-full animate-pulse" />
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight font-sans">
            Create Assignment
          </h1>
          <p className="text-xs text-[#828282] mt-1 font-medium font-sans">
            Set up a new assignment for your students
          </p>
        </div>
      </div>

      {/* Steps indicator bar (Matching Screen 6 visual indicators) */}
      <div className="flex gap-2 w-full max-w-sm">
        <div className="h-1 rounded-full bg-[#111111] flex-1" />
        <div className="h-1 rounded-full bg-slate-200 flex-1" />
      </div>

      {/* Creation form box (Basic information about assignment details) */}
      <form onSubmit={handleSubmit} className="bg-white border border-slate-200/60 rounded-[28px] p-6 md:p-8 shadow-xs text-left space-y-6">
        <div>
          <h2 className="text-lg font-extrabold text-[#111827] font-sans">
            Assignment Details
          </h2>
          <p className="text-xs text-[#828282] font-sans mt-0.5 font-medium">
            Basic information about your assignment
          </p>
        </div>

        {/* Dash bordered upload zone */}
        <div className="space-y-2">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={triggerFileSelect}
            className={`border-2 border-dashed rounded-2xl py-8 px-4 text-center cursor-pointer transition-all flex flex-col items-center justify-center ${
              isDragging
                ? "border-[#ef4e22] bg-[#ef4e22]/5"
                : "border-slate-200 bg-white hover:bg-slate-50/50"
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              accept=".txt,.md,.pdf,.png,.jpg,.jpeg"
              className="hidden"
            />
            
            <UploadCloud className="w-10 h-10 text-slate-400 mb-2" />
            <p className="text-sm font-bold text-slate-800 font-sans">
              Choose a file or drag & drop it here
            </p>
            <p className="text-[11px] text-slate-400 font-medium font-sans mt-1">
              JPEG, PNG, upto 10MB
            </p>
            
            <button
              type="button"
              className="mt-3.5 px-4 py-1.5 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-full border border-slate-200 shadow-xs cursor-pointer"
            >
              Browse Files
            </button>
          </div>
          <p className="text-center text-[10px] text-slate-400 font-medium font-sans">
            Upload images of your preferred document/image
          </p>
          
          {materialFileName && (
            <div className="bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl px-4 py-2 flex items-center justify-between text-xs font-semibold animate-fadeIn">
              <span className="truncate max-w-[250px] font-mono">{materialFileName}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setMaterialFileName("");
                  setMaterialText("");
                }}
                className="p-1 hover:text-red-500 text-slate-400 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Due Date picker */}
        <div className="space-y-2">
          <label className="block text-xs font-extrabold text-slate-800 uppercase tracking-widest font-sans">
            Due Date
          </label>
          <div className="relative flex items-center">
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-slate-200 hover:border-slate-300 focus:border-[#ef4e22] focus:outline-hidden rounded-xl text-sm text-slate-900 font-medium font-sans tracking-wide transition-colors"
              required
            />
            <Calendar className="absolute right-4 w-4 h-4 text-slate-450 pointer-events-none" />
          </div>
        </div>

        {/* Dynamic question types grid */}
        <div className="space-y-4">
          <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
            <h3 className="text-xs font-extrabold text-slate-850 uppercase tracking-widest font-sans">
              Question Type
            </h3>
            
            <div className="flex gap-12 font-sans font-extrabold text-[10px] text-slate-400 uppercase tracking-wider pr-4">
              <span className="w-24 text-center">No. of Questions</span>
              <span className="w-12 text-center">Marks</span>
            </div>
          </div>

          <div className="space-y-4">
            {rows.map((row, index) => (
              <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-1 animate-fadeIn">
                <div className="flex items-center gap-3 flex-grow">
                  {/* Select dropdown container */}
                  <div className="relative flex-grow max-w-sm">
                    <select
                      value={row.type}
                      onChange={(e) => updateRow(index, "type", e.target.value)}
                      className="w-full pl-4 pr-10 py-2.5 bg-[#f9fafb] border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-hidden focus:border-[#ef4e22] transition-colors appearance-none cursor-pointer font-sans"
                    >
                      {availableOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {/* Select arrow custom styling */}
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                      <svg className="fill-current h-4 w-4" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeRow(index)}
                    className="p-2 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-full transition-all cursor-pointer"
                    title="Remove item"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Counter pills aligned with header */}
                <div className="flex items-center justify-end gap-12 self-end sm:self-center pr-4">
                  {/* Questions count adjustment button */}
                  <div className="flex items-center bg-[#f3f4f6] rounded-full p-1 w-24 justify-between border border-slate-100 shadow-inner">
                    <button
                      type="button"
                      onClick={() => updateRow(index, "count", Math.max(1, row.count - 1))}
                      className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-white text-slate-700 hover:text-black font-extrabold text-xs cursor-pointer transition-colors"
                    >
                      —
                    </button>
                    <span className="font-bold text-slate-800 text-xs font-sans">
                      {row.count}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateRow(index, "count", Math.min(50, row.count + 1))}
                      className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-white text-slate-700 hover:text-black font-extrabold text-xs cursor-pointer transition-colors"
                    >
                      +
                    </button>
                  </div>

                  {/* Marks weight counter adjustment button */}
                  <div className="flex items-center bg-[#f3f4f6] rounded-full p-1 w-24 justify-between border border-slate-100 shadow-inner">
                    <button
                      type="button"
                      onClick={() => updateRow(index, "marks", Math.max(1, row.marks - 1))}
                      className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-white text-slate-700 hover:text-black font-extrabold text-xs cursor-pointer transition-colors"
                    >
                      —
                    </button>
                    <span className="font-bold text-slate-800 text-xs font-sans">
                      {row.marks}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateRow(index, "marks", Math.min(100, row.marks + 1))}
                      className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-white text-slate-700 hover:text-black font-extrabold text-xs cursor-pointer transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addRow}
            className="flex items-center gap-2 mt-4 text-xs font-extrabold text-slate-800 hover:text-black bg-[#f4f5f8] hover:bg-slate-100 border border-slate-200 shadow-3xs rounded-full px-5 py-2.5 transition-colors cursor-pointer select-none"
          >
            <Plus className="w-4 h-4 font-bold" />
            <span>Add Question Type</span>
          </button>
        </div>

        {/* Dynamic score summary blocks right aligned */}
        <div className="flex flex-col items-end gap-1.5 pt-4 text-right font-sans font-extrabold text-[#111827] text-sm tracking-tight">
          <div>Total Questions : {totalQuestions}</div>
          <div>Total Marks : {totalMarks}</div>
        </div>

        {/* Additional instructions box */}
        <div className="space-y-2">
          <label className="block text-xs font-extrabold text-[#111827] uppercase tracking-widest font-sans">
            Additional Information (For better output)
          </label>
          <div className="relative">
            <textarea
              rows={4}
              value={additionalInstructions}
              onChange={(e) => setAdditionalInstructions(e.target.value)}
              placeholder="e.g Generate a question paper for 3 hour exam duration..."
              className="w-full pl-5 pr-12 py-4 bg-[#fcfcfc] border border-slate-200 hover:border-slate-300 focus:border-[#ef4e22] focus:outline-hidden rounded-2xl text-xs text-slate-900 font-medium font-sans leading-relaxed transition-all placeholder:text-slate-400"
            />
            <button
              type="button"
              className="absolute bottom-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors text-slate-500 cursor-pointer"
              title="Voice typing"
            >
              <Mic className="w-4 h-4 text-slate-505" />
            </button>
          </div>
        </div>
      </form>

      {/* Primary bottom footer action controls */}
      <div className="flex justify-between items-center pt-4 select-none">
        <button
          type="button"
          onClick={onCancel}
          className="flex items-center gap-2 px-6 py-3 border border-slate-200/80 bg-white hover:bg-slate-50 text-slate-700 hover:text-black rounded-full font-bold text-xs shadow-xs cursor-pointer transition-all"
        >
          <span>← Previous</span>
        </button>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="flex items-center gap-2 px-7 py-3 bg-[#111111] hover:bg-black text-white rounded-full font-bold text-xs shadow-md cursor-pointer transition-all border border-[#2d2d2d] disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Generating Paper...</span>
            </>
          ) : (
            <>
              <span>Next →</span>
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}
