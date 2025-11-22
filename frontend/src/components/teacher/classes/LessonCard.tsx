import Link from 'next/link';
import React from 'react';
import Chip from '../../common/Chip';
import { LessonItem } from '../dummyData';

interface LessonCardProps {
  lesson: LessonItem;
}

const statusMap: Record<LessonItem['status'], { label: string; color: Parameters<typeof Chip>[0]['color']; bg: string }> = {
  upcoming: { label: '출결 대기', color: 'warning', bg: 'bg-[#F4F4F4]' },
  in_progress: { label: '출석 체크', color: 'info', bg: 'bg-[#E8F0FF]' },
  attended: { label: '출석', color: 'success', bg: 'bg-[#E6F8ED]' },
  absent: { label: '결석', color: 'danger', bg: 'bg-[#FFE9E6]' },
  makeup: { label: '보강 예정', color: 'warning', bg: 'bg-[#FFF4E5]' },
};

const LessonCard: React.FC<LessonCardProps> = ({ lesson }) => {
  const status = statusMap[lesson.status];
  return (
    <div className={`flex items-start justify-between rounded-2xl p-4 shadow-sm ${status.bg}`}>
      <div className="space-y-1">
        <p className="text-sm text-[#8E8E93]">{lesson.time}</p>
        <p className="text-base font-semibold text-black">{lesson.student}</p>
        <p className="text-sm text-[#8E8E93]">{lesson.gradeSubject}</p>
        <p className="text-sm text-[#8E8E93]">📍 {lesson.mode} | {lesson.location}</p>
        <Link
          href={`/(teacher)/classes/${lesson.id}/record`}
          className="text-xs font-semibold text-[#007AFF] hover:underline"
        >
          기록 작성
        </Link>
      </div>
      <div className="flex flex-col items-end gap-3">
        <Chip label={status.label} color={status.color} />
        <Link
          href={`/(teacher)/classes/${lesson.id}/attendance`}
          className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#007AFF] shadow"
        >
          출결 이동
        </Link>
      </div>
    </div>
  );
};

export default LessonCard;
