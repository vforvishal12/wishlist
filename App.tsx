import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Archive, Map, Ghost, Settings } from 'lucide-react';
import { Task, Category } from './types';
import { DEFAULT_CATEGORIES } from './constants';
import TaskItem from './components/TaskItem';
import TaskModal from './components/TaskModal';
import ManageCategoriesModal from './components/ManageCategoriesModal';

const generateId = () => Math.random().toString(36).substr(2, 9);

function App() {
  // --- State ---
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem('wish-tasks-data');
      return saved ? JSON.parse(saved) : [];
    } catch (e) { return []; }
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    try {
      const saved = localStorage.getItem('wish-tasks-categories');
      return saved ? JSON.parse(saved) : DEFAULT_CATEGORIES;
    } catch (e) { return DEFAULT_CATEGORIES; }
  });
  
  const [activeTab, setActiveTab] = useState<'active' | 'archive'>('active');
  
  // Modal States
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');

  // --- Persistence ---
  useEffect(() => {
    localStorage.setItem('wish-tasks-data', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('wish-tasks-categories', JSON.stringify(categories));
  }, [categories]);

  // --- Handlers ---
  const handleSaveTask = (taskData: Partial<Task>) => {
    if (taskData.id) {
      // Edit existing
      setTasks(prev => prev.map(t => t.id === taskData.id ? { ...t, ...taskData } as Task : t));
    } else {
      // Add new
      const newTask: Task = {
        id: generateId(),
        title: taskData.title || 'Untitled',
        categoryId: taskData.categoryId || categories[0].id,
        status: 'active',
        createdAt: Date.now(),
        description: taskData.description,
        date: taskData.date
      };
      setTasks(prev => [newTask, ...prev]);
    }
    setEditingTask(null);
  };

  const openAddModal = () => {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const completeTask = (id: string) => {
    setTasks(prev => prev.map(t => 
      t.id === id ? { ...t, status: 'archived' } : t
    ));
  };

  const restoreTask = (id: string) => {
    setTasks(prev => prev.map(t => 
      t.id === id ? { ...t, status: 'active' } : t
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  // --- Derived State ---
  const filteredTasks = useMemo(() => {
    let filtered = tasks.filter(t => {
      if (activeTab === 'active') return t.status === 'active';
      return t.status === 'archived';
    });

    if (selectedCategoryFilter !== 'all') {
      filtered = filtered.filter(t => t.categoryId === selectedCategoryFilter);
    }
    
    // Sort logic
    return filtered.sort((a, b) => {
       // Completed tasks: Recently completed first? For now keep same logic
       if (a.date && b.date) return a.date.localeCompare(b.date);
       if (a.date && !b.date) return -1;
       if (!a.date && b.date) return 1;
       return b.createdAt - a.createdAt;
    });
  }, [tasks, activeTab, selectedCategoryFilter]);

  const activeCount = tasks.filter(t => t.status === 'active').length;

  return (
    <div className="min-h-screen bg-stone-50 flex justify-center text-stone-800 font-sans">
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl shadow-stone-200/50 relative flex flex-col">
        
        {/* Header */}
        <header className="px-6 pt-10 pb-4 bg-white sticky top-0 z-20">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tighter text-stone-800">Wish-tasks</h1>
              <p className="text-stone-500 font-medium">
                {activeCount} wishes pending
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
               <button 
                  onClick={() => setIsCategoryModalOpen(true)}
                  className="p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 transition-colors"
                  aria-label="Manage Areas"
               >
                 <Settings className="w-5 h-5" />
               </button>
               <div className="flex space-x-0.5 bg-stone-100 p-1 rounded-xl">
                  <button
                    onClick={() => setActiveTab('active')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${activeTab === 'active' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-400 hover:text-stone-600'}`}
                  >
                    Active
                  </button>
                  <button
                    onClick={() => setActiveTab('archive')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${activeTab === 'archive' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-400 hover:text-stone-600'}`}
                  >
                    <Archive className="w-4 h-4" />
                  </button>
               </div>
            </div>
          </div>

          {/* Category Filter Horizontal Scroll */}
          <div className="flex space-x-2 overflow-x-auto no-scrollbar pb-2 mask-linear-fade">
             <button
                onClick={() => setSelectedCategoryFilter('all')}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                  selectedCategoryFilter === 'all' 
                  ? 'bg-stone-800 text-white' 
                  : 'bg-stone-100 text-stone-500 hover:bg-stone-200'
                }`}
             >
                All Areas
             </button>
             {categories.map(cat => (
               <button
                 key={cat.id}
                 onClick={() => setSelectedCategoryFilter(cat.id)}
                 className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-colors border ${
                   selectedCategoryFilter === cat.id 
                   ? `${cat.bgColor} ${cat.color} ${cat.borderColor} ring-1 ring-offset-1` 
                   : 'bg-white border-stone-100 text-stone-400 hover:border-stone-200'
                 }`}
               >
                 {cat.label}
               </button>
             ))}
          </div>
        </header>

        {/* Task List */}
        <main className="flex-1 px-6 pb-28 overflow-y-auto">
          {filteredTasks.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-stone-300">
               {activeTab === 'active' ? (
                 <>
                   <Map className="w-16 h-16 mb-4 opacity-30" />
                   <p className="text-sm font-medium">Your canvas is blank.</p>
                   <button onClick={openAddModal} className="mt-2 text-stone-400 underline decoration-stone-200 underline-offset-4 text-xs">Add a wish?</button>
                 </>
               ) : (
                 <>
                   <Ghost className="w-16 h-16 mb-4 opacity-30" />
                   <p className="text-sm font-medium">Archive is empty.</p>
                 </>
               )}
            </div>
          ) : (
            <div className="space-y-1">
               {activeTab === 'active' && (
                 <div className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-4 mt-2 flex items-center justify-center opacity-60">
                    <span>Swipe right to complete</span>
                 </div>
               )}
               
               {filteredTasks.map(task => {
                 const cat = categories.find(c => c.id === task.categoryId);
                 return (
                   <TaskItem 
                      key={task.id} 
                      task={task} 
                      category={cat}
                      onComplete={completeTask}
                      onDelete={deleteTask}
                      onRestore={activeTab === 'archive' ? restoreTask : undefined}
                      onEdit={openEditModal}
                   />
                 );
               })}
            </div>
          )}
        </main>

        {/* Floating Action Button */}
        <div className="absolute bottom-8 right-8 z-30">
          <button
            onClick={openAddModal}
            className="w-16 h-16 bg-stone-800 rounded-2xl shadow-xl flex items-center justify-center text-stone-50 hover:bg-stone-900 active:scale-95 transition-all duration-300 hover:rotate-90 group"
          >
            <Plus className="w-8 h-8 group-hover:rotate-[-90deg] transition-transform duration-300" />
          </button>
        </div>

        {/* Modals */}
        <TaskModal 
          isOpen={isTaskModalOpen} 
          onClose={() => setIsTaskModalOpen(false)} 
          onSave={handleSaveTask}
          categories={categories}
          initialData={editingTask}
        />

        <ManageCategoriesModal 
          isOpen={isCategoryModalOpen}
          onClose={() => setIsCategoryModalOpen(false)}
          categories={categories}
          setCategories={setCategories}
        />
        
      </div>
    </div>
  );
}

export default App;
