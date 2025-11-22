'use client';

import React, { useState } from 'react';

// S-T-211 수업 기록 작성
const RecordPage = () => {
  const [progress, setProgress] = useState('');
  const [attitude, setAttitude] = useState('매우 좋음');
  const [content, setContent] = useState('');
  const [nextPrep, setNextPrep] = useState('');

  const handleSave = () => {
    alert('수업 기록이 임시로 저장되었습니다.');
    // TODO: Replace with API submission
  };

  const attitudes = ['매우 좋음', '좋음', '보통', '노력 필요'];

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-bold text-black">수업 기록 작성</h1>

      <div className="space-y-3 rounded-2xl bg-white p-4 shadow-sm">
        <label className="text-sm font-semibold text-black" htmlFor="progress">
          오늘의 진도
        </label>
        <input
          id="progress"
          value={progress}
          onChange={(e) => setProgress(e.target.value)}
          placeholder="예) 함수 그래프 2단원"
          className="w-full rounded-xl border border-[#E5E5EA] p-3 text-sm focus:border-[#007AFF] focus:outline-none"
        />
      </div>

      <div className="space-y-2 rounded-2xl bg-white p-4 shadow-sm">
        <p className="text-sm font-semibold text-black">학생 태도 (선택)</p>
        <div className="grid grid-cols-2 gap-2 text-sm text-black">
          {attitudes.map((option) => (
            <label key={option} className="flex items-center gap-2 rounded-xl border border-[#E5E5EA] p-2">
              <input
                type="radio"
                name="attitude"
                value={option}
                checked={attitude === option}
                onChange={() => setAttitude(option)}
                className="h-4 w-4 accent-[#007AFF]"
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-2 rounded-2xl bg-white p-4 shadow-sm">
        <label className="text-sm font-semibold text-black" htmlFor="content">
          수업 내용
        </label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="h-28 w-full rounded-xl border border-[#E5E5EA] p-3 text-sm focus:border-[#007AFF] focus:outline-none"
        />
      </div>

      <div className="space-y-2 rounded-2xl bg-white p-4 shadow-sm">
        <label className="text-sm font-semibold text-black" htmlFor="nextPrep">
          다음 수업 준비사항
        </label>
        <textarea
          id="nextPrep"
          value={nextPrep}
          onChange={(e) => setNextPrep(e.target.value)}
          className="h-24 w-full rounded-xl border border-[#E5E5EA] p-3 text-sm focus:border-[#007AFF] focus:outline-none"
        />
      </div>

      <button
        type="button"
        className="w-full rounded-xl bg-[#F2F2F7] py-3 text-center text-sm font-semibold text-black"
        onClick={() => alert('사진 업로드는 추후 지원 예정입니다.')}
      >
        📷 사진 추가 (TODO)
      </button>

      <button
        type="button"
        className="w-full rounded-xl bg-[#007AFF] py-3 text-center text-base font-semibold text-white shadow-sm"
        onClick={handleSave}
      >
        기록 저장
      </button>
    </div>
  );
};

export default RecordPage;
