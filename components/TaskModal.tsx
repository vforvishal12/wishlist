import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Loader2, Calendar as CalendarIcon, Tag, AlignLeft } from 'lucide-react';
import { Category, Task } from '../types';
import { parseTaskInput } from '../services/geminiService';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Partial<Task>) => void;
  categories: Category[];
  initialData?: Task | null;
}

const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, onSave, categories, initialData }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState<string>('');
  const [date, setDate] = useState('');
  const [isProcessingAI, setIsProcessingAI] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setTitle(initialData.title);
        setDescription(initialData.description || '');
        setCategoryId(initialData.categoryId);
        setDate(initialData.date || '');
      } else {
        // Reset for new task
        setTitle('');
        setDescription('');
        setCategoryId(categories[0]?.id || '');
        setDate('');
      }
      setIsProcessingAI(false);
    }
  }, [isOpen, initialData, categories]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onSave({
      id: initialData?.id, // If undefined, App will generate new ID
      title,
      description,
      categoryId,
      date: date || undefined,
    });
    onClose();
  };

  const handleAIMagic = async () => {
    if (!title.trim()) return;
    
    setIsProcessingAI(true);
    const result = await parseTaskInput(title, categories);
    setIsProcessingAI(false);

    if (result) {
      setTitle(result.title);
      setCategoryId(result.categoryId);
      if (result.date) setDate(result.date);
      if (result.description) setDescription(result.description);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-stone-900/20 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 z-50 shadow-2xl max-w-lg mx-auto"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-stone-800 tracking-tight">
                {initialData ? 'Edit Wish' : 'New Wish'}
              </h2>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-stone-100 transition-colors">
                <X className="w-6 h-6 text-stone-500" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <div className="relative">
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="What do you wish to do?"
                    className="w-full p-4 pr-12 text-lg bg-stone-50 border border-stone-200 rounded-2xl focus:ring-2 focus:ring-stone-400 focus:outline-none placeholder:text-stone-400"
                    autoFocus={!initialData}
                  />
                  {/* AI Magic Button */}
                  <button
                    type="button"
                    onClick={handleAIMagic}
                    disabled={isProcessingAI || !title.trim()}
                    className={`absolute top-3 right-3 p-2 rounded-xl transition-all duration-300 ${
                      title.trim() ? 'bg-gradient-to-tr from-stone-700 to-stone-500 text-white shadow-md' : 'bg-stone-200 text-stone-400'
                    }`}
                  >
                    {isProcessingAI ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="relative">
                   <AlignLeft className="absolute top-3.5 left-4 w-5 h-5 text-stone-400" />
                   <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Add details..."
                    rows={2}
                    className="w-full p-3 pl-12 text-base bg-stone-50 border border-stone-200 rounded-2xl focus:ring-2 focus:ring-stone-400 focus:outline-none resize-none"
                   />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-1.5">
                    <label className="flex items-center text-xs font-bold text-stone-400 uppercase tracking-wider">
                      <Tag className="w-3 h-3 mr-1.5" /> Area
                    </label>
                    <div className="relative">
                      <select
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                        className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-stone-400 focus:outline-none appearance-none text-stone-700"
                      >
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>{cat.label}</option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-stone-500">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                      </div>
                    </div>
                 </div>

                 <div className="space-y-1.5">
                    <label className="flex items-center text-xs font-bold text-stone-400 uppercase tracking-wider">
                       <CalendarIcon className="w-3 h-3 mr-1.5" /> Due Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-stone-400 focus:outline-none text-stone-700"
                    />
                 </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-stone-800 text-stone-50 rounded-2xl font-semibold text-lg hover:bg-stone-900 transition-all shadow-lg active:scale-[0.98]"
              >
                {initialData ? 'Save Changes' : 'Add Wish'}
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default TaskModal;
