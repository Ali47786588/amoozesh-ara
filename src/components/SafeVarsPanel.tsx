import { useState } from 'react';
import { RotateCcw, ShieldAlert, SlidersHorizontal } from 'lucide-react';
import { DEFAULT_SAFE_VARS } from '../data/courseIndex';
import { SafeCourseVariables } from '../types/course';

interface SafeVarsPanelProps {
  vars: SafeCourseVariables;
  onChange: (next: SafeCourseVariables) => void;
}

export function SafeVarsPanel({ vars, onChange }: SafeVarsPanelProps) {
  const [expanded, setExpanded] = useState(false);

  const updateField = (key: keyof SafeCourseVariables, value: string) => {
    onChange({ ...vars, [key]: value });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="w-full px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-right hover:bg-slate-50 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal className="w-4 h-4 text-sky-700 shrink-0" />
          <div>
            <div className="text-sm font-bold text-slate-900">
              شخصی‌سازی خودکار نام دامنه و مشخصات غیرمحرمانه در دستورها
            </div>
            <div className="text-xs text-slate-500">
              دامنه فعلی: {vars.domain} · کاربر سرور: {vars.linuxUser} · پورت:{' '}
              {vars.appPort}
            </div>
          </div>
        </div>
        <span className="text-xs font-semibold text-sky-700 whitespace-nowrap">
          {expanded ? 'بستن تنظیمات' : 'ویرایش مشخصات غیرمحرمانه'}
        </span>
      </button>

      {expanded && (
        <div className="p-5 border-t border-slate-200 space-y-4 bg-slate-50/50">
          <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-900">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <p className="leading-6">
              <strong>هشدار امنیتی مهم:</strong> اینجا فقط نام دامنه، IP عمومی و
              نام کاربری غیرحساس را وارد کنید. هرگز هیچ رمز عبوری (مثل رمز سرور،
              رمز PostgreSQL یا توکن GitHub) را در هیچ صفحه وبی تایپ نکنید؛ رمزها
              را فقط مستقیم داخل گوشی و Termux وارد نمایید.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">
                آدرس IP سرور مجازی (IPv4)
              </span>
              <input
                dir="ltr"
                type="text"
                value={vars.serverIp}
                onChange={(e) => updateField('serverIp', e.target.value)}
                placeholder="185.x.x.x"
                className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">
                نام دامنه سایت
              </span>
              <input
                dir="ltr"
                type="text"
                value={vars.domain}
                onChange={(e) => updateField('domain', e.target.value)}
                placeholder="banneraratrading.ir"
                className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">
                نام کاربر امن لینوکس
              </span>
              <input
                dir="ltr"
                type="text"
                value={vars.linuxUser}
                onChange={(e) => updateField('linuxUser', e.target.value)}
                placeholder="deploy"
                className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">
                نام پایگاه داده PostgreSQL
              </span>
              <input
                dir="ltr"
                type="text"
                value={vars.dbName}
                onChange={(e) => updateField('dbName', e.target.value)}
                placeholder="banner_ara_db"
                className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">
                نام کاربر پایگاه داده
              </span>
              <input
                dir="ltr"
                type="text"
                value={vars.dbUser}
                onChange={(e) => updateField('dbUser', e.target.value)}
                placeholder="banner_ara_user"
                className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">
                آدرس مخزن GitHub (HTTPS)
              </span>
              <input
                dir="ltr"
                type="text"
                value={vars.repoUrl}
                onChange={(e) => updateField('repoUrl', e.target.value)}
                placeholder="https://github.com/org/repo.git"
                className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </label>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => onChange(DEFAULT_SAFE_VARS)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-300 bg-white rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>بازگشت به مقادیر پیش‌فرض</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
