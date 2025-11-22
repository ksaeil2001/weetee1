import React from 'react';

interface EmptyStateProps {
  message: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-6 text-center text-[#8E8E93] shadow-sm">
      <div className="mb-2 text-2xl">📭</div>
      <p className="text-sm">{message}</p>
    </div>
  );
};

export default EmptyState;
