import React from 'react';
import type { Habit } from '../types';

interface HabitTrackerViewProps {
  habits: Habit[];
  daysInMonth: number;
  onToggleHabit: (habitId: string, dayIndex: number) => void;
  onAddHabit: (title: string) => void;
  onRenameHabit: (id: string, newTitle: string) => void;
  onDeleteHabit: (id: string) => void;
}

// --- Streak Calculator ---
function calculateStreak(checks: boolean[]): number {
  const today = new Date().getDate() - 1; // 0-indexed
  let streak = 0;
  for (let i = Math.min(today, checks.length - 1); i >= 0; i--) {
    if (checks[i]) streak++;
    else break;
  }
  return streak;
}

function calculateLongestStreak(checks: boolean[]): number {
  let maxStreak = 0;
  let current = 0;
  for (const checked of checks) {
    if (checked) {
      current++;
      if (current > maxStreak) maxStreak = current;
    } else {
      current = 0;
    }
  }
  return maxStreak;
}

// --- Add Habit Modal ---
const AddHabitModal: React.FC<{
  onClose: () => void;
  onAdd: (title: string) => void;
}> = ({ onClose, onAdd }) => {
  const [title, setTitle] = React.useState('');

  const handleSubmit = () => {
    if (title.trim()) {
      onAdd(title.trim());
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h3 className="font-bubblegum text-2xl text-kawaii-text mb-4">🪴 Add New Habit</h3>
        <div>
          <label className="text-xs font-inter font-bold text-gray-400 uppercase tracking-wider block mb-2">Habit Name</label>
          <input
            autoFocus
            value={title}
            onChange={e => setTitle(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleSubmit(); if (e.key === 'Escape') onClose(); }}
            placeholder="e.g. Read 30 minutes..."
            className="w-full px-4 py-3 bg-[#FCF8F2] rounded-xl border border-kawaii-border/50 font-inter text-sm outline-none focus:ring-2 focus:ring-[#85C1A2]/30 transition-all"
          />
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl font-inter text-sm text-gray-500 hover:bg-gray-100 transition-colors">Cancel</button>
          <button 
            onClick={handleSubmit}
            disabled={!title.trim()}
            className="px-5 py-2.5 rounded-xl font-inter text-sm font-semibold bg-[#85C1A2] text-white hover:bg-[#6CA186] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
          >Add Habit</button>
        </div>
      </div>
    </div>
  );
};

// --- Habit Name Cell ---
const HabitItemName: React.FC<{
  habit: Habit,
  streak: number,
  longestStreak: number,
  onRename: (newTitle: string) => void,
  onDelete: () => void
}> = ({ habit, streak, longestStreak, onRename, onDelete }) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [editVal, setEditVal] = React.useState(habit.title);

  const handleSave = () => {
    setIsEditing(false);
    if(editVal.trim() && editVal !== habit.title) onRename(editVal.trim());
    else setEditVal(habit.title);
  };

  return (
    <div className="flex items-center justify-between group/habit min-w-[200px]">
      {isEditing ? (
        <input 
          autoFocus
          onFocus={e => e.target.select()}
          value={editVal}
          onChange={e => setEditVal(e.target.value)}
          onBlur={handleSave}
          onKeyDown={e => { if(e.key==='Enter') handleSave(); if(e.key==='Escape') {setIsEditing(false); setEditVal(habit.title);} }}
          className="flex-1 text-sm font-inter bg-white px-2 py-1 rounded-lg border border-kawaii-border/50 outline-none w-full"
        />
      ) : (
        <div className="flex flex-col items-start gap-0.5 flex-1 min-w-0 pr-2">
          <span className="text-sm font-inter truncate w-full text-left">{habit.title}</span>
          <div className="flex items-center gap-2 mt-0.5">
            {streak > 0 && (
              <span className="shrink-0 text-xs font-bold text-orange-500 flex items-center gap-0.5 streak-fire" title={`${streak} day current streak!`}>
                🔥{streak} {streak >= 3 && <span className="hidden group-hover/habit:inline text-gray-400 font-normal italic lowercase glow-fade ml-1">keep it up!</span>}
              </span>
            )}
            {longestStreak > 0 && (
              <span className="text-[10px] text-gray-400 font-inter font-semibold uppercase tracking-wider" title="Longest streak this month">
                Max {longestStreak}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="shrink-0 flex items-center opacity-0 group-hover/habit:opacity-100 transition-opacity ml-2">
        {!isEditing && (
          <button onClick={() => setIsEditing(true)} className="p-1 text-gray-400 hover:text-kawaii-text hover:bg-black/5 rounded-lg transition-colors" title="Edit">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>
        )}
        <button onClick={onDelete} className="p-1 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors ml-0.5" title="Delete">
           <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
           </svg>
        </button>
      </div>
    </div>
  )
}

// --- Main Component ---
const HabitTrackerView: React.FC<HabitTrackerViewProps> = ({ habits, daysInMonth, onToggleHabit, onAddHabit, onRenameHabit, onDeleteHabit }) => {
  const [showModal, setShowModal] = React.useState(false);
  const [hoveredCol, setHoveredCol] = React.useState<number | null>(null);
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const todayDate = new Date().getDate();

  const calculateProgress = (checks: boolean[]) => {
    const checked = checks.filter(Boolean).length;
    return Math.round((checked / daysInMonth) * 100);
  };

  const getHeatmapColor = (percent: number) => {
    if (percent >= 80) return 'bg-[#6CA186] text-white';
    if (percent >= 50) return 'bg-[#E69F73] text-white';
    if (percent > 0) return 'bg-[#F2C08A] text-kawaii-text';
    return 'bg-gray-100 text-gray-400';
  };

  return (
    <div className="flex flex-col h-full bg-[#FCF8F2] overflow-hidden">
      <div className="px-8 py-6 border-b border-kawaii-border/30 bg-[#FDF5E6]">
        <h2 className="font-bubblegum text-3xl text-kawaii-text">🪴 Habit Tracker</h2>
        <p className="text-sm font-inter text-gray-500 mt-1">Mark off each day you complete your habit to build a streak!</p>
      </div>

      {habits.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8">
          <p className="text-lg font-inter text-gray-400 mb-2">No habits yet — start building good ones! 🌱</p>
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            {['Drink 2L Water', 'Read 15 Pages', 'Stretch 5 mins'].map(sug => (
              <button key={sug} onClick={() => onAddHabit(sug)} className="text-xs font-inter font-semibold bg-[#85C1A2]/10 text-[#85C1A2] px-3 py-1.5 rounded-full hover:bg-[#85C1A2] hover:text-white transition-colors">
                + {sug}
              </button>
            ))}
          </div>
          <button 
            onClick={() => setShowModal(true)}
            className="font-inter text-sm font-semibold text-[#85C1A2] bg-[#85C1A2]/10 hover:bg-[#85C1A2]/20 px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 hover:shadow-sm"
          >
            <span className="text-lg leading-none">+</span> Add Custom Habit
          </button>
        </div>
      ) : (
        <div className="flex-1 w-full overflow-x-auto overflow-y-auto hide-scrollbar p-6">
          <div className="min-w-max border border-kawaii-border/30 overflow-hidden rounded-2xl bg-white shadow-sm">
            <table className="w-full text-center border-collapse">
              <thead>
                <tr className="bg-[#F8ECD7]">
                  <th className="sticky left-0 bg-[#F8ECD7] px-4 py-3 font-bubblegum text-lg border-r border-kawaii-border/20 z-10 min-w-[240px] text-left">
                    Habits
                  </th>
                  <th className="px-2 py-3 border-r border-kawaii-border/20 font-bubblegum text-sm bg-[#FDF5E6] w-12">
                    🔥
                  </th>
                  <th className="px-2 py-3 border-r border-kawaii-border/20 font-bubblegum text-sm bg-[#FDF5E6] w-12">
                    %
                  </th>
                  {daysArray.map((day, idx) => {
                    const isToday = day === todayDate;
                    const isHovered = hoveredCol === idx;
                    return (
                      <th 
                        key={day} 
                        className={`px-1 py-3 border-r border-kawaii-border/20 font-bold min-w-[36px] w-9 text-[11px] transition-colors ${
                          isToday ? 'bg-[#D97D54]/15 text-[#D97D54]' : isHovered ? 'bg-[#F2C08A]/20' : 'text-gray-500'
                        }`}
                        onMouseEnter={() => setHoveredCol(idx)}
                        onMouseLeave={() => setHoveredCol(null)}
                      >
                        {day}
                        {isToday && <div className="w-1 h-1 bg-[#D97D54] rounded-full mx-auto mt-0.5"></div>}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {habits.map((habit) => {
                  const percent = calculateProgress(habit.checks);
                  const streak = calculateStreak(habit.checks);
                  const longestStreak = calculateLongestStreak(habit.checks);
                  return (
                    <tr key={habit.id} className="border-b border-kawaii-border/20 group hover:bg-[#FDF5E6]/50 transition-colors">
                      <td className="sticky left-0 px-4 py-2.5 text-left font-medium text-kawaii-text border-r border-kawaii-border/20 group-hover:bg-[#FDF5E6]/50 bg-white z-10 transition-colors">
                        <HabitItemName 
                          habit={habit}
                          streak={streak}
                          longestStreak={longestStreak}
                          onRename={(title) => onRenameHabit(habit.id, title)} 
                          onDelete={() => onDeleteHabit(habit.id)} 
                        />
                      </td>
                      <td className="border-r border-kawaii-border/20 font-bubblegum text-sm text-orange-500 w-12">
                        {streak > 0 ? streak : '-'}
                      </td>
                      <td className={`border-r border-kawaii-border/20 font-bubblegum text-sm w-12 transition-colors ${getHeatmapColor(percent)}`}>
                        {percent}%
                      </td>
                      {daysArray.map((day, index) => {
                        const isToday = day === todayDate;
                        const isHovered = hoveredCol === index;
                        return (
                          <td 
                            key={day} 
                            className={`border-r border-kawaii-border/20 p-0.5 transition-colors ${
                              isToday ? 'bg-[#D97D54]/5' : isHovered ? 'bg-[#F2C08A]/10' : ''
                            }`}
                            onMouseEnter={() => setHoveredCol(index)}
                            onMouseLeave={() => setHoveredCol(null)}
                          >
                            <div 
                              onClick={() => onToggleHabit(habit.id, index)}
                              className={`w-7 h-7 mx-auto rounded-md border flex items-center justify-center cursor-pointer checkbox-pop ${
                                habit.checks[index]
                                  ? 'bg-[#85C1A2] border-[#85C1A2] shadow-sm checked' 
                                  : `border-gray-200 bg-transparent hover:border-[#85C1A2] hover:bg-[#85C1A2]/10 ${isToday ? 'border-[#D97D54]/30' : ''}`
                              }`}
                            >
                              <svg className={`w-4 h-4 text-white transition-opacity duration-150 ${habit.checks[index] ? 'opacity-100' : 'opacity-0'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  )
                })}
                {/* Add Habit Row */}
                <tr>
                  <td className="sticky left-0 px-4 py-3 text-left border-r border-kawaii-border/20 bg-white z-10">
                    <button 
                      onClick={() => setShowModal(true)}
                      className="font-inter text-sm font-semibold text-[#85C1A2] bg-[#85C1A2]/10 hover:bg-[#85C1A2]/20 px-3 py-2 rounded-xl transition-all flex items-center gap-2 w-max hover:shadow-sm"
                    >
                      <span className="text-lg leading-none">+</span> Add Habit
                    </button>
                  </td>
                  <td className="border-r border-kawaii-border/20"></td>
                  <td className="border-r border-kawaii-border/20"></td>
                  {daysArray.map(day => <td key={day} className="border-r border-kawaii-border/20"></td>)}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <AddHabitModal
          onAdd={onAddHabit}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default HabitTrackerView;
