'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const navItems = [
  { href: '/(teacher)', label: '홈', icon: '🏠' },
  { href: '/(teacher)/classes', label: '수업', icon: '📚' },
  { href: '/(teacher)/billing', label: '정산', icon: '💰' },
  { href: '/(teacher)/groups', label: '그룹', icon: '👥' },
  { href: '/(teacher)/more', label: '전체', icon: '⋯' },
];

const TeacherShell: React.FC<React.PropsWithChildren> = ({ children }) => {
  const pathname = usePathname();

  const resolvePath = (href: string) => {
    const cleaned = href.replace('/(teacher)', '') || '/';
    return cleaned;
  };

  return (
    <div className="flex min-h-screen justify-center bg-[#F2F2F7]">
      <div className="flex w-full max-w-5xl flex-col px-4 pb-20 pt-4 lg:px-6 lg:pb-10">
        <header className="mb-4 flex items-center justify-between">
          <div className="text-xl font-black text-black">WeTee</div>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E5E5EA] text-sm font-semibold text-black">
              김선
            </div>
            <Link href="/(teacher)/notifications" className="relative text-2xl">
              <span role="img" aria-label="notifications">
                🔔
              </span>
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#FF3B30] text-[10px] font-semibold text-white">
                3
              </span>
            </Link>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 lg:flex-row">
          <nav className="hidden lg:flex lg:w-52 lg:flex-col lg:gap-2">
            <div className="rounded-xl bg-white p-4 shadow-sm">
              <div className="mb-3 text-sm font-semibold text-[#8E8E93]">메뉴</div>
              <div className="flex flex-col gap-2">
                {navItems.map((item) => {
                  const targetPath = resolvePath(item.href);
                  const isActive =
                    targetPath === '/'
                      ? pathname === '/'
                      : pathname.startsWith(targetPath);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
                        isActive ? 'bg-[#E5F1FF] text-[#007AFF]' : 'text-[#1C1C1E] hover:bg-[#F2F2F7]'
                      }`}
                    >
                      <span className="text-lg">{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </nav>

          <main className="flex-1 space-y-6 pb-4 lg:space-y-8 lg:pb-0 lg:pt-2 lg:[&>*]:rounded-2xl lg:[&>*]:bg-white lg:[&>*]:p-6 lg:[&>*]:shadow-sm">
            <div className="grid gap-6 lg:grid-cols-1">{children}</div>
          </main>
        </div>

        <nav className="fixed bottom-0 left-0 right-0 flex justify-center border-t border-[#E5E5EA] bg-white py-2 lg:hidden">
          <div className="flex w-full max-w-md justify-between px-4">
            {navItems.map((item) => {
              const targetPath = resolvePath(item.href);
              const isActive =
                targetPath === '/'
                  ? pathname === '/'
                  : pathname.startsWith(targetPath);
              return (
                <Link key={item.href} href={item.href} className="flex flex-1 flex-col items-center">
                  <div
                    className={`flex flex-col items-center gap-1 rounded-md px-2 py-1 text-xs ${
                      isActive ? 'border-t-2 border-[#007AFF] text-[#007AFF]' : 'text-[#8E8E93]'
                    }`}
                  >
                    <span className="text-base">{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
};

export default TeacherShell;
