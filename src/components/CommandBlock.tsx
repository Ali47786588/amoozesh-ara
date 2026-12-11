import { useState } from 'react';
import { AlertTriangle, Check, Copy, Terminal } from 'lucide-react';
import { SafeCourseVariables, TermuxCommandStep } from '../types/course';
import { interpolateSafeVars } from '../data/courseIndex';

interface CommandBlockProps {
  step: TermuxCommandStep;
  safeVars: SafeCourseVariables;
}

export function CommandBlock({ step, safeVars }: CommandBlockProps) {
  const [copied, setCopied] = useState(false);
  const [showOutput, setShowOutput] = useState(true);

  const resolvedCommand = interpolateSafeVars(step.command, safeVars);
  const resolvedOutput = interpolateSafeVars(step.expectedOutput, safeVars);
  const resolvedExplanation = interpolateSafeVars(
    step.plainExplanation,
    safeVars
  );
  const resolvedSafety = step.safetyNote
    ? interpolateSafeVars(step.safetyNote, safeVars)
    : undefined;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(resolvedCommand);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = resolvedCommand;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const contextLabel =
    step.runsOn === 'android-termux'
      ? 'محل اجرا: گوشی اندروید (قبل از اتصال یا در تب گوشی Termux)'
      : step.runsOn === 'psql-prompt'
        ? 'محل اجرا: داخل کنسول پایگاه داده (خط فرمان postgres=#)'
        : 'محل اجرا: داخل سرور اوبونتو (از طریق Termux SSH)';

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h4 className="text-base font-bold text-slate-900">{step.title}</h4>
          <p className="text-xs text-slate-500">{contextLabel}</p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            copied
              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
              : 'bg-sky-700 border-sky-700 text-white hover:bg-sky-800'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              <span>کپی شد</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>کپی دستور</span>
            </>
          )}
        </button>
      </div>

      <p className="text-sm leading-7 text-slate-700">{resolvedExplanation}</p>

      {/* Copyable LTR Termux Command */}
      <div className="rounded-lg bg-slate-900 text-slate-100 border border-slate-800 overflow-hidden">
        <div
          dir="ltr"
          className="px-3.5 py-2 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400"
        >
          <span className="inline-flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-sky-400" />
            <span>Termux Command</span>
          </span>
          <span>کپی و اجرا در Termux واقعی</span>
        </div>
        <pre
          dir="ltr"
          className="p-4 text-xs sm:text-sm font-mono text-sky-200 overflow-x-auto leading-6 whitespace-pre-wrap break-all sm:break-normal"
        >
          <code>{resolvedCommand}</code>
        </pre>
      </div>

      {resolvedSafety && (
        <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs sm:text-sm text-amber-900">
          <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-1" />
          <p className="leading-6 whitespace-pre-line">{resolvedSafety}</p>
        </div>
      )}

      {/* Expected Correct Output */}
      <div className="space-y-2">
        <button
          type="button"
          onClick={() => setShowOutput((v) => !v)}
          className="text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer py-1"
        >
          {showOutput
            ? '▾ پنهان کردن خروجی نمونه مورد انتظار'
            : '▸ نمایش خروجی نمونه مورد انتظار در Termux'}
        </button>

        {showOutput && (
          <div className="rounded-lg bg-slate-50 border border-slate-200 overflow-hidden">
            <div className="px-3.5 py-2 bg-slate-100 border-b border-slate-200 text-[11px] font-medium text-slate-600 flex flex-wrap items-center justify-between gap-2">
              <span>خروجی نمونه مورد انتظار (پیش‌نمایش آموزشی؛ اجرای واقعی در Termux):</span>
              <span className="text-emerald-700 font-semibold">✓ الگوی سالم</span>
            </div>
            <pre
              dir="ltr"
              className="p-3.5 text-xs font-mono text-slate-800 overflow-x-auto leading-6 whitespace-pre-wrap"
            >
              <code>{resolvedOutput}</code>
            </pre>
          </div>
        )}
      </div>
    </article>
  );
}
