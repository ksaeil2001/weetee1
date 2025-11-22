import React from 'react';

interface ChipProps {
  label: string;
  color?: 'default' | 'success' | 'warning' | 'danger' | 'info';
}

const colorMap: Record<NonNullable<ChipProps['color']>, string> = {
  default: 'bg-[#E5E5EA] text-[#1C1C1E]',
  success: 'bg-[#E6F8ED] text-[#34C759]',
  warning: 'bg-[#FFF4E5] text-[#FF9500]',
  danger: 'bg-[#FFE9E6] text-[#FF3B30]',
  info: 'bg-[#E8F0FF] text-[#007AFF]',
};

const Chip: React.FC<ChipProps> = ({ label, color = 'default' }) => {
  return <span className={`rounded-full px-3 py-1 text-xs font-medium ${colorMap[color]}`}>{label}</span>;
};

export default Chip;
