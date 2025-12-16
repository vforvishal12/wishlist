import React, { useState } from 'react';
import { motion, PanInfo, useAnimation } from 'framer-motion';
import { Task, Category } from '../types';
import { Check, Calendar, Trash2, RefreshCw } from 'lucide-react';

interface TaskItemProps {
  task: Task;
  category?: Category;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onRestore?: (id: string) => void;
  onEdit?: (task: Task) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, category, onComplete, onDelete, onRestore, onEdit }) => {
  const controls = useAnimation();
  const [swiped, setSwiped] = useState(false);
  
  const isArchived = task.status === 'archived';

  // Fallback styling if category was deleted
  const catStyle = category || { 
    label: 'Uncategorized', 
    color: 'text-stone-400', 
    bgColor: 'bg-stone-100', 
    borderColor: 'border-stone-200' 
  };

  const handleDragEnd = async (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const offset = info.offset.x;
    const threshold = 100;

    if (offset > threshold && !isArchived) {
      // Swipe Right -> Complete
      setSwiped(true);
      await controls.start({ x: 500, opacity: 0, transition: { duration: 0.2 } });
      onComplete(task.id);
    } else if (offset < -threshold && isArchived) {
      // Swipe Left (in archive) -> Delete
       setSwiped(true);
       await controls.start({ x: -500, opacity: 0, transition: { duration: 0.2 } });
       onDelete(task.id);
    } else {
      // Snap back
      controls.start({ x: 0, opacity: 1 });
    }
  };

  if (swiped) return null;

  return (
    <div className="relative mb-3 group">
      {/* Background layer for Swipe Actions */}
      <div className="absolute inset-0 rounded-2xl flex items-center justify-between px-6 pointer-events-none">
        {/* Left Action (Complete) */}
        {!isArchived && (
          <div className="flex items-center text-emerald-600 font-bold opacity-0 group-active:opacity-100 transition-opacity duration-200">
            <Check className="w-6 h-6 mr-2" /> Done
          </div>
        )}
        {/* Right Action (Delete/Restore) */}
        <div className="flex-1"></div>
        {isArchived && (
          <div className="flex items-center text-rose-500 font-bold opacity-0 group-active:opacity-100 transition-opacity duration-200">
             Delete <Trash2 className="w-6 h-6 ml-2" />
          </div>
        )}
      </div>

      {/* Foreground Card */}
      <motion.div
        drag="x"
        dragConstraints={{ left: isArchived ? -200 : 0, right: isArchived ? 0 : 200 }}
        onDragEnd={handleDragEnd}
        animate={controls}
        whileTap={{ scale: 0.99 }}
        className="relative bg-white p-5 rounded-2xl shadow-sm border border-stone-100 z-10 touch-pan-y"
      >
        <div className="flex justify-between items-start">
          <div 
            className="flex-1 cursor-pointer"
            onClick={() => onEdit && onEdit(task)}
          >
            <div className="flex items-center space-x-2 mb-2">
              <span className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-lg ${catStyle.color} ${catStyle.bgColor} border ${catStyle.borderColor}`}>
                {catStyle.label}
              </span>
              {task.date && (
                <span className="flex items-center text-xs text-stone-400 font-medium">
                  <Calendar className="w-3 h-3 mr-1" />
                  {task.date}
                </span>
              )}
            </div>
            <h3 className={`text-lg font-medium text-stone-800 leading-snug ${isArchived ? 'line-through text-stone-300' : ''}`}>
              {task.title}
            </h3>
            {task.description && (
              <p className="text-sm text-stone-500 mt-1 line-clamp-2">{task.description}</p>
            )}
          </div>
          
          {/* Action Button for non-swipe users */}
          <div className="ml-3 flex flex-col space-y-2 pt-1">
             {!isArchived ? (
                <button 
                  onClick={() => onComplete(task.id)}
                  className="p-2.5 rounded-full bg-stone-50 hover:bg-emerald-50 text-stone-300 hover:text-emerald-600 transition-colors"
                  aria-label="Complete task"
                >
                  <Check className="w-5 h-5" />
                </button>
             ) : (
                <div className="flex flex-col space-y-2">
                  {onRestore && (
                    <button 
                      onClick={() => onRestore(task.id)}
                      className="p-2.5 rounded-full bg-stone-50 hover:bg-sky-50 text-stone-300 hover:text-sky-600 transition-colors"
                      aria-label="Restore task"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  )}
                  <button 
                    onClick={() => onDelete(task.id)}
                    className="p-2.5 rounded-full bg-stone-50 hover:bg-rose-50 text-stone-300 hover:text-rose-600 transition-colors"
                    aria-label="Delete task"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
             )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default TaskItem;
