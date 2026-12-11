import { useState } from 'react';
import {
  CheckCircle2,
  Download,
  RefreshCw,
  Smartphone,
  WifiOff,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  if (isInstalled) {
    return (
      <div className="inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 whitespace-nowrap">
        <CheckCircle2 className="w-4 h-4 shrink-0" />
        <span>نصب‌شده روی دستگاه (حالت مستقل)</span>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-2.5">
        {isInstallable ? (
          <button
            type="button"
            onClick={install}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold rounded-lg bg-sky-700 text-white hover:bg-sky-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>نصب برنامه روی گوشی</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowGuideModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold rounded-lg border border-sky-700 bg-sky-50 text-sky-900 hover:bg-sky-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Smartphone className="w-4 h-4 text-sky-700" />
            <span>
              {isIOS
                ? 'نصب روی آیفون / آیپد'
                : 'راهنمای نصب روی صفحه اصلی گوشی'}
            </span>
          </button>
        )}
      </div>

      {showGuideModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="راهنمای نصب برنامه روی گوشی"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base font-bold text-slate-900">
                {isIOS
                  ? 'نصب در Safari (آیفون و آیپد)'
                  : 'نصب دستی در Chrome گوشی اندرویدی'}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                aria-label="بستن"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2.5 text-sm leading-7 text-slate-700 list-decimal pr-5">
                <li>
                  دکمه <strong>Share (اشتراک‌گذاری)</strong> را در نوار پایین
                  Safari لمس کنید.
                </li>
                <li>
                  صفحه را پایین بکشید و گزینه{' '}
                  <strong>Add to Home Screen</strong> را بزنید.
                </li>
                <li>
                  در بالا روی <strong>Add</strong> ضربه بزنید تا آیکون اختصاصی روی
                  صفحه اصلی قرار بگیرد.
                </li>
              </ol>
            ) : (
              <ol className="space-y-2.5 text-sm leading-7 text-slate-700 list-decimal pr-5">
                <li>
                  اگر این صفحه را داخل برنامه دیگری (مثل تلگرام یا پیش‌نمایش
                  داخلی) باز کرده‌اید، لینک آن را در <strong>Chrome</strong> باز
                  کنید.
                </li>
                <li>
                  دکمه سه‌نقطه بالا سمت راست یا چپ Chrome (<strong>⋮</strong>) را
                  لمس کنید.
                </li>
                <li>
                  گزینه <strong>Install app (نصب برنامه)</strong> یا{' '}
                  <strong>Add to Home screen</strong> را بزنید و دکمه{' '}
                  <strong>Install</strong> را تایید کنید.
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="w-full py-2.5 min-h-[44px] rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
            >
              متوجه شدم
            </button>
          </div>
        </div>
      )}
    </>
  );
}

interface ConnectivityAndUpdateStripProps {
  isOnline: boolean;
  offlineReady: boolean;
  needRefresh: boolean;
  onApplyUpdate: () => void;
  onDismissOfflineReady: () => void;
  onDismissNeedRefresh: () => void;
}

export function ConnectivityAndUpdateStrip({
  isOnline,
  offlineReady,
  needRefresh,
  onApplyUpdate,
  onDismissOfflineReady,
  onDismissNeedRefresh,
}: ConnectivityAndUpdateStripProps) {
  if (isOnline && !offlineReady && !needRefresh) {
    return null;
  }

  return (
    <div className="space-y-2.5">
      {!isOnline && (
        <div
          role="status"
          className="px-4 py-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm"
        >
          <div className="flex items-center gap-2">
            <WifiOff className="w-4 h-4 text-amber-700 shrink-0" />
            <span>
              <strong>اتصال اینترنت قطع است (حالت آفلاین):</strong> مطالعه تمام
              ۱۲ فصل، شبیه‌ساز Termux، کپی دستورها و ثبت یادداشت‌های شما از حافظه
              گوشی فعال است.
            </span>
          </div>
        </div>
      )}

      {needRefresh && (
        <div
          role="status"
          className="px-4 py-3 rounded-xl bg-sky-50 border border-sky-300 text-sky-950 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm"
        >
          <div className="flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-sky-700 shrink-0" />
            <span>
              <strong>نسخه جدید دوره آماده است:</strong> برای دریافت آخرین
              اصلاحات بدون حذف پیشرفت و یادداشت‌هایتان، به‌روزرسانی را بزنید.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onApplyUpdate}
              className="px-3.5 py-2 min-h-[40px] rounded-lg bg-sky-700 text-white text-xs font-semibold hover:bg-sky-800 cursor-pointer whitespace-nowrap"
            >
              به‌روزرسانی و بارگذاری مجدد
            </button>
            <button
              type="button"
              onClick={onDismissNeedRefresh}
              className="p-2 rounded-lg text-slate-600 hover:bg-sky-100 cursor-pointer"
              aria-label="بستن اعلان به‌روزرسانی"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {offlineReady && !needRefresh && (
        <div
          role="status"
          className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>
              محتوای دوره، تصاویر و راهنماها برای استفاده آفلاین روی حافظه این
              دستگاه ذخیره شدند.
            </span>
          </div>
          <button
            type="button"
            onClick={onDismissOfflineReady}
            className="p-1.5 rounded-lg text-emerald-800 hover:bg-emerald-100 cursor-pointer"
            aria-label="بستن پیام آماده بودن آفلاین"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
