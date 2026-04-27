import React from 'react';
import type { DailyData, Task } from '../types';
import TaskItem from './TaskItem';

interface ProgressCardProps {
  dayInfo: DailyData;
  onToggleTask: (dayId: string, taskId: string) => void;
  onRenameTask: (dayId: string, taskId: string, newTitle: string) => void;
  onAddTask: (dayId: string, type: 'priority' | 'regular', title: string) => void;
  onDeleteTask: (dayId: string, taskId: string) => void;
  onMoveTaskToToday?: (dayId: string, taskId: string) => void;
  todayId?: string | null;
}

const isToday = (dateLabel: string): boolean => {
  const now = new Date();
  const day = now.getDate();
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const todayLabel = `${months[now.getMonth()]} ${day}`;
  return dateLabel === todayLabel;
};
const isPast = (dateLabel: string): boolean => {
  const now = new Date();
  const day = now.getDate();
  const monthStr = dateLabel.split(' ')[0];
  const dayStr = dateLabel.split(' ')[1];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const labelMonthIdx = months.indexOf(monthStr);
  const nowMonthIdx = now.getMonth();
  
  if (labelMonthIdx < nowMonthIdx) return true;
  if (labelMonthIdx === nowMonthIdx && parseInt(dayStr) < day) return true;
  return false;
};

const ProgressCard: React.FC<ProgressCardProps> = ({ dayInfo, onToggleTask, onRenameTask, onAddTask, onDeleteTask, onMoveTaskToToday, todayId }) => {
  const priorityTasks = dayInfo.tasks.filter(t => t.type === 'priority');
  const regularTasks = dayInfo.tasks.filter(t => t.type === 'regular');

  const totalTasks = dayInfo.tasks.length;
  const completedCount = dayInfo.tasks.filter(t => t.completed).length;
  const progressPercent = totalTasks === 0 ? 0 : Math.round((completedCount / totalTasks) * 100);

  const today = isToday(dayInfo.dateLabel);

  const getFillColor = () => {
    if (progressPercent === 100) return 'bg-[#6CA186]';
    if (progressPercent >= 50) return 'bg-[#E69F73]';
    if (progressPercent > 0) return 'bg-[#F2C08A]';
    return 'bg-gray-200';
  };

  return (
    <div className={`flex flex-col h-full min-w-[140px] relative ${today ? 'today-highlight' : ''}`}>
      {/* Header */}
      <div className={`text-center py-3 border-b border-kawaii-border relative ${today ? 'bg-[#D97D54]/10' : 'bg-[#F8ECD7]'}`}>
        <h3 className="font-bubblegum text-xl tracking-wider text-kawaii-text">
          <span className="mr-1">{dayInfo.emoji}</span> {dayInfo.dayName}
        </h3>
        <div className="flex items-center justify-center gap-2 mt-0.5">
          <p className="text-[11px] font-inter text-gray-400 font-semibold uppercase tracking-wider">{dayInfo.dateLabel}</p>
          {today && <span className="today-badge">Today</span>}
        </div>
      </div>

      {/* Progress Bar Area */}
      <div className={`flex-1 flex flex-col items-center justify-end p-4 border-b border-kawaii-border min-h-[140px] ${today ? 'bg-[#D97D54]/[0.03]' : 'bg-[#F5EAD4]'}`}>
        <div className="relative w-14 h-28 flex items-end justify-center overflow-hidden rounded-lg bg-gray-100/50">
           <div 
             className={`w-full rounded-lg progress-fill ${getFillColor()}`}
             style={{ height: `${progressPercent}%` }}
           ></div>
        </div>
        <div className={`mt-3 font-bubblegum text-xl percent-animate ${progressPercent === 100 ? 'text-[#6CA186]' : progressPercent > 0 ? 'text-[#D97D54]' : 'text-gray-400'}`}>
          {progressPercent}%
        </div>
      </div>

      {/* Tasks Section */}
      <div className="flex flex-col bg-kawaii-bg flex-1 min-h-[280px]">
        {/* Priority Section */}
        <div className="flex flex-1 border-b border-kawaii-border min-w-0">
          <div className="w-6 flex shrink-0 items-center justify-center bg-kawaii-priority text-kawaii-text">
            <span className="transform -rotate-90 whitespace-nowrap text-xs font-semibold uppercase tracking-wider">Priority</span>
          </div>
          <div className="p-2 flex-1 space-y-1 min-w-0 pr-3">
            {priorityTasks.length === 0 && (
              <p className="text-xs text-gray-400 italic py-2">No tasks yet ✨</p>
            )}
            {priorityTasks.map(task => (
              <TaskItem 
                key={task.id} 
                task={task} 
                onToggle={(taskId) => onToggleTask(dayInfo.id, taskId)}
                onRename={(taskId, newTitle) => onRenameTask(dayInfo.id, taskId, newTitle)}
                onDelete={(taskId) => onDeleteTask(dayInfo.id, taskId)}
                onMoveToToday={isPast(dayInfo.dateLabel) && todayId && !task.completed && onMoveTaskToToday ? () => onMoveTaskToToday(dayInfo.id, task.id) : undefined}
              />
            ))}
            <button 
              onClick={() => onAddTask(dayInfo.id, 'priority', 'New task')}
              className="mt-1 text-xs text-kawaii-priority/60 hover:text-kawaii-priority font-semibold transition-colors flex items-center space-x-1"
            >
              <span>+</span> <span>Add</span>
            </button>
          </div>
        </div>

        {/* Regular Section */}
        <div className="flex flex-1 min-w-0">
          <div className="w-6 flex shrink-0 items-center justify-center bg-kawaii-regular text-kawaii-text">
            <span className="transform -rotate-90 whitespace-nowrap text-xs font-semibold uppercase tracking-wider">Regular</span>
          </div>
          <div className="p-2 flex-1 space-y-1 min-w-0 pr-3">
            {regularTasks.length === 0 && (
              <p className="text-xs text-gray-400 italic py-2">No tasks yet ✨</p>
            )}
            {regularTasks.map(task => (
              <TaskItem 
                key={task.id} 
                task={task} 
                onToggle={(taskId) => onToggleTask(dayInfo.id, taskId)}
                onRename={(taskId, newTitle) => onRenameTask(dayInfo.id, taskId, newTitle)}
                onDelete={(taskId) => onDeleteTask(dayInfo.id, taskId)}
                onMoveToToday={isPast(dayInfo.dateLabel) && todayId && !task.completed && onMoveTaskToToday ? () => onMoveTaskToToday(dayInfo.id, task.id) : undefined}
              />
            ))}
            <button 
              onClick={() => onAddTask(dayInfo.id, 'regular', 'New task')}
              className="mt-1 text-xs text-kawaii-regular/60 hover:text-kawaii-regular font-semibold transition-colors flex items-center space-x-1"
            >
              <span>+</span> <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressCard;
