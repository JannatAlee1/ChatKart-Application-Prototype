import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { AutoReplyRule, ReplyLanguage } from '../types';

const LANGUAGES: ReplyLanguage[] = ['Roman Urdu', 'English', 'Urdu'];

export function AutoRepliesPage() {
  const {
    autoReplies,
    masterAutoReplyEnabled,
    setMasterAutoReplyEnabled,
    autoReplyLanguage,
    setAutoReplyLanguage,
    toggleAutoReplyRule,
    updateAutoReplyRule,
    globalSearch,
  } = useStore();

  const [selectedRuleId, setSelectedRuleId] = useState<string>(
    autoReplies[0]?.id || 'welcome'
  );
  const [editingRule, setEditingRule] = useState<AutoReplyRule | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editTrigger, setEditTrigger] = useState('');
  const [editText, setEditText] = useState('');

  const q = globalSearch.trim().toLowerCase();
  const filteredRules = autoReplies.filter(
    (r) =>
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.triggerHint.toLowerCase().includes(q) ||
      r.messages[autoReplyLanguage].toLowerCase().includes(q)
  );

  const selectedRule =
    autoReplies.find((r) => r.id === selectedRuleId) || autoReplies[0];

  const openEditModal = (e: React.MouseEvent, rule: AutoReplyRule) => {
    e.stopPropagation();
    setEditingRule(rule);
    setEditTitle(rule.title);
    setEditTrigger(rule.triggerHint);
    setEditText(rule.messages[autoReplyLanguage]);
  };

  const handleSaveRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRule) return;
    updateAutoReplyRule(
      editingRule.id,
      editTitle.trim() || editingRule.title,
      editTrigger.trim() || editingRule.triggerHint,
      editText.trim() || editingRule.messages[autoReplyLanguage]
    );
    setEditingRule(null);
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Master Toggle + Language Selector */}
      <section className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Auto Replies &amp; Automation
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Respond instantly to WhatsApp bakery inquiries in English, Urdu, or Roman Urdu.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1 p-1 rounded bg-light-surface-container-low border border-light-outline-variant">
            {LANGUAGES.map((lang) => {
              const active = autoReplyLanguage === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setAutoReplyLanguage(lang)}
                  className={`px-3 py-1 rounded font-label text-label-md cursor-pointer whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-light-surface-container-lowest text-light-primary shadow-sm'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>
          <label className="inline-flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={masterAutoReplyEnabled}
              onChange={(e) => setMasterAutoReplyEnabled(e.target.checked)}
              className="w-5 h-5 rounded text-light-tertiary focus:ring-light-tertiary"
            />
            <span className="font-label text-label-lg text-light-on-surface">
              Enable Automated Replies
            </span>
          </label>
        </div>
      </section>

      {/* Automation Cards + Preview Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg items-start">
        <div className="xl:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {filteredRules.map((rule) => {
            const isSelected = selectedRule?.id === rule.id;
            const currentMessage = rule.messages[autoReplyLanguage];
            return (
              <article
                key={rule.id}
                onClick={() => setSelectedRuleId(rule.id)}
                className={`rounded-md bg-light-surface-container-lowest border p-4 shadow-sm flex flex-col justify-between gap-3 cursor-pointer transition-colors ${
                  isSelected
                    ? 'border-light-primary'
                    : 'border-light-outline-variant hover:border-light-primary/40'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-title text-title-md text-light-on-surface">
                      {rule.title}
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {rule.triggerHint}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={rule.enabled}
                    onClick={(e) => e.stopPropagation()}
                    onChange={() => toggleAutoReplyRule(rule.id)}
                    aria-label={`Toggle ${rule.title}`}
                    className="w-4 h-4 rounded text-light-tertiary cursor-pointer"
                  />
                </div>
                <p
                  className="font-body text-body-sm text-light-on-surface-variant line-clamp-2"
                  dir={autoReplyLanguage === 'Urdu' ? 'rtl' : 'ltr'}
                >
                  &quot;{currentMessage}&quot;
                </p>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={(e) => openEditModal(e, rule)}
                    className="px-3 py-1 rounded border border-light-outline-variant font-label text-label-md text-light-on-surface hover:border-light-primary cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Message Preview Panel */}
        {selectedRule && (
          <aside className="xl:col-span-4 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-4 sticky top-20">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                WhatsApp Preview
              </h2>
              <span
                className={`px-2.5 py-0.5 rounded-full font-label text-label-md ${
                  masterAutoReplyEnabled && selectedRule.enabled
                    ? 'bg-light-tertiary-container text-light-on-tertiary-container'
                    : 'bg-light-surface-container text-light-on-surface-variant'
                }`}
              >
                {masterAutoReplyEnabled && selectedRule.enabled ? 'Live' : 'Paused'}
              </span>
            </div>
            <div className="rounded-md bg-bakery-cream border border-bakery-beige p-4 flex flex-col gap-3 min-h-64">
              <div className="self-start max-w-xs rounded-md rounded-tl-none bg-light-surface-container-lowest border border-light-outline-variant p-3 shadow-sm">
                <p className="font-body text-body-sm text-light-on-surface">
                  Assalam o Alaikum!
                </p>
              </div>
              <div className="self-end max-w-xs rounded-md rounded-tr-none bg-light-secondary-container border border-light-surface-variant p-3 shadow-sm">
                <p
                  className="font-body text-body-md text-light-on-surface"
                  dir={autoReplyLanguage === 'Urdu' ? 'rtl' : 'ltr'}
                >
                  {selectedRule.messages[autoReplyLanguage]}
                </p>
                <span className="block text-right font-body text-body-sm text-light-on-surface-variant mt-1">
                  Auto-sent · 0.4s
                </span>
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* Edit Auto-Reply Modal */}
      {editingRule && (
        <div className="fixed inset-0 bg-dark-navy/40 flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 shadow-xl flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Edit Auto-Reply ({autoReplyLanguage})
              </h2>
              <button
                type="button"
                onClick={() => setEditingRule(null)}
                aria-label="Close modal"
                className="w-8 h-8 rounded border border-light-outline-variant flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <form onSubmit={handleSaveRule} className="flex flex-col gap-3">
              <div>
                <label className="block font-label text-label-md mb-1">Rule Title</label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                />
              </div>
              <div>
                <label className="block font-label text-label-md mb-1">
                  Trigger Keywords
                </label>
                <input
                  type="text"
                  value={editTrigger}
                  onChange={(e) => setEditTrigger(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                />
              </div>
              <div>
                <label className="block font-label text-label-md mb-1">
                  WhatsApp Reply Message ({autoReplyLanguage})
                </label>
                <textarea
                  rows={4}
                  required
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  dir={autoReplyLanguage === 'Urdu' ? 'rtl' : 'ltr'}
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingRule(null)}
                  className="px-4 py-2 rounded border border-light-outline-variant font-label text-label-md cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
                >
                  Save Reply
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
