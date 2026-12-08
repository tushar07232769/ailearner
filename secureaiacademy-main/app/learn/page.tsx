'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { BookOpen, Check, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { ExpandableSection, TabBar } from '@/components/CourseComponents';
import Navbar from '@/components/Navbar';
import { allModules, chapters, type Module } from '@/lib/course-data';

type Progress = Record<string, boolean>;

function getModuleSearchText(module: Module) {
  return [
    module.title,
    module.moduleCode,
    ...module.tabs.flatMap((tab) => [tab.name, tab.content]),
    ...module.sections.flatMap((section) => [section.title, section.content, ...(section.items ?? [])]),
  ].join(' ').toLowerCase();
}

export default function CourseReaderPage() {
  const [moduleId, setModuleId] = useState(allModules[0].id);
  const [activeTab, setActiveTab] = useState(0);
  const [search, setSearch] = useState('');
  const [progress, setProgress] = useState<Progress>({});

  useEffect(() => {
    const savedProgress = localStorage.getItem('sai-progress');
    if (savedProgress) setProgress(JSON.parse(savedProgress));

    const params = new URLSearchParams(window.location.search);
    const requestedChapter = chapters.find((chapter) => chapter.id === params.get('chapter'));
    const requestedModule = allModules.find((module) => module.id === params.get('module'));

    if (requestedModule) {
      setModuleId(requestedModule.id);
    } else if (requestedChapter) {
      const firstModule = allModules.find((module) => module.chapterId === requestedChapter.id);
      if (firstModule) setModuleId(firstModule.id);
    }
  }, []);

  const selectedModule = allModules.find((module) => module.id === moduleId) ?? allModules[0];
  const selectedChapter = chapters.find((chapter) => chapter.id === selectedModule.chapterId) ?? chapters[0];
  const chapterModules = allModules.filter((module) => module.chapterId === selectedChapter.id);
  const matchingModules = useMemo(() => {
    const query = search.trim().toLowerCase();
    return query ? allModules.filter((module) => getModuleSearchText(module).includes(query)) : chapterModules;
  }, [chapterModules, search]);
  const previousModule = allModules[allModules.findIndex((module) => module.id === selectedModule.id) - 1];
  const nextModule = allModules[allModules.findIndex((module) => module.id === selectedModule.id) + 1];
  const completedCount = Object.values(progress).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / allModules.length) * 100);

  const updateUrl = (nextChapterId: string, nextModuleId: string) => {
    const params = new URLSearchParams({ chapter: nextChapterId, module: nextModuleId });
    window.history.replaceState(null, '', `/learn?${params.toString()}`);
  };

  const selectModule = (module: Module) => {
    setModuleId(module.id);
    setActiveTab(0);
    updateUrl(module.chapterId, module.id);
  };

  const selectChapter = (nextChapterId: string) => {
    const firstModule = allModules.find((module) => module.chapterId === nextChapterId);
    if (!firstModule) return;
    selectModule(firstModule);
  };

  const toggleComplete = () => {
    const updatedProgress = { ...progress, [selectedModule.id]: !progress[selectedModule.id] };
    setProgress(updatedProgress);
    localStorage.setItem('sai-progress', JSON.stringify(updatedProgress));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1600px] flex-col lg:flex-row">
        <aside className="border-b border-slate-800 bg-slate-900/70 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:w-80 lg:flex-shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r">
          <div className="border-b border-slate-800 p-5">
            <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-purple-300">
              <BookOpen className="h-4 w-4" />
              Course reader
            </div>
            <p className="text-xs text-slate-400">Browse all 31 modules across 8 chapters.</p>
            <label className="mt-4 flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 focus-within:border-purple-500">
              <Search className="h-4 w-4 flex-shrink-0 text-slate-500" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search course content"
                aria-label="Search course content"
                className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
              />
            </label>
            <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
              <span>{completedCount} of {allModules.length} modules complete</span>
              <span>{progressPercent}%</span>
            </div>
            <div
              className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800"
              role="progressbar"
              aria-label="Course progress"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="h-full rounded-full bg-purple-500 transition-all" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>

          <nav aria-label="Course chapters" className="space-y-1 p-3">
            {chapters.map((chapter) => {
              const isSelected = chapter.id === selectedChapter.id;
              const modules = search.trim()
                ? matchingModules.filter((module) => module.chapterId === chapter.id)
                : isSelected
                  ? chapterModules
                  : [];

              if (search.trim() && modules.length === 0) return null;

              return (
                <section key={chapter.id} className="rounded-xl">
                  <button
                    type="button"
                    onClick={() => selectChapter(chapter.id)}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                      isSelected ? 'bg-purple-500/10 text-purple-200' : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md bg-slate-800 text-xs font-semibold text-slate-300">
                      {chapter.number}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium leading-snug">{chapter.title}</span>
                      <span className="mt-1 block text-xs text-slate-500">{chapter.moduleCount} modules</span>
                    </span>
                  </button>
                  {modules.length > 0 && (
                    <div className="ml-6 border-l border-slate-800 py-1 pl-3">
                      {modules.map((module) => (
                        <button
                          key={module.id}
                          type="button"
                          onClick={() => selectModule(module)}
                          aria-current={module.id === selectedModule.id ? 'page' : undefined}
                          className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-xs leading-snug transition-colors ${
                            module.id === selectedModule.id
                              ? 'bg-slate-800 font-medium text-white'
                              : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
                          }`}
                        >
                          {progress[module.id] ? <Check className="h-3.5 w-3.5 flex-shrink-0 text-emerald-400" /> : <span className="w-3.5 flex-shrink-0" />}
                          {module.title}
                        </button>
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
            {search.trim() && matchingModules.length === 0 && (
              <p className="px-3 py-6 text-center text-sm text-slate-500">No course content matches “{search}”.</p>
            )}
          </nav>
          <div className="border-t border-slate-800 px-5 py-4 text-xs text-slate-500">
            <Link href="/" className="hover:text-purple-300">← Back to academy home</Link>
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8 border-b border-slate-800 pb-6">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-purple-300">
                Chapter {selectedChapter.number} <span className="px-1 text-slate-600">/</span> {selectedModule.moduleCode}
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{selectedModule.title}</h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">{selectedChapter.description}</p>
            </div>

            {selectedModule.tabs.length > 0 && (
              <section aria-label="Module learning materials" className="mb-8">
                <TabBar tabs={selectedModule.tabs} activeTab={activeTab} onTabChange={setActiveTab} />
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
                  <h2 className="mb-3 text-sm font-semibold text-slate-200">{selectedModule.tabs[activeTab]?.name}</h2>
                  <p className="whitespace-pre-line text-sm leading-7 text-slate-300">
                    {selectedModule.tabs[activeTab]?.content}
                  </p>
                </div>
              </section>
            )}

            <section aria-label="Module sections" className="space-y-3">
              {selectedModule.sections.map((section, index) => (
                <ExpandableSection key={`${selectedModule.id}-${index}`} section={section} />
              ))}
            </section>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
              <button
                type="button"
                onClick={() => previousModule && selectModule(previousModule)}
                disabled={!previousModule}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous module
              </button>
              <button
                type="button"
                onClick={toggleComplete}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                  progress[selectedModule.id]
                    ? 'border-emerald-800 bg-emerald-950/50 text-emerald-300 hover:bg-emerald-950'
                    : 'border-purple-500/40 bg-purple-600 text-white hover:bg-purple-500'
                }`}
              >
                <Check className="h-4 w-4" />
                {progress[selectedModule.id] ? 'Completed' : 'Mark as complete'}
              </button>
              <button
                type="button"
                onClick={() => nextModule && selectModule(nextModule)}
                disabled={!nextModule}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next module
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
