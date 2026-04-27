import React, { useState, useRef, useEffect } from 'react';
import type { Task } from '../types';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onRename: (id: string, newTitle: string) => void;
  onDelete: (id: string) => void;
  onMoveToToday?: () => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onRename, onDelete, onMoveToToday }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (editValue.trim()) {
      onRename(task.id, editValue.trim());
    } else {
      setEditValue(task.title); // revert if empty
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditValue(task.title);
      setIsEditing(false);
    }
  };

  return (
    <div className="flex items-center space-x-2 py-1.5 group">
      {/* Checkbox */}
      <div 
        onClick={() => onToggle(task.id)}
        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center cursor-pointer shrink-0 checkbox-pop ${
          task.completed 
            ? 'bg-kawaii-text border-kawaii-text shadow-sm checked' 
            : 'border-gray-300 bg-transparent hover:border-kawaii-text hover:bg-kawaii-text/5'
        }`}
      >
        <svg className={`w-3.5 h-3.5 text-white transition-opacity duration-150 ${task.completed ? 'opacity-100' : 'opacity-0'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      {/* Task Text or Input */}
      <div className="flex-1 min-w-0 flex items-center">
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            className="w-full text-sm font-medium bg-white border border-kawaii-border rounded px-1 outline-none text-kawaii-text"
          />
        ) : (
          <>
             <span 
              onClick={() => onToggle(task.id)}
              className={`cursor-pointer line-clamp-2 leading-tight break-words text-sm font-medium transition-colors strikethrough-animate ${
                task.completed ? 'text-gray-400 struck' : 'text-kawaii-text hover:text-opacity-80'
              }`}
              title="Click to toggle, double-click/pencil to edit"
            >
              {task.title}
            </span>
            {/* Actions */}
            <div className="shrink-0 flex items-center opacity-0 group-hover:opacity-100 transition-opacity ml-1">
              {onMoveToToday && (
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onMoveToToday();
                  }}
                  className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white bg-[#D97D54] hover:bg-[#C06B45] rounded shadow-sm mr-1 transition-colors"
                  title="Move to Today"
                >
                  Move →
                </button>
              )}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditing(true);
                }}
                className="p-0.5 text-kawaii-text hover:bg-black/5 rounded"
                title="Edit Task"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(task.id);
                }}
                className="p-0.5 text-kawaii-priority hover:bg-black/5 rounded ml-0.5"
                title="Delete Task"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TaskItem;
