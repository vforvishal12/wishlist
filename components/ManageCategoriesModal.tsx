import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Trash2, Check } from 'lucide-react';
import { Category } from '../types';
import { COLOR_OPTIONS } from '../constants';

interface ManageCategoriesModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  setCategories: (categories: Category[]) => void;
}

const ManageCategoriesModal: React.FC<ManageCategoriesModalProps> = ({ isOpen, onClose, categories, setCategories }) => {
  const [newCatName, setNewCatName] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLOR_OPTIONS[0]);

  const handleDelete = (id: string) => {
    if (categories.length <= 1) return; // Prevent deleting last category
    setCategories(categories.filter(c => c.id !== id));
  };

  const handleAdd = () => {
    if (!newCatName.trim()) return;
    
    const id = newCatName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    // Check for duplicate ID, append random string if needed
    const finalId = categories.some(c => c.id === id) ? `${id}-${Date.now().toString().slice(-4)}` : id;

    const newCategory: Category = {
      id: finalId,
      label: newCatName.trim(),
      ...selectedColor
    };

    setCategories([...categories, newCategory]);
    setNewCatName('');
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
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="fixed inset-0 m-auto w-full max-w-md h-[80vh] bg-white rounded-3xl p-6 z-50 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
             <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-stone-800">Manage Areas</h2>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-stone-100">
                <X className="w-6 h-6 text-stone-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-2 no-scrollbar">
               {categories.map(cat => (
                 <div key={cat.id} className="flex items-center justify-between p-3 bg-stone-50 rounded-xl border border-stone-100">
                    <div className="flex items-center space-x-3">
                       <div className={`w-4 h-4 rounded-full ${cat.bgColor.replace('bg-', 'bg-').replace('50', '400')}`}></div>
                       <span className="font-medium text-stone-700">{cat.label}</span>
                    </div>
                    {categories.length > 1 && (
                      <button 
                        onClick={() => handleDelete(cat.id)}
                        className="p-2 text-stone-400 hover:text-rose-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                 </div>
               ))}
            </div>

            <div className="mt-6 border-t border-stone-100 pt-6">
               <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-3">Add New Area</h3>
               <div className="space-y-4">
                  <input
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    placeholder="Area Name (e.g. Hobbies)"
                    className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-stone-400 focus:outline-none"
                  />
                  
                  <div className="grid grid-cols-4 gap-2">
                     {COLOR_OPTIONS.map((opt) => (
                       <button
                         key={opt.label}
                         onClick={() => setSelectedColor(opt)}
                         className={`h-10 rounded-lg flex items-center justify-center border-2 transition-all ${
                            selectedColor.label === opt.label 
                            ? 'border-stone-800 scale-105 shadow-sm' 
                            : 'border-transparent hover:scale-105'
                         } ${opt.bgColor}`}
                       >
                          {selectedColor.label === opt.label && <Check className={`w-4 h-4 ${opt.color}`} />}
                       </button>
                     ))}
                  </div>

                  <button
                    onClick={handleAdd}
                    disabled={!newCatName.trim()}
                    className="w-full py-3 bg-stone-800 text-stone-50 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-stone-900 transition-colors flex items-center justify-center"
                  >
                    <Plus className="w-5 h-5 mr-2" /> Add Area
                  </button>
               </div>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ManageCategoriesModal;
