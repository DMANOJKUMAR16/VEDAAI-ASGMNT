/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Plus, 
  Search, 
  Menu,
  X,
  LayoutGrid,
  Users,
  FileText,
  Sparkles,
  BookOpen,
  Settings,
  Bell,
  ChevronDown
} from "lucide-react";
import ZeroState from "./components/ZeroState";
import AssignmentForm from "./components/AssignmentForm";
import AssessmentPaper from "./components/AssessmentPaper";
import DashboardList from "./components/DashboardList";
import { Assignment } from "./types";

export default function App() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeScreen, setActiveScreen] = useState<"DASHBOARD" | "CREATION_FORM">("DASHBOARD");
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  
  // Sidebar tab control
  const [activeTab, setActiveTab] = useState<"Home" | "My Groups" | "Assignments" | "Toolkit" | "Library">("Assignments");

  // Real-time server state
  const [wsConnected, setWsConnected] = useState(false);
  const [errorBanner, setErrorBanner] = useState("");
  const wsRef = useRef<WebSocket | null>(null);

  // Layout states
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch all assignments on startup
  const fetchScores = async (quiet = false) => {
    if (!quiet) setIsLoading(true);
    try {
      const response = await fetch("/api/assignments");
      const result = await response.json();
      if (result.success) {
        setAssignments(result.data);
      }
    } catch {
      console.warn("Could not retrieve assessments from custom server API.");
    } finally {
      if (!quiet) setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchScores();

    // Establish WebSocket Real-time Sync
    const connectWS = () => {
      try {
        const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
        const wsUrl = `${protocol}//${window.location.host}/ws`;
        
        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        ws.onopen = () => {
          setWsConnected(true);
        };

        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.type === "JOB_STATUS") {
              setAssignments((prevList) => {
                const nextList = prevList.map((item) => {
                  const itemId = item._id || item.id || "";
                  if (itemId === data.id) {
                    const updated = {
                      ...item,
                      status: data.status,
                      progress: data.progress
                    };
                    if (data.sections) {
                      updated.sections = data.sections;
                    }
                    return updated;
                  }
                  return item;
                });

                if (selectedAssignment) {
                  const activeId = selectedAssignment._id || selectedAssignment.id || "";
                  if (activeId === data.id) {
                    const matched = nextList.find((x) => (x._id || x.id) === data.id);
                    if (matched) {
                      setSelectedAssignment(matched);
                    }
                  }
                }

                return nextList;
              });
            }
          } catch (e) {
            console.error("Payload decoding failed:", e);
          }
        };

        ws.onclose = () => {
          setWsConnected(false);
          setTimeout(connectWS, 4000);
        };

        ws.onerror = () => {
          setWsConnected(false);
        };
      } catch (err) {
        console.warn("WebSocket initialization bypassed.", err);
      }
    };

    connectWS();

    // Soft fallback polling to ensure real-time responsiveness under any network
    const pollTimer = setInterval(() => {
      fetchScores(true);
    }, 4000);

    return () => {
      clearInterval(pollTimer);
      if (wsRef.current) wsRef.current.close();
    };
  }, [selectedAssignment]);

  const handleCreateAssignment = async (formPayload: any) => {
    setIsLoading(true);
    setErrorBanner("");
    try {
      const response = await fetch("/api/assignments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formPayload),
      });
      const result = await response.json();
      
      if (result.success) {
        setActiveScreen("DASHBOARD");
        const nextDoc = result.data;
        setAssignments((prev) => [nextDoc, ...prev]);
        setSelectedAssignment(nextDoc);
      } else {
        setErrorBanner(result.error || "Generation rejected.");
      }
    } catch {
      setErrorBanner("Network request failed. Confirm express backend is running.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAssignment = async (id: string) => {
    if (!confirm("Are you sure you want to remove this academic paper?")) return;
    try {
      const response = await fetch(`/api/assignments/${id}`, {
        method: "DELETE"
      });
      const result = await response.json();
      if (result.success) {
        setAssignments((prev) => prev.filter((a) => (a._id || a.id) !== id));
        if (selectedAssignment && (selectedAssignment._id === id || selectedAssignment.id === id)) {
          setSelectedAssignment(null);
        }
      }
    } catch {
      console.warn("Delete item failed");
    }
  };

  const handleRegenerateAssignment = async (id: string) => {
    try {
      const response = await fetch(`/api/assignments/${id}/regenerate`, {
        method: "POST"
      });
      const result = await response.json();
      if (result.success) {
        setAssignments((prev) => prev.map((item) => {
          const itemId = item._id || item.id || "";
          if (itemId === id) {
            return { ...item, status: "PENDING", progress: 10, sections: [] };
          }
          return item;
        }));
        
        if (selectedAssignment) {
          const activeId = selectedAssignment._id || selectedAssignment.id || "";
          if (activeId === id) {
            setSelectedAssignment((prev) => prev ? { ...prev, status: "PENDING", progress: 10, sections: [] } : null);
          }
        }
      }
    } catch {
      console.warn("Regeneration trigger failed");
    }
  };

  // Perform quick custom demo setup matching page 3-5 quiz data
  const handleLoadDemo = async () => {
    const demoPayload = {
      title: "Quiz on Electricity",
      subject: "Science",
      dueDate: "2025-06-21",
      questionTypes: ["Short Answer", "Numerical Problems"],
      numQuestions: 10,
      totalMarks: 20,
      additionalInstructions: "Focus on electroplating, electrolysis of brine, and conduction properties of copper sulfate solution.",
      materialText: "Electroplating is the process of depositing a thin layer of metal on the surface of another metal using electric current. Copper sulfate conducts electricity.",
      materialFileName: "cbse_grade_8_physics.txt"
    };

    setIsLoading(true);
    try {
      const response = await fetch("/api/assignments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(demoPayload)
      });
      const result = await response.json();
      if (result.success) {
        setAssignments((prev) => [result.data, ...prev]);
        setSelectedAssignment(result.data);
      }
    } catch {
      console.warn("Demo setup failed.");
    } finally {
      setIsLoading(false);
    }
  };

  const filteredAssignments = assignments.filter((assign) => {
    return assign.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
           assign.subject.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-[#eaeef4] text-[#111827] font-sans antialiased flex flex-col lg:flex-row p-0 md:p-4 gap-4 overflow-x-hidden">
      
      {/* 1. DESKTOP WHITE ROUNDED LEFT SIDEBAR (Matching Screen 1-3 perfectly) */}
      <aside className="w-[300px] bg-white text-slate-700 flex-shrink-0 flex-col justify-between p-6 lg:flex hidden rounded-[28px] border border-slate-200/40 shadow-xs print:hidden select-none">
        <div className="space-y-6">
          {/* VedaAI Orange-Red Logo block */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-tr from-[#fe5b35] to-[#ef4f24] text-white flex items-center justify-center rounded-[16px] shadow-sm flex-shrink-0">
              {/* White stylized V bookmark logo */}
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L4 7v10l8 5 8-5V7l-8-5zm4.5 12.8L12 17.5l-4.5-2.7V9.7L12 7l4.5 2.7v5.1z" />
              </svg>
            </div>
            <div>
              <h1 className="font-sans font-black text-[#111827] text-[24px] tracking-tight leading-none">
                VedaAI
              </h1>
            </div>
          </div>

          {/* Sparkles / Create Assignment Button inside Sidebar matching Screen 1 */}
          <button
            onClick={() => { setSelectedAssignment(null); setActiveScreen("CREATION_FORM"); }}
            className="w-full bg-[#1c1c1e] hover:bg-black text-white text-xs font-extrabold rounded-full py-3.5 px-4 flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer select-none border border-zinc-800"
          >
            <Sparkles className="w-4 h-4 text-orange-500 fill-orange-500" />
            <span>Create Assignment</span>
          </button>

          {/* Pure Visual Nav links matching page Menu items */}
          <nav className="space-y-1.5 pt-4">
            {[
              { id: "Home", label: "Home", icon: LayoutGrid },
              { id: "My Groups", label: "My Groups", icon: Users },
              { id: "Assignments", label: "Assignments", icon: FileText, badge: assignments.length > 0 ? "10" : undefined },
              { id: "Toolkit", label: "AI Teacher's Toolkit", icon: Sparkles },
              { id: "Library", label: "My Library", icon: BookOpen, badge: activeScreen === "CREATION_FORM" ? "32" : undefined }
            ].map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id && activeScreen === "DASHBOARD";
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as any);
                    if (item.id === "Assignments") {
                      setSelectedAssignment(null);
                      setActiveScreen("DASHBOARD");
                    }
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold tracking-wide transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#f1f3f7] text-slate-900 border-none"
                      : "hover:bg-slate-50 text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <IconComp className={`w-4 h-4 ${isActive ? "text-slate-900" : "text-slate-450"}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto px-2 py-0.5 text-[10px] font-extrabold bg-[#ef4f24] text-white rounded-full leading-none">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* School profile node card at bottom sidebar */}
        <div className="space-y-6 pt-6 border-t border-slate-100 mt-auto">
          {/* Settings tab link */}
          <button className="w-full flex items-center gap-3 px-4 py-2 hover:bg-slate-50 text-slate-500 hover:text-slate-800 text-xs font-bold transition-colors cursor-pointer">
            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Settings</span>
          </button>

          {/* Delhi Public School info block card */}
          <div className="bg-[#f0f2f5]/80 border border-slate-100 rounded-2xl p-3.5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#fde9cc] border border-slate-200 flex items-center justify-center text-lg flex-shrink-0 select-none">
              👨‍🏫
            </div>
            <div className="truncate text-left">
              <p className="text-xs font-extrabold text-slate-800 leading-tight truncate">Delhi Public School</p>
              <p className="text-[10px] text-slate-500 font-bold tracking-tight truncate mt-0.5">Bokaro Steel City</p>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. RESPONSIVE MOBILE TOP BAR HEADER (Matching Screen 2/5) */}
      <header className="lg:hidden bg-slate-900 text-white px-5 py-4 flex items-center justify-between shadow-md print:hidden select-none">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-[#ef4f24] text-white flex items-center justify-center rounded-lg">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L4 7v10l8 5 8-5V7l-8-5zm4.5 12.8L12 17.5l-4.5-2.7V9.7L12 7l4.5 2.7v5.1z" />
            </svg>
          </div>
          <span className="font-black text-white text-base tracking-tight">VedaAI</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Bell */}
          <button className="p-1.5 hover:bg-slate-850 rounded-full relative">
            <Bell className="w-5 h-5 text-zinc-300" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ff5224] rounded-full" />
          </button>
          
          {/* Avatar */}
          <div className="w-8 h-8 rounded-full bg-[#faecd1] flex items-center justify-center text-sm border border-zinc-700 select-none">
            👨‍🏫
          </div>

          {/* MenuToggle */}
          <button 
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="p-1.5 hover:bg-slate-850 rounded-xl transition-colors cursor-pointer"
          >
            {mobileSidebarOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-slate-900 border-b border-zinc-800 text-slate-300 px-6 py-4 flex flex-col gap-4 print:hidden"
          >
            <nav className="flex flex-col gap-2">
              <button 
                onClick={() => { setSelectedAssignment(null); setActiveScreen("DASHBOARD"); setMobileSidebarOpen(false); }}
                className="flex items-center gap-3 p-3 rounded-xl text-xs font-bold bg-slate-850 text-white"
              >
                <FileText className="w-4 h-4" />
                <span>Assignments Feed</span>
              </button>
              <button 
                onClick={() => { setActiveScreen("CREATION_FORM"); setSelectedAssignment(null); setMobileSidebarOpen(false); }}
                className="flex items-center gap-3 p-3 rounded-xl text-xs font-bold hover:bg-slate-850"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Assignment</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. MAIN WORKSPACE WITH TOP BAR HEADER & OUTPUT VIEWPORTS */}
      <div className="flex-1 flex flex-col gap-4 min-w-0">
        
        {/* Horizontal Standalone Header card (Matching Screen 1-3 perfectly) */}
        <header className="bg-white h-16 rounded-[20px] px-6 lg:flex hidden justify-between items-center shadow-3xs border border-slate-200/50 print:hidden select-none flex-shrink-0">
          <div className="flex items-center gap-3">
            {/* Round grey back circle button */}
            <button
              onClick={() => {
                if (selectedAssignment) {
                  setSelectedAssignment(null);
                } else {
                  setActiveScreen("DASHBOARD");
                }
              }}
              className="w-10 h-10 rounded-full border border-slate-200/60 flex items-center justify-center bg-white hover:bg-slate-50 text-slate-500 hover:text-black transition-all cursor-pointer shadow-3xs"
              title="Go back"
            >
              {/* Back simple arrow pointer */}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
            </button>

            {/* Breadcrumb text indicator (e.g. :: Assignment) */}
            <div className="flex items-center gap-2 border-l border-slate-200 pl-4 h-6 ml-1">
              <LayoutGrid className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-bold text-slate-400 font-sans tracking-wide">
                {selectedAssignment ? "Assignment View" : activeScreen === "CREATION_FORM" ? "Create Assignment" : "Assignment"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Bell Notification badge */}
            <button className="relative w-10 h-10 flex items-center justify-center bg-white border border-slate-200/60 hover:bg-slate-50 rounded-full text-slate-550 transition-all cursor-pointer shadow-3xs">
              <Bell className="w-4.5 h-4.5 text-slate-500" />
              <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-[#ff4e24] rounded-full" />
            </button>

            {/* User profile selection node */}
            <div className="flex items-center gap-2.5 bg-white border border-slate-200/60 rounded-full pl-2 pr-4.5 py-1.5 hover:bg-slate-50 transition-all cursor-pointer shadow-3xs">
              <div className="w-7 h-7 rounded-full bg-[#fdecd1] flex items-center justify-center text-sm select-none">
                👨‍🏫
              </div>
              <span className="text-xs font-bold text-slate-800 font-sans">
                John Doe
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-0.5" />
            </div>
          </div>
        </header>

        {/* Global error messaging warning box */}
        {errorBanner && (
          <div className="p-4 bg-red-50 border border-red-150 rounded-2xl text-xs font-bold text-red-750 flex items-center gap-3 shadow-3xs">
            <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
            <span>{errorBanner}</span>
          </div>
        )}

        {/* Interactive screens display box */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            
            {/* Screen 1: Active Assessment View */}
            {selectedAssignment ? (
              <motion.div
                key="view-output"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <AssessmentPaper
                  assignment={selectedAssignment}
                  onBack={() => setSelectedAssignment(null)}
                  onRegenerate={() => handleRegenerateAssignment(selectedAssignment._id || selectedAssignment.id || "")}
                  isRegenerating={selectedAssignment.status === "PENDING"}
                />
              </motion.div>
            ) : activeScreen === "CREATION_FORM" ? (
              <motion.div
                key="view-form"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <AssignmentForm
                  onSubmit={handleCreateAssignment}
                  onCancel={() => setActiveScreen("DASHBOARD")}
                  isSubmitting={isLoading}
                />
              </motion.div>
            ) : (
              <motion.div
                key="view-dashboard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* Dashboard layout header row (Assigments, subtitle Manage classes) with Green Dot */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-zinc-200/50 pb-5 text-left">
                  <div className="flex items-center gap-3">
                    <span className="w-4 h-4 bg-emerald-500 rounded-full animate-pulse" />
                    <div>
                      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight font-sans">
                        Assignments
                      </h1>
                      <p className="text-xs text-[#828282] mt-1 font-medium font-sans">
                        Manage and create assignments for your classes.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Filters block section (Screen 3 Filter By & Search Assignment boxes) */}
                {assignments.length > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-4 print:hidden select-none">
                    {/* Left Filter dropdown key button */}
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 hover:text-black rounded-xl text-xs font-bold shadow-3xs cursor-pointer transition-all">
                      {/* Funnel filter SVG */}
                      <svg className="w-4 h-4 text-slate-450" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
                      </svg>
                      <span>Filter By</span>
                    </button>

                    {/* Right Search Input filter box with search pointer */}
                    <div className="relative flex-grow max-w-sm">
                      <input
                        type="text"
                        placeholder="Search Assignment"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pr-4 pl-11 py-2.5 bg-white border border-slate-205 rounded-full text-xs text-slate-950 font-medium placeholder:text-slate-400 focus:outline-hidden focus:border-orange-500 hover:border-slate-300 transition-all shadow-3xs"
                      />
                      <Search className="absolute left-4 top-3.5 w-4.5 h-4.5 text-slate-400" />
                    </div>
                  </div>
                )}

                {/* Dashboard grid or ZeroState component */}
                {isLoading && assignments.length === 0 ? (
                  <div className="py-24 text-center select-none">
                    <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-5" />
                    <p className="text-xs text-indigo-705 font-bold uppercase tracking-widest">Accessing active memory segments...</p>
                  </div>
                ) : assignments.length === 0 ? (
                  <ZeroState
                    onStartCreation={() => setActiveScreen("CREATION_FORM")}
                  />
                ) : (
                  <div className="space-y-6">
                    <DashboardList
                      assignments={filteredAssignments}
                      onSelect={setSelectedAssignment}
                      onDelete={handleDeleteAssignment}
                    />

                    {/* Float fixed bottom-center button matching Screen 3 '+ Create Assignment' */}
                    <div className="flex justify-center pt-6 pb-4 select-none">
                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={() => { setSelectedAssignment(null); setActiveScreen("CREATION_FORM"); }}
                        className="flex items-center gap-2 px-7 py-3.5 bg-[#121212] hover:bg-black text-white rounded-full text-xs font-black shadow-lg transition-transform border border-zinc-850 cursor-pointer"
                      >
                        <Plus className="w-4 h-4 stroke-[3px]" />
                        <span>Create Assignment</span>
                      </motion.button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>

    </div>
  );
}
