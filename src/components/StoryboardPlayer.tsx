import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MonitorSmartphone,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SafeCourseVariables, StoryboardScene } from '../types/course';
import { interpolateSafeVars } from '../data/courseIndex';

interface StoryboardPlayerProps {
  chapterTitle: string;
  scenes: StoryboardScene[];
  safeVars: SafeCourseVariables;
}

export function StoryboardPlayer({
  chapterTitle,
  scenes,
  safeVars,
}: StoryboardPlayerProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const currentScene = scenes[sceneIndex] ?? scenes[0];

  const interpolatedLines = useMemo(
    () =>
      currentScene.screenLines.map((line) =>
        interpolateSafeVars(line, safeVars)
      ),
    [currentScene, safeVars]
  );

  const interpolatedUrl = useMemo(
    () => interpolateSafeVars(currentScene.screenUrlOrTitle, safeVars),
    [currentScene, safeVars]
  );

  const interpolatedNarration = useMemo(
    () => interpolateSafeVars(currentScene.narrationScript, safeVars),
    [currentScene, safeVars]
  );

  useEffect(() => {
    setSceneIndex(0);
    setElapsedSec(0);
    setIsPlaying(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [chapterTitle]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= currentScene.durationSec) {
          if (sceneIndex + 1 < scenes.length) {
            setSceneIndex((idx) => idx + 1);
            return 0;
          }
          setIsPlaying(false);
          return currentScene.durationSec;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, currentScene.durationSec, sceneIndex, scenes.length]);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const toggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(interpolatedNarration);
    utterance.lang = 'fa-IR';
    utterance.rate = 0.95;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const goToScene = (nextIdx: number) => {
    stopSpeech();
    setSceneIndex(nextIdx);
    setElapsedSec(0);
  };

  const handleReset = () => {
    stopSpeech();
    setIsPlaying(false);
    setSceneIndex(0);
    setElapsedSec(0);
  };

  const progressPercent = Math.min(
    100,
    Math.round((elapsedSec / Math.max(1, currentScene.durationSec)) * 100)
  );

  const termuxKeys = ['ESC', '/', '-', 'HOME', 'UP', 'END', 'CTRL', 'ALT'];

  return (
    <section
      aria-label="سناریوی تصویری و شبیه‌ساز صحنه‌های گوشی"
      className="bg-white border border-slate-200 rounded-xl overflow-hidden"
    >
      <div className="px-4 sm:px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            شبیه‌ساز نمایشی صحنه‌های گوشی و متن گویندگی
          </h3>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            صحنه {currentScene.sceneNumber} از {scenes.length} · مدت زمان تخمینی{' '}
            {currentScene.durationSec} ثانیه · صرفاً شبیه‌ساز نمایشی آفلاین (هیچ دستوری روی سرور واقعی اجرا نمی‌شود)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((v) => !v)}
            className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg bg-sky-700 text-white hover:bg-sky-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" />
                <span>توقف پخش</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>پخش خودکار سناریو</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={toggleSpeech}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="پخش صوتی متن فارسی در صورت پشتیبانی مرورگر"
          >
            {isSpeaking ? (
              <>
                <VolumeX className="w-4 h-4 text-sky-700" />
                <span>قطع صدا</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-slate-600" />
                <span>خواندن متن</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="بازگشت به ابتدای درس"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress timeline */}
      <div className="h-1.5 w-full bg-slate-100">
        <div
          className="h-full bg-sky-700 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Interactive Android Visual Stage */}
        <div className="lg:col-span-7 p-5 sm:p-6 bg-slate-100/70 border-b lg:border-b-0 lg:border-l border-slate-200 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
              <MonitorSmartphone className="w-4 h-4 text-sky-700" />
              <span>{currentScene.screenHeader}</span>
            </div>
            <span className="text-xs text-slate-500 tabular-nums">
              {elapsedSec}s / {currentScene.durationSec}s
            </span>
          </div>

          {/* Simulated Android Smartphone Viewport */}
          <div className="mx-auto w-full max-w-xl rounded-2xl border border-slate-300 bg-slate-900 text-slate-100 overflow-hidden shadow-sm">
            {/* Android Status Bar */}
            <div
              dir="ltr"
              className="px-4 py-2 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400"
            >
              <span>Android 4G · 100%</span>
              <span className="text-slate-300 truncate max-w-[65%]">
                {currentScene.screenType === 'termux'
                  ? 'Termux Session'
                  : currentScene.screenType === 'android-chrome'
                    ? 'Chrome Mobile'
                    : currentScene.screenType === 'android-files'
                      ? 'Android Storage'
                      : 'Architecture View'}
              </span>
            </div>

            {/* Browser URL / Terminal Subheader */}
            <div
              dir="ltr"
              className={`px-4 py-2.5 text-xs font-mono border-b ${
                currentScene.screenType === 'android-chrome'
                  ? 'bg-slate-800 border-slate-700 text-sky-300'
                  : 'bg-slate-900 border-slate-800 text-emerald-400'
              }`}
            >
              {interpolatedUrl}
            </div>

            {/* Screen Body */}
            <div
              dir={
                currentScene.screenType === 'termux' ||
                currentScene.screenType === 'android-files'
                  ? 'ltr'
                  : 'rtl'
              }
              className="p-4 sm:p-5 min-h-[210px] flex flex-col justify-center space-y-2.5 text-xs sm:text-sm"
            >
              {interpolatedLines.map((line, idx) => (
                <div
                  key={idx}
                  className={`leading-relaxed ${
                    currentScene.screenType === 'termux' ||
                    currentScene.screenType === 'android-files'
                      ? 'font-mono text-slate-100'
                      : 'text-slate-100'
                  } ${
                    line.startsWith('$') ||
                    line.startsWith('~ $') ||
                    line.startsWith('root@') ||
                    line.startsWith('<LINUX_USER>')
                      ? 'text-sky-300 font-medium'
                      : line.includes('✓') ||
                          line.includes('online') ||
                          line.includes('successful') ||
                          line.includes('active')
                        ? 'text-emerald-300'
                        : 'text-slate-200'
                  }`}
                >
                  {line}
                </div>
              ))}
            </div>

            {/* Termux Extra Keys Bar when screen is Termux */}
            {currentScene.screenType === 'termux' && (
              <div
                dir="ltr"
                className="px-2 py-2 bg-slate-950 border-t border-slate-800 grid grid-cols-8 gap-1"
              >
                {termuxKeys.map((keyLabel) => {
                  const isHighlighted =
                    currentScene.highlightTermuxKey === keyLabel;
                  return (
                    <div
                      key={keyLabel}
                      className={`py-1.5 text-center rounded text-[10px] font-mono font-semibold ${
                        isHighlighted
                          ? 'bg-sky-600 text-white ring-2 ring-sky-300'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {keyLabel}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <p className="text-xs text-slate-500">
            یادداشت تصویری کارگردان: {currentScene.visualDirectorNote}
          </p>
        </div>

        {/* Narration Script + Exact Touch Targets */}
        <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-medium text-sky-700">
                عنوان صحنه {currentScene.sceneNumber}
              </span>
              <h4 className="text-lg font-bold text-slate-900 mt-1">
                {currentScene.title}
              </h4>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-700">
                متن گویندگی کامل این صحنه:
              </div>
              <p className="text-sm leading-7 text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-4">
                {interpolatedNarration}
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-700">
                دقیقاً کجا را روی گوشی لمس کنید:
              </div>
              <ul className="space-y-2">
                {currentScene.touchHighlights.map((item) => (
                  <li
                    key={item.stepNumber}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                  >
                    <span className="w-5 h-5 rounded-full bg-sky-700 text-white text-[11px] font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      {item.stepNumber}
                    </span>
                    <div>
                      <span className="font-semibold text-slate-900">
                        {item.targetLabel}:{' '}
                      </span>
                      <span className="leading-6">
                        {interpolateSafeVars(item.instruction, safeVars)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Scene Stepper */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={sceneIndex === 0}
              onClick={() => goToScene(Math.max(0, sceneIndex - 1))}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              <ChevronRight className="w-4 h-4" />
              <span>صحنه قبلی</span>
            </button>

            <div className="flex items-center gap-1.5">
              {scenes.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => goToScene(idx)}
                  aria-label={`رفتن به صحنه ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === sceneIndex
                      ? 'w-6 bg-sky-700'
                      : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              disabled={sceneIndex >= scenes.length - 1}
              onClick={() =>
                goToScene(Math.min(scenes.length - 1, sceneIndex + 1))
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              <span>صحنه بعدی</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
