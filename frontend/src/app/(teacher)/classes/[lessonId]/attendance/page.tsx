'use client';

import Link from 'next/link';
import React, { useState } from 'react';

// S-T-210 출결 관리
const AttendancePage = () => {
  const [status, setStatus] = useState<'출석' | '지각' | '결석' | '보강'>('출석');
  const [lateMinutes, setLateMinutes] = useState('-5분');
  const [memo, setMemo] = useState('');

  const handleSubmit = () => {
    alert('출결이 임시로 저장되었습니다.');
    // TODO: Replace with API submission
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-[#007AFF]">
        <Link href="/(teacher)/classes">← 오늘 수업 목록으로</Link>
      </div>
      <div className="space-y-1">
        <p className="text-lg font-bold text-black">이학생 - 중3 수학</p>
        <p className="text-sm text-[#8E8E93]">11월 22일 15:00-16:00</p>
      </div>

      <div className="space-y-3 rounded-2xl bg-white p-4 shadow-sm">
        <p className="text-sm font-semibold text-black">출결 상태</p>
        <div className="space-y-2 text-sm text-black">
          {['출석', '지각', '결석', '보강'].map((option) => (
            <label key={option} className="flex items-center gap-2">
              <input
                type="radio"
                name="attendance"
                value={option}
                checked={status === option}
                onChange={() => setStatus(option as typeof status)}
                className="h-4 w-4 accent-[#007AFF]"
              />
              <span>{option}</span>
              {option === '지각' && status === '지각' ? (
                <select
                  value={lateMinutes}
                  onChange={(e) => setLateMinutes(e.target.value)}
                  className="ml-2 rounded-lg border border-[#E5E5EA] px-2 py-1 text-xs"
                >
                  <option value="-5분">-5분</option>
                  <option value="-10분">-10분</option>
                  <option value="-15분">-15분</option>
                </select>
              ) : null}
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-2 rounded-2xl bg-white p-4 shadow-sm">
        <label className="text-sm font-semibold text-black" htmlFor="memo">
          메모 (선택)
        </label>
        <textarea
          id="memo"
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          placeholder="특이사항을 입력해주세요"
          className="h-28 w-full rounded-xl border border-[#E5E5EA] p-3 text-sm focus:border-[#007AFF] focus:outline-none"
        />
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        className="w-full rounded-xl bg-[#007AFF] py-3 text-center text-base font-semibold text-white shadow-sm"
      >
        저장하기
      </button>
    </div>
  );
};

export default AttendancePage;
