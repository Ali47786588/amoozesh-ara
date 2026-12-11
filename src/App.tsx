import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Menu,
  Search,
  Smartphone,
  X,
} from 'lucide-react';
import { ALL_CHAPTERS, DEFAULT_SAFE_VARS, resolveAssetUrl } from './data/courseIndex';
import { SafeCourseVariables } from './types/course';
import { ChapterView } from './components/ChapterView';
import { SafeVarsPanel } from './components/SafeVarsPanel';
import { TermuxReferenceSection } from './components/TermuxReferenceSection';
import {
  ConnectivityAndUpdateStrip,
  PWAInstallButton,
} from './components/PWAInstallBanner';
import { OfflineGuideSection } from './components/OfflineGuideSection';
import {
  useOnlineStatus,
  usePWAInstall,
  useServiceWorkerStatus,
} from './hooks/usePWAInstall';

const STORAGE_KEYS = {
  activeChapter: 'banner_ara_course_active_chapter_v1',
  completedChapters: 'banner_ara_course_completed_chapters_v1',
  visitedChapters: 'banner_ara_course_visited_chapters_v1',
  checkedSteps: 'banner_ara_course_checked_steps_v1',
  chapterNotes: 'banner_ara_course_notes_v1',
  safeVars: 'banner_ara_course_safe_vars_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeChapterId, setActiveChapterId] = useState<string>(() =>
    readStorage<string>(STORAGE_KEYS.activeChapter, ALL_CHAPTERS[0].id)
  );
  const [completedChapters, setCompletedChapters] = useState<
    Record<string, boolean>
  >(() =>
    readStorage<Record<string, boolean>>(STORAGE_KEYS.completedChapters, {})
  );
  const [visitedChapters, setVisitedChapters] = useState<
    Record<string, boolean>
  >(() =>
    readStorage<Record<string, boolean>>(STORAGE_KEYS.visitedChapters, {
      [ALL_CHAPTERS[0].id]: true,
    })
  );
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>(
    () => readStorage<Record<string, boolean>>(STORAGE_KEYS.checkedSteps, {})
  );
  const [chapterNotes, setChapterNotes] = useState<Record<string, string>>(() =>
    readStorage<Record<string, string>>(STORAGE_KEYS.chapterNotes, {})
  );
  const [safeVars, setSafeVars] = useState<SafeCourseVariables>(() =>
    readStorage<SafeCourseVariables>(STORAGE_KEYS.safeVars, DEFAULT_SAFE_VARS)
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  const isOnline = useOnlineStatus();
  const { isInstalled } = usePWAInstall();
  const {
    offlineReady,
    needRefresh,
    swUnsupported,
    applyUpdate,
    checkForUpdates,
    dismissOfflineReady,
    dismissNeedRefresh,
  } = useServiceWorkerStatus();

  useEffect(() => {
    setVisitedChapters((prev) =>
      prev[activeChapterId] ? prev : { ...prev, [activeChapterId]: true }
    );
  }, [activeChapterId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.activeChapter,
        JSON.stringify(activeChapterId)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [activeChapterId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.completedChapters,
        JSON.stringify(completedChapters)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [completedChapters]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.visitedChapters,
        JSON.stringify(visitedChapters)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [visitedChapters]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.checkedSteps,
        JSON.stringify(checkedSteps)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedSteps]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.chapterNotes,
        JSON.stringify(chapterNotes)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [chapterNotes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.safeVars,
        JSON.stringify(safeVars)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [safeVars]);

  const activeChapter = useMemo(
    () =>
      ALL_CHAPTERS.find((c) => c.id === activeChapterId) ?? ALL_CHAPTERS[0],
    [activeChapterId]
  );

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ALL_CHAPTERS;
    return ALL_CHAPTERS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.goalSummary.toLowerCase().includes(q) ||
        c.commands.some((cmd) => cmd.command.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const completedCount = ALL_CHAPTERS.filter(
    (c) => completedChapters[c.id]
  ).length;
  const progressPercent = Math.round(
    (completedCount / ALL_CHAPTERS.length) * 100
  );

  const handleSelectChapter = (id: string) => {
    setActiveChapterId(id);
    setMobileMenuOpen(false);
    const el = document.getElementById('course-workspace');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleChapterComplete = (id: string) => {
    setCompletedChapters((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleChecklistItem = (chapterId: string, idx: number) => {
    const key = `${chapterId}-${idx}`;
    setCheckedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleChangeChapterNote = (chapterId: string, note: string) => {
    setChapterNotes((prev) => ({ ...prev, [chapterId]: note }));
  };

  const handleNavigateChapter = (direction: 'prev' | 'next') => {
    const idx = ALL_CHAPTERS.findIndex((c) => c.id === activeChapter.id);
    if (direction === 'prev' && idx > 0) {
      handleSelectChapter(ALL_CHAPTERS[idx - 1].id);
    } else if (direction === 'next' && idx < ALL_CHAPTERS.length - 1) {
      handleSelectChapter(ALL_CHAPTERS[idx + 1].id);
    }
  };

  const handleExportBackup = () => {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      activeChapterId,
      completedChapters,
      visitedChapters,
      checkedSteps,
      chapterNotes,
      safeVars,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `banner-ara-course-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText) as Record<string, unknown>;
      if (!parsed || typeof parsed !== 'object') return false;
      if (
        typeof parsed.activeChapterId === 'string' &&
        ALL_CHAPTERS.some((c) => c.id === parsed.activeChapterId)
      ) {
        setActiveChapterId(parsed.activeChapterId);
      }
      if (
        parsed.completedChapters &&
        typeof parsed.completedChapters === 'object'
      ) {
        setCompletedChapters(
          parsed.completedChapters as Record<string, boolean>
        );
      }
      if (
        parsed.visitedChapters &&
        typeof parsed.visitedChapters === 'object'
      ) {
        setVisitedChapters(parsed.visitedChapters as Record<string, boolean>);
      }
      if (parsed.checkedSteps && typeof parsed.checkedSteps === 'object') {
        setCheckedSteps(parsed.checkedSteps as Record<string, boolean>);
      }
      if (parsed.chapterNotes && typeof parsed.chapterNotes === 'object') {
        setChapterNotes(parsed.chapterNotes as Record<string, string>);
      }
      if (parsed.safeVars && typeof parsed.safeVars === 'object') {
        setSafeVars({
          ...DEFAULT_SAFE_VARS,
          ...(parsed.safeVars as Partial<SafeCourseVariables>),
        });
      }
      return true;
    } catch {
      return false;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col overflow-x-hidden">
      {/* Three-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3 md:gap-8">
          <a
            href="#overview"
            className="text-sm sm:text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap truncate max-w-[185px] sm:max-w-none"
          >
            آموزش آرا · BANNER ARA TRADING
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#overview"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              نمای کلی
            </a>
            <a
              href="#course-workspace"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              فصل‌های دوره
            </a>
            <a
              href="#termux-reference"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              مرجع Termux
            </a>
            <a
              href="#offline-pwa-guide"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              نصب و آفلاین
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectChapter(activeChapter.id)}
              className="px-3 sm:px-4 py-2 min-h-[40px] text-xs font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {completedCount === 0 ? 'شروع فصل اول' : 'ادامه یادگیری'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label="فهرست فصل‌ها"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1360px] w-full mx-auto px-3 sm:px-6 py-6 sm:py-8 space-y-8 sm:space-y-10">
        {/* Offline / Update / Cached Ready Status Strip (non-sticky for clean mobile viewport) */}
        <ConnectivityAndUpdateStrip
          isOnline={isOnline}
          offlineReady={offlineReady}
          needRefresh={needRefresh}
          onApplyUpdate={applyUpdate}
          onDismissOfflineReady={dismissOfflineReady}
          onDismissNeedRefresh={dismissNeedRefresh}
        />

        {/* Hero Overview */}
        <section
          id="overview"
          className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>دوره ۱۲ فصلی صفر تا صد</span>
                  <span aria-hidden="true">·</span>
                  <span>مختص گوشی اندرویدی و Termux</span>
                  <span aria-hidden="true">·</span>
                  <span>قابل نصب (PWA) و استفاده آفلاین</span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight headline-balance">
                  راه‌اندازی واقعی وب‌سایت BANNER ARA TRADING روی سرور ایرانی فقط با گوشی اندرویدی
                </h1>

                <p className="text-sm sm:text-base leading-8 text-slate-600 max-w-2xl">
                  بدون نیاز به کامپیوتر، لپ‌تاپ یا دانش قبلی برنامه‌نویسی. هر فصل شامل
                  توضیح ساده فارسی، شبیه‌ساز تعاملی صفحه گوشی و Termux، متن کامل گویندگی،
                  دستورهای آماده کپی، خروجی صحیح مورد انتظار و رفع خطاهای رایج است.
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <PWAInstallButton />
                  <a
                    href="#offline-pwa-guide"
                    className="inline-flex items-center px-3.5 py-2.5 min-h-[44px] text-xs font-semibold text-slate-700 hover:text-slate-900 underline underline-offset-4"
                  >
                    دانلود سورس ZIP و راهنمای انتشار رایگان GitHub Pages
                  </a>
                </div>
              </div>

              {/* Honest Transparency Callout */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-7 text-slate-700">
                <strong className="text-slate-900">صداقت و شفافیت آموزشی: </strong>
                امکان ضبط فیلم واقعی از صفحه گوشی فیزیکی و اجرای زنده روی سرور خارجی در این محیط وجود ندارد. به جای فیلم ساختگی، سناریوی کامل صحنه به صحنه، متن گویندگی هر درس، شبیه‌ساز نمایشی آفلاین Termux و کروم اندروید و دستورهای واقعی و ایمن برایتان آماده شده است.
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-100 border-t lg:border-t-0 lg:border-r border-slate-200">
              {!heroImageFailed ? (
                <img
                  src={resolveAssetUrl('/src/assets/images/hero_deployment_architecture_1796987836389.jpg')}
                  alt="معماری اتصال گوشی اندرویدی به سرور اوبونتو و پایگاه داده PostgreSQL"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImageFailed(true)}
                  className="w-full h-56 sm:h-64 lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-56 sm:h-64 lg:h-full p-8 flex flex-col items-center justify-center text-center gap-3 text-slate-600">
                  <Smartphone className="w-10 h-10 text-sky-700" />
                  <p className="text-sm font-bold text-slate-800">
                    مدیریت سرور اوبونتو و پایگاه داده PostgreSQL از گوشی اندرویدی
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* 4-Column Summary Strip Below Hero Split */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-slate-200 bg-slate-50/70 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-slate-200">
            <div className="p-4 sm:p-5">
              <div className="text-xs text-slate-500">تعداد کل فصل‌ها</div>
              <div className="text-base sm:text-xl font-bold text-slate-900 mt-1 tabular-nums">
                ۱۲ فصل جامع
              </div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="text-xs text-slate-500">پیشرفت دوره شما</div>
              <div className="text-base sm:text-xl font-bold text-sky-700 mt-1 tabular-nums">
                {completedCount} از ۱۲ ({progressPercent}٪)
              </div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="text-xs text-slate-500">حالت آفلاین و ذخیره</div>
              <div className="text-base sm:text-xl font-bold text-slate-900 mt-1">
                {isOnline ? 'آماده ذخیره روی گوشی' : 'فعال (آفلاین)'}
              </div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="text-xs text-slate-500">ایمنی داده‌ها</div>
              <div className="text-base sm:text-xl font-bold text-emerald-700 mt-1">
                بدون دستور حذف‌کننده
              </div>
            </div>
          </div>
        </section>

        {/* Safe Placeholder Customizer */}
        <SafeVarsPanel vars={safeVars} onChange={setSafeVars} />

        {/* Main Two-Column Course Workspace */}
        <section
          id="course-workspace"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Sidebar Chapter Index */}
          <aside
            className={`lg:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden lg:sticky lg:top-20 ${
              mobileMenuOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="p-4 border-b border-slate-200 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <BookOpen className="w-4 h-4 text-sky-700" />
                  <span>فهرست ۱۲ فصل آموزشی</span>
                </div>
                <span className="text-xs text-slate-500 tabular-nums">
                  {progressPercent}٪ تکمیل
                </span>
              </div>

              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-600 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجو در فصل‌ها یا دستورها (مثلاً SSL، PM2)..."
                  className="w-full pr-9 pl-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
              </div>
            </div>

            <nav
              aria-label="فصل‌های دوره"
              className="divide-y divide-slate-100 max-h-[68vh] overflow-y-auto"
            >
              {filteredChapters.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500">
                  فصلی با این عبارت پیدا نشد.
                </div>
              ) : (
                filteredChapters.map((chapter) => {
                  const isActive = chapter.id === activeChapter.id;
                  const isDone = Boolean(completedChapters[chapter.id]);
                  const hasNote = Boolean(chapterNotes[chapter.id]?.trim());
                  const isVisited = Boolean(visitedChapters[chapter.id]);
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => handleSelectChapter(chapter.id)}
                      className={`w-full px-4 py-3.5 min-h-[52px] text-right flex items-start gap-3 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-sky-50/80 text-sky-950'
                          : 'bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums ${
                          isDone
                            ? 'bg-emerald-600 text-white'
                            : isActive
                              ? 'bg-sky-700 text-white'
                              : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          chapter.number
                        )}
                      </span>

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="text-xs sm:text-sm font-bold leading-5">
                          {chapter.title}
                        </div>
                        <div className="text-[11px] text-slate-500 tabular-nums">
                          {chapter.estimatedMinutes} دقیقه · {chapter.levelLabel}
                          {isVisited ? ' · مشاهده‌شده' : ''}
                          {hasNote ? ' · دارای یادداشت' : ''}
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </nav>
          </aside>

          {/* Active Chapter Detail Workspace */}
          <div className="lg:col-span-8">
            <ChapterView
              chapter={activeChapter}
              totalChapters={ALL_CHAPTERS.length}
              safeVars={safeVars}
              checkedSteps={checkedSteps}
              onToggleChecklistItem={handleToggleChecklistItem}
              chapterNote={chapterNotes[activeChapter.id] ?? ''}
              onChangeChapterNote={handleChangeChapterNote}
              isChapterCompleted={Boolean(completedChapters[activeChapter.id])}
              onToggleChapterComplete={handleToggleChapterComplete}
              onNavigateChapter={handleNavigateChapter}
            />
          </div>
        </section>

        {/* Android Termux Quick Reference & Transparency */}
        <TermuxReferenceSection />

        {/* PWA Offline Capabilities, Android Install & Progress Backup */}
        <OfflineGuideSection
          isOnline={isOnline}
          isInstalled={isInstalled}
          swUnsupported={swUnsupported}
          onCheckUpdates={checkForUpdates}
          onExportBackup={handleExportBackup}
          onImportBackup={handleImportBackup}
        />
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>
            دوره آموزشی استقرار وب‌سایت BANNER ARA TRADING روی سرور مجازی ایرانی با گوشی اندرویدی
          </span>
          <span>
            نسخه آفلاین و قابل نصب PWA · ذخیره‌سازی پیشرفت و یادداشت‌ها روی حافظه گوشی
          </span>
        </div>
      </footer>
    </div>
  );
}
