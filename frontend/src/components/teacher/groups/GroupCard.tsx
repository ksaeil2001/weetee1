'use client';

import React from 'react';
import { GroupItem } from '../dummyData';

interface GroupCardProps {
  group: GroupItem;
}

const GroupCard: React.FC<GroupCardProps> = ({ group }) => {
  return (
    <div className="space-y-2 rounded-2xl bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-base font-semibold text-black">{group.title}</p>
          <p className="text-sm text-[#8E8E93]">{group.summary}</p>
        </div>
        <span className="text-xs font-semibold text-[#007AFF]">{group.code}</span>
      </div>
      <p className="text-sm text-[#8E8E93]">{group.schedule}</p>
      <div className="flex gap-2">
        <button
          type="button"
          className="rounded-xl bg-[#F2F2F7] px-3 py-2 text-xs font-semibold text-black"
          onClick={() => {
            // eslint-disable-next-line no-console
            console.log('그룹 관리 클릭');
          }}
        >
          관리
        </button>
        <button
          type="button"
          className="rounded-xl bg-[#007AFF] px-3 py-2 text-xs font-semibold text-white"
          onClick={() => {
            // eslint-disable-next-line no-console
            console.log('그룹 초대 클릭');
          }}
        >
          초대
        </button>
      </div>
    </div>
  );
};

export default GroupCard;
