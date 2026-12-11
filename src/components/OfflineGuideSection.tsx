import { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileArchive,
  Globe,
  RefreshCw,
  Smartphone,
  Upload,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { resolveAssetUrl } from '../data/courseIndex';

interface OfflineGuideSectionProps {
  isOnline: boolean;
  isInstalled: boolean;
  swUnsupported: boolean;
  onCheckUpdates: () => Promise<void>;
  onExportBackup: () => void;
  onImportBackup: (jsonText: string) => boolean;
}

export function OfflineGuideSection({
  isOnline,
  isInstalled,
  swUnsupported,
  onCheckUpdates,
  onExportBackup,
  onImportBackup,
}: OfflineGuideSectionProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [backupMessage, setBackupMessage] = useState<string | null>(null);
  const [checkingUpdate, setCheckingUpdate] = useState(false);

  const sourceZipUrl = resolveAssetUrl('/downloads/amoozesh-ara-pwa-source.zip');

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const ok = onImportBackup(text);
      setBackupMessage(
        ok
          ? '✓ پیشرفت، فصل‌های تکمیل‌شده و یادداشت‌های شما با موفقیت بازیابی شدند.'
          : 'فایل انتخاب‌شده معتبر نیست. لطفاً فایل JSON خروجی‌گرفته‌شده از همین برنامه را انتخاب کنید.'
      );
    } catch {
      setBackupMessage('خطا در خواندن فایل پشتیبان.');
    }
    e.target.value = '';
  };

  const handleManualUpdateCheck = async () => {
    setCheckingUpdate(true);
    try {
      await onCheckUpdates();
      setBackupMessage(
        isOnline
          ? 'بررسی به‌روزرسانی انجام شد. اگر نسخه جدیدی منتشر شده باشد، پیام به‌روزرسانی نمایش داده می‌شود.'
          : 'در حال حاضر آفلاین هستید؛ به محض اتصال به اینترنت بررسی انجام می‌شود.'
      );
    } finally {
      setCheckingUpdate(false);
    }
  };

  return (
    <section
      id="offline-pwa-guide"
      className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">
            انتشار رایگان روی GitHub Pages، نصب «آموزش آرا» و حالت آفلاین
          </h2>
          <p className="text-sm text-slate-600">
            دانلود سورس کامل ZIP، انتشار بدون هزینه روی GitHub Pages و نصب دائمی
            در Chrome اندروید ۱۲
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
          <span>
            وضعیت شبکه:{' '}
            <strong
              className={isOnline ? 'text-emerald-700' : 'text-amber-700'}
            >
              {isOnline ? 'متصل به اینترنت' : 'آفلاین'}
            </strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            حالت اجرا:{' '}
            <strong className="text-slate-900">
              {isInstalled ? 'اپلیکیشن مستقل نصب‌شده' : 'مرورگر وب'}
            </strong>
          </span>
        </div>
      </div>

      {swUnsupported && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 leading-7">
          توجه: در این محیط یا حالت مرور خصوصی (Incognito)، Service Worker یا
          نصب PWA فعال نیست. پس از انتشار رایگان روی GitHub Pages و باز کردن لینک
          نهایی در Chrome عادی گوشی، دکمه نصب و حالت آفلاین فعال می‌شوند.
        </div>
      )}

      {/* Download Final Source ZIP Card */}
      <div className="p-5 rounded-xl bg-sky-50/70 border border-sky-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-slate-900">
            <FileArchive className="w-5 h-5 text-sky-700 shrink-0" />
            <span>دانلود بسته کامل سورس نهایی (آماده انتشار رایگان در GitHub Pages)</span>
          </div>
          <p className="text-xs sm:text-sm leading-6 text-slate-700">
            شامل کل کد ۱۲ فصل، تصاویر، آیکون‌های PWA، فایل تنظیم خودکار{' '}
            <code dir="ltr" className="text-sky-900 font-semibold">
              .github/workflows/deploy.yml
            </code>{' '}
            و راهنمای فارسی بدون هیچ رمز یا سرور پولی.
          </p>
        </div>

        <a
          href={sourceZipUrl}
          download="amoozesh-ara-pwa-source.zip"
          className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-xs sm:text-sm font-semibold rounded-xl bg-sky-700 text-white hover:bg-sky-800 transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>دانلود فایل ZIP سورس کامل</span>
        </a>
      </div>

      {/* Offline vs Online Transparency Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
            <WifiOff className="w-4 h-4 shrink-0" />
            <span>قابلیت‌هایی که ۱۰۰٪ بدون اینترنت (آفلاین) کار می‌کنند</span>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm leading-6 text-slate-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
              <span>
                باز شدن اپلیکیشن «آموزش آرا» از آیکون صفحه اصلی گوشی بدون اینترنت و
                بدون نیاز به Google AI Studio
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
              <span>
                مطالعه هر ۱۲ فصل، تماشای شبیه‌ساز نمایشی Termux و متن کامل گویندگی
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
              <span>
                مشاهده ۴ تصویر معماری کش‌شده، کپی دستورهای Termux و مشاهده خطاهای
                رایج
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
              <span>
                ذخیره دائمی فصل‌های تکمیل‌شده، چک‌لیست‌ها، تنظیمات و یادداشت‌های
                شخصی روی حافظه گوشی
              </span>
            </li>
          </ul>
        </div>

        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-sky-900">
            <Wifi className="w-4 h-4 text-sky-700 shrink-0" />
            <span>مواردی که ذاتاً به اینترنت یا ابزارهای بیرونی نیاز دارند</span>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm leading-6 text-slate-700">
            <li className="flex items-start gap-2">
              <span className="font-bold text-sky-700 mt-0.5">•</span>
              <span>
                شبیه‌ساز داخل این اپ کاملاً نمایشی است؛ برای اجرای واقعی دستورهای
                سرور باید وارد برنامه Termux و اینترنت شوید.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-sky-700 mt-0.5">•</span>
              <span>
                بار اول برای باز کردن لینک GitHub Pages، نصب آیکون و دریافت
                نسخه‌های جدید اینترنت لازم است.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-sky-700 mt-0.5">•</span>
              <span>
                دکمه «خواندن متن» به موتور گفتار فارسی نصب‌شده روی گوشی اندرویدی
                شما وابسته است.
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Step-by-step Free GitHub Pages Publishing + Android 12 Install */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="p-5 rounded-xl border border-slate-200 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Globe className="w-4 h-4 text-sky-700 shrink-0" />
            <span>مراحل انتشار رایگان روی GitHub Pages فقط با گوشی (بدون دست زدن به مخزن اصلی سایت)</span>
          </div>
          <ol className="space-y-2 text-xs sm:text-sm leading-6 text-slate-700 list-decimal pr-5">
            <li>
              روی دکمه <strong>«دانلود فایل ZIP سورس کامل»</strong> در بالا بزنید تا
              فایل در پوشه Downloads گوشی ذخیره شود.
            </li>
            <li>
              در Chrome گوشی وارد <strong>github.com</strong> شوید، علامت{' '}
              <strong>+</strong> بالا را بزنید و <strong>New repository</strong> را
              لمس کنید.
            </li>
            <li>
              یک نام جداگانه مثل <code dir="ltr">amoozesh-ara</code> بگذارید
              (مخزن سایت BANNER ARA TRADING را تغییر ندهید)، گزینه{' '}
              <strong>Public</strong> را انتخاب کرده و{' '}
              <strong>Create repository</strong> را بزنید.
            </li>
            <li>
              در Termux گوشی با دستور{' '}
              <code dir="ltr">unzip ~/storage/downloads/amoozesh-ara-pwa-source.zip</code>{' '}
              فایل‌ها را باز کرده و با{' '}
              <code dir="ltr">git push</code> به همین مخزن جدید بفرستید.
            </li>
            <li>
              در صفحه مخزن جدید روی <strong>Settings ← Pages</strong> بزنید و زیر{' '}
              <strong>Source</strong> گزینه <strong>GitHub Actions</strong> را
              انتخاب کنید؛ پس از اتمام ساخت در تب <strong>Actions</strong>، لینک
              دائمی رایگان شما آماده است.
            </li>
          </ol>
        </div>

        <div className="p-5 rounded-xl border border-slate-200 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Smartphone className="w-4 h-4 text-sky-700 shrink-0" />
            <span>نصب «آموزش آرا» در Android 12 Chrome و به‌روزرسانی بعدی</span>
          </div>
          <ol className="space-y-2 text-xs sm:text-sm leading-6 text-slate-700 list-decimal pr-5">
            <li>
              آدرس GitHub Pages ساخته‌شده را در مرورگر <strong>Chrome</strong>{' '}
              گوشی اندروید ۱۲ باز کنید.
            </li>
            <li>
              دکمه سه‌نقطه بالا (<strong>⋮</strong>) را لمس کرده و گزینه{' '}
              <strong>Install app</strong> (یا{' '}
              <strong>Add to Home screen ← Install</strong>) را تایید کنید.
            </li>
            <li>
              آیکون <strong>«آموزش آرا»</strong> روی صفحه اصلی گوشی قرار می‌گیرد و
              به صورت تمام‌صفحه (Standalone) و آفلاین اجرا می‌شود.
            </li>
            <li>
              برای به‌روزرسانی نسخه‌های بعدی، کافی است فایل‌های جدید را در مخزن
              GitHub خود جایگزین کنید تا GitHub Pages خودکار بیلد بگیرد؛ سپس با
              باز کردن اپ در حالت آنلاین، پیام به‌روزرسانی ظاهر می‌شود و با یک
              لمس بدون پاک شدن یادداشت‌ها آپدیت می‌شوید.
            </li>
          </ol>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleManualUpdateCheck}
              disabled={checkingUpdate}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${checkingUpdate ? 'animate-spin' : ''}`}
              />
              <span>بررسی نسخه جدید</span>
            </button>

            <button
              type="button"
              onClick={onExportBackup}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>دانلود فایل پیشرفت و یادداشت‌ها</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>بازیابی از فایل</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {backupMessage && (
            <p className="text-xs font-medium text-sky-900 bg-sky-50 border border-sky-200 rounded-lg p-2.5 leading-6">
              {backupMessage}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
