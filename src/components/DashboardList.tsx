import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MoreVertical, Eye, Trash2, Calendar, Award, HelpCircle, BookOpen } from "lucide-react";
import { Assignment } from "../types";

interface DashboardListProps {
  assignments: Assignment[];
  onSelect: (assignment: Assignment) => void;
  onDelete: (id: string) => void;
}

export default function DashboardList({
  assignments,
  onSelect,
  onDelete
}: DashboardListProps) {
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  const toggleMenu = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveMenuId(activeMenuId === id ? null : id);
  };

  // Close active dropdowns if page clicked
  React.useEffect(() => {
    const handleOutsideClick = () => setActiveMenuId(null);
    window.addEventListener("click", handleOutsideClick);
    return () => window.removeEventListener("click", handleOutsideClick);
  }, []);

  return (
    <div 
      className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left" 
      id="dashboard-assignments-list"
    >
      {assignments.map((assign, index) => {
        const id = assign._id || assign.id || "";
        const showDropdown = activeMenuId === id;

        // Visual format for dates from form values (e.g., YYYY-MM-DD -> DD-MM-YYYY)
        const formatDate = (rawDate: string) => {
          if (!rawDate) return "20-06-2025";
          const [yr, mo, dy] = rawDate.split("-");
          if (yr && mo && dy) return `${dy}-${mo}-${yr}`;
          return rawDate;
        };

        const creationDate = assign.createdAt 
          ? formatDate(assign.createdAt.split("T")[0]) 
          : "20-06-2025";
        
        const displayDueDate = formatDate(assign.dueDate);

        return (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            id={`assignment-card-${id}`}
            onClick={() => onSelect(assign)}
            className="relative cursor-pointer bg-white border border-slate-200 rounded-[28px] p-6 shadow-xs hover:border-[#df401a]/30 hover:shadow-md transition-all flex flex-col justify-between min-h-[160px]"
          >
            {/* Card Content Header */}
            <div className="flex items-start justify-between gap-4 mb-6">
              <h3 className="text-xl font-extrabold text-slate-900 tracking-tight leading-snug pr-4">
                {assign.title}
              </h3>

              {/* Precise Dropdown Menu Toggle (Three vertical dots in Screen 3) */}
              <div className="relative">
                <button
                  type="button"
                  onClick={(e) => toggleMenu(id, e)}
                  className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                  id={`btn-menu-${id}`}
                >
                  <MoreVertical className="w-5 h-5" />
                </button>

                {/* Overlaid Menu options standard white cards */}
                <AnimatePresence>
                  {showDropdown && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.12 }}
                      className="absolute right-0 top-11 bg-white border border-slate-200/80 rounded-2xl p-2 shadow-xl z-50 min-w-[150px]"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveMenuId(null);
                          onSelect(assign);
                        }}
                        className="w-full text-left px-3.5 py-2 hover:bg-slate-50 text-slate-700 hover:text-black font-bold text-xs rounded-xl flex items-center gap-2.5 transition-colors cursor-pointer border border-transparent"
                      >
                        <Eye className="w-4 h-4 text-slate-400" />
                        <span>View Assignment</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveMenuId(null);
                          onDelete(id);
                        }}
                        className="w-full text-left px-3.5 py-2 hover:bg-red-50 text-[#ef4444] font-bold text-xs rounded-xl flex items-center gap-2.5 transition-colors cursor-pointer border border-transparent"
                      >
                        <Trash2 className="w-4 h-4 text-[#ef4444]/75" />
                        <span>Delete</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Date Details aligned left and right to match Page 3 visual feed */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 pt-4 border-t border-[#f1f5f9] text-[13px] text-slate-500 font-medium">
              <div className="flex items-center gap-1">
                <span className="font-bold text-slate-850">Assigned on :</span>
                <span className="text-slate-800">{creationDate}</span>
              </div>
              <div className="flex items-center gap-1 sm:text-right">
                <span className="font-bold text-slate-850">Due :</span>
                <span className="text-slate-800">{displayDueDate}</span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
