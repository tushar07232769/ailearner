'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import Navbar from '@/components/Navbar';
import { ExpandableSection, TabBar } from '@/components/CourseComponents';
import { chapters, getModulesByChapter, getNextModule, getPrevModule } from '@/lib/course-data';
import { useAuth } from '@/lib/auth-context';
import Paywall from '@/components/Paywall';

export default function ChapterPage() {
  const params = useParams();
  const chapterId = params.chapter as string;
  const chapter = chapters.find((c) => c.id === chapterId);
  const modules = getModulesByChapter(chapterId);
  const [activeModule, setActiveModule] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [progress, setProgress] = useState<Record<string, boolean>>({});
  const { user, loading } = useAuth();

  useEffect(() => {
    const saved = localStorage.getItem('sai-progress');
    if (saved) setProgress(JSON.parse(saved));
  }, []);

  const currentModule = modules[activeModule];

  const markComplete = () => {
    if (!currentModule) return;
    const newProgress = { ...progress, [currentModule.id]: true };
    setProgress(newProgress);
    localStorage.setItem('sai-progress', JSON.stringify(newProgress));
    const next = getNextModule(currentModule.id);
    if (next) {
      const nextIndex = modules.findIndex(m => m.id === next.id);
      if (nextIndex >= 0) {
        setActiveModule(nextIndex);
        setActiveTab(0);
      }
    }
  };

  if (!chapter) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Chapter Not Found</h1>
          <a href="/" className="text-brand-600 hover:underline">Go Home</a>
        </div>
      </div>
    );
  }

  // Chapter 1 is free, chapters 2-8 require payment
  const isFree = chapter.number === 1;
  const hasAccess = isFree || user?.hasPaid;

  if (loading) {
    return <div className="flex items-center justify-center h-screen bg-background"><p className="text-muted-foreground">Loading...</p></div>;
  }

  if (!hasAccess) {
    return (
      <>
        <Navbar />
        <div className="flex min-h-screen bg-background">
          <Sidebar />
          <div className="flex-1">
            <div className="border-b px-6 py-3 flex items-center gap-2 text-sm text-muted-foreground">
              <a href="/" className="hover:text-primary">Home</a>
              <span>›</span>
              <span className="text-foreground">{chapter.title}</span>
            </div>
            <Paywall />
          </div>
        </div>
      </>
    );
  }

  if (!currentModule) {
    return (
      <div className="flex">
        <Sidebar />
        <div className="flex-1 p-8">
          <div className="text-sm text-muted-foreground mb-2">CH {chapter.number}</div>
          <h1 className="text-2xl font-bold mb-2">{chapter.title}</h1>
          <p className="text-muted-foreground mb-6">{chapter.description}</p>
          <p className="text-muted-foreground">Content being loaded...</p>
        </div>
      </div>
    );
  }

  const prevModule = getPrevModule(currentModule.id);
  const nextModule = getNextModule(currentModule.id);

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 overflow-x-hidden">
        {/* Top bar */}
        <div className="border-b px-6 py-3 flex items-center gap-2 text-sm text-muted-foreground">
          <a href="/" className="hover:text-primary">Home</a>
          <span>›</span>
          <span className="text-foreground">{chapter.title}</span>
          <span>›</span>
          <span className="text-foreground">{currentModule.title}</span>
        </div>

        {/* Module content */}
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="text-sm text-primary font-medium mb-2">{currentModule.moduleCode}</div>
          <h1 className="text-3xl font-bold mb-6">{currentModule.title}</h1>

          {/* Tabs */}
          {currentModule.tabs.length > 0 && (
            <>
              <TabBar tabs={currentModule.tabs} activeTab={activeTab} onTabChange={setActiveTab} />
              <div className="mb-6">
                <p className="text-foreground/80 leading-relaxed whitespace-pre-line">
                  {currentModule.tabs[activeTab]?.content}
                </p>
              </div>
            </>
          )}

          {/* Expandable sections */}
          <div className="space-y-3 mb-8">
            {currentModule.sections.map((section, i) => (
              <ExpandableSection key={i} section={section} />
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between border-t pt-6">
            {prevModule ? (
              <button
                onClick={() => {
                  const idx = modules.findIndex(m => m.id === prevModule.id);
                  if (idx >= 0) { setActiveModule(idx); setActiveTab(0); }
                }}
                className="px-4 py-2.5 text-muted-foreground hover:text-foreground font-medium transition-colors"
              >
                ← Previous
              </button>
            ) : <div />}
            <button
              onClick={markComplete}
              className="px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              {progress[currentModule.id] ? '✓ Completed' : 'Mark Complete & Continue'}
            </button>
            {nextModule ? (
              <button
                onClick={() => {
                  const idx = modules.findIndex(m => m.id === nextModule.id);
                  if (idx >= 0) { setActiveModule(idx); setActiveTab(0); }
                }}
                className="px-4 py-2.5 text-primary font-medium hover:bg-primary/10 rounded-lg transition-colors"
              >
                Next →
              </button>
            ) : <div />}
          </div>
        </div>

        {/* Module list */}
        <div className="max-w-4xl mx-auto px-6 py-4 border-t mb-8">
          <div className="text-sm text-muted-foreground mb-3">Modules in this chapter:</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {modules.map((mod, i) => (
              <button
                key={mod.id}
                onClick={() => { setActiveModule(i); setActiveTab(0); }}
                className={`text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  i === activeModule ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-muted text-foreground/70'
                }`}
              >
                {progress[mod.id] && '✓ '}{mod.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
