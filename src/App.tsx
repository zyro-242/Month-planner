import React, { useState, useMemo, useEffect } from 'react';
import HeaderDashboard from './components/HeaderDashboard';
import WeeklyGrid from './components/WeeklyGrid';
import TabBar from './components/TabBar';
import type { ActiveView } from './components/TabBar';
import DashboardView from './views/DashboardView';
import HabitTrackerView from './views/HabitTrackerView';
import { getInitialMonthData, saveToStorage, getCurrentDayId } from './data';
import type { MonthData, WeeklyData } from './types';

function App() {
  const [monthData, setMonthData] = useState<MonthData>(getInitialMonthData);
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // --- Persist to localStorage on every change ---
  useEffect(() => {
    saveToStorage(monthData);
  }, [monthData]);

  // --- Week Functions ---
  const updateWeek = (weekId: string, updater: (w: WeeklyData) => WeeklyData) => {
    setMonthData(prev => ({
      ...prev,
      weeks: prev.weeks.map(w => w.id === weekId ? updater(w) : w)
    }));
  };

  const toggleTask = (weekId: string, dayId: string, taskId: string) => {
    updateWeek(weekId, (week) => ({
      ...week,
      days: week.days.map(day => day.id === dayId ? {
        ...day,
        tasks: day.tasks.map(task => task.id === taskId ? { ...task, completed: !task.completed } : task)
      } : day)
    }));
  };

  const renameTask = (weekId: string, dayId: string, taskId: string, newTitle: string) => {
     updateWeek(weekId, (week) => ({
      ...week,
      days: week.days.map(day => day.id === dayId ? {
        ...day,
        tasks: day.tasks.map(task => task.id === taskId ? { ...task, title: newTitle } : task)
      } : day)
    }));
  };

  const addTask = (weekId: string, dayId: string, type: 'priority' | 'regular', title: string) => {
    updateWeek(weekId, (week) => ({
      ...week,
      days: week.days.map(day => day.id === dayId ? {
        ...day,
        tasks: [...day.tasks, { id: Date.now().toString(), title, type, completed: false }]
      } : day)
    }));
  };

  const deleteTask = (weekId: string, dayId: string, taskId: string) => {
    updateWeek(weekId, (week) => ({
      ...week,
      days: week.days.map(day => day.id === dayId ? {
        ...day,
        tasks: day.tasks.filter(task => task.id !== taskId)
      } : day)
    }));
  };

  const moveTaskToToday = (oldWeekId: string, oldDayId: string, taskId: string) => {
    setMonthData(prev => {
      const todayId = getCurrentDayId(prev);
      if (!todayId || todayId === oldDayId) return prev; // Cannot move to today if not found or already today

      let taskToMove: typeof prev.weeks[0]['days'][0]['tasks'][0] | null = null;

      // Find and remove task
      const newWeeks = prev.weeks.map(week => {
        if (week.id !== oldWeekId) return week;
        return {
          ...week,
          days: week.days.map(day => {
            if (day.id !== oldDayId) return day;
            const t = day.tasks.find(t => t.id === taskId);
            if (t) taskToMove = { ...t };
            return { ...day, tasks: day.tasks.filter(t => t.id !== taskId) };
          })
        };
      });

      if (!taskToMove) return prev;

      // Add task to today
      return {
        ...prev,
        weeks: newWeeks.map(week => ({
          ...week,
          days: week.days.map(day => {
            if (day.id === todayId) {
              return { ...day, tasks: [...day.tasks, taskToMove!] };
            }
            return day;
          })
        }))
      };
    });
  };

  // --- Goal Functions ---
  const toggleGoal = (id: string) => {
    setMonthData(prev => ({
      ...prev,
      goals: prev.goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g)
    }));
  };
  const addGoal = (type: 'priority' | 'regular', title: string) => {
    setMonthData(prev => ({
      ...prev,
      goals: [...prev.goals, { id: Date.now().toString(), title, type, completed: false }]
    }));
  };
  const renameGoal = (id: string, newTitle: string) => {
    setMonthData(prev => ({
      ...prev,
      goals: prev.goals.map(g => g.id === id ? { ...g, title: newTitle } : g)
    }));
  };
  const deleteGoal = (id: string) => {
    setMonthData(prev => ({
      ...prev,
      goals: prev.goals.filter(g => g.id !== id)
    }));
  };

  // --- Habit Functions ---
  const toggleHabit = (id: string, dayIndex: number) => {
    setMonthData(prev => ({
      ...prev,
      habits: prev.habits.map(h => {
        if (h.id !== id) return h;
        const newChecks = [...h.checks];
        newChecks[dayIndex] = !newChecks[dayIndex];
        return { ...h, checks: newChecks };
      })
    }));
  };

  const addHabit = (title: string) => {
    setMonthData(prev => ({
      ...prev,
      habits: [...prev.habits, { id: Date.now().toString(), title, checks: Array(prev.daysInMonth).fill(false) }]
    }));
  };

  const renameHabit = (id: string, newTitle: string) => {
    setMonthData(prev => ({
      ...prev,
      habits: prev.habits.map(h => h.id === id ? { ...h, title: newTitle } : h)
    }));
  };

  const deleteHabit = (id: string) => {
    setMonthData(prev => ({
      ...prev,
      habits: prev.habits.filter(h => h.id !== id)
    }));
  };

  // --- Calculated Data ---
  const activeWeekData = useMemo(() => {
    if (activeView.startsWith('week-')) {
      const idx = parseInt(activeView.split('-')[1]);
      return monthData.weeks[idx] ?? null;
    }
    return null;
  }, [activeView, monthData]);

  const activeWeeklyStats = useMemo(() => {
    if (!activeWeekData) return { completed: 0, total: 0 };
    let completed = 0, total = 0;
    activeWeekData.days.forEach(d => {
      d.tasks.forEach(task => {
        total++;
        if (task.completed) completed++;
      });
    });
    return { completed, total };
  }, [activeWeekData]);


  // --- Render ---
  return (
    <div className="h-screen w-screen flex flex-row overflow-hidden bg-kawaii-bg">
      
      {/* Tab Navigation as Left Sidebar */}
      <TabBar 
        activeView={activeView} 
        onChangeView={setActiveView} 
        weekNames={monthData.weeks.map(w => w.name)}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(prev => !prev)} 
      />

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col bg-[#FCF8F2] relative">
        {/* Header (Only If A Week Is Active) */}
        {activeView.startsWith('week-') && activeWeekData && (
          <HeaderDashboard 
             weeklyData={activeWeekData} 
          />
        )}

        <div className="flex-1 w-full overflow-y-auto overflow-x-hidden">
          {activeView === 'dashboard' && (
            <DashboardView 
               monthData={monthData}
               onToggleGoal={toggleGoal}
               onAddGoal={addGoal}
               onRenameGoal={renameGoal}
               onDeleteGoal={deleteGoal}
            />
          )}

          {activeView === 'habit' && (
             <HabitTrackerView 
               habits={monthData.habits}
               daysInMonth={monthData.daysInMonth}
               onToggleHabit={toggleHabit}
               onAddHabit={addHabit}
               onRenameHabit={renameHabit}
               onDeleteHabit={deleteHabit}
             />
          )}

          {activeView.startsWith('week-') && activeWeekData && (
            <WeeklyGrid 
              days={activeWeekData.days} 
              onToggleTask={(dayId, taskId) => toggleTask(activeWeekData.id, dayId, taskId)}
              onRenameTask={(dayId, taskId, name) => renameTask(activeWeekData.id, dayId, taskId, name)}
              onAddTask={(dayId, type, title) => addTask(activeWeekData.id, dayId, type, title)}
              onDeleteTask={(dayId, taskId) => deleteTask(activeWeekData.id, dayId, taskId)}
              onMoveTaskToToday={(dayId, taskId) => moveTaskToToday(activeWeekData.id, dayId, taskId)}
              todayId={getCurrentDayId(monthData)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
