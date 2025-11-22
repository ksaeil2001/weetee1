'use client';

import React from 'react';
import { StudentItem } from '../dummyData';

interface StudentStripProps {
  students: StudentItem[];
}

const StudentStrip: React.FC<StudentStripProps> = ({ students }) => {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {students.map((student) => (
        <button
          key={student.id}
          type="button"
          className="flex min-w-[90px] flex-col items-center rounded-2xl bg-white p-3 shadow-sm"
          onClick={() => {
            // TODO: Navigate to student detail
          }}
        >
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#E5E5EA] text-sm font-semibold text-black">
            {student.name.slice(0, 2)}
          </div>
          <p className="text-sm font-medium text-black">{student.name}</p>
          <p className="text-xs text-[#8E8E93]">{student.grade}</p>
        </button>
      ))}
    </div>
  );
};

export default StudentStrip;
