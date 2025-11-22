'use client';

import React, { useState } from 'react';
import EmptyState from '../../../components/common/EmptyState';
import SectionTitle from '../../../components/common/SectionTitle';
import { dummyNotifications } from '../../../components/teacher/dummyData';

// S-T-120 알림 센터
const categories: Array<'전체' | '수업' | '정산' | '출결' | '기타'> = ['전체', '수업', '정산', '출결', '기타'];

const NotificationsPage = () => {
  const [selected, setSelected] = useState<(typeof categories)[number]>('전체');
  const filtered = selected === '전체' ? dummyNotifications : dummyNotifications.filter((n) => n.category === selected);

  return (
    <div className="space-y-4">
      <SectionTitle title="알림" />

      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              selected === cat ? 'bg-[#007AFF] text-white' : 'bg-white text-black'
            } border border-[#E5E5EA]`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length ? (
        <div className="space-y-3">
          {filtered.map((item) => (
            <div key={item.id} className="space-y-1 rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold text-black">{item.title}</p>
              <p className="text-sm text-[#8E8E93]">{item.message}</p>
              <p className="text-xs text-[#8E8E93]">{item.timeAgo}</p>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState message="표시할 알림이 없습니다." />
      )}
    </div>
  );
};

export default NotificationsPage;
