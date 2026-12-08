'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { chapters, allModules } from '@/lib/course-data';

export default function Sidebar() {
  const pathname = usePathname();
  const [progress, setProgress] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const saved = localStorage.getItem('sai-progress');
    if (saved) setProgress(JSON.parse(saved));
  }, []);

  const completedCount = Object.values(progress).filter(Boolean).length;
  const totalModules = allModules.length;
  const overallProgress = Math.round((completedCount / totalModules) * 100);

  return (
    <aside className="w-72 bg-muted/50 border-r h-screen sticky top-0 overflow-y-auto flex-shrink-0 hidden md:block">
      {/* Header */}
      <div className="px-5 pt-5 pb-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
              <path d="M11.3 1.046A1 1 0 0112.9 1.06l6 3A1 1 0 0119.5 5v4.5a1 1 0 11-2 0V6.118l-5 2.5v8.882a1 1 0 01-.5.866l-6 3A1 1 0 014 21.5V12.382l-5-2.5V17.5a1 1 0 11-2 0V5a1 1 0 01.5-.866l6-3z" />
            </svg>
          </div>
          <div>
            <div className="font-bold text-sm leading-tight">AI Security</div>
            <div className="text-xs text-muted-foreground leading-tight">Certification</div>
          </div>
        </Link>
      </div>

      {/* Chapter list */}
      <nav className="px-3 pb-2 space-y-1">
        {chapters.map((ch) => {
          const chapterModules = allModules.filter(m => m.chapterId === ch.id);
          const completed = chapterModules.filter(m => progress[m.id]).length;
          const isActive = pathname?.includes(ch.id);

          return (
            <div key={ch.id} className={`rounded-lg ${isActive ? 'bg-primary/10' : ''}`}>
              <div className="flex items-center justify-between px-2 py-2">
                <Link href={`/${ch.id}`} className="flex-1 min-w-0">
                  <div className="text-xs text-muted-foreground font-medium">CH {ch.number}</div>
                  <div className="text-sm truncate font-medium">{ch.title}</div>
                </Link>
                <span className="text-xs text-muted-foreground ml-2 flex-shrink-0">{completed}/{ch.moduleCount}</span>
              </div>

              {/* Show module links when chapter is active */}
              {isActive && (
                <div className="ml-2 mb-1 space-y-0.5">
                  {chapterModules.map((mod) => (
                    <Link
                      key={mod.id}
                      href={`/${ch.id}#${mod.id}`}
                      className="flex items-center gap-1.5 px-2 py-1 text-xs text-muted-foreground hover:text-foreground hover:bg-muted rounded transition-colors"
                    >
                      {progress[mod.id] && <span className="text-green-500">✓</span>}
                      {mod.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Labs & Glossary */}
      <div className="px-3 py-2 border-t mt-2">
        <Link href="/labs" className="flex items-center gap-2 px-2 py-2 text-sm hover:bg-muted rounded-lg transition-colors">
          <span className="text-lg">⚗</span>
          Interactive Labs
        </Link>
        <Link href="/glossary" className="flex items-center gap-2 px-2 py-2 text-sm hover:bg-muted rounded-lg transition-colors">
          <span className="text-lg">📖</span>
          Glossary
        </Link>
      </div>

      {/* Progress */}
      <div className="px-5 py-3 border-t mt-2">
        <div className="text-xs text-muted-foreground mb-1">Overall Progress</div>
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${overallProgress}%` }} />
          </div>
          <span className="text-xs font-medium">{overallProgress}%</span>
        </div>
      </div>
    </aside>
  );
}
