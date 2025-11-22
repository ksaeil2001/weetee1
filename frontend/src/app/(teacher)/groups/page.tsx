'use client';

import Link from 'next/link';
import React from 'react';
import GroupCard from '../../../components/teacher/groups/GroupCard';
import SectionTitle from '../../../components/common/SectionTitle';
import EmptyState from '../../../components/common/EmptyState';
import { dummyGroups } from '../../../components/teacher/dummyData';

// S-T-401 그룹 메인
const GroupsPage = () => {
  return (
    <div className="space-y-4">
      <SectionTitle title="내 그룹" />
      <div className="flex justify-end">
        <Link href="/(teacher)/groups/new" className="text-sm font-semibold text-[#007AFF]">
          + 새 그룹 만들기
        </Link>
      </div>
      {dummyGroups.length ? (
        <div className="space-y-3">
          {dummyGroups.map((group) => (
            <GroupCard key={group.id} group={group} />
          ))}
        </div>
      ) : (
        <EmptyState message="등록된 그룹이 없습니다." />
      )}
    </div>
  );
};

export default GroupsPage;
