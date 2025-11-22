import Link from 'next/link';
import React from 'react';

interface SectionTitleProps {
  title: string;
  actionLabel?: string;
  actionHref?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, actionLabel, actionHref }) => {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-lg font-bold text-black">{title}</h2>
      {actionLabel && actionHref ? (
        <Link href={actionHref} className="text-sm text-[#007AFF] hover:underline">
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
};

export default SectionTitle;
