'use client';

import React from 'react';

interface MiniCalendarProps {
  monthLabel: string;
}

const days = Array.from({ length: 30 }, (_, idx) => idx + 1);

const MiniCalendar: React.FC<MiniCalendarProps> = ({ monthLabel }) => {
  const handleSelect = (day: number) => {
    // TODO: Replace with real filtering logic
    // eslint-disable-next-line no-console
    console.log(`Selected day: ${day}`);
  };

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-black">{monthLabel}</p>
        <span className="text-xl">📅</span>
      </div>
      <div className="grid grid-cols-7 gap-2 text-center text-sm text-[#8E8E93]">
        {['일', '월', '화', '수', '목', '금', '토'].map((day) => (
          <span key={day} className="text-[11px] font-semibold">
            {day}
          </span>
        ))}
        {days.map((day) => (
          <button
            key={day}
            type="button"
            onClick={() => handleSelect(day)}
            className="flex h-10 items-center justify-center rounded-full bg-[#F2F2F7] text-sm text-black hover:bg-[#E5E5EA]"
          >
            {day}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MiniCalendar;
