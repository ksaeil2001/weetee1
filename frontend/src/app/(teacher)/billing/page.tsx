'use client';

import React, { useState } from 'react';
import BillingCard from '../../../components/teacher/billing/BillingCard';
import SectionTitle from '../../../components/common/SectionTitle';
import EmptyState from '../../../components/common/EmptyState';
import { dummyBillings, dummyCompletedBillings } from '../../../components/teacher/dummyData';

// S-T-301 정산 메인
const BillingPage = () => {
  const [tab, setTab] = useState<'pending' | 'completed'>('pending');
  const list = tab === 'pending' ? dummyBillings : dummyCompletedBillings;

  return (
    <div className="space-y-4">
      <SectionTitle title="정산" />
      <div className="flex gap-2">
        <button
          type="button"
          className={`flex-1 rounded-xl border px-3 py-2 text-sm font-semibold ${
            tab === 'pending' ? 'border-[#007AFF] text-[#007AFF]' : 'border-[#E5E5EA] text-black'
          }`}
          onClick={() => setTab('pending')}
        >
          정산 예정
        </button>
        <button
          type="button"
          className={`flex-1 rounded-xl border px-3 py-2 text-sm font-semibold ${
            tab === 'completed' ? 'border-[#007AFF] text-[#007AFF]' : 'border-[#E5E5EA] text-black'
          }`}
          onClick={() => setTab('completed')}
        >
          정산 완료
        </button>
      </div>

      {list.length ? (
        <div className="space-y-3">
          {list.map((billing) => (
            <BillingCard
              key={billing.id}
              billing={billing}
              onConfirm={() => alert('입금 확인이 임시로 처리되었습니다.')}
            />
          ))}
        </div>
      ) : (
        <EmptyState message="표시할 정산 내역이 없습니다." />
      )}
    </div>
  );
};

export default BillingPage;
