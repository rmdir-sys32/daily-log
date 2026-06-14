"use client";

import { useState, useEffect, useRef } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Plus, Loader2, X, LayoutGrid, LayoutList, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Task {
  id: string;
  content: string;
  completed: boolean;
}

interface LogGroup {
  id: string;
  date: string;
  title?: string;
  createdAt: string;
  categories: {
    [key: string]: Task[];
  };
}

const DEFAULT_CATEGORIES = ["DSA", "Learning", "Project", "Aptitude", "Core"];

const Card = ({ group, isTwoColumn, toggleTask, deleteTask, deleteGroup, updateGroupTitle, updateTaskContent, updateGroupCategories, className }: { 
  group: LogGroup, 
  isTwoColumn: boolean,
  toggleTask: (groupId: string, category: string, taskId: string) => void,
  deleteTask: (groupId: string, category: string, taskId: string) => void,
  deleteGroup: (groupId: string) => void,
  updateGroupTitle: (groupId: string, newTitle: string) => void,
  updateTaskContent: (groupId: string, category: string, taskId: string, newContent: string) => void,
  updateGroupCategories: (groupId: string, newCategories: { [key: string]: Task[] }) => void,
  className?: string
}) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editTitleValue, setEditTitleValue] = useState(group.title || "Daily Session");
  const titleInputRef = useRef<HTMLInputElement>(null);

  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [editTaskValue, setEditTaskValue] = useState("");

  const [isEditingCard, setIsEditingCard] = useState(false);
  const [editCardData, setEditCardData] = useState<{[key: string]: string}>({});

  const handleTitleSubmit = () => {
    updateGroupTitle(group.id, editTitleValue);
    setIsEditingTitle(false);
  };

  const startTaskEdit = (task: Task) => {
      setEditingTaskId(task.id);
      setEditTaskValue(task.content);
  };

  const submitTaskEdit = (cat: string, taskId: string) => {
      updateTaskContent(group.id, cat, taskId, editTaskValue);
      setEditingTaskId(null);
  };

  const startCardEdit = () => {
    const initialData: {[key: string]: string} = {};
    DEFAULT_CATEGORIES.forEach(cat => {
      initialData[cat] = group.categories[cat]?.map(t => t.content).join("\n") || "";
    });
    setEditCardData(initialData);
    setIsEditingCard(true);
  };

  const handleSaveCardEdit = () => {
    const newCategories: { [key: string]: Task[] } = {};
    DEFAULT_CATEGORIES.forEach(cat => {
      const text = editCardData[cat] || "";
      const lines = text.split("\n").filter(l => l.trim() !== "");
      const oldTasks = group.categories[cat] || [];
      newCategories[cat] = lines.map(line => {
        const existing = oldTasks.find(t => t.content === line.trim());
        if (existing) return existing;
        return { id: Math.random().toString(36).substring(7), content: line.trim(), completed: false };
      });
    });
    updateGroupCategories(group.id, newCategories);
    setIsEditingCard(false);
  };

  return (
    <div
      className={`flex-none w-full md:w-[30vw] min-w-0 md:min-w-[380px] h-auto md:h-[75vh] min-h-[60vh] flex flex-col snap-center border border-white/10 relative overflow-hidden group/card shadow-[0_0_50px_rgba(255,255,255,0.03)] hover:shadow-[0_0_80px_rgba(255,255,255,0.06)] transition-all duration-500 ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent pointer-events-none z-0" />
      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-white/20 via-white/5 to-transparent z-0" />
      
      <div className="p-10 border-b border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent relative z-10">
         <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex-1 mr-4">
                {isEditingTitle ? (
                  <input
                    ref={titleInputRef}
                    type="text"
                    value={editTitleValue}
                    onChange={(e) => setEditTitleValue(e.target.value)}
                    onBlur={handleTitleSubmit}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleTitleSubmit();
                      if (e.key === 'Escape') {
                        setEditTitleValue(group.title || "Daily Session");
                        setIsEditingTitle(false);
                      }
                    }}
                    className="bg-transparent border-b border-white/20 outline-none text-[10px] font-mono uppercase tracking-[0.6em] font-black text-white w-full"
                    autoFocus
                  />
                ) : (
                  <h2 
                    onDoubleClick={() => setIsEditingTitle(true)}
                    className="text-[10px] font-mono uppercase tracking-[0.6em] font-black text-zinc-500 group-hover/card:text-white transition-colors cursor-text"
                  >
                      {group.title || "Daily Session"}
                  </h2>
                )}
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                    {DEFAULT_CATEGORIES.map(cat => (
                        <div key={cat} className={`h-1 w-4 transition-colors duration-500 ${group.categories[cat].length > 0 ? "bg-white" : "bg-zinc-900"}`} />
                    ))}
                </div>
                
                <DropdownMenu>
                  <DropdownMenuTrigger className="text-zinc-600 hover:text-white transition-colors outline-none cursor-pointer">
                    <MoreHorizontal className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-40 bg-zinc-950 border-white/10 rounded-none p-0">
                    <DropdownMenuItem 
                      onClick={startCardEdit}
                      className="text-xs font-mono uppercase tracking-widest text-zinc-400 focus:bg-white/5 focus:text-white cursor-pointer rounded-none px-4 py-3"
                    >
                      <LayoutList className="mr-2 h-3 w-3" /> Edit Tasks
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => setIsEditingTitle(true)}
                      className="text-xs font-mono uppercase tracking-widest text-zinc-400 focus:bg-white/5 focus:text-white cursor-pointer rounded-none px-4 py-3"
                    >
                      <Pencil className="mr-2 h-3 w-3" /> Edit Title
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => {
                        if(confirm("Delete this entire daily log?")) {
                          deleteGroup(group.id);
                        }
                      }}
                      className="text-xs font-mono uppercase tracking-widest text-red-500 focus:bg-red-500/10 focus:text-red-400 cursor-pointer rounded-none px-4 py-3"
                    >
                      <Trash2 className="mr-2 h-3 w-3" /> Delete Log
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
            <p className="text-4xl font-light text-white tracking-tighter leading-none">{group.date}</p>
         </div>
      </div>

      <div className="flex-1 overflow-y-auto minimal-scrollbar p-6 md:p-10 space-y-12 pr-4 relative z-10">
        {isEditingCard ? (
           <div className="space-y-8 animate-in fade-in duration-300">
             <div className="flex flex-col md:flex-row gap-4 justify-between md:items-center mb-6">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Batch Edit Mode</span>
                <div className="flex gap-4">
                  <Button onClick={() => setIsEditingCard(false)} variant="ghost" size="sm" className="text-[10px] uppercase tracking-widest h-8 rounded-none text-zinc-500 hover:text-zinc-300">Cancel</Button>
                  <Button onClick={handleSaveCardEdit} variant="outline" size="sm" className="text-[10px] uppercase tracking-widest border-white/20 h-8 rounded-none hover:bg-white hover:text-black">Save</Button>
                </div>
             </div>
             {DEFAULT_CATEGORIES.map(cat => (
               <div key={cat} className="space-y-4">
                 <div className="flex items-center gap-4">
                     <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-[0.4em] font-black">{cat}</span>
                     <div className="flex-1 h-[1px] bg-white/5" />
                 </div>
                 <textarea
                   value={editCardData[cat] || ""}
                   onChange={(e) => setEditCardData({...editCardData, [cat]: e.target.value})}
                   className="w-full bg-zinc-950/50 border border-white/10 outline-none text-base font-light text-zinc-200 p-4 min-h-[80px] resize-y"
                   placeholder={`Tasks for ${cat} (one per line)`}
                 />
               </div>
             ))}
           </div>
        ) : (
        <div className={`grid gap-x-12 gap-y-12 ${isTwoColumn ? "md:grid-cols-2 grid-cols-1" : "grid-cols-1"}`}>
            {DEFAULT_CATEGORIES.map((cat) => (
            <div key={cat} className="space-y-6">
                <div className="flex items-center gap-4 group/cat">
                    <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-[0.4em] font-black transition-colors group-hover/cat:text-zinc-300">
                        {cat}
                    </span>
                    <div className="flex-1 h-[1px] bg-white/5" />
                </div>

                {group.categories[cat].length > 0 ? (
                    <div className="space-y-5">
                        {group.categories[cat].map((task) => (
                            <div key={task.id} className="flex items-start gap-4 py-0.5 group/task">
                                <Checkbox
                                    id={task.id}
                                    checked={task.completed}
                                    onCheckedChange={() => toggleTask(group.id, cat, task.id)}
                                    className="size-5 mt-1 border-white/20 data-[state=checked]:bg-white data-[state=checked]:text-black transition-all ring-offset-black rounded-none shrink-0"
                                />
                                <div className="flex flex-1 items-start justify-between gap-4 min-w-0">
                                    {editingTaskId === task.id ? (
                                        <textarea
                                            autoFocus
                                            value={editTaskValue}
                                            onChange={(e) => setEditTaskValue(e.target.value)}
                                            onBlur={() => submitTaskEdit(cat, task.id)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' && !e.shiftKey) {
                                                    e.preventDefault();
                                                    submitTaskEdit(cat, task.id);
                                                }
                                                if (e.key === 'Escape') setEditingTaskId(null);
                                            }}
                                            className="flex-1 bg-transparent border-b border-white/20 outline-none text-base font-light text-white resize-none break-words min-w-0"
                                            rows={2}
                                        />
                                    ) : (
                                        <label
                                            onDoubleClick={() => startTaskEdit(task)}
                                            className={`flex-1 text-base font-light leading-snug tracking-tight transition-all duration-500 whitespace-pre-wrap break-words min-w-0 cursor-text ${
                                                task.completed
                                                    ? "text-zinc-800 line-through decoration-zinc-900"
                                                    : "text-zinc-300"
                                            }`}
                                        >
                                            {task.content}
                                        </label>
                                    )}
                                    <div className="flex gap-3 opacity-100 md:opacity-0 group-hover/task:opacity-100 transition-opacity shrink-0">
                                        <button 
                                            onClick={() => startTaskEdit(task)}
                                            className="text-zinc-500 hover:text-white"
                                        >
                                            <Pencil className="h-4 w-4" />
                                        </button>
                                        <button 
                                            onClick={() => deleteTask(group.id, cat, task.id)}
                                            className="text-zinc-500 hover:text-red-500"
                                        >
                                            <X className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="h-4 flex items-center">
                      <p className="text-[9px] font-mono text-zinc-900 tracking-[0.2em] italic uppercase">Void</p>
                    </div>
                )}
            </div>
            ))}
        </div>
        )}
      </div>
    </div>
  );
};

export default function Home() {
  const [globalTitle, setGlobalTitle] = useState("Placement Prep");
  const [isEditingGlobalTitle, setIsEditingGlobalTitle] = useState(false);
  const [editGlobalTitleValue, setEditGlobalTitleValue] = useState("");
  
  const [logs, setLogs] = useState<LogGroup[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [currentTopicIndex, setCurrentTopicIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [newTaskInput, setNewTaskInput] = useState("");
  const [isTwoColumn, setIsTwoColumn] = useState(true);
  
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const formatDisplayDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        let useLocalData = false;
        let localData = null;

        if (typeof window !== "undefined") {
          const localDataStr = localStorage.getItem("daily-logs-data");
          if (localDataStr) {
            try {
              localData = JSON.parse(localDataStr);
              if (localData && (localData.logs || localData.title)) {
                useLocalData = true;
              }
            } catch (e) {
              console.error("Failed to parse localStorage logs:", e);
            }
          }
        }

        if (useLocalData && localData) {
          setGlobalTitle(localData.title || "Placement Prep");
          const sortedLogs = (localData.logs || []).sort((a: LogGroup, b: LogGroup) => 
            new Date(a.date).getTime() - new Date(b.date).getTime()
          );
          setLogs(sortedLogs);
        } else {
          const res = await fetch("/api/logs");
          const apiData = await res.json();
          setGlobalTitle(apiData.title || "Placement Prep");
          const sortedLogs = (apiData.logs || []).sort((a: LogGroup, b: LogGroup) => 
            new Date(a.date).getTime() - new Date(b.date).getTime()
          );
          setLogs(sortedLogs);
          
          if (typeof window !== "undefined" && apiData) {
            localStorage.setItem("daily-logs-data", JSON.stringify(apiData));
          }
        }
      } catch (error) {
        console.error("Failed to fetch logs:", error);
        // Offline/failure fallback to localStorage
        if (typeof window !== "undefined") {
          const localDataStr = localStorage.getItem("daily-logs-data");
          if (localDataStr) {
            try {
              const localData = JSON.parse(localDataStr);
              setGlobalTitle(localData.title || "Placement Prep");
              const sortedLogs = (localData.logs || []).sort((a: LogGroup, b: LogGroup) => 
                new Date(a.date).getTime() - new Date(b.date).getTime()
              );
              setLogs(sortedLogs);
            } catch (e) {
              console.error("Failed to parse fallback localStorage logs:", e);
            }
          }
        }
      } finally {
        setIsLoading(false);
      }
    };
    fetchLogs();
  }, []);

  const saveLogs = async (updatedLogs: LogGroup[], newTitle?: string) => {
    const titleToSave = newTitle !== undefined ? newTitle : globalTitle;
    const payload = {
      title: titleToSave,
      logs: updatedLogs
    };

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("daily-logs-data", JSON.stringify(payload));
      } catch (e) {
        console.error("Failed to save to localStorage:", e);
      }
    }

    try {
      await fetch("/api/logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      console.error("Failed to save logs to API:", error);
    }
  };

  const handleGlobalTitleSubmit = () => {
    if (editGlobalTitleValue.trim()) {
      setGlobalTitle(editGlobalTitleValue);
      saveLogs(logs, editGlobalTitleValue);
    }
    setIsEditingGlobalTitle(false);
  };

  const saveCurrentStepAndMove = async (nextIndex: number | "close") => {
    const trimmedInput = newTaskInput.trim();
    let updatedLogs = [...logs];
    const todayDisplay = formatDisplayDate(selectedDate);

    const existingGroupIndex = updatedLogs.findIndex((g) => g.date === todayDisplay);
    const category = DEFAULT_CATEGORIES[currentTopicIndex];

    if (trimmedInput) {
      const taskContents = trimmedInput.split("\n").filter(line => line.trim() !== "");
      const newTasks = taskContents.map(content => ({
        id: Math.random().toString(36).substring(7),
        content: content.trim(),
        completed: false
      }));

      if (existingGroupIndex !== -1) {
        updatedLogs[existingGroupIndex] = {
          ...updatedLogs[existingGroupIndex],
          categories: {
            ...updatedLogs[existingGroupIndex].categories,
            [category]: [...(updatedLogs[existingGroupIndex].categories[category] || []), ...newTasks]
          }
        };
      } else {
        const newGroup: LogGroup = {
          id: Math.random().toString(36).substring(7),
          date: todayDisplay,
          title: "Daily Session",
          createdAt: new Date().toISOString(),
          categories: DEFAULT_CATEGORIES.reduce((acc, cat) => ({ ...acc, [cat]: [] }), {})
        };
        newGroup.categories[category] = newTasks;
        updatedLogs = [...updatedLogs, newGroup].sort((a, b) => 
          new Date(a.date).getTime() - new Date(b.date).getTime()
        );
      }
      setLogs(updatedLogs);
      await saveLogs(updatedLogs);
    } else if (existingGroupIndex === -1 && nextIndex !== "close") {
        const newGroup: LogGroup = {
            id: Math.random().toString(36).substring(7),
            date: todayDisplay,
            title: "Daily Session",
            createdAt: new Date().toISOString(),
            categories: DEFAULT_CATEGORIES.reduce((acc, cat) => ({ ...acc, [cat]: [] }), {})
        };
        updatedLogs = [...updatedLogs, newGroup].sort((a, b) => 
          new Date(a.date).getTime() - new Date(b.date).getTime()
        );
        setLogs(updatedLogs);
        await saveLogs(updatedLogs);
    }

    if (nextIndex === "close") {
      setIsAdding(false);
      setNewTaskInput("");
      setCurrentTopicIndex(0);
    } else {
      setCurrentTopicIndex(nextIndex);
      setNewTaskInput("");
      setTimeout(() => textareaRef.current?.focus(), 10);
    }
  };

  // Smooth custom wheel scrolling
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el && !isLoading) {
      const onWheel = (e: WheelEvent) => {
        const target = e.target as HTMLElement;
        const scrollableAncestor = target.closest('.overflow-y-auto');
        if (scrollableAncestor && scrollableAncestor.scrollHeight > scrollableAncestor.clientHeight) {
            return;
        }

        if (Math.abs(e.deltaY) < 10) return;
        e.preventDefault();
        el.scrollLeft += e.deltaY * 1.5;
      };
      el.addEventListener("wheel", onWheel, { passive: false });
      
      // Instantly jump to the correct position without animation on first load
      const todayCard = el.querySelector('.is-today');
      if (todayCard) {
          const containerCenter = el.clientWidth / 2;
          const cardCenter = (todayCard as HTMLElement).offsetLeft + (todayCard as HTMLElement).offsetWidth / 2;
          el.scrollLeft = cardCenter - containerCenter;
      } else if (logs.length > 0) {
          el.scrollLeft = el.scrollWidth;
      }

      return () => el.removeEventListener("wheel", onWheel);
    }
  }, [isLoading, logs.length]);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (isAdding && e.altKey && e.key >= "1" && e.key <= "5") {
        const index = parseInt(e.key) - 1;
        if (index < DEFAULT_CATEGORIES.length) {
          saveCurrentStepAndMove(index);
        }
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdding, newTaskInput, currentTopicIndex, logs, selectedDate]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (currentTopicIndex < DEFAULT_CATEGORIES.length - 1) {
        saveCurrentStepAndMove(currentTopicIndex + 1);
      } else {
        saveCurrentStepAndMove("close");
      }
    }
  };

  const toggleTask = async (groupId: string, category: string, taskId: string) => {
    const updatedLogs = logs.map((group) => {
      if (group.id === groupId) {
        return {
          ...group,
          categories: {
            ...group.categories,
            [category]: group.categories[category].map((task) =>
              task.id === taskId ? { ...task, completed: !task.completed } : task
            )
          }
        };
      }
      return group;
    });
    setLogs(updatedLogs);
    await saveLogs(updatedLogs);
  };

  const deleteTask = async (groupId: string, category: string, taskId: string) => {
    const updatedLogs = logs.map((group) => {
      if (group.id === groupId) {
        return {
          ...group,
          categories: {
            ...group.categories,
            [category]: group.categories[category].filter((task) => task.id !== taskId)
          }
        };
      }
      return group;
    });
    setLogs(updatedLogs);
    await saveLogs(updatedLogs);
  };

  const deleteGroup = async (groupId: string) => {
    const updatedLogs = logs.filter(group => group.id !== groupId);
    setLogs(updatedLogs);
    await saveLogs(updatedLogs);
  };

  const updateGroupTitle = async (groupId: string, newTitle: string) => {
    const updatedLogs = logs.map((group) => {
      if (group.id === groupId) {
        return { ...group, title: newTitle || "Daily Session" };
      }
      return group;
    });
    setLogs(updatedLogs);
    await saveLogs(updatedLogs);
  };

  const updateTaskContent = async (groupId: string, category: string, taskId: string, newContent: string) => {
    if (!newContent.trim()) return;
    const updatedLogs = logs.map((group) => {
      if (group.id === groupId) {
        return {
          ...group,
          categories: {
            ...group.categories,
            [category]: group.categories[category].map((task) =>
              task.id === taskId ? { ...task, content: newContent.trim() } : task
            )
          }
        };
      }
      return group;
    });
    setLogs(updatedLogs);
    await saveLogs(updatedLogs);
  };

  const updateGroupCategories = async (groupId: string, newCategories: { [key: string]: Task[] }) => {
    const updatedLogs = logs.map((group) => {
      if (group.id === groupId) {
        return { ...group, categories: newCategories };
      }
      return group;
    });
    setLogs(updatedLogs);
    await saveLogs(updatedLogs);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <Loader2 className="h-6 w-6 text-zinc-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-black font-sans selection:bg-white selection:text-black overflow-hidden relative">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-[120px]" />
      </div>

      <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-2xl border-b border-white/5 px-6 md:px-12 py-6">
        <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row gap-6 md:justify-between md:items-center">
          <div className="space-y-2">
            {isEditingGlobalTitle ? (
              <input
                type="text"
                value={editGlobalTitleValue}
                onChange={(e) => setEditGlobalTitleValue(e.target.value)}
                onBlur={handleGlobalTitleSubmit}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleGlobalTitleSubmit();
                  if (e.key === 'Escape') {
                    setEditGlobalTitleValue(globalTitle);
                    setIsEditingGlobalTitle(false);
                  }
                }}
                className="bg-transparent border-b border-white/20 outline-none text-lg font-mono text-white uppercase tracking-[0.4em] w-full"
                autoFocus
              />
            ) : (
              <h1 
                onDoubleClick={() => {
                  setEditGlobalTitleValue(globalTitle);
                  setIsEditingGlobalTitle(true);
                }}
                className="text-lg font-mono text-zinc-300 uppercase tracking-[0.4em] cursor-text hover:text-white transition-colors break-words"
                title="Double click to edit"
              >
                {globalTitle}
              </h1>
            )}
            <div className="flex flex-wrap gap-2">
              {DEFAULT_CATEGORIES.map((cat, i) => (
                <button 
                  key={cat} 
                  onClick={() => {
                    setCurrentTopicIndex(i);
                    setIsAdding(true);
                  }}
                  className={`text-[9px] font-mono border px-2.5 py-1 transition-all rounded-none ${
                    isAdding && currentTopicIndex === i 
                    ? "bg-white text-black border-white" 
                    : "text-zinc-600 border-white/10 hover:border-white/30 hover:text-zinc-300"
                  }`}
                >
                  <span className="opacity-40 mr-1.5">{i + 1}</span>{cat}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <div className="flex bg-zinc-950 border border-white/10 p-1">
                <button onClick={() => setIsTwoColumn(false)} className={`p-1.5 transition-all rounded-none ${!isTwoColumn ? "bg-white text-black" : "text-zinc-700 hover:text-zinc-400"}`}><LayoutList className="size-3.5" /></button>
                <button onClick={() => setIsTwoColumn(true)} className={`p-1.5 transition-all rounded-none ${isTwoColumn ? "bg-white text-black" : "text-zinc-700 hover:text-zinc-400"}`}><LayoutGrid className="size-3.5" /></button>
            </div>
            {!isAdding && (
                <Button variant="outline" size="sm" className="h-10 rounded-none border-white/10 hover:bg-white hover:text-black text-zinc-400 transition-all gap-2 px-5 w-full md:w-auto" onClick={() => { setIsAdding(true); setCurrentTopicIndex(0); }}>
                <Plus className="h-3 w-3" /><span className="text-[10px] uppercase tracking-widest font-bold">Start Routine</span>
                </Button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col pt-32 overflow-hidden relative z-10">
        <AnimatePresence>
          {isAdding && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-8">
              <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="w-full max-w-2xl border border-white/20 bg-black p-12 space-y-12 shadow-[0_0_150px_rgba(255,255,255,0.08)]">
                <div className="flex items-center justify-between border-b border-white/5 pb-8">
                  <div className="flex items-center gap-10">
                    <div className="flex flex-col gap-2">
                      <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-600">Session Date</span>
                      <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="bg-transparent border-none outline-none text-zinc-100 text-xs font-mono uppercase tracking-[0.3em] cursor-pointer hover:text-white transition-colors [color-scheme:dark]" />
                    </div>
                    <div className="w-[1px] h-12 bg-white/10" /><div className="flex flex-col gap-2">
                      <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-600">Active Topic</span>
                      <span className="text-xs font-mono uppercase tracking-[0.3em] text-white font-black underline underline-offset-[12px] decoration-2">{DEFAULT_CATEGORIES[currentTopicIndex]}</span>
                    </div>
                  </div>
                  <div className="text-[10px] font-mono text-zinc-800 tracking-[0.5em] uppercase font-black">{currentTopicIndex + 1} / 5</div>
                </div>
                <textarea autoFocus ref={textareaRef} placeholder={`Achievements in ${DEFAULT_CATEGORIES[currentTopicIndex]}...`} className="w-full bg-transparent border-none outline-none text-white text-xl placeholder:text-zinc-900 font-light min-h-[220px] resize-none leading-relaxed tracking-wide" value={newTaskInput} onChange={(e) => setNewTaskInput(e.target.value)} onKeyDown={handleKeyDown} />
                <div className="flex justify-between items-center pt-8">
                  <div className="flex gap-4 items-center">
                    {DEFAULT_CATEGORIES.map((cat, i) => (
                      <button key={cat} type="button" onClick={() => saveCurrentStepAndMove(i)} className={`h-1.5 w-12 rounded-none transition-all ${currentTopicIndex === i ? "bg-white scale-y-150" : "bg-zinc-900 border border-white/5 hover:bg-zinc-800"}`} title={`${i + 1}: ${cat}`} />
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <Button type="button" variant="ghost" size="lg" className="text-[10px] uppercase tracking-[0.3em] text-zinc-600 hover:text-zinc-300 h-12 px-10 font-bold rounded-none" onClick={() => { setIsAdding(false); setNewTaskInput(""); setCurrentTopicIndex(0); }}>Abort</Button>
                    <Button type="button" variant="outline" size="lg" className="border-white/20 text-[10px] uppercase tracking-[0.3em] text-white hover:bg-white hover:text-black transition-all h-12 px-12 font-black rounded-none" onClick={() => { if (currentTopicIndex < DEFAULT_CATEGORIES.length - 1) { saveCurrentStepAndMove(currentTopicIndex + 1); } else { saveCurrentStepAndMove("close"); } }}>{currentTopicIndex === DEFAULT_CATEGORIES.length - 1 ? "FINISH" : "NEXT"}</Button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div 
          ref={scrollContainerRef}
          className="flex-1 w-full h-full overflow-y-auto md:overflow-y-hidden md:overflow-x-auto flex flex-col md:flex-row items-center px-6 md:px-[35vw] py-12 md:py-0 gap-12 md:gap-20 no-scrollbar"
        >
          {logs.map((group) => {
             const isToday = group.date === formatDisplayDate(new Date().toISOString().split('T')[0]);
             return (
                <Card 
                  key={group.id}
                  group={group}
                  isTwoColumn={isTwoColumn}
                  toggleTask={toggleTask}
                  deleteTask={deleteTask}
                  deleteGroup={deleteGroup}
                  updateGroupTitle={updateGroupTitle}
                  updateTaskContent={updateTaskContent}
                  updateGroupCategories={updateGroupCategories}
                  className={isToday ? "is-today md:border-l-2 md:border-l-white border-t-2 border-t-white md:border-t border-white/10 bg-black scale-100 opacity-100 shadow-[0_0_100px_rgba(255,255,255,0.05)] w-full md:w-[30vw]" : "bg-black/40 backdrop-blur-sm scale-[0.98] md:scale-95 opacity-80 md:opacity-50 hover:opacity-100 hover:scale-100 w-full md:w-[30vw]"}
                />
             );
          })}

          {logs.length === 0 && !isAdding && (
            <div className="flex-none w-full md:w-[30vw] min-w-0 md:min-w-[380px] h-[60vh] md:h-[75vh] border border-dashed border-white/10 flex flex-col items-center justify-center gap-10">
               <p className="text-xs font-mono text-zinc-800 uppercase tracking-[0.6em] text-center">System Null</p>
               <Button onClick={() => { setIsAdding(true); setCurrentTopicIndex(0); }} variant="outline" size="lg" className="border-white/10 rounded-none text-[10px] uppercase tracking-[0.3em] text-zinc-600 hover:text-white h-16 px-16 font-black">INITIALIZE</Button>
            </div>
          )}
        </div>
      </main>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

        .minimal-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .minimal-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .minimal-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
        }
        .minimal-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
}
