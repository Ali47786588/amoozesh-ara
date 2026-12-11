import { CourseChapter } from '../types/course';

export const chaptersPart1: CourseChapter[] = [
  {
    id: 'ch-01',
    number: 1,
    title: 'آشنایی با سرور مجازی، دامنه و پایگاه داده',
    subtitle: 'درک ساده اجزای واقعی سایت بدون اصطلاحات پیچیده',
    estimatedMinutes: 12,
    levelLabel: 'پایه و مفاهیم',
    goalSummary: 'بفهمید وقتی کاربر آدرس سایت BANNER ARA TRADING را در گوشی باز می‌کند، دقیقاً چه اتفاقی می‌افتد و چرا به VPS، Node.js و PostgreSQL نیاز داریم.',
    illustrationPath: '/src/assets/images/diagram_vps_domain_db_1796987838735.jpg',
    illustrationCaption: 'مسیر درخواست کاربر: مرورگر ← دامنه و SSL ← Nginx ← برنامه Node.js و React ← پایگاه داده PostgreSQL',
    plainLanguageIntro: [
      'وب‌سایت شما شبیه یک فروشگاه واقعی است: ظاهر فروشگاه که مشتری می‌بیند با React و Vite ساخته شده است. کارمند پاسخ‌گو و صندوق‌دار پشت پیشخوان، برنامه Node.js شماست. انبار دائمی و بایگانی سفارش‌ها، مشتری‌ها و محصولات نیز پایگاه داده PostgreSQL است.',
      'هاست‌های اشتراکی معمولی (مثل هاست‌های ارزان PHP یا cPanel ساده) برای سایت‌های ثابت مناسب‌اند، اما برنامه Node.js و PostgreSQL به یک «سرور مجازی یا VPS» با سیستم‌عامل اوبونتو (Ubuntu Linux) نیاز دارند تا کنترل کامل روی اجرا و پایگاه داده داشته باشید.',
      'دامنه (Domain) مثل «تابلو و آدرس پستی مغازه» است (مثلاً banneraratrading.ir) و آدرس IP سرور مثل «مختصات دقیق جغرافیایی» است. وقتی دامنه را به IP سرور وصل می‌کنید، کاربر با زدن نام سایت وارد سرور شما می‌شود.'
    ],
    androidTouchSteps: [
      'در گوشی اندرویدی خود مرورگر Chrome را باز کنید و مطمئن شوید به اینترنت پایدار (وای‌فای یا همراه اول/ایرانسل بدون قطعی) وصل هستید.',
      'یک برنامه مدیریت رمز عبور امن روی گوشی نصب کنید (مثل Bitwarden از Google Play یا F-Droid) تا تمام رمزهای سرور و پایگاه داده را فقط آنجا ذخیره کنید و هرگز داخل یادداشت‌های معمولی یا تلگرام نفرستید.',
      'این چهار بخش را در ذهن خود مشخص کنید: ۱) آدرس دامنه سایت، ۲) مخزن کد سایت در GitHub، ۳) پنل شرکت میزبانی ایرانی، ۴) برنامه Termux روی گوشی.'
    ],
    storyboardScenes: [
      {
        id: 'ch01-s1',
        sceneNumber: 1,
        title: 'نقشه کلی مغازه آنلاین شما',
        durationSec: 45,
        screenType: 'architecture',
        screenHeader: 'معماری کلی BANNER ARA TRADING',
        screenUrlOrTitle: 'https://banneraratrading.ir',
        screenLines: [
          '۱. مرورگر کاربر (گوشی یا کامپیوتر) ← درخواست صفحه',
          '۲. دامنه (DNS) ← ترجمه نام به آدرس IP سرور ایرانی',
          '۳. Nginx + گواهی SSL ← دروازه امن قفل‌دار (HTTPS)',
          '۴. Node.js + فایل‌های Vite Build ← پردازش و نمایش سایت',
          '۵. PostgreSQL ← ذخیره امن کاربران، محصولات و سفارش‌ها'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'لایه‌های معماری',
            instruction: 'در تصویر بالا ببینید که گوشی اندرویدی شما فقط برای مدیریت به سرور وصل می‌شود و خود سایت شبانه‌روز روی سرور روشن می‌ماند.'
          }
        ],
        narrationScript:
          'سلام! در این دوره یاد می‌گیریم بدون نیاز به کامپیوتر و فقط با همین گوشی اندرویدی، وب‌سایت BANNER ARA TRADING را روی یک سرور واقعی راه‌اندازی کنیم. نگران کلمات فنی نباشید: سرور مجازی یعنی یک کامپیوتر همیشه روشن در دیتاسنتر ایران. گوشی شما فقط حکم کلید و کنترل از راه دور را دارد؛ پس وقتی گوشی را خاموش کنید یا اینترنت گوشی قطع شود، سایت همچنان برای مشتری‌ها کار می‌کند.',
        visualDirectorNote: 'نمایش انیمیشن جریان درخواست از آیکون گوشی مشتری به دامنه، سپر Nginx و انبار PostgreSQL.'
      },
      {
        id: 'ch01-s2',
        sceneNumber: 2,
        title: 'چرا یک پوشه برای کد و یک انبار برای داده داریم؟',
        durationSec: 40,
        screenType: 'android-chrome',
        screenHeader: 'تفاوت کد برنامه و پایگاه داده',
        screenUrlOrTitle: 'مفهوم امن نگهداری اطلاعات',
        screenLines: [
          'کد سایت (React + Node.js) ← قابل به‌روزرسانی از GitHub',
          'فایل .env ← رمزهای اتصال محرمانه (فقط روی سرور)',
          'پایگاه داده PostgreSQL ← اطلاعات زنده مشتریان و سفارش‌ها',
          'قانون طلایی: تغییر کد هرگز نباید اطلاعات انبار را پاک کند!'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'تفکیک داده از کد',
            instruction: 'به خط چهارم توجه کنید: پایگاه داده همیشه جدا از پوشه کد نگهداری و پشتیبان‌گیری می‌شود.'
          }
        ],
        narrationScript:
          'یک نکته بسیار مهم برای شروع: کدهای سایت که با React، TypeScript و Node.js نوشته شده‌اند، همیشه در پوشه پروژه قرار می‌گیرند. اما اطلاعات ثبت‌نام کاربرها و سفارش‌های مشتریان داخل پایگاه داده PostgreSQL ذخیره می‌شوند. به همین دلیل در فصل‌های بعدی یاد می‌گیریم چطور بدون پاک شدن حتی یک سفارش، کد جدید را به سرور منتقل کنیم.',
        visualDirectorNote: 'جدا شدن بصری جعبه کد برنامه از استوانه قفل‌دار پایگاه داده با خط‌چین امنیتی.'
      }
    ],
    commands: [
      {
        id: 'ch01-cmd1',
        title: 'آزمایش آمادگی DNS در گوشی (اختیاری برای آشنایی)',
        plainExplanation: 'در فصل ۳ برنامه Termux را نصب می‌کنیم، اما این مثال نشان می‌دهد که مرورگر چطور نام یک دامنه را به آدرس عددی سرور (IP) تبدیل می‌کند.',
        command: 'ping -c 2 <YOUR_DOMAIN>',
        expectedOutput: 'PING example.ir (185.x.x.x) 56(84) bytes of data.\n64 bytes from 185.x.x.x: icmp_seq=1 ttl=54 time=28.4 ms',
        runsOn: 'android-termux'
      }
    ],
    troubleshooting: [
      {
        id: 'ch01-err1',
        errorTitle: 'سردرگمی بین هاست اشتراکی (cPanel) و سرور مجازی (VPS)',
        errorSnippet: 'خرید هاست لینوکس معمولی به جای VPS اوبونتو',
        cause: 'در هاست اشتراکی معمولی امکان نصب آزادانه PostgreSQL، PM2 و تنظیم Nginx اختصاصی وجود ندارد یا محدود است.',
        safeFix: 'حتماً پلن «سرور مجازی لینوکس (Linux VPS)» با سیستم‌عامل Ubuntu انتخاب کنید، نه هاست اشتراکی وب.'
      }
    ],
    completionChecklist: [
      'تفاوت سرور مجازی (VPS)، دامنه (Domain)، Node.js و پایگاه داده PostgreSQL را متوجه شدم.',
      'اپلیکیشن مدیریت رمز عبور (مثل Bitwarden) را روی گوشی اندرویدی آماده کردم.',
      'می‌دانم پس از راه‌اندازی، سایت حتی با خاموش بودن گوشی من ۲۴ ساعته فعال می‌ماند.'
    ]
  },
  {
    id: 'ch-02',
    number: 2,
    title: 'انتخاب و خرید سرور مناسب از شرکت ایرانی',
    subtitle: 'مشخصات استاندارد سخت‌افزاری، سیستم‌عامل اوبونتو و کار با پنل کاربری در کروم گوشی',
    estimatedMinutes: 15,
    levelLabel: 'خرید و آماده‌سازی',
    goalSummary: 'خرید صحیح سرور مجازی ایران با Ubuntu 24.04 یا 22.04 LTS و ثبت دامنه بدون اتلاف هزینه یا انتخاب سیستم‌عامل اشتباه.',
    plainLanguageIntro: [
      'برای اجرای هم‌زمان Vite/Node.js (هنگام بیلد گرفتن) و پایگاه داده PostgreSQL، حداقل به ۲ گیگابایت رم (2GB RAM)، ۱ تا ۲ هسته پردازنده (vCPU) و ۲۰ تا ۳۰ گیگابایت فضای NVMe/SSD نیاز دارید. رم ۱ گیگابایت هنگام اجرای دستور `npm run build` ممکن است کم بیاورد و متوقف شود.',
      'در زمان سفارش از شرکت میزبانی ایرانی، سیستم‌عامل را حتماً «Ubuntu 24.04 LTS» یا «Ubuntu 22.04 LTS» (نسخه ۶۴ بیتی) انتخاب کنید. از انتخاب سیستم‌عامل‌های قدیمی‌تر یا ویندوز سرور خودداری کنید.',
      'برای شرکت‌های ایرانی معمولاً دو حالت دارید: یا PostgreSQL را روی همین سرور مجازی کنار Node.js نصب می‌کنید (ارزان‌تر، سریع‌تر و کاملاً تحت کنترل شما)، یا دیتابیس مدیریت‌شده می‌گیرید. در این دوره روش نصب امن PostgreSQL روی همین سرور اوبونتو را انجام می‌دهیم تا هزینه اضافی نداشته باشید و کنترل کامل بکاپ دست خودتان باشد.'
    ],
    androidTouchSteps: [
      'در گوشی اندرویدی، مرورگر Chrome را باز کنید و وارد وب‌سایت شرکت میزبانی ایرانی مورد نظر خود شوید و حساب کاربری بسازید / وارد شوید.',
      'روی منوی «سرویس‌ها» یا «خرید سرور مجازی (VPS ایران)» ضربه بزنید.',
      'پلن با حداقل «2GB RAM» و هارد «NVMe یا SSD» را لمس کنید.',
      'در بخش انتخاب سیستم‌عامل (OS)، لیست کشویی را باز کرده و «Ubuntu 24.04» (یا اگر نبود «Ubuntu 22.04») را انتخاب کنید.',
      'پس از پرداخت و تحویل سرویس (معمولاً ۵ تا ۱۵ دقیقه بعد)، در گوشی وارد بخش «سرویس‌های من ← مشاهده جزئیات سرور» شوید.',
      'سه اطلاعات حیاتی را کپی و در برنامه رمز عبور خود ذخیره کنید: ۱) آدرس IP سرور (IPv4)، ۲) نام کاربری اولیه (معمولاً root)، ۳) رمز عبور اولیه سرور.'
    ],
    storyboardScenes: [
      {
        id: 'ch02-s1',
        sceneNumber: 1,
        title: 'انتخاب پلن درست در مرورگر گوشی',
        durationSec: 50,
        screenType: 'android-chrome',
        screenHeader: 'پنل خرید سرور مجازی ایرانی (Chrome موبایل)',
        screenUrlOrTitle: 'https://host-panel.example.ir/order/vps',
        screenLines: [
          'نوع سرویس: سرور مجازی ایران (Linux VPS)',
          'رم (RAM): حداقل 2 گیگابایت (پیشنهادی: 4GB)',
          'پردازنده: 2 Core vCPU',
          'دیسک: 25GB NVMe SSD',
          'سیستم‌عامل: Ubuntu 24.04 LTS (64-bit)'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'گزینه Ubuntu 24.04 LTS',
            instruction: 'روی منوی سیستم‌عامل بزنید و حتماً Ubuntu 24.04 یا 22.04 را انتخاب کنید.'
          },
          {
            stepNumber: 2,
            targetLabel: 'حداقل رم 2GB',
            instruction: 'پلن ۱ گیگابایتی انتخاب نکنید تا موقع ساخت پروژه React/Vite خطای کمبود حافظه نگیرید.'
          }
        ],
        narrationScript:
          'وارد مرورگر کروم گوشی می‌شویم و بخش خرید سرور مجازی ایران را باز می‌کنیم. مهم‌ترین نکته اینجا انتخاب درست منابع است: حداقل ۲ گیگابایت رم برای اینکه بیلد Vite و دیتابیس PostgreSQL هم‌زمان روان کار کنند، و سیستم‌عامل Ubuntu 24.04 LTS. بعد از تکمیل سفارش، شرکت میزبانی یک ایمیل یا تیکت حاوی آدرس IP و رمز عبور root برای شما می‌فرستد.',
        visualDirectorNote: 'نمای موبایل کروم با هایلایت سبز روی رم 2GB و سیستم‌عامل Ubuntu 24.04.'
      },
      {
        id: 'ch02-s2',
        sceneNumber: 2,
        title: 'پیدا کردن آدرس IP و رمز عبور در پنل سرویس',
        durationSec: 40,
        screenType: 'android-chrome',
        screenHeader: 'جزئیات سرور تحویل شده',
        screenUrlOrTitle: 'https://host-panel.example.ir/clientarea/server',
        screenLines: [
          'وضعیت سرور: روشن (Active)',
          'آدرس IPv4: <SERVER_IP> (مثلاً 185.x.x.x)',
          'نام کاربری: root',
          'پورت SSH: 22',
          'رمز عبور: [نمایش و کپی به حافظه رمز عبور]'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'آدرس IPv4',
            instruction: 'روی آدرس IP انگشت خود را نگه دارید و Copy را لمس کنید.'
          },
          {
            stepNumber: 2,
            targetLabel: 'دکمه نمایش رمز',
            instruction: 'رمز را کپی کرده و فوراً در Bitwarden گوشی ذخیره کنید.'
          }
        ],
        narrationScript:
          'وقتی وضعیت سرور به «فعال» یا «روشن» تغییر کرد، داخل صفحه جزئیات سرور در پنل، عدد چهاربخشی IPv4 را می‌بینید. این عدد مثل شماره تلفن سرور شماست. رمز root را هم کپی و در برنامه رمزنگار گوشی نگه دارید تا در فصل بعد فقط با یک لمس به سرور وصل شویم.',
        visualDirectorNote: 'نمایش کپی شدن آدرس IP و پورت 22 در موبایل کروم.'
      }
    ],
    commands: [
      {
        id: 'ch02-cmd1',
        title: 'بررسی مشخصات سخت‌افزار پس از اتصال (فصل ۳ و ۴)',
        plainExplanation: 'بعد از اینکه در فصل ۳ به سرور وصل شدید، با این دستور مطمئن می‌شوید شرکت میزبان دقیقاً همان رم و نسخه اوبونتو را تحویل داده است.',
        command: 'free -h && lsb_release -a',
        expectedOutput: '               total        used        free\nMem:           1.9Gi       210Mi       1.5Gi\nDescription:    Ubuntu 24.04.1 LTS',
        runsOn: 'vps-ssh'
      }
    ],
    troubleshooting: [
      {
        id: 'ch02-err1',
        errorTitle: 'تحویل سرور با سیستم‌عامل اشتباه یا CentOS',
        errorSnippet: 'در ایمیل تحویل به جای Ubuntu، نام CentOS یا AlmaLinux نوشته شده است',
        cause: 'هنگام سفارش گزینه پیش‌فرض سیستم‌عامل تغییر داده نشده است.',
        safeFix: 'قبل از انجام هر کاری، در پنل شرکت میزبان گزینه «نصب مجدد سیستم‌عامل (Reinstall OS)» را بزنید و Ubuntu 24.04 LTS را انتخاب کنید (روی سرور تازه و خالی کاملاً امن است).'
      },
      {
        id: 'ch02-err2',
        errorTitle: 'محدودیت پورت ۸۰ و ۴۴۳ یا نیاز به احراز هویت دامنه',
        errorSnippet: 'سرور خریداری شد اما اتصال وب باز نمی‌شود',
        cause: 'برخی دیتاسنترهای ایرانی برای باز شدن دسترسی اینترنت یا تایید مالکیت دامنه .ir درخواست ثبت شناسه ایرنیک یا احراز هویت پنل دارند.',
        safeFix: 'در بخش تیکت‌های پنل میزبانی بررسی کنید آیا احراز هویت کاربری یا تایید شماره موبایل کامل شده است.'
      }
    ],
    completionChecklist: [
      'سرور مجازی Ubuntu 24.04 (یا 22.04) با حداقل 2GB RAM خریداری و فعال شد.',
      'آدرس IP سرور و رمز اولیه root در برنامه مدیریت رمز گوشی ذخیره شدند.',
      'نام دامنه سایت را آماده دارم.'
    ]
  },
  {
    id: 'ch-03',
    number: 3,
    title: 'اتصال به سرور فقط با گوشی اندرویدی',
    subtitle: 'نصب صحیح Termux از F-Droid، آشنایی با کلیدهای اضافی صفحه کلید و اتصال امن SSH',
    estimatedMinutes: 18,
    levelLabel: 'اتصال موبایلی',
    goalSummary: 'نصب نسخه صحیح Termux روی گوشی اندرویدی و برقراری اولین ارتباط رمزنگاری‌شده SSH با سرور اوبونتو.',
    illustrationPath: '/src/assets/images/diagram_android_ssh_tunnel_1796987838734.jpg',
    illustrationCaption: 'ارتباط رمزنگاری‌شده SSH از ترمینال Termux گوشی اندرویدی مستقیماً به پورت ۲۲ سرور',
    plainLanguageIntro: [
      'مهم‌ترین هشدار برای کاربران اندروید: برنامه Termux را از Google Play نصب نکنید! نسخه Google Play سال‌هاست به‌روزرسانی نشده و دستورهای نصب بسته در آن با خطا روبه‌رو می‌شوند. همیشه نسخه رسمی Termux را از سایت یا اپلیکیشن F-Droid دریافت کنید.',
      'در Termux، چون صفحه‌کلید معمولی گوشی دکمه‌های `CTRL` و `ESC` ندارد، خود برنامه یک نوار دکمه‌های ویژه بالای کیبورد نمایش می‌دهد. یاد گرفتن دکمه‌های `CTRL` و `Paste` (با نگه داشتن انگشت روی صفحه سیاه) کلید راحتی کار با گوشی است.',
      'اتصال SSH مثل یک خط تلفن رمزگذاری‌شده مستقیم بین گوشی شما و سرور است. بعد از زدن رمز، هیچ حرفی در صفحه نمایش داده نمی‌شود (حتی ستاره `*`)؛ این رفتار امنیتی عادی لینوکس است! کافی است رمز را Paste کرده و Enter بزنید.'
    ],
    androidTouchSteps: [
      'در گوشی اندرویدی مرورگر Chrome را باز کنید، به نشانی f-droid.org بروید و برنامه F-Droid را دانلود و نصب کنید (یا مستقیم صفحه Termux در F-Droid را باز و APK رسمی را دانلود کنید).',
      'پس از نصب Termux، آیکون مشکی آن را لمس کنید تا صفحه خط فرمان باز شود.',
      'برای تایپ راحت‌تر، اگر نوار کلیدهای `ESC / - HOME UP END` را بالای کیبورد نمی‌بینید، از لبه چپ صفحه انگشت را به راست بکشید و روی Settings یا نگه داشتن کیبورد بررسی کنید (در نسخه‌های جدید به‌طور پیش‌فرض نمایش داده می‌شود).',
      'برای چسباندن (Paste) هر دستوری که از این دوره کپی می‌کنید: روی فضای خالی سیاه صفحه Termux انگشتتان را ۱ ثانیه نگه دارید و از منوی باز شده گزینه «Paste» را لمس کنید.',
      'هنگام اتصال SSH، وقتی عبارت `password:` ظاهر شد، رمز root ذخیره شده را در کلیپ‌بورد کپی کنید، روی صفحه سیاه Termux نگه دارید، Paste را بزنید و دکمه Enter صفحه‌کلید را لمس کنید (نترسید اگر نقطه‌ای روی صفحه دیده نشد!).'
    ],
    storyboardScenes: [
      {
        id: 'ch03-s1',
        sceneNumber: 1,
        title: 'نصب نسخه رسمی Termux از F-Droid',
        durationSec: 45,
        screenType: 'android-chrome',
        screenHeader: 'دانلود Termux رسمی در Chrome گوشی',
        screenUrlOrTitle: 'https://f-droid.org/packages/com.termux/',
        screenLines: [
          'برنامه: Termux (Terminal emulator with packages)',
          'نسخه صحیح: F-Droid (به‌روز و بدون خطای مخازن)',
          'هشدار: از نصب نسخه قدیمی Google Play خودداری کنید.',
          'پس از دانلود فایل .apk روی آن بزنید و Install را لمس کنید.'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'دکمه Download APK',
            instruction: 'صفحه را به پایین اسکرول کنید و آخرین نسخه دارای برچسب Suggested را دانلود و نصب کنید.'
          }
        ],
        narrationScript:
          'اولین ابزار واقعی ما روی گوشی اندرویدی، برنامه Termux است. یک نکته خیلی مهم که خیلی از مبتدی‌ها را دچار مشکل می‌کند: هرگز Termux را از گوگل‌پلی نصب نکنید چون مخازن آن قدیمی و خراب است. مرورگر کروم گوشی را باز کنید، وارد سایت f-droid.org شوید، عبارت Termux را جستجو کنید و فایل APK رسمی آن را نصب کنید.',
        visualDirectorNote: 'صفحه F-Droid در مرورگر کروم موبایل با فلش روی دکمه Download APK.'
      },
      {
        id: 'ch03-s2',
        sceneNumber: 2,
        title: 'آپدیت Termux و نصب ابزار SSH',
        durationSec: 45,
        screenType: 'termux',
        screenHeader: 'Termux — گوشی اندرویدی شما',
        screenUrlOrTitle: '~/ $',
        screenLines: [
          '~ $ pkg update && pkg upgrade -y',
          '~ $ pkg install openssh -y',
          'Reading package lists... Done',
          'Setting up openssh (9.x) ...',
          '~ $'
        ],
        highlightTermuxKey: 'CTRL',
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'صفحه مشکی Termux',
            instruction: 'دستور را از همین سایت کپی کنید، انگشت خود را روی صفحه Termux نگه دارید و Paste را بزنید، سپس Enter را لمس کنید.'
          },
          {
            stepNumber: 2,
            targetLabel: 'اگر سوال [Y/n] پرسید',
            instruction: 'هر جا مکث کرد و پرسید [default=N] یا [Y/n]، حرف N یا Enter را بزنید تا ادامه یابد.'
          }
        ],
        narrationScript:
          'حالا Termux را باز کنید. با دستور pkg update و pkg install openssh ابزار اتصال امن را روی گوشی نصب می‌کنیم. اگر وسط نصب از شما سوالی درباره جایگزینی فایل تنظیمات پرسید، کافی است دکمه Enter صفحه‌کلید را بزنید تا مقدار پیش‌فرض انتخاب شود و نصب بدون مشکل تمام شود.',
        visualDirectorNote: 'محیط واقعی Termux با نوار کلیدهای کمکی ESC، CTRL، ALT در پایین صفحه.'
      },
      {
        id: 'ch03-s3',
        sceneNumber: 3,
        title: 'اولین اتصال امن به سرور اوبونتو',
        durationSec: 50,
        screenType: 'termux',
        screenHeader: 'Termux — اتصال SSH',
        screenUrlOrTitle: 'ssh root@<SERVER_IP>',
        screenLines: [
          '~ $ ssh root@<SERVER_IP>',
          'Are you sure you want to continue connecting (yes/no)? yes',
          "root@<SERVER_IP>'s password:",
          'Welcome to Ubuntu 24.04.1 LTS',
          'root@ubuntu-vps:~#'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'تایید اثر انگشت سرور',
            instruction: 'دفعه اول عبارت کامل yes را تایپ کنید و Enter بزنید (نه فقط حرف y).'
          },
          {
            stepNumber: 2,
            targetLabel: 'اعلان جدید خط فرمان',
            instruction: 'وقتی خط آخر به root@...:~# تغییر کرد، یعنی الان داخل سرور واقعی اوبونتو هستید!'
          }
        ],
        narrationScript:
          'دستور ssh root به همراه آدرس IP سرور را وارد می‌کنیم. دفعه اول یک سوال امنیتی می‌پرسد که باید کلمه کامل yes را تایپ کنید و Enter بزنید. بعد رمز root را می‌خواهد. وقتی رمز را Paste می‌کنید هیچ علامتی روی صفحه دیده نمی‌شود که کاملاً طبیعی است؛ فقط Enter بزنید تا پیام خوش‌آمدگویی Ubuntu ظاهر شود.',
        visualDirectorNote: 'تغییر خط فرمان از ~ $ (گوشی) به root@ubuntu-vps:~# (داخل سرور).'
      }
    ],
    commands: [
      {
        id: 'ch03-cmd1',
        title: '۱. به‌روزرسانی Termux و نصب SSH روی گوشی',
        plainExplanation: 'این دستور را فقط یک‌بار داخل گوشی (وقتی هنوز به سرور وصل نشده‌اید) اجرا کنید تا ابزار اتصال SSH روی اندروید نصب شود.',
        command: 'pkg update -y && pkg upgrade -y && pkg install openssh -y',
        expectedOutput: 'Testing the available mirrors...\nSetting up openssh (9.x) ...\n~ $',
        runsOn: 'android-termux'
      },
      {
        id: 'ch03-cmd2',
        title: '۲. اتصال به سرور مجازی با IP',
        plainExplanation: 'به جای <SERVER_IP> آدرس عددی سرور خودتان را بگذارید (یا در کادر تنظیمات بالا وارد کنید تا خودکار جایگزین شود).',
        command: 'ssh root@<SERVER_IP>',
        expectedOutput: 'Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0 x86_64)\nroot@vps:~#',
        safetyNote: 'در صورت پرسش رمز عبور، رمز را Paste کنید و بدون انتظار نمایش ستاره Enter بزنید.',
        runsOn: 'android-termux'
      },
      {
        id: 'ch03-cmd3',
        title: '۳. (پیشنهادی برای امنیت بالا) ساخت کلید SSH روی گوشی',
        plainExplanation: 'با ساخت کلید SSH روی گوشی، پس از کپی کردن کلید عمومی روی سرور، دیگر نیازی به وارد کردن رمز طولانی ندارید و امنیت بسیار بالاتر می‌رود.',
        command: 'ssh-keygen -t ed25519 -C "android-termux"',
        expectedOutput: 'Your identification has been saved in /data/data/com.termux/files/home/.ssh/id_ed25519\nYour public key has been saved in /data/data/com.termux/files/home/.ssh/id_ed25519.pub',
        runsOn: 'android-termux'
      }
    ],
    troubleshooting: [
      {
        id: 'ch03-err1',
        errorTitle: 'خطای مخزن در Termux (403 Forbidden یا Repository is under maintenance)',
        errorSnippet: 'E: The repository is no longer signed / 404 Not Found',
        cause: 'برنامه Termux از Google Play نصب شده است یا آینه (Mirror) پیش‌فرض دسترس‌پذیر نیست.',
        safeFix: 'نسخه فعلی را پاک کنید و نسخه رسمی را از F-Droid نصب کنید. اگر نسخه F-Droid دارید و خطای آینه داد، دستور termux-change-repo را بزنید و گزینه اول را تایید کنید.',
        fixCommand: 'termux-change-repo'
      },
      {
        id: 'ch03-err2',
        errorTitle: 'خطای Connection timed out یا Connection refused',
        errorSnippet: 'ssh: connect to host <SERVER_IP> port 22: Connection timed out',
        cause: 'آدرس IP اشتباه وارد شده، سرور در پنل میزبان خاموش است، یا پورت SSH توسط میزبان تغییر داده شده است.',
        safeFix: 'در پنل شرکت میزبان چک کنید سرور Running باشد و پورت SSH در توضیحات سرویس ۲۲ باشد (اگر پورت دیگری است با ssh -p PORT root@IP وصل شوید).'
      },
      {
        id: 'ch03-err3',
        errorTitle: 'خطای Permission denied (publickey,password)',
        errorSnippet: 'Permission denied, please try again.',
        cause: 'رمز عبور اشتباه Paste شده یا در آخر آن یک فاصله (Space) اضافه وجود داشته است.',
        safeFix: 'رمز را دوباره از برنامه مدیریت رمز عبور کپی کنید (دقت کنید فاصله اضافی قبل یا بعدش نباشد) و دوباره Paste و Enter بزنید.'
      }
    ],
    completionChecklist: [
      'Termux رسمی را از F-Droid روی گوشی نصب کردم.',
      'با دستور ssh root@<SERVER_IP> به سرور وصل شدم و خط فرمان root@...:~# را دیدم.',
      'می‌دانم چطور با نگه داشتن انگشت روی صفحه متن را Paste کنم.'
    ]
  },
  {
    id: 'ch-04',
    number: 4,
    title: 'نصب و تنظیم امن Ubuntu، Node.js و PostgreSQL',
    subtitle: 'ایجاد کاربر غیررسمی sudo، فعال‌سازی فایروال UFW، و نصب استاندارد Node.js LTS و PostgreSQL',
    estimatedMinutes: 22,
    levelLabel: 'امن‌سازی و نصب',
    goalSummary: 'ساخت یک کاربر امن غیر از root، محافظت سرور با فایروال و نصب ابزارهای پایه اجرای برنامه.',
    plainLanguageIntro: [
      'کار کردن همیشگی با کاربر `root` خطرناک است چون `root` اجازه تغییر هر فایلی را بدون اخطار دارد. اولین کار حرفه‌ای این است که یک کاربر جدید به نام دلخواه (مثلاً `deploy`) بسازیم و به آن دسترسی مدیریتی کنترل‌شده (`sudo`) بدهیم.',
      'فایروال (UFW) مثل نگهبان ساختمان است که همه درهای ورودی غیرضروری سرور را می‌بندد و فقط سه در را باز می‌گذارد: پورت ۲۲ (برای SSH شما)، پورت ۸۰ (برای وب عادی و تمدید SSL) و پورت ۴۴۳ (برای وب امن HTTPS). مهم: همیشه اول پورت ۲۲ را مجاز کنید و بعد فایروال را روشن کنید تا دسترسی خودتان قفل نشود!',
      'در این فصل نسخه استاندارد و پایدار Node.js 20 LTS (برای اجرای بک‌اند و بیلد React/Vite) و پایگاه داده PostgreSQL را از مخازن رسمی نصب می‌کنیم.'
    ],
    androidTouchSteps: [
      'مطمئن شوید داخل سرور هستید (ابتدای خط آخر باید `root@...:~#` باشد، نه `~ $`). اگر ارتباط به خاطر خاموش شدن صفحه گوشی قطع شده بود، فقط دوباره دستور `ssh root@<SERVER_IP>` را در Termux بزنید.',
      'دستور اول (آپدیت سیستم‌عامل) ممکن است ۲ تا ۳ دقیقه طول بکشد. در این مدت صفحه گوشی را نبندید یا گزینه «Acquire wakelock» را در نوتیفیکیشن Termux لمس کنید تا گوشی اتصال شبکه را قطع نکند!',
      'وقتی دستور ساخت کاربر جدید (`adduser`) اجرا می‌شود، از شما رمز عبور جدید می‌خواهد. یک رمز بسیار قوی در برنامه Bitwarden بسازید، کپی کنید و در Termux بخش Paste را بزنید. سوالات بعدی مثل Full Name را فقط با زدن Enter رد کنید و در پایان `Y` و Enter بزنید.'
    ],
    storyboardScenes: [
      {
        id: 'ch04-s1',
        sceneNumber: 1,
        title: 'نگه داشتن اتصال در Termux هنگام نصب',
        durationSec: 40,
        screenType: 'termux',
        screenHeader: 'نوار اعلان اندروید + Termux',
        screenUrlOrTitle: 'Acquire wakelock',
        screenLines: [
          'نوتیفیکیشن Termux در بالای صفحه گوشی:',
          'Termux — 1 session (wake lock held)',
          '[ Exit ]   [ Acquire wakelock ]',
          'نکته: با زدن Acquire wakelock هنگام نصب طولانی قطع نمی‌شوید.'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'Acquire wakelock',
            instruction: 'نوار اعلان بالای گوشی را پایین بکشید و دکمه Acquire wakelock را بزنید تا اندروید اینترنت Termux را در پس‌زمینه نبندد.'
          }
        ],
        narrationScript:
          'یک ترفند بسیار کاربردی مخصوص گوشی اندرویدی: وقتی دستور آپدیت اوبونتو یا نصب Node.js در حال اجراست، نوار اعلان بالای گوشی را پایین بکشید و روی دکمه Acquire wakelock در اعلان Termux بزنید. این کار باعث می‌شود گوشی وسط کار اتصال اینترنت شما را متوقف نکند.',
        visualDirectorNote: 'نمایش نوار اعلان اندروید و هایلایت شدن دکمه Acquire wakelock.'
      },
      {
        id: 'ch04-s2',
        sceneNumber: 2,
        title: 'ایمن‌سازی کاربر و فایروال بدون قفل شدن دسترسی',
        durationSec: 50,
        screenType: 'termux',
        screenHeader: 'Termux — داخل سرور اوبونتو',
        screenUrlOrTitle: 'root@vps:~#',
        screenLines: [
          'root@vps:~# adduser <LINUX_USER>',
          'root@vps:~# usermod -aG sudo <LINUX_USER>',
          'root@vps:~# ufw allow OpenSSH',
          'root@vps:~# ufw allow 80/tcp && ufw allow 443/tcp',
          'root@vps:~# ufw enable',
          'Firewall is active and enabled on system startup'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'ترتیب دستور UFW',
            instruction: 'حتماً اول ufw allow OpenSSH را اجرا کنید و بعد ufw enable را بزنید.'
          }
        ],
        narrationScript:
          'حالا یک کاربر امن به نام deploy می‌سازیم و دسترسی sudo به آن می‌دهیم. سپس قبل از روشن کردن فایروال، حتماً پورت OpenSSH و پورت‌های ۸۰ و ۴۴۳ وب را مجاز می‌کنیم و در پایان فایروال را فعال می‌کنیم. با این ترتیب حتی یک لحظه هم ارتباط گوشی ما با سرور قطع نمی‌شود.',
        visualDirectorNote: 'اجرای پله‌به‌پله دستورهای فایروال و سبز شدن وضعیت active.'
      }
    ],
    commands: [
      {
        id: 'ch04-cmd1',
        title: '۱. به‌روزرسانی بسته‌های امنیتی اوبونتو',
        plainExplanation: 'تمام بسته‌های حیاتی سیستم‌عامل اوبونتو را به آخرین نسخه امن به‌روزرسانی می‌کند و ابزارهای پایه curl و ca-certificates را نصب می‌کند.',
        command: 'apt update && apt upgrade -y && apt install -y curl git ufw fail2ban gnupg2 ca-certificates',
        expectedOutput: 'Reading package lists... Done\nProcessing triggers for libc-bin...\nroot@vps:~#',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch04-cmd2',
        title: '۲. ساخت کاربر جدید امن (deploy) و افزودن به گروه sudo',
        plainExplanation: 'یک کاربر غیر از root می‌سازد. پس از ساختن رمز، بقیه سوال‌ها (نام کامل، شماره اتاق و...) را با زدن Enter خالی بگذارید و در پایان Y بزنید.',
        command: 'adduser <LINUX_USER> && usermod -aG sudo <LINUX_USER>',
        expectedOutput: 'New password:\nRetype new password:\npasswd: password updated successfully\nIs the information correct? [Y/n] y',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch04-cmd3',
        title: '۳. کپی مجوز SSH به کاربر جدید (اگر کلید SSH ساخته‌اید)',
        plainExplanation: 'اگر قبلاً برای root کلید SSH تنظیم شده بود، این دستور پوشه .ssh را برای کاربر جدید کپی می‌کند. اگر با رمز وارد شده‌اید، اجرایش اختیاری است.',
        command: 'rsync --archive --chown=<LINUX_USER>:<LINUX_USER> ~/.ssh /home/<LINUX_USER>',
        expectedOutput: 'root@vps:~#',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch04-cmd4',
        title: '۴. تنظیم فایروال UFW و فعال‌سازی Fail2ban',
        plainExplanation: 'پورت‌های ۲۲، ۸۰ و ۴۴۳ را باز می‌گذارد، بقیه پورت‌ها را می‌بندد، و سرویس ضدحمله Fail2ban را روشن می‌کند.',
        command: 'ufw allow OpenSSH && ufw allow 80/tcp && ufw allow 443/tcp && ufw --force enable && systemctl enable --now fail2ban && ufw status',
        expectedOutput: 'Status: active\nTo                         Action      From\n--                         ------      ----\nOpenSSH                    ALLOW       Anywhere\n80/tcp                     ALLOW       Anywhere\n443/tcp                    ALLOW       Anywhere',
        safetyNote: 'پورت OpenSSH قبل از enable باز شده تا دسترسی شما هرگز قطع نشود.',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch04-cmd5',
        title: '۵. نصب Node.js 20 LTS (روش رسمی NodeSource)',
        plainExplanation: 'نسخه پایدار و بلندمدت Node.js 20 به همراه npm را نصب می‌کند و نسخه را نمایش می‌دهد.',
        command: 'curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && apt install -y nodejs && node -v && npm -v',
        expectedOutput: 'v20.18.x\n10.8.x',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch04-cmd6',
        title: '۶. نصب پایگاه داده PostgreSQL و بررسی فعال بودن آن',
        plainExplanation: 'موتور پایگاه داده PostgreSQL را نصب و بررسی می‌کند که سرویس آن فعال (active) باشد.',
        command: 'apt install -y postgresql postgresql-contrib && systemctl enable --now postgresql && systemctl is-active postgresql',
        expectedOutput: 'active',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch04-cmd7',
        title: '۷. خروج از root و ورود با کاربر امن جدید',
        plainExplanation: 'از این فصل به بعد دیگر با root کار نمی‌کنیم! با این دستور از اتصال فعلی خارج شده و با کاربر جدید وصل شوید.',
        command: 'exit',
        expectedOutput: 'Connection to <SERVER_IP> closed.\n~ $',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch04-cmd8',
        title: '۸. ورود مجدد با کاربر امن (deploy)',
        plainExplanation: 'در Termux گوشی این دستور را بزنید تا با کاربر امن وارد سرور شوید.',
        command: 'ssh <LINUX_USER>@<SERVER_IP>',
        expectedOutput: '<LINUX_USER>@vps:~$',
        runsOn: 'android-termux'
      }
    ],
    troubleshooting: [
      {
        id: 'ch04-err1',
        errorTitle: 'عدم دانلود اسکریپت NodeSource در سرور ایران به خاطر تحریم یا DNS',
        errorSnippet: 'curl: (28) Failed to connect to deb.nodesource.com',
        cause: 'بعضی شبکه‌های دیتاسنتر ایرانی در ارتباط با سرورهای خارجی یا DNS مشکل موقت دارند.',
        safeFix: 'ابتدا DNS سرور را چک کنید یا در دستور زیر ببینید آیا خروجی برمی‌گردد؛ در صورت نیاز از پشتیبانی میزبان بخواهید DNS شکن/تحریم‌شکن موقت یا آینه سالم روی دیتاسنتر تنظیم کند.',
        fixCommand: 'curl -I https://deb.nodesource.com/setup_20.x'
      },
      {
        id: 'ch04-err2',
        errorTitle: 'خطای قفل بودن apt هنگام اجرای هم‌زمان',
        errorSnippet: 'Could not get lock /var/lib/dpkg/lock-frontend',
        cause: 'سیستم‌عامل اوبونتو بلافاصله بعد از بالا آمدن در حال انجام آپدیت خودکار پس‌زمینه است.',
        safeFix: '۲ دقیقه صبر کنید و دوباره دستور apt را اجرا نمایید؛ هرگز فایل قفل را به‌صورت دستی پاک نکنید.'
      }
    ],
    completionChecklist: [
      'کاربر امن (غیر از root) ساخته شد و با آن به سرور وصل شدم.',
      'فایروال UFW فعال است و پورت‌های 22، 80 و 443 باز هستند.',
      'دستور node -v نسخه v20.x و دستور systemctl is-active postgresql کلمه active را نشان می‌دهند.'
    ]
  },
  {
    id: 'ch-05',
    number: 5,
    title: 'ساخت پایگاه داده و کاربر امن مخصوص سایت',
    subtitle: 'ایجاد Role اختصاصی و Database مجزا برای BANNER ARA TRADING با حداقل سطح دسترسی امن',
    estimatedMinutes: 15,
    levelLabel: 'پایگاه داده',
    goalSummary: 'ساخت یک پایگاه داده تمیز PostgreSQL با نام کاربری و رمز مخصوص سایت و تست اتصال واقعی آن.',
    plainLanguageIntro: [
      'در PostgreSQL نباید کل برنامه به کاربر کلیدی `postgres` وصل شود! درست مثل این است که کلید گاوصندوق کل بانک را دست یک صندوق‌دار بدهید. به جای آن، یک کاربر اختصاصی مثلاً `banner_ara_user` می‌سازیم که فقط و فقط به پایگاه داده `banner_ara_db` دسترسی دارد.',
      'در این مرحله در خط فرمان Termux وارد محیط `psql` می‌شویم که علامت شروع آن به `postgres=#` تغییر می‌کند. دقت کنید انتهای هر دستور SQL در PostgreSQL باید علامت سمی‌کالن (`;`) وجود داشته باشد.',
      'رمز عبور پایگاه داده را بسیار قوی (ترکیبی از حروف بزرگ، کوچک و عدد، بدون کاراکترهای دردسرساز مثل `@` یا `/` در URL تا اتصال آسان‌تر باشد، مثلاً حروف و اعداد تصادفی ۳۲ کاراکتری) انتخاب و در Bitwarden گوشی ذخیره کنید.'
    ],
    androidTouchSteps: [
      'اطمینان حاصل کنید که با کاربر امن (`<LINUX_USER>@vps:~$`) در Termux به سرور وصل هستید.',
      'هنگام اجرای دستور `CREATE USER`، به جای `<DB_PASSWORD>` رمز قوی خودتان را داخل گیومه تکی (`\'...\`) قرار دهید (بدون فاصله اضافی).',
      'بعد از خروج با `\\q`، دستور تست اتصال نهایی (`psql -h 127.0.0.1 ...`) را حتماً بزنید تا ۱۰۰٪ مطمئن شوید اتصال کاربر جدید کار می‌کند.'
    ],
    storyboardScenes: [
      {
        id: 'ch05-s1',
        sceneNumber: 1,
        title: 'ورود به محیط مدیریتی PostgreSQL',
        durationSec: 40,
        screenType: 'termux',
        screenHeader: 'Termux — خط فرمان PostgreSQL',
        screenUrlOrTitle: 'sudo -u postgres psql',
        screenLines: [
          '<LINUX_USER>@vps:~$ sudo -u postgres psql',
          '[sudo] password for <LINUX_USER>: ',
          'psql (16.x (Ubuntu 16.x))',
          'Type "help" for help.',
          'postgres=# '
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'خط فرمان postgres=#',
            instruction: 'وقتی ابتدای خط به postgres=# تبدیل شد، یعنی داخل کنسول دیتابیس هستید و باید دستورهای SQL بدهید.'
          }
        ],
        narrationScript:
          'با کاربر جدید وارد سرور شدیم. حالا با دستور sudo -u postgres psql وارد پنل متنی پایگاه داده PostgreSQL می‌شویم. وقتی از شما رمز پرسید، همان رمز کاربر جدید لینوکس (deploy) را وارد کنید. بلافاصله علامت خط فرمان به postgres=# تغییر می‌کند.',
        visualDirectorNote: 'تغییر خط فرمان ترمینال به محیط آبی/سفید psql.'
      },
      {
        id: 'ch05-s2',
        sceneNumber: 2,
        title: 'ساخت کاربر، ساخت دیتابیس و دادن دسترسی استاندارد',
        durationSec: 50,
        screenType: 'termux',
        screenHeader: 'Termux — ساخت دیتابیس BANNER ARA',
        screenUrlOrTitle: 'postgres=#',
        screenLines: [
          "postgres=# CREATE USER <DB_USER> WITH PASSWORD '<DB_PASSWORD>';",
          'CREATE ROLE',
          'postgres=# CREATE DATABASE <DB_NAME> OWNER <DB_USER>;',
          'CREATE DATABASE',
          'postgres=# \\c <DB_NAME>',
          'You are now connected to database "<DB_NAME>" as user "postgres".',
          '<DB_NAME>=# GRANT ALL ON SCHEMA public TO <DB_USER>;',
          'GRANT',
          '<DB_NAME>=# \\q'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'سمی‌کالن انتهای خط (;)',
            instruction: 'هر دستور SQL در PostgreSQL حتماً با علامت ; تمام می‌شود.'
          },
          {
            stepNumber: 2,
            targetLabel: 'دستور \\q',
            instruction: 'با \\q به محیط لینوکس سرور برمی‌گردید.'
          }
        ],
        narrationScript:
          'اینجا چهار کار ساده ولی بسیار امن انجام می‌دهیم: اول کاربر اختصاصی سایت را می‌سازیم، دوم پایگاه داده را با مالکیت همان کاربر می‌سازیم، سوم با دستور backslash c وارد همان پایگاه داده می‌شویم تا دسترسی استفاده از schema public را بدهیم که در نسخه‌های جدید PostgreSQL ضروری است، و در آخر با backslash q خارج می‌شویم.',
        visualDirectorNote: 'نمایش خروجی CREATE ROLE و CREATE DATABASE و GRANT در صفحه Termux.'
      }
    ],
    commands: [
      {
        id: 'ch05-cmd1',
        title: '۱. ساخت رمز امن تصادفی (بدون کاراکترهای مشکل‌ساز URL)',
        plainExplanation: 'این دستور یک رمز تصادفی بسیار قوی ۲۴ کاراکتری (فقط حروف و عدد) می‌سازد که هم امنیت بالایی دارد و هم در آدرس DATABASE_URL دچار خطای کاراکتر خاص نمی‌شود. آن را فوراً کپی و در Bitwarden گوشی ذخیره کنید.',
        command: 'openssl rand -hex 16',
        expectedOutput: 'a9f3d18c7b204e65a11f90c2b487d3e1',
        safetyNote: 'این رمز فقط روی صفحه گوشی شما تولید می‌شود؛ هر بار دستور را بزنید یک رمز جدید می‌دهد.',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch05-cmd2',
        title: '۲. ورود به کنسول PostgreSQL',
        plainExplanation: 'وارد پوسته مدیریتی PostgreSQL می‌شود (رمز کاربر لینوکس را وارد کنید).',
        command: 'sudo -u postgres psql',
        expectedOutput: 'psql (16.x)\npostgres=#',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch05-cmd3',
        title: '۳. ساخت کاربر اختصاصی پایگاه داده (در محیط psql)',
        plainExplanation: 'به جای <DB_PASSWORD> رمزی که در مرحله ۱ ساختید را بین گیومه‌های تکی قرار دهید.',
        command: "CREATE USER <DB_USER> WITH PASSWORD '<DB_PASSWORD>';",
        expectedOutput: 'CREATE ROLE',
        runsOn: 'psql-prompt'
      },
      {
        id: 'ch05-cmd4',
        title: '۴. ساخت پایگاه داده با مالکیت کاربر سایت (در محیط psql)',
        plainExplanation: 'دیتابیس اصلی BANNER ARA TRADING را می‌سازد و مالکیتش را به کاربر اختصاصی می‌دهد.',
        command: 'CREATE DATABASE <DB_NAME> OWNER <DB_USER>;',
        expectedOutput: 'CREATE DATABASE',
        runsOn: 'psql-prompt'
      },
      {
        id: 'ch05-cmd5',
        title: '۵. اعطای دسترسی کامل schema public و خروج (در محیط psql)',
        plainExplanation: 'در PostgreSQL نسخه ۱۵ به بعد این سه خط باعث می‌شود ابزارهای migration هیچ خطای permission denied نگیرند.',
        command: '\\c <DB_NAME>\nGRANT ALL ON SCHEMA public TO <DB_USER>;\n\\q',
        expectedOutput: 'GRANT\n<LINUX_USER>@vps:~$',
        runsOn: 'psql-prompt'
      },
      {
        id: 'ch05-cmd6',
        title: '۶. تست واقعی اتصال کاربر جدید از لینوکس به دیتابیس',
        plainExplanation: 'تایید می‌کند که کاربر جدید با رمز عبور جدید می‌تواند از طریق شبکه داخلی (127.0.0.1) وارد دیتابیس شود.',
        command: 'psql -h 127.0.0.1 -U <DB_USER> -d <DB_NAME> -c "\\conninfo"',
        expectedOutput: 'Password for user <DB_USER>:\nYou are connected to database "<DB_NAME>" as user "<DB_USER>" on host "127.0.0.1" at port "5432".',
        runsOn: 'vps-ssh'
      }
    ],
    troubleshooting: [
      {
        id: 'ch05-err1',
        errorTitle: 'فراموش کردن سمی‌کالن (;) در انتهای دستور SQL',
        errorSnippet: 'postgres-# (خط به جای = به خط تیره تغییر می‌کند و دستور اجرا نمی‌شود)',
        cause: 'PostgreSQL منتظر پایان دستور SQL می‌ماند تا علامت ; را ببیند.',
        safeFix: 'فقط یک سمی‌کالن ; تایپ کنید و Enter بزنید، یا برای لغو کل دستور فعلی \\r بزنید.'
      },
      {
        id: 'ch05-err2',
        errorTitle: 'خطای password authentication failed هنگام تست اتصال',
        errorSnippet: 'psql: error: connection to server at "127.0.0.1", port 5432 failed: FATAL: password authentication failed',
        cause: 'رمز عبور در مرحله ساخت یا هنگام تایپ اشتباه وارد شده یا شامل کاراکتر غیرمنتظره بوده است.',
        safeFix: 'دوباره وارد sudo -u postgres psql شوید و رمز کاربر را بدون حذف دیتا تغییر دهید (دستور زیر).',
        fixCommand: "ALTER USER <DB_USER> WITH PASSWORD '<NEW_DB_PASSWORD>';"
      }
    ],
    completionChecklist: [
      'رمز تصادفی قوی با openssl ساختم و در برنامه رمزنگار گوشی ذخیره کردم.',
      'کاربر و دیتابیس اختصاصی در PostgreSQL ساخته شدند.',
      'دستور تست psql -h 127.0.0.1 پیام You are connected را بدون خطا نشان داد.'
    ]
  },
  {
    id: 'ch-06',
    number: 6,
    title: 'انتقال سورس سایت از GitHub به سرور',
    subtitle: 'دریافت کد پروژه با گوشی بدون نیاز به کامپیوتر، نصب وابستگی‌ها و ساخت نسخه نهایی Vite',
    estimatedMinutes: 20,
    levelLabel: 'انتقال کد و بیلد',
    goalSummary: 'ساخت پوشه پروژه، دانلود سورس BANNER ARA TRADING از GitHub روی سرور، نصب پکیج‌ها و تولید فایل‌های بهینه React/Vite.',
    plainLanguageIntro: [
      'اگر مخزن کد شما در GitHub عمومی (Public) باشد، خیلی راحت با آدرس آن روی سرور دانلود (`git clone`) می‌شود. اگر مخزن شما خصوصی (Private) باشد — که برای یک کسب‌وکار واقعی توصیه می‌شود — نیازی به کامپیوتر ندارید! در مرورگر کروم گوشی وارد GitHub می‌شوید و یک «توکن دسترسی فقط-خواندنی (Fine-grained Personal Access Token)» می‌سازید.',
      'پروژه را در مسیر استاندارد `/var/www/banner-ara` قرار می‌دهیم و مالکیت آن را به کاربر امن خود (`deploy`) می‌دهیم تا همه‌چیز مرتب و بدون نیاز به `sudo` اجرا شود.',
      'در پایان این فصل با دستور `npm ci` تمام کتابخانه‌ها دقیقاً مطابق `package-lock.json` نصب می‌شوند و با `npm run build` کدهای React و TypeScript به فایل‌های سریع HTML/JS تبدیل می‌شوند.'
    ],
    androidTouchSteps: [
      'اگر مخزن GitHub شما خصوصی (Private) است: در گوشی مرورگر Chrome را باز کنید و وارد github.com شوید.',
      'روی آیکون پروفایل بالا سمت راست بزنید ← گزینه «Settings» را لمس کنید ← صفحه را تا انتها پایین بکشید و «Developer settings» را بزنید.',
      'گزینه «Personal access tokens» ← «Fine-grained tokens» ← دکمه «Generate new token» را لمس کنید.',
      'یک نام دلخواه (مثلاً vps-read) بدهید، در بخش Repository access گزینه «Only select repositories» را بزنید و مخزن BANNER ARA TRADING را انتخاب کنید.',
      'در بخش Permissions ← Contents دسترسی را روی «Read-only» بگذارید، پایین صفحه «Generate token» را لمس کنید و توکن ساخته شده را کپی و در Bitwarden ذخیره کنید.',
      'وقتی در Termux دستور `git clone` از شما `Password for https://...` خواست، همین توکن را Paste و Enter بزنید (نه رمز عبور اصلی اکانت گیت‌هاب را!).'
    ],
    storyboardScenes: [
      {
        id: 'ch06-s1',
        sceneNumber: 1,
        title: 'ساخت پوشه پروژه و مالکیت امن',
        durationSec: 40,
        screenType: 'termux',
        screenHeader: 'Termux — آماده‌سازی مسیر /var/www',
        screenUrlOrTitle: '<LINUX_USER>@vps:~$',
        screenLines: [
          '<LINUX_USER>@vps:~$ sudo mkdir -p /var/www/banner-ara',
          '<LINUX_USER>@vps:~$ sudo chown -R $USER:$USER /var/www/banner-ara',
          '<LINUX_USER>@vps:~$ cd /var/www/banner-ara',
          '<LINUX_USER>@vps:/var/www/banner-ara$ git clone <REPO_URL> .'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'نقطه انتهای git clone',
            instruction: 'علامت نقطه (.) در آخر دستور باعث می‌شود کد مستقیم داخل همین پوشه دانلود شود و پوشه تودرتو نسازد.'
          }
        ],
        narrationScript:
          'یک پوشه استاندارد به نام banner-ara در مسیر /var/www می‌سازیم و مالکیت آن را به کاربر امن خودمان یعنی deploy می‌دهیم. سپس وارد پوشه می‌شویم و با دستور git clone کدها را از گیت‌هاب مستقیماً روی سرور دریافت می‌کنیم. توجه کنید که هیچ فایلی روی گوشی شما دانلود نمی‌شود و حجم اینترنت گوشی هم مصرف نمی‌شود!',
        visualDirectorNote: 'دانلود پرسرعت کد از گیت‌هاب روی دیتاسنتر سرور.'
      },
      {
        id: 'ch06-s2',
        sceneNumber: 2,
        title: 'نصب وابستگی‌ها و بیلد تولید (Production Build)',
        durationSec: 45,
        screenType: 'termux',
        screenHeader: 'Termux — نصب و بیلد React + Vite',
        screenUrlOrTitle: '/var/www/banner-ara',
        screenLines: [
          '<LINUX_USER>@vps:/var/www/banner-ara$ npm ci',
          'added 312 packages in 14s',
          '<LINUX_USER>@vps:/var/www/banner-ara$ npm run build',
          'vite v6.x building for production...',
          '✓ built in 6.42s'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'پیام ✓ built in',
            instruction: 'دیدن پوشه dist یعنی نسخه نهایی فرانت‌اند React و TypeScript شما با موفقیت ساخته شد.'
          }
        ],
        narrationScript:
          'حالا نوبت نصب پکیج‌ها و ساخت نسخه نهایی سایت است. دستور npm ci پکیج‌ها را دقیقاً طبق قفل نسخه نصب می‌کند و دستور npm run build کدهای React، TypeScript و Tailwind را به فایل‌های بسیار سبک در پوشه dist تبدیل می‌کند.',
        visualDirectorNote: 'اجرای نوار پیشرفت Vite و نمایش تیک سبز built in.'
      }
    ],
    commands: [
      {
        id: 'ch06-cmd1',
        title: '۱. ساخت پوشه استاندارد و دادن مالکیت به کاربر امن',
        plainExplanation: 'پوشه /var/www/banner-ara را می‌سازد و مالکیتش را به کاربر فعلی ($USER) می‌سپارد.',
        command: 'sudo mkdir -p /var/www/banner-ara && sudo chown -R $USER:$USER /var/www/banner-ara && cd /var/www/banner-ara',
        expectedOutput: '<LINUX_USER>@vps:/var/www/banner-ara$',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch06-cmd2',
        title: '۲. دریافت کد از GitHub به داخل پوشه پروژه',
        plainExplanation: 'پروژه را از مخزن GitHub شما کلون می‌کند. اگر مخزن خصوصی است، نام کاربری گیت‌هاب و توکن فقط-خواندنی (PAT) را وارد کنید.',
        command: 'git clone <REPO_URL> . && ls -la',
        expectedOutput: 'Cloning into \'.\'...\npackage.json  package-lock.json  src  tsconfig.json  vite.config.ts',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch06-cmd3',
        title: '۳. بررسی فایل package.json و اسکریپت‌های پروژه',
        plainExplanation: 'کمک می‌کند اسم دقیق اسکریپت‌های build، start و migration پروژه خودتان را ببینید.',
        command: 'cat package.json',
        expectedOutput: '"scripts": {\n  "dev": "...",\n  "build": "vite build",\n  "start": "node ..."\n}',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch06-cmd4',
        title: '۴. نصب وابستگی‌ها و ساخت نسخه نهایی فرانت‌اند (Vite)',
        plainExplanation: 'تمام کتابخانه‌ها را نصب می‌کند و پوشه dist را می‌سازد. در صورت نبود package-lock.json به جای npm ci از npm install استفاده کنید.',
        command: 'npm ci && npm run build',
        expectedOutput: 'added 300+ packages in 15s\n✓ 1420 modules transformed.\ndist/index.html   0.48 kB\n✓ built in 7.12s',
        runsOn: 'vps-ssh'
      }
    ],
    troubleshooting: [
      {
        id: 'ch06-err1',
        errorTitle: 'خطای كمبود رم هنگام اجرای vite build (JavaScript heap out of memory)',
        errorSnippet: 'FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory',
        cause: 'پروژه‌های Vite/TypeScript هنگام بیلد موقتاً حافظه رم بیشتری مصرف می‌کنند.',
        safeFix: 'یک فایل فضای کمکی (Swap ۲ گیگابایتی) روی دیسک سرور فعال کنید تا هیچ‌وقت کمبود رم رخ ندهد (کاملاً امن و استاندارد).',
        fixCommand: 'sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile'
      },
      {
        id: 'ch06-err2',
        errorTitle: 'خطای Support for password authentication was removed در GitHub',
        errorSnippet: 'remote: Support for password authentication was removed on August 13, 2021',
        cause: 'به جای Personal Access Token، رمز ورود حساب کاربری گیت‌هاب وارد شده است.',
        safeFix: 'از مسیر Settings ← Developer settings ← Fine-grained tokens در مرورگر گوشی یک توکن بخوانید و به جای رمز وارد کنید.'
      },
      {
        id: 'ch06-err3',
        errorTitle: 'خطای npm ci به خاطر نبودن package-lock.json',
        errorSnippet: 'npm ERR! The `npm ci` command can only install with an existing package-lock.json',
        cause: 'فایل package-lock.json در مخزن گیت‌هاب آپلود نشده است.',
        safeFix: 'به جای npm ci از دستور npm install استفاده کنید.',
        fixCommand: 'npm install && npm run build'
      }
    ],
    completionChecklist: [
      'کد سایت در مسیر /var/www/banner-ara دانلود شد.',
      'دستور npm ci (یا npm install) بدون خطا کامل شد.',
      'دستور npm run build اجرا شد و پوشه dist ساخته شد.'
    ]
  }
];
