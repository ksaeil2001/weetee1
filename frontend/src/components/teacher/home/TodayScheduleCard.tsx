import Link from 'next/link';
import React from 'react';
import Chip from '../../common/Chip';
import { LessonItem } from '../dummyData';

interface TodayScheduleCardProps {
  lesson: LessonItem;
}

const statusMap: Record<LessonItem['status'], { label: string; color: Parameters<typeof Chip>[0]['color'] }> = {
  upcoming: { label: '출결 대기', color: 'warning' },
  in_progress: { label: '출석 체크', color: 'info' },
  attended: { label: '출석 완료', color: 'success' },
  absent: { label: '결석', color: 'danger' },
  makeup: { label: '보강 예정', color: 'warning' },
};

const TodayScheduleCard: React.FC<TodayScheduleCardProps> = ({ lesson }) => {
  const status = statusMap[lesson.status];
  return (
    <Link
      href={`/(teacher)/classes/${lesson.id}/attendance`}
      className="flex items-start justify-between rounded-2xl bg-white p-4 shadow-sm"
    >
      <div className="space-y-1">
        <p className="text-sm text-[#8E8E93]">{lesson.time}</p>
        <p className="text-base font-semibold text-black">{lesson.student}</p>
        <p className="text-sm text-[#8E8E93]">{lesson.gradeSubject}</p>
        <p className="text-sm text-[#8E8E93]">📍 {lesson.mode} | {lesson.location}</p>
      </div>
      <Chip label={status.label} color={status.color} />
    </Link>
  );
};

export default TodayScheduleCard;
