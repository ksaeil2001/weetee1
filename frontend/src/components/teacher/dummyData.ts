// Dummy data and types for teacher views (F-009 spec)
export type LessonStatus = 'upcoming' | 'in_progress' | 'attended' | 'absent' | 'makeup';

export interface LessonItem {
  id: string;
  student: string;
  gradeSubject: string;
  time: string;
  mode: string;
  location: string;
  status: LessonStatus;
}

export interface StudentItem {
  id: string;
  name: string;
  grade: string;
}

export interface BillingItem {
  id: string;
  student: string;
  amount: string;
  due: string;
  dDay: number;
  account: string;
  status: 'pending' | 'completed';
}

export interface GroupItem {
  id: string;
  title: string;
  summary: string;
  schedule: string;
  code: string;
}

export interface NotificationItem {
  id: string;
  category: '전체' | '수업' | '정산' | '출결' | '기타';
  title: string;
  message: string;
  timeAgo: string;
}

export const dummyLessons: LessonItem[] = [
  {
    id: 'lesson-1',
    student: '이학생',
    gradeSubject: '중3 수학',
    time: '15:00 - 16:00',
    mode: '대면',
    location: '학생집',
    status: 'in_progress',
  },
  {
    id: 'lesson-2',
    student: '박학생',
    gradeSubject: '고1 영어',
    time: '17:00 - 18:00',
    mode: '온라인',
    location: 'Zoom',
    status: 'upcoming',
  },
  {
    id: 'lesson-3',
    student: '김학생',
    gradeSubject: '중2 과학',
    time: '19:00 - 20:00',
    mode: '대면',
    location: '학원',
    status: 'attended',
  },
];

export const dummyStudents: StudentItem[] = [
  { id: 'student-1', name: '이학생', grade: '중3' },
  { id: 'student-2', name: '박학생', grade: '고1' },
  { id: 'student-3', name: '김학생', grade: '중2' },
  { id: 'student-4', name: '정학생', grade: '초6' },
];

export const dummyBillings: BillingItem[] = [
  {
    id: 'billing-1',
    student: '이학생',
    amount: '300,000원',
    due: '11/24까지',
    dDay: 2,
    account: '국민 ***-****-1234',
    status: 'pending',
  },
  {
    id: 'billing-2',
    student: '박학생',
    amount: '240,000원',
    due: '11/28까지',
    dDay: 6,
    account: '신한 ***-****-5678',
    status: 'pending',
  },
  {
    id: 'billing-3',
    student: '김학생',
    amount: '280,000원',
    due: '지연 3일',
    dDay: -3,
    account: '하나 ***-****-9012',
    status: 'pending',
  },
];

export const dummyCompletedBillings: BillingItem[] = [
  {
    id: 'billing-4',
    student: '정학생',
    amount: '200,000원',
    due: '11/15 완료',
    dDay: 0,
    account: '국민 ***-****-1111',
    status: 'completed',
  },
];

export const dummyGroups: GroupItem[] = [
  {
    id: 'group-1',
    title: '중3 수학 그룹',
    summary: '학생 3명 | 주 2회',
    schedule: '월수 15:00',
    code: 'AB12CD',
  },
  {
    id: 'group-2',
    title: '고1 영어 그룹',
    summary: '학생 4명 | 주 1회',
    schedule: '금 18:00',
    code: 'EF34GH',
  },
];

export const dummyNotifications: NotificationItem[] = [
  {
    id: 'noti-1',
    category: '수업',
    title: '🔔 수업 30분 전',
    message: '이학생 수학 수업이 30분 후 시작됩니다',
    timeAgo: '5분 전',
  },
  {
    id: 'noti-2',
    category: '정산',
    title: '💰 입금 알림',
    message: '박학생 11월 수업료가 입금되었습니다',
    timeAgo: '1시간 전',
  },
  {
    id: 'noti-3',
    category: '출결',
    title: '✅ 출결 완료',
    message: '김학생 11/20 수업 출석 처리되었습니다',
    timeAgo: '어제',
  },
];
