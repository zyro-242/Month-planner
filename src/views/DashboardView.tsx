import React from 'react';
import type { MonthData, MonthlyGoal } from '../types';
import DonutChart from '../components/DonutChart';

interface DashboardViewProps {
  monthData: MonthData;
  onToggleGoal: (goalId: string) => void;
  onAddGoal: (type: 'priority' | 'regular', title: string) => void;
  onRenameGoal: (goalId: string, newTitle: string) => void;
  onDeleteGoal: (goalId: string) => void;
}

// --- Add Goal Modal ---
const AddGoalModal: React.FC<{
  onClose: () => void;
  onAdd: (type: 'priority' | 'regular', title: string) => void;
  defaultType: 'priority' | 'regular';
}> = ({ onClose, onAdd, defaultType }) => {
  const [title, setTitle] = React.useState('');
  const [type, setType] = React.useState<'priority' | 'regular'>(defaultType);

  const handleSubmit = () => {
    if (title.trim()) {
      onAdd(type, title.trim());
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h3 className="font-bubblegum text-2xl text-kawaii-text mb-4">✨ Add New Goal</h3>
        
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-xs font-inter font-bold text-gray-400 uppercase tracking-wider block mb-2">Goal Name</label>
            <input
              autoFocus
              value={title}
              onChange={e => setTitle(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleSubmit(); if (e.key === 'Escape') onClose(); }}
              placeholder="e.g. Complete React course..."
              className="w-full px-4 py-3 bg-[#FCF8F2] rounded-xl border border-kawaii-border/50 font-inter text-sm outline-none focus:ring-2 focus:ring-[#D97D54]/30 transition-all"
            />
          </div>
          
          <div>
            <label className="text-xs font-inter font-bold text-gray-400 uppercase tracking-wider block mb-2">Type</label>
            <div className="flex gap-3">
              <button
                onClick={() => setType('priority')}
                className={`flex-1 py-2.5 rounded-xl font-bubblegum text-base transition-all ${
                  type === 'priority' 
                    ? 'bg-kawaii-priority text-white shadow-sm' 
                    : 'bg-kawaii-priority/10 text-kawaii-priority hover:bg-kawaii-priority/20'
                }`}
              >⭐ Priority</button>
              <button
                onClick={() => setType('regular')}
                className={`flex-1 py-2.5 rounded-xl font-bubblegum text-base transition-all ${
                  type === 'regular' 
                    ? 'bg-kawaii-regular text-white shadow-sm' 
                    : 'bg-kawaii-regular/10 text-kawaii-regular hover:bg-kawaii-regular/20'
                }`}
              >📝 Regular</button>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl font-inter text-sm text-gray-500 hover:bg-gray-100 transition-colors">Cancel</button>
          <button 
            onClick={handleSubmit}
            disabled={!title.trim()}
            className="px-5 py-2.5 rounded-xl font-inter text-sm font-semibold bg-[#D97D54] text-white hover:bg-[#C06B45] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
          >Add Goal</button>
        </div>
      </div>
    </div>
  );
};

// --- Goal Item ---
const GoalItem: React.FC<{
  goal: MonthlyGoal, 
  themeColor: string, 
  onToggle: () => void, 
  onDelete: () => void,
  onRename: (newTitle: string) => void
}> = ({ goal, themeColor, onToggle, onDelete, onRename }) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [editVal, setEditVal] = React.useState(goal.title);
  
  const handleSave = () => {
    setIsEditing(false);
    if(editVal.trim() && editVal !== goal.title) onRename(editVal.trim());
    else setEditVal(goal.title);
  };
  
  return (
    <div className="flex items-center gap-3 group/task py-1 card-lift rounded-lg px-1 -mx-1">
      <div 
        onClick={onToggle}
        className={`w-6 h-6 rounded-md border-2 flex items-center justify-center cursor-pointer shrink-0 checkbox-pop ${
          goal.completed ? `bg-${themeColor} border-${themeColor} shadow-sm checked` : `border-gray-300 hover:border-${themeColor} hover:bg-${themeColor}/10`
        }`}
      >
        <svg className={`w-4 h-4 text-white transition-opacity duration-150 ${goal.completed ? 'opacity-100' : 'opacity-0'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
      </div>
      
      {isEditing ? (
        <input 
          autoFocus
          onFocus={e => e.target.select()}
          value={editVal}
          onChange={e => setEditVal(e.target.value)}
          onBlur={handleSave}
          onKeyDown={e => { if(e.key==='Enter') handleSave(); if(e.key==='Escape') {setIsEditing(false); setEditVal(goal.title);} }}
          className="flex-1 text-base font-inter bg-[#FCF8F2] px-2 py-1 rounded-lg border border-kawaii-border/50 outline-none"
        />
      ) : (
        <span 
          onDoubleClick={() => setIsEditing(true)}
          className={`text-base font-inter flex-1 truncate transition-all duration-200 strikethrough-animate ${goal.completed ? 'text-gray-400 struck' : 'text-kawaii-text'}`}
        >
          {goal.title}
        </span>
      )}

      {/* Actions */}
      <div className="shrink-0 flex items-center opacity-0 group-hover/task:opacity-100 transition-opacity ml-1">
        {!isEditing && (
          <button onClick={() => setIsEditing(true)} className="p-1.5 text-gray-400 hover:text-kawaii-text hover:bg-black/5 rounded-lg transition-colors" title="Edit">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>
        )}
        <button onClick={onDelete} className="p-1.5 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
           <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
           </svg>
        </button>
      </div>
    </div>
  )
}

// --- Helpers ---
function getCurrentWeekIndex(monthData: MonthData): number {
  const now = new Date();
  if (now.getFullYear() !== monthData.year || now.getMonth() !== monthData.month) return -1;
  const today = now.getDate();
  for (let i = 0; i < monthData.weeks.length; i++) {
    const week = monthData.weeks[i];
    for (const day of week.days) {
      const dayNum = parseInt(day.dateLabel.split(' ')[1]);
      if (dayNum === today) return i;
    }
  }
  return -1;
}

// --- Main Component ---
const DashboardView: React.FC<DashboardViewProps> = ({ monthData, onToggleGoal, onAddGoal, onRenameGoal, onDeleteGoal }) => {
  const [showModal, setShowModal] = React.useState<'priority' | 'regular' | null>(null);
  
  const priorityGoals = monthData.goals.filter(g => g.type === 'priority');
  const regularGoals = monthData.goals.filter(g => g.type === 'regular');

  const totalGoals = monthData.goals.length;
  const completedGoals = monthData.goals.filter(g => g.completed).length;
  const overallPercent = totalGoals === 0 ? 0 : Math.round((completedGoals / totalGoals) * 100);

  const currentWeekIdx = getCurrentWeekIndex(monthData);

  const weekStats = monthData.weeks.map((w, i) => {
    let t = 0, c = 0;
    w.days.forEach(d => d.tasks.forEach(task => { t++; if (task.completed) c++; }));
    const percent = t === 0 ? 0 : Math.round((c / t) * 100);
    return { name: w.name, percent, isCurrent: i === currentWeekIdx, total: t, completed: c };
  });

  // Insights
  const bestWeek = weekStats.reduce((best, st, i) => st.percent > best.percent ? { ...st, idx: i } : best, { ...weekStats[0], idx: 0 });
  const worstWeek = weekStats.filter(s => s.total > 0).reduce((worst, st, i) => st.percent < worst.percent ? { ...st, idx: i } : worst, { ...weekStats[0], idx: 0 });

  let progressMessage = '';
  if (totalGoals > 0) {
    if (overallPercent >= 80) progressMessage = "Great progress this month! ✨";
    else if (overallPercent >= 40) progressMessage = "You're doing okay, keep pushing 🚀";
    else progressMessage = "Let's try to improve next week 🌱";
  }

  const getBarColor = (percent: number, isCurrent: boolean) => {
    if (isCurrent) return 'bg-[#D97D54]';
    if (percent >= 80) return 'bg-[#6CA186]';
    if (percent >= 50) return 'bg-[#E69F73]';
    if (percent > 0) return 'bg-[#F2C08A]';
    return 'bg-gray-200';
  };

  return (
    <div className="flex flex-col lg:flex-row h-full min-h-[500px] bg-[#FCF8F2] p-6 lg:p-8 gap-8">
      {/* Left: Monthly Goals (65%) */}
      <div className="w-full lg:w-[65%] flex flex-col gap-6">
        <div className="flex items-center justify-between pb-4 border-b border-kawaii-border/30">
          <div>
             <h2 className="font-bubblegum text-4xl text-kawaii-text mb-1">✨ {monthData.name} Goals</h2>
             <div className="flex flex-col gap-1">
               <p className="text-sm font-inter text-gray-500">Break down your big objectives into actionable targets.</p>
               {progressMessage && <p className="text-sm font-inter font-semibold text-[#85C1A2]">{progressMessage}</p>}
             </div>
          </div>
          <DonutChart percentage={overallPercent} />
        </div>
        
        <div className="flex flex-col gap-6 pt-2">
          {/* Priority */}
          <div className="bg-white rounded-2xl shadow-sm border border-kawaii-border/30 card-lift p-5 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-kawaii-priority rounded-r-full"></div>
            
            <h3 className="font-bubblegum text-2xl text-kawaii-priority mb-4 pl-3">Priority Objectives</h3>
            <div className="flex flex-col gap-2 pl-3">
              {priorityGoals.length === 0 && (
                <div className="py-3 fade-in">
                  <p className="text-sm text-gray-400 italic mb-3">No priority goals yet — add one to get started ⭐</p>
                  <div className="flex flex-wrap gap-2">
                    {['Pass Final Exam', 'Finish React Project', 'Read 2 Books'].map(sug => (
                      <button key={sug} onClick={() => onAddGoal('priority', sug)} className="text-xs font-inter font-semibold bg-kawaii-priority/10 text-kawaii-priority px-3 py-1.5 rounded-full hover:bg-kawaii-priority hover:text-white transition-colors">
                        + {sug}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {priorityGoals.map(g => (
                <GoalItem 
                   key={g.id} 
                   goal={g} 
                   themeColor="kawaii-priority"
                   onToggle={() => onToggleGoal(g.id)}
                   onDelete={() => onDeleteGoal(g.id)}
                   onRename={(newTitle) => onRenameGoal(g.id, newTitle)}
                />
              ))}
              <div className="mt-3">
                <button 
                  onClick={() => setShowModal('priority')}
                  className="font-inter text-sm font-semibold text-kawaii-priority bg-kawaii-priority/10 hover:bg-kawaii-priority/20 px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 w-max hover:shadow-sm"
                >
                  <span className="text-lg leading-none">+</span> Add Goal
                </button>
              </div>
            </div>
          </div>

          {/* Regular */}
          <div className="bg-white rounded-2xl shadow-sm border border-kawaii-border/30 card-lift p-5 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-kawaii-regular rounded-r-full"></div>
            
            <h3 className="font-bubblegum text-2xl text-kawaii-regular mb-4 pl-3">Regular Goals</h3>
            <div className="flex flex-col gap-2 pl-3">
              {regularGoals.length === 0 && (
                <div className="py-3 fade-in">
                  <p className="text-sm text-gray-400 italic mb-3">No regular goals yet — add one to keep the momentum 📝</p>
                  <div className="flex flex-wrap gap-2">
                    {['Workout 3x/week', 'Save $100', 'Meditate daily'].map(sug => (
                      <button key={sug} onClick={() => onAddGoal('regular', sug)} className="text-xs font-inter font-semibold bg-kawaii-regular/10 text-kawaii-regular px-3 py-1.5 rounded-full hover:bg-kawaii-regular hover:text-white transition-colors">
                        + {sug}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {regularGoals.map(g => (
                <GoalItem 
                   key={g.id} 
                   goal={g} 
                   themeColor="kawaii-regular"
                   onToggle={() => onToggleGoal(g.id)}
                   onDelete={() => onDeleteGoal(g.id)}
                   onRename={(newTitle) => onRenameGoal(g.id, newTitle)}
                />
              ))}
              <div className="mt-3">
                <button 
                  onClick={() => setShowModal('regular')}
                  className="font-inter text-sm font-semibold text-kawaii-regular bg-kawaii-regular/10 hover:bg-kawaii-regular/20 px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 w-max hover:shadow-sm"
                >
                  <span className="text-lg leading-none">+</span> Add Goal
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Right: Stats & Reflection (35%) */}
      <div className="w-full lg:w-[35%] flex flex-col gap-6">
        
        {/* Weekly Progress */}
        <div className="bg-white rounded-2xl shadow-sm border border-kawaii-border/30 p-6 card-lift">
           <h3 className="font-bubblegum text-xl text-kawaii-text mb-5">Weekly Progress</h3>
           <div className="flex items-end h-32 gap-3">
             {weekStats.map((st, i) => (
               <div key={i} className="flex-1 flex flex-col items-center gap-2 group relative h-full justify-end">
                  <div className="w-full bg-[#F5F0E8] rounded-lg relative overflow-hidden flex items-end h-[75%]">
                     <div 
                        className={`w-full rounded-lg progress-fill ${getBarColor(st.percent, st.isCurrent)}`}
                        style={{ height: `${Math.max(st.percent, 4)}%` }}
                     ></div>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className={`font-bubblegum text-xs ${st.isCurrent ? 'text-[#D97D54] font-bold' : 'text-gray-500'}`}>{st.percent}%</span>
                    <span className={`font-inter text-[10px] font-bold uppercase tracking-widest ${st.isCurrent ? 'text-[#D97D54]' : 'text-gray-400'}`}>
                      W{i+1}
                    </span>
                    {st.isCurrent && <span className="text-[8px] text-[#D97D54] font-bold mt-0.5">NOW</span>}
                  </div>
               </div>
            ))}
           </div>
           
           {/* Insights */}
           {weekStats.some(s => s.total > 0) && (
             <div className="mt-4 pt-3 border-t border-kawaii-border/20 flex flex-col gap-1.5">
               <p className="text-xs font-inter text-gray-500">
                 <span className="text-[#6CA186] font-semibold">🏆 Best:</span> W{bestWeek.idx + 1} ({bestWeek.percent}%)
               </p>
               {worstWeek.percent < bestWeek.percent && (
                 <p className="text-xs font-inter text-gray-500">
                   <span className="text-[#E69F73] font-semibold">⚡ Focus:</span> W{worstWeek.idx + 1} ({worstWeek.percent}%)
                 </p>
               )}
             </div>
           )}
        </div>

        {/* Reflection */}
        <div className="flex-1 flex flex-col bg-[#FDF5E6] rounded-2xl border border-kawaii-border/30 p-6 shadow-sm card-lift">
           <h3 className="font-bubblegum text-xl text-kawaii-text mb-4">End of Month Reflection</h3>
           <div className="flex-1 flex flex-col gap-4">
             
             <div className="flex flex-col gap-1.5">
               <label className="font-inter text-[10px] font-bold uppercase tracking-[0.15em] text-[#6CA186]">What went well?</label>
               <textarea className="resize-none border-0 rounded-xl p-3 text-sm font-inter text-kawaii-text shadow-inner bg-white/60 focus:bg-white focus:ring-2 focus:ring-[#6CA186]/30 transition-all h-20 outline-none" placeholder="I finished my React class..."></textarea>
             </div>
             
             <div className="flex flex-col gap-1.5">
               <label className="font-inter text-[10px] font-bold uppercase tracking-[0.15em] text-[#D97D54]">Key Lesson Learned?</label>
               <textarea className="resize-none border-0 rounded-xl p-3 text-sm font-inter text-kawaii-text shadow-inner bg-white/60 focus:bg-white focus:ring-2 focus:ring-[#D97D54]/30 transition-all h-20 outline-none" placeholder="Breaks are important..."></textarea>
             </div>
             
             <div className="flex flex-col gap-1.5">
               <label className="font-inter text-[10px] font-bold uppercase tracking-[0.15em] text-[#8CBED6]">Grateful For?</label>
               <textarea className="resize-none border-0 rounded-xl p-3 text-sm font-inter text-kawaii-text shadow-inner bg-white/60 focus:bg-white focus:ring-2 focus:ring-[#8CBED6]/30 transition-all h-20 outline-none" placeholder="Supportive friends..."></textarea>
             </div>

           </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <AddGoalModal 
          defaultType={showModal}
          onAdd={onAddGoal}
          onClose={() => setShowModal(null)}
        />
      )}
    </div>
  );
};

export default DashboardView;
