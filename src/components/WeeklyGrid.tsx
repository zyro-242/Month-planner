import React from 'react';
import type { DailyData } from '../types';
import ProgressCard from './ProgressCard';

interface WeeklyGridProps {
  days: DailyData[];
  onToggleTask: (dayId: string, taskId: string) => void;
  onRenameTask: (dayId: string, taskId: string, newTitle: string) => void;
  onAddTask: (dayId: string, type: 'priority' | 'regular', title: string) => void;
  onDeleteTask: (dayId: string, taskId: string) => void;
  onMoveTaskToToday: (dayId: string, taskId: string) => void;
  todayId: string | null;
}

const WeeklyGrid: React.FC<WeeklyGridProps> = ({ days, onToggleTask, onRenameTask, onAddTask, onDeleteTask, onMoveTaskToToday, todayId }) => {
  return (
    <div className="w-full overflow-x-auto hide-scrollbar bg-[#FCF8F2]">
      <div 
        className="grid w-full h-full"
        style={{ 
          gridTemplateColumns: `repeat(${days.length}, minmax(160px, 1fr))`,
          minWidth: `${days.length * 180}px`
        }}
      >
        {days.map((day) => (
          <div key={day.id} className="border-r-2 border-kawaii-text last:border-r-0">
             <ProgressCard 
               dayInfo={day} 
               onToggleTask={onToggleTask} 
               onRenameTask={onRenameTask}
               onAddTask={onAddTask}
               onDeleteTask={onDeleteTask}
               onMoveTaskToToday={onMoveTaskToToday}
               todayId={todayId}
             />
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklyGrid;
