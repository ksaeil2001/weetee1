import React from 'react';
import TeacherShell from '../../components/teacher/layout/TeacherShell';

// Teacher area layout wrapper
const TeacherLayout = ({ children }: { children: React.ReactNode }) => {
  return <TeacherShell>{children}</TeacherShell>;
};

export default TeacherLayout;
