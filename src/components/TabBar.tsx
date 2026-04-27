import React from 'react';

export type ActiveView = 'dashboard' | 'habit' | `week-${number}`;

interface TabBarProps {
  activeView: ActiveView;
  onChangeView: (view: ActiveView) => void;
  weekNames: string[];
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

const weekEmojis = ['📋', '📝', '📌', '📎'];

const TabBar: React.FC<TabBarProps> = ({ activeView, onChangeView, weekNames, isCollapsed, onToggleCollapse }) => {

  const navBtnClass = (isActive: boolean) =>
    `py-3 font-bubblegum rounded-xl transition-all duration-200 flex items-center text-left relative overflow-hidden group ${
      isCollapsed ? 'px-0 justify-center' : 'px-4 gap-3'
    } ${
      isActive
        ? 'bg-white text-[#D97D54] shadow-[0_2px_10px_rgba(0,0,0,0.05)] font-bold'
        : 'text-gray-500 hover:bg-white/60 hover:text-kawaii-text'
    }`;

  const activeIndicator = (isActive: boolean) =>
    isActive ? <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#D97D54] rounded-r-full"></div> : null;

  return (
    <div
      className={`flex flex-col bg-[#FCF8F2] border-r border-kawaii-border/30 shrink-0 overflow-y-auto hide-scrollbar transition-all duration-300 ease-in-out shadow-[4px_0_24px_rgba(0,0,0,0.02)] relative z-20 ${
        isCollapsed ? 'w-[68px]' : 'w-60 lg:w-64'
      }`}
    >
      {/* Header: Logo + Hamburger */}
      <div className={`flex items-center py-5 border-b border-kawaii-border/20 ${isCollapsed ? 'justify-center px-2' : 'justify-between px-5'}`}>
        {!isCollapsed && (
          <h1 className="font-bubblegum text-2xl text-kawaii-text tracking-wider whitespace-nowrap">
            Planner<span className="text-kawaii-priority">.</span>
          </h1>
        )}
        <button
          onClick={onToggleCollapse}
          className="p-2 rounded-lg hover:bg-white/70 text-kawaii-text transition-colors"
          title={isCollapsed ? 'Mở rộng sidebar' : 'Thu gọn sidebar'}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Nav Items */}
      <div className={`flex flex-col gap-1.5 mt-4 ${isCollapsed ? 'px-2' : 'px-3'}`}>
        
        {/* Section: Workspace */}
        {!isCollapsed && (
          <div className="px-2 mb-1">
            <h3 className="text-[10px] font-inter font-bold text-gray-400 uppercase tracking-[0.2em]">Workspace</h3>
          </div>
        )}

        <button onClick={() => onChangeView('dashboard')} className={navBtnClass(activeView === 'dashboard')}>
          {activeIndicator(activeView === 'dashboard')}
          <span className="text-xl group-hover:scale-110 transition-transform shrink-0">✨</span>
          {!isCollapsed && <span className="text-base truncate">Dashboard</span>}
        </button>

        <button onClick={() => onChangeView('habit')} className={navBtnClass(activeView === 'habit')}>
          {activeIndicator(activeView === 'habit')}
          <span className="text-xl group-hover:scale-110 transition-transform shrink-0">🪴</span>
          {!isCollapsed && <span className="text-base truncate">Habit Tracker</span>}
        </button>

        {/* Divider */}
        <div className={`my-3 border-t border-kawaii-border/20 ${isCollapsed ? 'mx-1' : 'mx-2'}`}></div>

        {/* Section: Weekly Plans */}
        {!isCollapsed && (
          <div className="px-2 mb-1">
            <h3 className="text-[10px] font-inter font-bold text-gray-400 uppercase tracking-[0.2em]">Weekly Plans</h3>
          </div>
        )}

        {weekNames.map((name, index) => {
          const viewId = `week-${index}` as ActiveView;
          const isActive = activeView === viewId;
          return (
            <button key={viewId} onClick={() => onChangeView(viewId)} className={navBtnClass(isActive)} title={isCollapsed ? name : undefined}>
              {activeIndicator(isActive)}
              <span className={`text-xl group-hover:scale-110 transition-transform shrink-0 ${isActive ? '' : 'grayscale opacity-60'}`}>
                {weekEmojis[index] || '📋'}
              </span>
              {!isCollapsed && <span className="text-base truncate">{name}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TabBar;
