import React from 'react';
import MiniCalendar from '../../components/teacher/home/MiniCalendar';
import StudentStrip from '../../components/teacher/home/StudentStrip';
import TodayScheduleCard from '../../components/teacher/home/TodayScheduleCard';
import SectionTitle from '../../components/common/SectionTitle';
import { dummyLessons, dummyStudents } from '../../components/teacher/dummyData';

// S-T-101 홈 화면
const TeacherHomePage = () => {
  const todayLabel = '11월 22일 금요일';

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-lg font-bold text-black">안녕하세요, 김선생님!</p>
        <p className="text-sm text-[#8E8E93]">{todayLabel}</p>
      </div>

      <section>
        <SectionTitle title="오늘 일정" actionLabel="전체 보기" actionHref="/(teacher)/classes" />
        <div className="space-y-3">
          {dummyLessons.slice(0, 3).map((lesson) => (
            <TodayScheduleCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </section>

      <section>
        <SectionTitle title="달력" />
        <MiniCalendar monthLabel="11월" />
      </section>

      <section>
        <SectionTitle title="담당 학생" />
        <StudentStrip students={dummyStudents} />
      </section>
    </div>
  );
};

export default TeacherHomePage;
