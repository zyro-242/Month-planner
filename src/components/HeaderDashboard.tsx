import React from 'react';
import DonutChart from './DonutChart';
import type { WeeklyData } from '../types';

interface HeaderDashboardProps {
  weeklyData: WeeklyData;
}

const HeaderDashboard: React.FC<HeaderDashboardProps> = ({ weeklyData }) => {
  let completed = 0;
  let total = 0;

  weeklyData.days.forEach(day => {
    day.tasks.forEach(task => {
      total++;
      if (task.completed) completed++;
    });
  });

  const inProgress = total - completed;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="flex flex-col md:flex-row items-center justify-between bg-[#F2C08A] p-6 rounded-t-xl overflow-hidden shadow-inner shrink-0">
      {/* Title */}
      <h1 className="font-bubblegum text-4xl md:text-5xl text-kawaii-text mb-6 md:mb-0 transform md:-rotate-2 truncate max-w-xs">
        {weeklyData.name}
      </h1>

      {/* Summary Stats Table */}
      <div className="bg-[#F8ECD7] border-2 border-kawaii-text rounded-md shadow-sm mb-6 md:mb-0">
        <table className="text-center font-bold text-sm md:text-base border-collapse">
          <thead>
            <tr className="border-b-2 border-kawaii-text">
              <th className="px-4 py-2 border-r-2 border-kawaii-text">Completed</th>
              <th className="px-4 py-2 border-r-2 border-kawaii-text">In Progress</th>
              <th className="px-4 py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="px-4 py-3 border-r-2 border-kawaii-text text-[#6CA186]">{completed}</td>
              <td className="px-4 py-3 border-r-2 border-kawaii-text text-[#D97D54]">{inProgress}</td>
              <td className="px-4 py-3 text-kawaii-text">{total}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Donut Chart */}
      <div className="flex items-center space-x-2">
        <DonutChart percentage={percentage} />
      </div>
    </div>
  );
};

export default HeaderDashboard;
