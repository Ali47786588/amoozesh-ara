import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  NotebookPen,
  Smartphone,
  Terminal,
  Wrench,
} from 'lucide-react';
import { CourseChapter, SafeCourseVariables } from '../types/course';
import { interpolateSafeVars, resolveAssetUrl } from '../data/courseIndex';
import { StoryboardPlayer } from './StoryboardPlayer';
import { CommandBlock } from './CommandBlock';

type LessonTab = 'all' | 'storyboard' | 'commands' | 'errors' | 'checklist';

interface ChapterViewProps {
  chapter: CourseChapter;
  totalChapters: number;
  safeVars: SafeCourseVariables;
  checkedSteps: Record<string, boolean>;
  onToggleChecklistItem: (chapterId: string, idx: number) => void;
  chapterNote: string;
  onChangeChapterNote: (chapterId: string, note: string) => void;
  isChapterCompleted: boolean;
  onToggleChapterComplete: (chapterId: string) => void;
  onNavigateChapter: (direction: 'prev' | 'next') => void;
}

export function ChapterView({
  chapter,
  totalChapters,
  safeVars,
  checkedSteps,
  onToggleChecklistItem,
  chapterNote,
  onChangeChapterNote,
  isChapterCompleted,
  onToggleChapterComplete,
  onNavigateChapter,
}: ChapterViewProps) {
  const [activeTab, setActiveTab] = useState<LessonTab>('all');
  const [imageError, setImageError] = useState(false);

  const showStoryboard = activeTab === 'all' || activeTab === 'storyboard';
  const showCommands = activeTab === 'all' || activeTab === 'commands';
  const showErrors = activeTab === 'all' || activeTab === 'errors';
  const showChecklist = activeTab === 'all' || activeTab === 'checklist';

  const completedChecklistCount = chapter.completionChecklist.filter(
    (_, idx) => checkedSteps[`${chapter.id}-${idx}`]
  ).length;

  return (
    <div className="space-y-6">
      {/* Chapter Header Card */}
      <header className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
            <span className="font-semibold text-sky-700">
              فصل {chapter.number.toString().padStart(2, '0')} از {totalChapters}
            </span>
            <span aria-hidden="true">·</span>
            <span>مدت مطالعه: {chapter.estimatedMinutes} دقیقه</span>
            <span aria-hidden="true">·</span>
            <span>{chapter.levelLabel}</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                isChapterCompleted
                  ? 'text-emerald-700 font-semibold'
                  : 'text-slate-500'
              }
            >
              {isChapterCompleted ? '✓ تکمیل شده' : 'در حال یادگیری'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onToggleChapterComplete(chapter.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isChapterCompleted
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                : 'bg-slate-900 border-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {isChapterCompleted
                ? 'علامت‌گذاری به‌عنوان انجام‌نشده'
                : 'این فصل را کامل کردم'}
            </span>
          </button>
        </div>

        <div className="space-y-2">
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 headline-balance">
            {chapter.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-7">
            {chapter.subtitle}
          </p>
        </div>

        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm leading-7 text-slate-700">
          <span className="font-bold text-slate-900">هدف این فصل: </span>
          {interpolateSafeVars(chapter.goalSummary, safeVars)}
        </div>

        {/* Optional Chapter Diagram Illustration */}
        {chapter.illustrationPath && !imageError && (
          <figure className="rounded-xl border border-slate-200 overflow-hidden bg-slate-100">
            <img
              src={resolveAssetUrl(chapter.illustrationPath)}
              alt={chapter.illustrationCaption ?? chapter.title}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-52 sm:h-72 object-cover"
            />
            {chapter.illustrationCaption && (
              <figcaption className="px-4 py-2.5 text-xs text-slate-600 bg-white border-t border-slate-200">
                {chapter.illustrationCaption}
              </figcaption>
            )}
          </figure>
        )}

        {chapter.illustrationPath && imageError && (
          <div className="rounded-xl border border-slate-200 bg-slate-100 p-6 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-bold text-slate-800">
                {chapter.title}
              </div>
              <div className="text-xs text-slate-600">
                {chapter.illustrationCaption}
              </div>
            </div>
            <Smartphone className="w-8 h-8 text-sky-700 shrink-0" />
          </div>
        )}

        {/* Plain Language Intro */}
        <div className="space-y-3 pt-2">
          <h2 className="text-base font-bold text-slate-900">
            توضیح به زبان کاملاً ساده
          </h2>
          <div className="space-y-3 text-sm sm:text-base leading-8 text-slate-700">
            {chapter.plainLanguageIntro.map((paragraph, idx) => (
              <p key={idx}>{interpolateSafeVars(paragraph, safeVars)}</p>
            ))}
          </div>
        </div>
      </header>

      {/* Interactive Filter Tabs (Segmented Control) */}
      <div
        role="tablist"
        aria-label="بخش‌های درس"
        className="flex items-center gap-1.5 p-1.5 bg-slate-200/70 rounded-xl overflow-x-auto"
      >
        {(
          [
            { id: 'all', label: 'نمایش همه بخش‌ها' },
            { id: 'storyboard', label: 'سناریو و شبیه‌ساز گوشی' },
            { id: 'commands', label: 'لمس گوشی و دستورهای Termux' },
            { id: 'errors', label: 'خطاهای رایج و راه‌حل' },
            {
              id: 'checklist',
              label: `چک‌لیست و یادداشت (${completedChecklistCount}/${chapter.completionChecklist.length})`,
            },
          ] as { id: LessonTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === tab.id
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 1. Interactive Storyboard Player */}
      {showStoryboard && (
        <StoryboardPlayer
          chapterTitle={chapter.id}
          scenes={chapter.storyboardScenes}
          safeVars={safeVars}
        />
      )}

      {/* 2. Android Touch Steps + Copyable Termux Commands */}
      {showCommands && (
        <section className="space-y-6">
          {/* Exact Android Touch Guide */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <Smartphone className="w-5 h-5 text-sky-700 shrink-0" />
              <h3 className="text-lg font-bold text-slate-900">
                دقیقاً چه صفحه‌ها و دکمه‌هایی را در گوشی لمس کنید
              </h3>
            </div>

            <ol className="space-y-3">
              {chapter.androidTouchSteps.map((stepText, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm leading-7 text-slate-700"
                >
                  <span className="w-6 h-6 rounded-full bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {idx + 1}
                  </span>
                  <span>{interpolateSafeVars(stepText, safeVars)}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Termux Command Lab */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-sky-700 shrink-0" />
                <h3 className="text-lg font-bold text-slate-900">
                  دستورهای Termux (جداگانه و قابل کپی)
                </h3>
              </div>
              <span className="text-xs text-slate-500 tabular-nums">
                {chapter.commands.length} دستور
              </span>
            </div>

            <div className="space-y-4">
              {chapter.commands.map((cmdStep) => (
                <CommandBlock
                  key={cmdStep.id}
                  step={cmdStep}
                  safeVars={safeVars}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. Common Errors & Troubleshooting */}
      {showErrors && (
        <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <Wrench className="w-5 h-5 text-amber-700 shrink-0" />
            <h3 className="text-lg font-bold text-slate-900">
              خطاهای رایج این مرحله و روش امن رفع آن‌ها
            </h3>
          </div>

          <div className="space-y-4">
            {chapter.troubleshooting.map((err) => (
              <div
                key={err.id}
                className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-1" />
                  <h4 className="text-sm sm:text-base font-bold text-slate-900">
                    {err.errorTitle}
                  </h4>
                </div>

                <div
                  dir="ltr"
                  className="px-3 py-2 rounded-lg bg-slate-900 text-amber-300 text-xs font-mono overflow-x-auto"
                >
                  {interpolateSafeVars(err.errorSnippet, safeVars)}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm leading-6">
                  <div className="space-y-1">
                    <div className="font-semibold text-slate-900">
                      چرا این خطا پیش می‌آید؟
                    </div>
                    <p className="text-slate-600">
                      {interpolateSafeVars(err.cause, safeVars)}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="font-semibold text-emerald-800">
                      راه‌حل مطمئن و بدون خطر:
                    </div>
                    <p className="text-slate-700">
                      {interpolateSafeVars(err.safeFix, safeVars)}
                    </p>
                  </div>
                </div>

                {err.fixCommand && (
                  <div
                    dir="ltr"
                    className="p-3 rounded-lg bg-slate-900 text-sky-200 text-xs font-mono overflow-x-auto"
                  >
                    {interpolateSafeVars(err.fixCommand, safeVars)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. Completion Checklist & Persistent Personal Notes */}
      {showChecklist && (
        <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-slate-900">
                چک‌لیست پایان فصل {chapter.number}
              </h3>
              <span className="text-xs text-slate-500 tabular-nums">
                {completedChecklistCount} از {chapter.completionChecklist.length}{' '}
                مورد انجام شده
              </span>
            </div>

            <div className="space-y-2.5">
              {chapter.completionChecklist.map((item, idx) => {
                const key = `${chapter.id}-${idx}`;
                const checked = Boolean(checkedSteps[key]);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onToggleChecklistItem(chapter.id, idx)}
                    className={`w-full p-3.5 min-h-[44px] rounded-lg border text-right flex items-start gap-3 transition-colors cursor-pointer ${
                      checked
                        ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <span className="text-sm leading-6">
                      {interpolateSafeVars(item, safeVars)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Personal Chapter Notes saved locally */}
          <div className="pt-5 border-t border-slate-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor={`chapter-note-${chapter.id}`}
                className="flex items-center gap-2 text-sm font-bold text-slate-900"
              >
                <NotebookPen className="w-4 h-4 text-sky-700 shrink-0" />
                <span>یادداشت شخصی شما برای فصل {chapter.number}</span>
              </label>
              <span className="text-xs text-emerald-700 font-medium">
                ذخیره خودکار روی حافظه گوشی
              </span>
            </div>

            <textarea
              id={`chapter-note-${chapter.id}`}
              rows={3}
              value={chapterNote}
              onChange={(e) => onChangeChapterNote(chapter.id, e.target.value)}
              placeholder="نکته‌ها، تاریخ انجام یا نام سرویس میزبان را اینجا یادداشت کنید (هرگز رمز عبور واقعی را اینجا ننویسید)..."
              className="w-full p-3.5 text-sm leading-7 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white"
            />
          </div>
        </section>
      )}

      {/* Bottom Chapter Navigation */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          type="button"
          disabled={chapter.number <= 1}
          onClick={() => onNavigateChapter('prev')}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
        >
          <ChevronRight className="w-4 h-4" />
          <span>فصل قبلی</span>
        </button>

        <button
          type="button"
          disabled={chapter.number >= totalChapters}
          onClick={() => onNavigateChapter('next')}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold rounded-xl bg-sky-700 text-white hover:bg-sky-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
        >
          <span>فصل بعدی</span>
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
