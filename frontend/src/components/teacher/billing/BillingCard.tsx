'use client';

import React from 'react';
import Chip from '../../common/Chip';
import { BillingItem } from '../dummyData';

interface BillingCardProps {
  billing: BillingItem;
  onConfirm?: () => void;
}

const getColor = (dDay: number): { label: string; color: Parameters<typeof Chip>[0]['color'] } => {
  if (dDay >= 7) return { label: `D-${dDay}`, color: 'success' };
  if (dDay >= 3) return { label: `D-${dDay}`, color: 'warning' };
  if (dDay >= 0) return { label: `D-${dDay}`, color: 'danger' };
  return { label: `지연 ${Math.abs(dDay)}일`, color: 'danger' };
};

const BillingCard: React.FC<BillingCardProps> = ({ billing, onConfirm }) => {
  const statusChip = billing.status === 'pending' ? getColor(billing.dDay) : { label: '정산 완료', color: 'success' };

  return (
    <div className="space-y-3 rounded-2xl bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-base font-semibold text-black">{billing.student}</p>
          <p className="text-sm text-[#8E8E93]">{billing.amount}</p>
        </div>
        <Chip label={statusChip.label} color={statusChip.color} />
      </div>
      <div className="text-sm text-[#8E8E93]">
        <p>마감: {billing.due}</p>
        <p>계좌: {billing.account}</p>
      </div>
      {billing.status === 'pending' ? (
        <button
          type="button"
          className="w-full rounded-xl bg-[#007AFF] py-2 text-sm font-semibold text-white"
          onClick={onConfirm}
        >
          입금 확인
        </button>
      ) : null}
    </div>
  );
};

export default BillingCard;
