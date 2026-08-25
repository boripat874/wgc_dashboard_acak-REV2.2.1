'use client';
import React from 'react';
import { DateRangePicker } from "@heroui/react"; // ตรวจสอบว่าลง package นี้แล้ว
import { parseDate } from "@internationalized/date";
import type { DateValue, RangeValue } from "@heroui/react";
import { addDays, subDays, startOfMonth, startOfYear, format, subMonths } from 'date-fns';

interface SectionChooseDateProps {
  period: string;
  date_start: string;
  date_end: string;
  onChangePeriod: (val: string) => void;
  onChangeDate_start: (val: string) => void;
  onChangeDate_end: (val: string) => void;
}

export const SectionChooseDate: React.FC<SectionChooseDateProps> = ({
  period,
  date_start,
  date_end,
  onChangePeriod,
  onChangeDate_start,
  onChangeDate_end,
}) => {
  const periods = [
    { key: '1day', label: 'Daily' },
    { key: 'thisweek', label: 'Weekly' },
    { key: 'thismonth', label: 'Monthly' },
    { key: 'thisyear', label: 'Yearly' },
  ];

  return (
    <div className="relative flex items-center gap-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-1 shadow-sm">
      {/* Tab Buttons (Daily, Weekly, Monthly) */}
      <div className="flex items-center gap-1">
        {periods.map((item) => {
          const isActive = period === item.key;
          return (
            <button
              key={item.key}
              onClick={() => onChangePeriod(item.key)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                isActive
                  ? 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-700 mx-1" />

      {/* Custom Date Trigger Button */}
      <button
        onClick={() => onChangePeriod('bydate')}
        className={`p-1.5 rounded-lg text-slate-400 hover:text-purple-600 transition-colors ${
          period === 'bydate' ? 'bg-purple-50 text-purple-600' : ''
        }`}
        title="Custom Date Range"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </button>

      {/* Popover Date Range Picker เมื่อเลือก 'bydate' */}
      {period === 'bydate' && (
        <div className="absolute right-0 top-12 z-50 bg-white dark:bg-slate-800 p-2 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 min-w-[280px]">
          <DateRangePicker
            aria-label="Select Date Range"
            aria-labelledby="Select Date Range"
            className="w-full"
            onChange={(val) => {
              if (val && val.start && val.end) {
                onChangeDate_start(val.start);
                onChangeDate_end(val.end);
              }
            }}
          />
        </div>
      )}
    </div>
  );
};

export default SectionChooseDate;