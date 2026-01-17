"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "../components/ProtectedRoute";
import { logoutUser } from "../utils/logout";
import { getTasks, saveTasks, Task } from "../utils/taskStorage";

type User = {
  name: string;
  email: string;
  photo: string;
};

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", description: "", status: "pending" as "pending" | "completed" });
  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));

    const storedTasks = getTasks();

    if (storedTasks.length === 0) {
      const sampleTask: Task = {
        id: crypto.randomUUID(),
        title: "Welcome Task",
        description: "This is your first task 🎉",
        status: "pending"
      };
      saveTasks([sampleTask]);
      setTasks([sampleTask]);
    } else {
      setTasks(storedTasks);
    }

    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  const toggleStatus = (id: string) => {
    const updated: Task[] = tasks.map(task =>
      task.id === id
        ? {
            ...task,
            status: task.status === "pending" ? "completed" : "pending"
          }
        : task
    );

    setTasks(updated);
    saveTasks(updated);
  };

  const handleLogout = async () => {
    await logoutUser();
    router.push("/login");
  };

  const completedCount = tasks.filter(t => t.status === "completed").length;
  const pendingCount = tasks.filter(t => t.status === "pending").length;

  const filteredTasks = tasks.filter(task => {
    if (filter === "all") return true;
    return task.status === filter;
  });

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newTask.title.trim()) return;

    const task: Task = {
      id: crypto.randomUUID(),
      title: newTask.title,
      description: newTask.description,
      status: newTask.status
    };

    const updated = [...tasks, task];
    setTasks(updated);
    saveTasks(updated);
    setNewTask({ title: "", description: "", status: "pending" });
    setShowAddTask(false);
  };

  return (
    <ProtectedRoute>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Outfit:wght@300;400;500;600&display=swap');
        
        :root {
          --primary: #00ff88;
          --primary-dark: #00cc6a;
          --accent: #ff0066;
          --bg-dark: #0a0a0a;
          --bg-card: #151515;
          --bg-hover: #1f1f1f;
          --text-primary: #ffffff;
          --text-secondary: #999999;
          --border: #2a2a2a;
        }

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          overflow-x: hidden;
        }

        .grain {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          opacity: 0.03;
          z-index: 100;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        }

        .fade-in {
          animation: fadeIn 0.6s ease-out forwards;
          opacity: 0;
        }

        .fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }

        .slide-in-left {
          animation: slideInLeft 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }

        .slide-in-right {
          animation: slideInRight 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .task-item {
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .task-item:hover {
          transform: translateX(8px);
          border-color: var(--primary) !important;
        }

        .stat-card {
          position: relative;
          overflow: hidden;
        }

        .stat-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--primary), var(--accent));
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .stat-card:hover::before {
          transform: scaleX(1);
        }

        .glow-button {
          position: relative;
          transition: all 0.3s ease;
        }

        .glow-button::before {
          content: '';
          position: absolute;
          inset: -2px;
          background: linear-gradient(45deg, var(--accent), var(--primary));
          border-radius: inherit;
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: -1;
        }

        .glow-button:hover::before {
          opacity: 0.6;
        }

        .profile-ring {
          position: relative;
        }

        .profile-ring::before {
          content: '';
          position: absolute;
          inset: -3px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--accent));
          z-index: -1;
          animation: rotate 3s linear infinite;
        }

        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .modal-overlay {
          animation: fadeIn 0.3s ease-out;
        }

        .modal-content {
          animation: modalSlideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes modalSlideIn {
          from {
            opacity: 0;
            transform: translateY(-20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .input-field {
          transition: all 0.3s ease;
        }

        .input-field:focus {
          border-color: var(--primary) !important;
          box-shadow: 0 0 0 3px rgba(0, 255, 136, 0.1);
        }
      `}</style>

      <div className="grain" />

      <div 
        className="min-h-screen relative"
        style={{
          background: 'var(--bg-dark)',
          fontFamily: "'Outfit', sans-serif",
        }}
      >
        {/* Gradient orbs background */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div 
            className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl ${isLoaded ? 'fade-in' : ''}`}
            style={{
              background: 'radial-gradient(circle, rgba(0,255,136,0.15) 0%, transparent 70%)',
              animationDelay: '0.2s'
            }}
          />
          <div 
            className={`absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl ${isLoaded ? 'fade-in' : ''}`}
            style={{
              background: 'radial-gradient(circle, rgba(255,0,102,0.15) 0%, transparent 70%)',
              animationDelay: '0.4s'
            }}
          />
        </div>

        {/* Main content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
          
          {/* Header */}
          <header className={`flex justify-between items-start mb-16 ${isLoaded ? 'slide-in-left' : ''}`}>
            <div>
              <h1 
                className="text-6xl font-black tracking-tight mb-2"
                style={{
                  fontFamily: "'Archivo Black', sans-serif",
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.02em'
                }}
              >
                DASHBOARD
              </h1>
              <div 
                className="h-1 w-24 mt-3"
                style={{
                  background: 'linear-gradient(90deg, var(--primary), transparent)'
                }}
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowAddTask(true)}
                className="glow-button px-6 py-3 font-semibold text-sm tracking-wide"
                style={{
                  background: 'var(--primary)',
                  color: 'var(--bg-dark)',
                  border: '1px solid var(--primary)',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                + NEW TASK
              </button>

              <button
                onClick={handleLogout}
                className="glow-button px-6 py-3 font-semibold text-sm tracking-wide"
                style={{
                  background: 'var(--bg-card)',
                  color: 'var(--accent)',
                  border: '1px solid var(--accent)',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                LOG OUT
              </button>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column - User & Stats */}
            <div className="lg:col-span-1 space-y-8">
              
              {/* User Card */}
              {user && (
                <div 
                  className={`p-8 ${isLoaded ? 'slide-in-left' : ''}`}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    animationDelay: '0.1s'
                  }}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="profile-ring mb-6">
                      <img 
                        src={user.photo} 
                        alt={user.name}
                        className="w-24 h-24 rounded-full object-cover"
                      />
                    </div>
                    <h2 
                      className="text-2xl font-bold mb-1"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {user.name}
                    </h2>
                    <p 
                      className="text-sm"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {user.email}
                    </p>
                  </div>
                </div>
              )}

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div 
                  className={`stat-card p-6 ${isLoaded ? 'slide-in-left' : ''}`}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    animationDelay: '0.2s'
                  }}
                >
                  <div 
                    className="text-4xl font-black mb-2"
                    style={{ color: 'var(--primary)' }}
                  >
                    {completedCount}
                  </div>
                  <div 
                    className="text-xs uppercase tracking-widest font-semibold"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Completed
                  </div>
                </div>

                <div 
                  className={`stat-card p-6 ${isLoaded ? 'slide-in-left' : ''}`}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    animationDelay: '0.3s'
                  }}
                >
                  <div 
                    className="text-4xl font-black mb-2"
                    style={{ color: 'var(--accent)' }}
                  >
                    {pendingCount}
                  </div>
                  <div 
                    className="text-xs uppercase tracking-widest font-semibold"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Pending
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div 
                className={`p-6 ${isLoaded ? 'slide-in-left' : ''}`}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  animationDelay: '0.4s'
                }}
              >
                <div className="flex justify-between items-center mb-3">
                  <span 
                    className="text-xs uppercase tracking-widest font-semibold"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Progress
                  </span>
                  <span 
                    className="text-sm font-bold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0}%
                  </span>
                </div>
                <div 
                  className="h-2 rounded-full overflow-hidden"
                  style={{ background: 'var(--border)' }}
                >
                  <div 
                    className="h-full transition-all duration-700"
                    style={{
                      width: `${tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0}%`,
                      background: 'linear-gradient(90deg, var(--primary), var(--accent))',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Right Column - Tasks */}
            <div className="lg:col-span-2">
              <div 
                className={`mb-6 ${isLoaded ? 'slide-in-right' : ''}`}
                style={{ animationDelay: '0.1s' }}
              >
                <h2 
                  className="text-3xl font-black mb-2"
                  style={{
                    fontFamily: "'Archivo Black', sans-serif",
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.01em'
                  }}
                >
                  MY TASKS
                </h2>
                <p style={{ color: 'var(--text-secondary)' }}>
                  {tasks.length === 0 ? 'No tasks yet' : `You have ${tasks.length} task${tasks.length !== 1 ? 's' : ''}`}
                </p>
              </div>

              {/* Filter Buttons */}
              <div 
                className={`flex gap-3 mb-6 ${isLoaded ? 'slide-in-right' : ''}`}
                style={{ animationDelay: '0.15s' }}
              >
                <button
                  onClick={() => setFilter("all")}
                  className="px-5 py-2 text-sm font-bold uppercase tracking-wider transition-all"
                  style={{
                    background: filter === "all" ? 'var(--primary)' : 'transparent',
                    color: filter === "all" ? 'var(--bg-dark)' : 'var(--text-secondary)',
                    border: `1px solid ${filter === "all" ? 'var(--primary)' : 'var(--border)'}`,
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  All ({tasks.length})
                </button>

                <button
                  onClick={() => setFilter("pending")}
                  className="px-5 py-2 text-sm font-bold uppercase tracking-wider transition-all"
                  style={{
                    background: filter === "pending" ? 'var(--accent)' : 'transparent',
                    color: filter === "pending" ? 'var(--bg-dark)' : 'var(--text-secondary)',
                    border: `1px solid ${filter === "pending" ? 'var(--accent)' : 'var(--border)'}`,
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  Pending ({pendingCount})
                </button>

                <button
                  onClick={() => setFilter("completed")}
                  className="px-5 py-2 text-sm font-bold uppercase tracking-wider transition-all"
                  style={{
                    background: filter === "completed" ? 'var(--primary)' : 'transparent',
                    color: filter === "completed" ? 'var(--bg-dark)' : 'var(--text-secondary)',
                    border: `1px solid ${filter === "completed" ? 'var(--primary)' : 'var(--border)'}`,
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  Completed ({completedCount})
                </button>
              </div>

              {filteredTasks.length === 0 ? (
                <div 
                  className={`p-16 text-center ${isLoaded ? 'fade-in-up' : ''}`}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    animationDelay: '0.2s'
                  }}
                >
                  <div 
                    className="text-6xl mb-4"
                    style={{ opacity: 0.3 }}
                  >
                    ✨
                  </div>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    {tasks.length === 0 
                      ? 'No tasks yet. Start by creating your first one!' 
                      : `No ${filter} tasks found.`}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredTasks.map((task, index) => (
                    <div
                      key={task.id}
                      className={`task-item p-6 ${isLoaded ? 'slide-in-right' : ''}`}
                      style={{
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border)',
                        borderRadius: '8px',
                        animationDelay: `${0.1 + index * 0.1}s`
                      }}
                    >
                      <div className="flex justify-between items-start gap-6">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 
                              className="text-xl font-bold"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {task.title}
                            </h3>
                            <span
                              className="px-3 py-1 text-xs font-bold uppercase tracking-wider"
                              style={{
                                background: task.status === "completed" 
                                  ? 'rgba(0, 255, 136, 0.15)' 
                                  : 'rgba(255, 0, 102, 0.15)',
                                color: task.status === "completed" 
                                  ? 'var(--primary)' 
                                  : 'var(--accent)',
                                border: `1px solid ${task.status === "completed" ? 'var(--primary)' : 'var(--accent)'}`,
                                borderRadius: '4px',
                              }}
                            >
                              {task.status}
                            </span>
                          </div>
                          <p 
                            className="text-sm leading-relaxed"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {task.description}
                          </p>
                        </div>

                        <button
                          onClick={() => toggleStatus(task.id)}
                          className="px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all shrink-0"
                          style={{
                            background: 'transparent',
                            color: 'var(--primary)',
                            border: '1px solid var(--primary)',
                            borderRadius: '4px',
                            cursor: 'pointer',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'var(--primary)';
                            e.currentTarget.style.color = 'var(--bg-dark)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = 'var(--primary)';
                          }}
                        >
                        Completed
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Add Task Modal */}
        {showAddTask && (
          <div 
            className="modal-overlay fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{
              background: 'rgba(0, 0, 0, 0.8)',
              backdropFilter: 'blur(8px)'
            }}
            onClick={() => setShowAddTask(false)}
          >
            <div 
              className="modal-content w-full max-w-lg"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div 
                className="p-6 border-b"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex justify-between items-center">
                  <h2 
                    className="text-2xl font-black"
                    style={{
                      fontFamily: "'Archivo Black', sans-serif",
                      color: 'var(--text-primary)',
                    }}
                  >
                    NEW TASK
                  </h2>
                  <button
                    onClick={() => setShowAddTask(false)}
                    className="text-2xl leading-none transition-colors"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                  >
                    ×
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <form onSubmit={handleAddTask} className="p-6 space-y-6">
                <div>
                  <label 
                    className="block text-sm font-bold uppercase tracking-wider mb-2"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Title <span style={{ color: 'var(--accent)' }}>*</span>
                  </label>
                  <input
                    type="text"
                    value={newTask.title}
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                    placeholder="Enter task title"
                    required
                    className="input-field w-full px-4 py-3 rounded outline-none"
                    style={{
                      background: 'var(--bg-dark)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <div>
                  <label 
                    className="block text-sm font-bold uppercase tracking-wider mb-2"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Description
                  </label>
                  <textarea
                    value={newTask.description}
                    onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                    placeholder="Enter task description (optional)"
                    rows={4}
                    className="input-field w-full px-4 py-3 rounded outline-none resize-none"
                    style={{
                      background: 'var(--bg-dark)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <div>
                  <label 
                    className="block text-sm font-bold uppercase tracking-wider mb-3"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Status
                  </label>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setNewTask({ ...newTask, status: "pending" })}
                      className="flex-1 px-4 py-3 font-semibold text-sm tracking-wide transition-all"
                      style={{
                        background: newTask.status === "pending" ? 'rgba(255, 0, 102, 0.15)' : 'var(--bg-dark)',
                        color: newTask.status === "pending" ? 'var(--accent)' : 'var(--text-secondary)',
                        border: `2px solid ${newTask.status === "pending" ? 'var(--accent)' : 'var(--border)'}`,
                        borderRadius: '4px',
                        cursor: 'pointer',
                      }}
                    >
                      PENDING
                    </button>

                    <button
                      type="button"
                      onClick={() => setNewTask({ ...newTask, status: "completed" })}
                      className="flex-1 px-4 py-3 font-semibold text-sm tracking-wide transition-all"
                      style={{
                        background: newTask.status === "completed" ? 'rgba(0, 255, 136, 0.15)' : 'var(--bg-dark)',
                        color: newTask.status === "completed" ? 'var(--primary)' : 'var(--text-secondary)',
                        border: `2px solid ${newTask.status === "completed" ? 'var(--primary)' : 'var(--border)'}`,
                        borderRadius: '4px',
                        cursor: 'pointer',
                      }}
                    >
                      COMPLETED
                    </button>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="flex gap-3 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddTask(false)}
                    className="px-6 py-3 font-semibold text-sm tracking-wide transition-all"
                    style={{
                      background: 'transparent',
                      color: 'var(--text-secondary)',
                      border: '1px solid var(--border)',
                      borderRadius: '4px',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'var(--bg-hover)';
                      e.currentTarget.style.borderColor = 'var(--text-secondary)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.borderColor = 'var(--border)';
                    }}
                  >
                    CANCEL
                  </button>

                  <button
                    type="submit"
                    className="glow-button px-6 py-3 font-semibold text-sm tracking-wide"
                    style={{
                      background: 'var(--primary)',
                      color: 'var(--bg-dark)',
                      border: '1px solid var(--primary)',
                      borderRadius: '4px',
                      cursor: 'pointer',
                    }}
                  >
                    ADD TASK
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}