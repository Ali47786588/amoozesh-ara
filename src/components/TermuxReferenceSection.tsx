import { Keyboard, Smartphone, ShieldCheck } from 'lucide-react';

export function TermuxReferenceSection() {
  const gestures = [
    {
      title: 'چسباندن (Paste) دستور کپی‌شده در Termux',
      detail:
        'روی فضای سیاه صفحه Termux انگشت خود را به مدت ۱ ثانیه نگه دارید و در منوی کوچک باز شده گزینه Paste را لمس کنید.',
    },
    {
      title: 'تایپ رمز عبور بدون نمایش ستاره (*)',
      detail:
        'هنگام پرسش password در لینوکس یا psql، هیچ نقطه‌ای نمایش داده نمی‌شود. این کاملاً طبیعی است؛ رمز را Paste کنید و Enter بزنید.',
    },
    {
      title: 'ذخیره و خروج در ویرایشگر nano با گوشی',
      detail:
        'برای ذخیره: دکمه CTRL بالای کیبورد Termux را لمس کنید ← حرف O ← دکمه Enter. برای خروج: دکمه CTRL ← حرف X.',
    },
    {
      title: 'متوقف کردن لاگ زنده یا دستور در حال اجرا',
      detail:
        'دکمه CTRL بالای کیبورد Termux را لمس کنید و حرف C را بزنید (یا دکمه کاهش صدا Volume Down + حرف C را هم‌زمان فشار دهید).',
    },
    {
      title: 'جلوگیری از قطع شدن اتصال هنگام نصب طولانی',
      detail:
        'نوار اعلان بالای گوشی را پایین بکشید و در اعلان Termux دکمه Acquire wakelock را لمس کنید تا گوشی در پس‌زمینه اتصال را نبندد.',
    },
    {
      title: 'منبع نصب امن و صحیح Termux',
      detail:
        'فقط از F-Droid نصب کنید. نسخه Google Play قدیمی است و دستور pkg update در آن خطا می‌دهد.',
    },
  ];

  return (
    <section
      id="termux-reference"
      className="bg-white border border-slate-200 rounded-xl p-6 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">
            مرجع سریع کار با Termux و گوشی اندرویدی
          </h2>
          <p className="text-sm text-slate-600">
            تمام لمس‌ها و میانبرهایی که بدون داشتن کیبورد فیزیکی و کامپیوتر نیاز دارید
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Keyboard className="w-4 h-4 text-sky-700" />
          <span>مختص گوشی اندرویدی</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {gestures.map((item) => (
          <div
            key={item.title}
            className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Smartphone className="w-4 h-4 text-sky-700 shrink-0" />
              <span>{item.title}</span>
            </div>
            <p className="text-xs sm:text-sm leading-6 text-slate-600">
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      <div
        id="transparency-safety"
        className="p-5 rounded-xl bg-slate-100 border border-slate-200 space-y-3"
      >
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
          <span>شفافیت کامل درباره نحوه ارائه این دوره آموزشی</span>
        </div>
        <p className="text-sm leading-7 text-slate-700">
          با صداقت کامل اعلام می‌کنیم: امکان ضبط ویدئوی واقعی از صفحه یک گوشی اندرویدی
          فیزیکی و اجرای زنده روی سرور خارجی در این ابزار وجود ندارد. به همین دلیل به جای
          فایل ویدئویی ساختگی، برای هر ۱۲ فصل این دوره: سناریوی کامل صحنه به صحنه،
          شبیه‌ساز تعاملی صفحه گوشی اندروید و Termux، متن کامل گویندگی، تصاویر معماری
          اختصاصی، دستورهای تفکیک‌شده بدون هیچ فرمان مخرب یا رمز افشاشده، خروجی‌های دقیق
          مورد انتظار و روش رفع خطاهای رایج تهیه شده است تا قدم‌به‌قدم در دنیای واقعی اجرا
          کنید.
        </p>
      </div>
    </section>
  );
}
