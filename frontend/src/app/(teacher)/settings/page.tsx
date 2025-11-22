'use client';

import React, { useState } from 'react';
import SectionTitle from '../../../components/common/SectionTitle';

// S-T-110 프로필 및 설정 요약
const SettingsPage = () => {
  const [subjects, setSubjects] = useState<string[]>(['수학']);
  const [career, setCareer] = useState('경력 5년');
  const [bio, setBio] = useState('학생 맞춤 학습을 지향합니다.');
  const [language, setLanguage] = useState('한국어');
  const [theme, setTheme] = useState('라이트');
  const [defaultScreen, setDefaultScreen] = useState('홈');

  const toggleSubject = (subject: string) => {
    setSubjects((prev) => (prev.includes(subject) ? prev.filter((s) => s !== subject) : [...prev, subject]));
  };

  return (
    <div className="space-y-4">
      <SectionTitle title="프로필 & 설정" />

      <div className="space-y-3 rounded-2xl bg-white p-4 shadow-sm">
        <p className="text-sm font-semibold text-black">기본 정보</p>
        <div className="space-y-2 text-sm text-black">
          <div className="flex justify-between">
            <span>이름</span>
            <span className="text-[#8E8E93]">김선생님</span>
          </div>
          <div className="flex justify-between">
            <span>전화번호</span>
            <span className="text-[#8E8E93]">010-1234-5678</span>
          </div>
          <div className="flex justify-between">
            <span>이메일</span>
            <span className="text-[#8E8E93]">teacher@wetee.com</span>
          </div>
          <button
            type="button"
            className="w-full rounded-xl bg-[#F2F2F7] py-2 text-sm font-semibold text-black"
            onClick={() => alert('프로필 사진 변경 준비중입니다.')}
          >
            프로필 사진 변경
          </button>
        </div>
      </div>

      <div className="space-y-3 rounded-2xl bg-white p-4 shadow-sm">
        <p className="text-sm font-semibold text-black">과외 정보</p>
        <div className="space-y-2 text-sm text-black">
          <div className="space-y-2">
            <p className="font-semibold">과목</p>
            {['수학', '영어', '과학'].map((subject) => (
              <label key={subject} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={subjects.includes(subject)}
                  onChange={() => toggleSubject(subject)}
                  className="h-4 w-4 accent-[#007AFF]"
                />
                <span>{subject}</span>
              </label>
            ))}
          </div>
          <div className="space-y-1">
            <p className="font-semibold">경력</p>
            <input
              value={career}
              onChange={(e) => setCareer(e.target.value)}
              className="w-full rounded-xl border border-[#E5E5EA] p-3 text-sm focus:border-[#007AFF] focus:outline-none"
            />
          </div>
          <div className="space-y-1">
            <p className="font-semibold">자기소개</p>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="h-24 w-full rounded-xl border border-[#E5E5EA] p-3 text-sm focus:border-[#007AFF] focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="space-y-3 rounded-2xl bg-white p-4 shadow-sm">
        <p className="text-sm font-semibold text-black">앱 설정</p>
        <div className="space-y-2 text-sm text-black">
          <label className="flex items-center justify-between">
            <span>언어</span>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="rounded-lg border border-[#E5E5EA] px-2 py-1 text-sm"
            >
              <option>한국어</option>
              <option>English</option>
            </select>
          </label>
          <label className="flex items-center justify-between">
            <span>테마</span>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="rounded-lg border border-[#E5E5EA] px-2 py-1 text-sm"
            >
              <option>라이트</option>
              <option>다크</option>
            </select>
          </label>
          <label className="flex items-center justify-between">
            <span>기본 화면</span>
            <select
              value={defaultScreen}
              onChange={(e) => setDefaultScreen(e.target.value)}
              className="rounded-lg border border-[#E5E5EA] px-2 py-1 text-sm"
            >
              <option>홈</option>
              <option>수업</option>
              <option>정산</option>
            </select>
          </label>
        </div>
      </div>

      <div className="space-y-2 rounded-2xl bg-white p-4 shadow-sm">
        <p className="text-sm font-semibold text-black">계정 관리</p>
        <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
          <button
            type="button"
            className="rounded-xl bg-[#F2F2F7] py-2 text-black"
            onClick={() => alert('비밀번호 변경 플로우는 추후 제공됩니다.')}
          >
            비밀번호 변경
          </button>
          <button
            type="button"
            className="rounded-xl bg-[#F2F2F7] py-2 text-black"
            onClick={() => alert('로그아웃 되었습니다 (임시).')}
          >
            로그아웃
          </button>
          <button
            type="button"
            className="col-span-2 rounded-xl bg-[#FF3B30] py-2 text-white"
            onClick={() => alert('계정 탈퇴는 고객센터로 문의해주세요.')}
          >
            계정 탈퇴
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
