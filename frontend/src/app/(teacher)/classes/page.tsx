import React from 'react';
import LessonCard from '../../../components/teacher/classes/LessonCard';
import SectionTitle from '../../../components/common/SectionTitle';
import EmptyState from '../../../components/common/EmptyState';
import { dummyLessons } from '../../../components/teacher/dummyData';

// S-T-201 오늘 수업 리스트
const ClassesPage = () => {
  const sortedLessons = [...dummyLessons].sort((a, b) => a.time.localeCompare(b.time));

  return (
    <div className="space-y-4">
      <SectionTitle title="오늘 수업" />
      {sortedLessons.length ? (
        <div className="space-y-3">
          {sortedLessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      ) : (
        <EmptyState message="오늘 등록된 수업이 없습니다." />
      )}
    </div>
  );
};

export default ClassesPage;
