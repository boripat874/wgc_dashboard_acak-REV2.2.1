'use client';
import React, { useState,useEffect, useRef } from 'react';
import { DateRangePicker } from "@heroui/react"; // ตรวจสอบว่าลง package นี้แล้ว
import { parseDate } from "@internationalized/date";
import type { DateValue, RangeValue } from "@heroui/react";
import { addDays, subDays, startOfMonth, startOfYear, format, subMonths, startOfWeek } from 'date-fns';

interface SectionChooseDateProps {
  period: string;
  date_start: string;
  date_end: string;
  onChangePeriod: (val: string) => void;
  onChangeDate_start: (val: string) => void;
  onChangeDate_end: (val: string) => void;
}

export const SectionChooseDate: React.FC<SectionChooseDateProps> = ({
  period = "thisweek",
  date_start,
  date_end,
  onChangePeriod,
  onChangeDate_start,
  onChangeDate_end,
}) => {

  // สร้าง state แยกสำหรับจัดการโชว์/ซ่อน DatePicker
  const [showDatePicker, setShowDatePicker] = useState(period === 'bydate');
  const containerRef = useRef<HTMLDivElement>(null);
  
  const periods = [
    { key: '1day', label: 'Daily' },
    { key: 'thisweek', label: 'Weekly' },
    { key: 'thismonth', label: 'Monthly' },
    { key: 'thisyear', label: 'Yearly' },
  ];

  // 2. ดัก Event คลิกหน้าจอ
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        // ถ้าเป้าหมายที่คลิก (event.target) ไม่อยู่ใน containerRef ให้สั่งปิดปฏิทิน
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          setShowDatePicker(false);
        }
      };
  
      if (showDatePicker) {
        document.addEventListener('mousedown', handleClickOutside);
      }
  
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [showDatePicker]);

  useEffect(()=>{
  
      const today = new Date();
      const todayStr = format(today, "yyyy-MM-dd");
      
      if (period === "1day") {
  
        onChangeDate_start(todayStr);
        onChangeDate_end(todayStr);
  
      } else if (period === "thisweek") {
  
        onChangeDate_end(todayStr);
        // ใช้ startOfWeek เพื่อหาวันอาทิตย์ของสัปดาห์นี้
        const start = startOfWeek(today); 
        onChangeDate_start(format(start, "yyyy-MM-dd"));
  
      } else if (period === "thismonth") {
  
        onChangeDate_end(todayStr);
        const start = startOfMonth(today);
        onChangeDate_start(format(start, "yyyy-MM-dd"));
  
      } else if (period === "thisyear") {
  
        onChangeDate_end(todayStr);
        const start = startOfYear(today);
        onChangeDate_start(format(start, "yyyy-MM-dd"));
      }
  
    },[])

  const handlePeriodChange = (val: string) => {
  
      if (onChangePeriod) onChangePeriod(val);
      
      // ถ้าผู้ใช้กดปุ่ม Period อื่นๆ (Daily, Weekly,...) ให้ซ่อน DatePicker ลงไป
      if (val !== 'bydate') {
        setShowDatePicker(false);
      }
  
      setShowDatePicker(true);
          
      const today = new Date();
      const todayStr = format(today, "yyyy-MM-dd");
      
      if (val === "1day") {
        onChangeDate_start(todayStr);
        onChangeDate_end(todayStr);
      } else if (val === "thisweek") {
        onChangeDate_end(todayStr);
        // ใช้ startOfWeek เพื่อหาวันอาทิตย์ของสัปดาห์นี้
        const start = startOfWeek(today); 
        onChangeDate_start(format(start, "yyyy-MM-dd"));
      } else if (val === "thismonth") {
        onChangeDate_end(todayStr);
        const start = startOfMonth(today);
        onChangeDate_start(format(start, "yyyy-MM-dd"));
      } else if (val === "thisyear") {
        onChangeDate_end(todayStr);
        const start = startOfYear(today);
        onChangeDate_start(format(start, "yyyy-MM-dd"));
      }
    
    };

  return (
    <div ref={containerRef} className="relative flex items-center gap-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-1 shadow-sm">
      {/* Tab Buttons (Daily, Weekly, Monthly) */}
      <div className="flex items-center gap-1">
        {periods.map((item) => {
          const isActive = period === item.key;
          return (
            <button
              key={item.key}
              onClick={() => handlePeriodChange(item.key)}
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

      <button
          onClick={() => {handlePeriodChange('bydate')}}
          className={`p-2 rounded-full transition-colors duration-200 mr-1 ${
              period === 'bydate'
                  ? 'bg-[#F4EBFF] text-[#8B5CF6] dark:bg-[#8B5CF6]/20 dark:text-[#A78BFA]'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-700'
          }`}
          title="Custom Date Range"
      >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
      </button>

      {/* Popover Date Range Picker เมื่อเลือก 'bydate' */}
      {(period === 'bydate' && showDatePicker) && (
        <div className="absolute right-0 top-12 z-50 bg-white dark:bg-slate-800 p-2 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 min-w-[280px]">
          <DateRangePicker
            aria-label="Select Date Range"
            aria-labelledby="Select Date Range"
            className="w-full"
            value={{
              start: parseDate(date_start) as any, 
              end: parseDate(date_end) as any
            }}
            onChange={(val) => {
              if (val && val.start && val.end) {
                onChangeDate_start(val.start.toString());
                onChangeDate_end(val.end.toString());
              }
            }}
          />
        </div>
      )}
    </div>
  );
};

export default SectionChooseDate;