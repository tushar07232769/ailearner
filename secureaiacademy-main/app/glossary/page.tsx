'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { glossaryTerms } from '@/lib/course-data';

const categoryColors: Record<string, string> = {
  'ML Security': 'bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400',
  'LLM Security': 'bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400',
  'LLM Concepts': 'bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400',
  'Frameworks': 'bg-secondary text-secondary-foreground',
  'AI Concepts': 'bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400',
  'AI Architecture': 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-400',
  'Supply Chain': 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400',
  'Threat Modeling': 'bg-orange-50 text-orange-600 dark:bg-orange-950/30 dark:text-orange-400',
  'Governance': 'bg-cyan-50 text-cyan-600 dark:bg-cyan-950/30 dark:text-cyan-400',
  'Tools': 'bg-muted text-muted-foreground',
  'Threat Intelligence': 'bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400',
};

export default function GlossaryPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'ML Security', 'LLM Security', 'Frameworks', 'AI Concepts', 'AI Architecture', 'Supply Chain', 'Threat Modeling', 'Governance', 'Tools'];

  const filtered = glossaryTerms.filter((t) => {
    const matchesSearch = !search || t.term.toLowerCase().includes(search.toLowerCase()) || t.definition.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || t.category === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 overflow-x-hidden">
        <div className="max-w-5xl mx-auto px-6 py-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">📖</span>
            <h1 className="text-2xl font-bold">Reference Glossary</h1>
          </div>
          <p className="text-muted-foreground mb-6">AI Security terminology, frameworks, tools, and acronyms reference.</p>

          {/* Search + Filter */}
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <input
              type="text"
              placeholder="Search terms..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-4 py-2 border border-border rounded-lg text-sm bg-card focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex gap-2 mb-4 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  filter === cat
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card border border-border hover:bg-muted'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="text-sm text-muted-foreground mb-4">{filtered.length} terms</div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((term) => (
              <div key={term.term} className="p-4 bg-card rounded-xl border border-border">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold">{term.term}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryColors[term.category] || 'bg-muted text-muted-foreground'}`}>
                    {term.category}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{term.definition}</p>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-10 text-muted-foreground">No terms found.</div>
          )}
        </div>
      </div>
    </div>
  );
}
