'use client';

import { useState } from 'react';
import { ContentSection } from '@/lib/course-data';

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  purple: { bg: 'bg-secondary', text: 'text-secondary-foreground', border: 'border-secondary' },
  yellow: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  blue: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  green: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  red: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
  gray: { bg: 'bg-muted', text: 'text-muted-foreground', border: 'border-border' },
};

export function ExpandableSection({ section }: { section: ContentSection }) {
  const [expanded, setExpanded] = useState(false);
  const colors = colorMap[section.color] || colorMap.gray;

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className={`w-full flex items-center justify-between px-4 py-3 ${colors.bg} ${colors.text} font-medium text-left`}
      >
        <span>{section.title}</span>
        <svg
          className={`w-5 h-5 transition-transform ${expanded ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {expanded && (
        <div className="px-4 py-3 bg-card">
          {section.content && (
            <p className="text-foreground/80 text-sm leading-relaxed whitespace-pre-line">{section.content}</p>
          )}
          {section.items && (
            <ul className="space-y-2">
              {section.items.map((item, i) => (
                <li key={i} className="text-foreground/80 text-sm leading-relaxed flex gap-2">
                  <span className="text-primary font-bold flex-shrink-0">{i + 1}.</span>
                  <span className="whitespace-pre-line">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export function TabBar({ tabs, activeTab, onTabChange }: { tabs: { name: string }[]; activeTab: number; onTabChange: (i: number) => void }) {
  return (
    <div className="flex gap-1 border-b border-border mb-4 overflow-x-auto">
      {tabs.map((tab, i) => (
        <button
          key={i}
          onClick={() => onTabChange(i)}
          className={`px-4 py-2 text-sm whitespace-nowrap ${
            activeTab === i ? 'tab-active' : 'tab-inactive'
          }`}
        >
          {tab.name}
        </button>
      ))}
    </div>
  );
}
