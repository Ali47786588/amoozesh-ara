import { CourseChapter } from '../types/course';

export const chaptersPart2: CourseChapter[] = [
  {
    id: 'ch-07',
    number: 7,
    title: 'تنظیم متغیرهای محیطی و اطلاعات اتصال پایگاه داده',
    subtitle: 'ساخت فایل محرمانه .env با ویرایشگر nano در گوشی و ایمن‌سازی دسترسی فایل',
    estimatedMinutes: 16,
    levelLabel: 'پیکربندی امن',
    goalSummary: 'قرار دادن رشته اتصال پایگاه داده (DATABASE_URL)، پورت و کلید رمزنگاری نشست‌ها در فایل .env بدون افشای رمزها در کد.',
    plainLanguageIntro: [
      'فایل `.env` مثل گاوصندوق تنظیمات سایت است. هیچ رمز عبوری نباید داخل فایل‌های برنامه یا GitHub نوشته شود؛ همه‌چیز فقط داخل `.env` روی سرور قرار می‌گیرد.',
      'برای ویرایش این فایل در گوشی از برنامه ساده `nano` در Termux استفاده می‌کنیم. مهم‌ترین دکمه‌های `nano` در گوشی فقط سه حرکت است: ذخیره با `CTRL + O`، تایید اسم فایل با `Enter`، و خروج با `CTRL + X`. در Termux کلید `CTRL` را از نوار بالای کیبورد لمس کنید!',
      'مهم است که در فایل `.env` نام متغیرها دقیقاً مطابق فایل `.env.example` پروژه خودتان باشد (معمولاً `DATABASE_URL`، `PORT`، `NODE_ENV` و `JWT_SECRET` یا `SESSION_SECRET`).'
    ],
    androidTouchSteps: [
      'در Termux ابتدا دستور `cat .env.example` را بزنید تا ببینید برنامه دقیقاً چه اسم متغیرهایی را لازم دارد.',
      'با دستور `nano .env` صفحه ویرایشگر را باز کنید.',
      'متن متغیرها را آماده و جایگزین کنید، انگشتتان را نگه دارید و Paste را بزنید.',
      'برای ذخیره در گوشی: ۱) روی دکمه `CTRL` در نوار بالای کیبورد Termux ضربه بزنید تا روشن شود، ۲) حرف `o` را روی کیبورد لمس کنید، ۳) دکمه `Enter` را بزنید.',
      'برای خروج از ویرایشگر: دوباره `CTRL` بالای کیبورد را بزنید و حرف `x` را لمس کنید.',
      'در انتها با دستور `chmod 600 .env` دسترسی خواندن فایل را فقط به کاربر امن خودتان محدود کنید.'
    ],
    storyboardScenes: [
      {
        id: 'ch07-s1',
        sceneNumber: 1,
        title: 'تولید کلید امنیتی و مشاهده الگوی .env.example',
        durationSec: 40,
        screenType: 'termux',
        screenHeader: 'Termux — بررسی نیازهای پروژه',
        screenUrlOrTitle: '/var/www/banner-ara',
        screenLines: [
          '<LINUX_USER>@vps:/var/www/banner-ara$ cat .env.example',
          'DATABASE_URL="postgresql://user:pass@localhost:5432/dbname"',
          'PORT=3000',
          'NODE_ENV=production',
          'JWT_SECRET=""',
          '<LINUX_USER>@vps:/var/www/banner-ara$ openssl rand -hex 32',
          '8f4c... (یک رشته ۶۴ کاراکتری بسیار امن)'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'خروجی openssl rand -hex 32',
            instruction: 'این رشته تصادفی ۶۴ کاراکتری را کپی کنید تا برای JWT_SECRET یا SESSION_SECRET استفاده شود.'
          }
        ],
        narrationScript:
          'قبل از ساختن فایل .env، اول با دستور cat .env.example نگاه می‌کنیم که کد سایت دقیقاً دنبال چه اسم متغیرهایی می‌گردد. بعد با دستور openssl rand یک کلید رمزنگاری تصادفی ۶۴ کاراکتری برای امنیت ورود کاربران می‌سازیم.',
        visualDirectorNote: 'نمایش محتوای .env.example و تولید کلید تصادفی در Termux.'
      },
      {
        id: 'ch07-s2',
        sceneNumber: 2,
        title: 'ذخیره فایل در ویرایشگر nano فقط با لمس دکمه‌های گوشی',
        durationSec: 50,
        screenType: 'termux',
        screenHeader: 'GNU nano — ویرایش .env در گوشی',
        screenUrlOrTitle: 'File: .env',
        screenLines: [
          'NODE_ENV=production',
          'PORT=<APP_PORT>',
          'DATABASE_URL="postgresql://<DB_USER>:<DB_PASSWORD>@127.0.0.1:5432/<DB_NAME>"',
          'JWT_SECRET="<GENERATED_HEX_64>"',
          '',
          '^G Help    ^O Write Out    ^X Exit'
        ],
        highlightTermuxKey: 'CTRL',
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'دکمه CTRL + O و سپس Enter',
            instruction: 'اول دکمه CTRL نوار بالای Termux را لمس کنید، بعد حرف O، سپس Enter تا ذخیره شود.'
          },
          {
            stepNumber: 2,
            targetLabel: 'دکمه CTRL + X',
            instruction: 'بعد از ذخیره، CTRL و سپس X را لمس کنید تا از ویرایشگر خارج شوید.'
          }
        ],
        narrationScript:
          'داخل ویرایشگر nano که باز شد، خطوط را وارد می‌کنیم. علامت ^ در پایین صفحه به معنی دکمه CTRL است. پس برای ذخیره اول دکمه CTRL بالای صفحه‌کلید Termux را لمس کنید، بعد حرف O را بزنید و Enter را لمس کنید. حالا با CTRL و X خارج می‌شویم و مجوز فایل را روی ۶۰۰ می‌گذاریم تا هیچ کاربر دیگری روی سرور نتواند رمزها را بخواند.',
        visualDirectorNote: 'هایلایت شدن دکمه CTRL در نوار کمکی Termux و راهنمای ^O و ^X.'
      }
    ],
    commands: [
      {
        id: 'ch07-cmd1',
        title: '۱. بررسی متغیرهای مورد نیاز سایت و ساخت کلید امن',
        plainExplanation: 'لیست متغیرهای نمونه پروژه را نشان می‌دهد و یک کلید ۶۴ کاراکتری تصادفی می‌سازد.',
        command: 'cd /var/www/banner-ara && ([ -f .env.example ] && cat .env.example || echo "No .env.example found") && openssl rand -hex 32',
        expectedOutput: 'DATABASE_URL=...\nPORT=3000\n9c7e21... (64-char hex secret)',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch07-cmd2',
        title: '۲. باز کردن فایل .env با ویرایشگر nano',
        plainExplanation: 'فایل .env را برای نوشتن باز می‌کند. دقت کنید در متن بالا به جای <DB_PASSWORD> رمز دیتابیس فصل ۵ را بگذارید.',
        command: 'nano .env',
        expectedOutput: '[ GNU nano 7.2   New Buffer ]\n(صفحه خالی ویرایشگر باز می‌شود)',
        safetyNote: 'متن زیر را با اطلاعات واقعی خودتان داخل فایل بنویسید:\nNODE_ENV=production\nPORT=3000\nDATABASE_URL="postgresql://<DB_USER>:<DB_PASSWORD>@127.0.0.1:5432/<DB_NAME>"\nJWT_SECRET="<GENERATED_SECRET>"',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch07-cmd3',
        title: '۳. محدود کردن دسترسی فایل .env و بررسی صحت ساختار (بدون چاپ رمزها)',
        plainExplanation: 'مجوز فایل را فقط به خودتان محدود می‌کند و فقط نام متغیرها (نه مقادیر رمز عبور!) را نشان می‌دهد.',
        command: 'chmod 600 .env && ls -l .env && cut -d= -f1 .env',
        expectedOutput: '-rw------- 1 <LINUX_USER> <LINUX_USER> 184 ... .env\nNODE_ENV\nPORT\nDATABASE_URL\nJWT_SECRET',
        runsOn: 'vps-ssh'
      }
    ],
    troubleshooting: [
      {
        id: 'ch07-err1',
        errorTitle: 'گیر افتادن در ویرایشگر nano و ندانستن راه خروج',
        errorSnippet: 'فایل باز است و دکمه برگشت گوشی خارج نمی‌شود',
        cause: 'دکمه Back گوشی از محیط nano خارج نمی‌شود و باید کلید ترکیبی CTRL+X را زد.',
        safeFix: 'دکمه CTRL را در نوار بالای کیبورد Termux لمس کنید، سپس حرف X را بزنید. اگر پرسید Save modified buffer? حرف Y و سپس Enter را بزنید.'
      },
      {
        id: 'ch07-err2',
        errorTitle: 'خطای اتصال به دیتابیس در Node.js به خاطر کلمه localhost به جای 127.0.0.1',
        errorSnippet: 'connect ECONNREFUSED ::1:5432',
        cause: 'در برخی نسخه‌های جدید Node.js، کلمه localhost به IPv6 (::1) اشاره می‌کند در حالی که PostgreSQL روی IPv4 گوش می‌دهد.',
        safeFix: 'در DATABASE_URL حتماً به جای localhost از عدد دقیق 127.0.0.1 استفاده کنید.'
      }
    ],
    completionChecklist: [
      'فایل .env با مقادیر واقعی (بدون قرار دادن در GitHub) روی سرور ساخته شد.',
      'در آدرس DATABASE_URL از 127.0.0.1 استفاده کردم.',
      'با دستور chmod 600 .env دسترسی فایل را به -rw------- محدود کردم.'
    ]
  },
  {
    id: 'ch-08',
    number: 8,
    title: 'اجرای migrationها بدون حذف یا تخریب اطلاعات',
    subtitle: 'ساخت امن جدول‌های کاربران، محصولات و سفارش‌ها در PostgreSQL بدون هیچ دستور پاک‌کننده',
    estimatedMinutes: 16,
    levelLabel: 'ساختار پایگاه داده',
    goalSummary: 'ساخت یا به‌روزرسانی امن جداول پایگاه داده BANNER ARA TRADING بدون خطر از دست رفتن اطلاعات زنده.',
    plainLanguageIntro: [
      'Migration یعنی ساخت یا اصلاح منظم جدول‌های پایگاه داده (مثل جدول کاربران `users` و سفارش‌ها `orders`) به صورت مرحله‌به‌مرحله.',
      'هشدار بسیار مهم و حیاتی: هرگز در محیط واقعی از دستورهای بازنشانی یا تخریب‌کننده مثل `prisma migrate reset`، `prisma db push --force-reset` یا `DROP TABLE` استفاده نکنید! این دستورها کل جدول‌ها و سفارش‌های مشتریان را برای همیشه پاک می‌کنند.',
      'بر اساس اینکه پروژه شما از Prisma، Drizzle یا فایل‌های SQL استفاده می‌کند، همیشه اول جدول‌های فعلی را بررسی می‌کنیم و سپس دستور امن مخصوص همان ابزار (`prisma migrate deploy` یا `drizzle-kit migrate` یا `npm run db:migrate`) را اجرا می‌کنیم.'
    ],
    androidTouchSteps: [
      'در Termux اول فایل `package.json` و پوشه پروژه را چک کنید تا ببینید پروژه شما با چه ابزاری کار می‌کند (Prisma، Drizzle یا SQL دستی).',
      'قبل از هر Migration روی دیتابیس، یک بررسی بی‌خطر از جدول‌های موجود و تعداد ردیف‌ها انجام دهید.',
      'فقط دستور امن مربوط به ابزار پروژه خودتان را اجرا کنید و مطمئن شوید نامی از کلمات `reset` یا `force` در آن نیست!'
    ],
    storyboardScenes: [
      {
        id: 'ch08-s1',
        sceneNumber: 1,
        title: 'تشخیص ابزار دیتابیس و بررسی امن جدول‌ها',
        durationSec: 45,
        screenType: 'termux',
        screenHeader: 'Termux — بررسی ابزار Migration پروژه',
        screenUrlOrTitle: '/var/www/banner-ara',
        screenLines: [
          '<LINUX_USER>@vps:/var/www/banner-ara$ grep -E "prisma|drizzle|pg" package.json',
          '    "drizzle-orm": "^0.x.x",',
          '    "pg": "^8.x.x"',
          '<LINUX_USER>@vps:/var/www/banner-ara$ psql -h 127.0.0.1 -U <DB_USER> -d <DB_NAME> -c "\\dt"',
          'Did not find any relations. (پایگاه داده فعلاً خالی و آماده است)'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'خروجی grep',
            instruction: 'با این خط می‌فهمید پروژه از Prisma استفاده می‌کند، یا Drizzle، یا مستقیماً از پکیج pg.'
          }
        ],
        narrationScript:
          'قبل از زدن هر دستوری، ابتدا بررسی می‌کنیم پروژه شما با چه ابزاری جدول‌ها را می‌سازد: Prisma یا Drizzle یا فایل‌های SQL. هم‌زمان با دستور امن backslash dt لیست جدول‌های فعلی دیتابیس را می‌بینیم تا کاملاً با چشم خودمان بر اوضاع مسلط باشیم.',
        visualDirectorNote: 'شناسایی پکیج دیتابیس و چک کردن وضعیت فعلی جدول‌ها در PostgreSQL.'
      },
      {
        id: 'ch08-s2',
        sceneNumber: 2,
        title: 'اجرای امن Migration بدون تخریب داده',
        durationSec: 45,
        screenType: 'termux',
        screenHeader: 'Termux — اجرای امن جداول',
        screenUrlOrTitle: '/var/www/banner-ara',
        screenLines: [
          '# حالت ۱ (اگر Prisma دارید):',
          '$ npx prisma migrate deploy',
          '# حالت ۲ (اگر Drizzle دارید):',
          '$ npx drizzle-kit migrate',
          '# بررسی نتیجه نهایی در دیتابیس:',
          '$ psql -h 127.0.0.1 -U <DB_USER> -d <DB_NAME> -c "\\dt"',
          ' public | users | table',
          ' public | orders | table'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'کلمه کلیدی deploy / migrate',
            instruction: 'در تولید همیشه فقط از migrate deploy یا migrate استفاده کنید؛ هرگز reset نزنید.'
          }
        ],
        narrationScript:
          'حالا بسته به ابزار پروژه، دستور استاندارد بدون تخریب را اجرا می‌کنیم: برای Prisma دستور npx prisma migrate deploy و برای Drizzle دستور npx drizzle-kit migrate. این دستورها تغییرات جدید را اضافه می‌کنند و به هیچ عنوان به داده‌های قبلی آسیب نمی‌زنند. در پایان با backslash dt می‌بینیم که جدول‌های کاربران و سفارش‌ها سالم ساخته شده‌اند.',
        visualDirectorNote: 'تایید ایجاد جدول‌های users و orders در PostgreSQL.'
      }
    ],
    commands: [
      {
        id: 'ch08-cmd1',
        title: '۱. تشخیص ابزار دیتابیس و اسکریپت‌های Migration در پروژه',
        plainExplanation: 'به شما نشان می‌دهد پروژه از Prisma، Drizzle یا کوئری‌های مستقیم pg استفاده می‌کند.',
        command: 'grep -E "prisma|drizzle|pg|migrate" package.json',
        expectedOutput: '    "pg": "^8.11.x",\n    "db:migrate": "..."',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch08-cmd2',
        title: '۲-الف. اگر پروژه شما Prisma دارد (اجرای کاملاً امن)',
        plainExplanation: 'کلاینت Prisma را می‌سازد و تمام Migrationها را بدون پاک کردن هیچ داده‌ای اعمال می‌کند.',
        command: 'npx prisma generate && npx prisma migrate deploy',
        expectedOutput: '✔ Generated Prisma Client\nAll migrations have been successfully applied.',
        safetyNote: 'هرگز از prisma migrate reset در سرور واقعی استفاده نکنید.',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch08-cmd3',
        title: '۲-ب. اگر پروژه شما Drizzle یا اسکریپت اختصاصی دارد',
        plainExplanation: 'اگر در مرحله ۱ دیدید از Drizzle استفاده می‌کنید، این دستور را بزنید (یا اسکریپت db:migrate موجود در package.json را اجرا کنید).',
        command: 'npx drizzle-kit migrate',
        expectedOutput: '[✓] migrations applied successfully!',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch08-cmd4',
        title: '۳. بررسی تایید ساخت جدول‌ها در PostgreSQL',
        plainExplanation: 'لیست جدول‌های ساخته شده را به صورت فقط-خواندنی نمایش می‌دهد.',
        command: 'psql -h 127.0.0.1 -U <DB_USER> -d <DB_NAME> -c "\\dt"',
        expectedOutput: '          List of relations\n Schema |   Name   | Type  |   Owner\n--------+----------+-------+-----------\n public | users    | table | <DB_USER>\n public | orders   | table | <DB_USER>',
        runsOn: 'vps-ssh'
      }
    ],
    troubleshooting: [
      {
        id: 'ch08-err1',
        errorTitle: 'خطای P3005 در Prisma (پایگاه داده خالی نیست و بدون تاریخچه migration است)',
        errorSnippet: 'Error: P3005 The database schema is not empty.',
        cause: 'قبلاً جدول‌ها به صورت دستی یا با db push ساخته شده‌اند و جدول _prisma_migrations وجود ندارد.',
        safeFix: 'به جای reset کردن دیتابیس، ابتدا یک بکاپ بگیرید (فصل ۱۲) و سپس با راهنمای Prisma baseline دستور prisma migrate resolve --applied را فقط روی migration اولیه بزنید.'
      },
      {
        id: 'ch08-err2',
        errorTitle: 'خطای Environment variable not found: DATABASE_URL',
        errorSnippet: 'Error: Environment variable not found: DATABASE_URL',
        cause: 'دستور از پوشه‌ای غیر از ریشه پروژه اجرا شده یا فایل .env درست ذخیره نشده است.',
        safeFix: 'مطمئن شوید داخل مسیر /var/www/banner-ara هستید و دستور ls -a وجود فایل .env را نشان می‌دهد.'
      }
    ],
    completionChecklist: [
      'ابزار Migration پروژه را در package.json شناسایی کردم.',
      'بدون استفاده از هیچ دستور reset یا حذف‌کننده، جداول را در PostgreSQL ایجاد کردم.',
      'با دستور \\dt جدول‌های اصلی سایت را در خروجی دیدم.'
    ]
  },
  {
    id: 'ch-09',
    number: 9,
    title: 'اجرای دائمی سایت با PM2 یا روش مناسب',
    subtitle: 'مدیریت ۲۴ ساعته برنامه Node.js، راه‌اندازی خودکار پس از ریستارت سرور و بررسی لاگ‌ها',
    estimatedMinutes: 15,
    levelLabel: 'اجرای دائمی',
    goalSummary: 'تنظیم PM2 به طوری که برنامه BANNER ARA TRADING با بستن Termux یا خاموش شدن گوشی متوقف نشود و بعد از ریبوت سرور خودکار بالا بیاید.',
    plainLanguageIntro: [
      'اگر برنامه را فقط با `npm start` اجرا کنید، به محض اینکه از Termux خارج شوید یا گوشی را قفل کنید، سرور سایت متوقف می‌شود! ابزار **PM2** یک مدیر فرآیند حرفه‌ای است که برنامه را در پس‌زمینه سرور زنده نگه می‌دارد و اگر خطایی رخ دهد بلافاصله آن را ریستارت می‌کند.',
      'علاوه بر روشن نگه داشتن سایت، دستور `pm2 startup` یک سرویس سیستمی در اوبونتو می‌سازد تا اگر خود سرور دیتاسنتر به خاطر قطعی برق یا به‌روزرسانی ریستارت شد، وب‌سایت شما به صورت خودکار دوباره روشن شود.',
      'برای پروژه‌های TypeScript یا Express/Node.js، در فایل `package.json` بخش `"start"` را چک می‌کنیم (مثلاً `node dist/server.js` یا `npx tsx server.ts`) و آن را زیر نظر PM2 اجرا می‌کنیم.'
    ],
    androidTouchSteps: [
      'در Termux مطمئن شوید داخل پوشه `/var/www/banner-ara` هستید.',
      'پس از اجرای `pm2 startup`، خود PM2 یک خط دستور طولانی که با `sudo env PATH=...` شروع می‌شود را در صفحه چاپ می‌کند.',
      'دقت کنید! در گوشی اندرویدی روی صفحه Termux انگشت خود را نگه دارید، کل آن یک خط طولانی را انتخاب (Select) و Copy کنید، سپس پایین صفحه Paste و Enter بزنید و رمز کاربر لینوکس را وارد کنید.',
      'در پایان با دستور `curl -I http://127.0.0.1:3000` چک کنید سایت از داخل سرور پاسخ `200 OK` می‌دهد.'
    ],
    storyboardScenes: [
      {
        id: 'ch09-s1',
        sceneNumber: 1,
        title: 'نصب PM2 و اجرای برنامه در پس‌زمینه',
        durationSec: 45,
        screenType: 'termux',
        screenHeader: 'Termux — اجرای سرویس با PM2',
        screenUrlOrTitle: '/var/www/banner-ara',
        screenLines: [
          '$ sudo npm install -g pm2',
          '$ pm2 start npm --name "banner-ara" -- start',
          '┌────┬──────────────┬─────────┬────────┬───────────┐',
          '│ id │ name         │ mode    │ status │ restart   │',
          '├────┼──────────────┼─────────┼────────┼───────────┤',
          '│ 0  │ banner-ara   │ fork    │ online │ 0         │',
          '└────┴──────────────┴─────────┴────────┴───────────┘'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'ستون status: online',
            instruction: 'وضعیت باید سبز رنگ و روی کلمه online باشد و تعداد restart عدد 0 یا ثابت بماند.'
          }
        ],
        narrationScript:
          'حالا ابزار PM2 را روی سرور نصب می‌کنیم و سایت را با نام banner-ara استارت می‌زنیم. در جدول خروجی، اگر وضعیت online بود و عدد ستون restart بالا نرفت، یعنی برنامه بدون خطا روی سرور روشن شده است.',
        visualDirectorNote: 'جدول زیبای وضعیت PM2 در صفحه Termux گوشی.'
      },
      {
        id: 'ch09-s2',
        sceneNumber: 2,
        title: 'تنظیم بالا آمدن خودکار بعد از ریستارت سرور',
        durationSec: 45,
        screenType: 'termux',
        screenHeader: 'Termux — فعال‌سازی pm2 startup',
        screenUrlOrTitle: 'pm2 startup + pm2 save',
        screenLines: [
          '$ pm2 startup',
          '[PM2] To setup the Startup Script, copy/paste the following command:',
          'sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u <LINUX_USER> --hp /home/<LINUX_USER>',
          '$ (کپی و اجرای دقیق همین خط تولید شده)',
          '$ pm2 save',
          '[PM2] Successfully saved in /home/<LINUX_USER>/.pm2/dump.pm2'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'خط sudo env PATH=...',
            instruction: 'خطی که PM2 چاپ می‌کند را کپی و در خط فرمان اجرا کنید و بعد pm2 save را بزنید.'
          }
        ],
        narrationScript:
          'دو دستور نهایی این فصل بسیار مهم‌اند: اول pm2 startup را می‌زنیم. برنامه یک خط دستور که با sudo env شروع می‌شود به شما می‌دهد. آن را در Termux کپی و اجرا کنید. سپس دستور pm2 save را بزنید تا لیست برنامه‌های روشن برای همیشه ذخیره شود.',
        visualDirectorNote: 'هایلایت شدن دستور چاپ‌شده توسط PM2 برای کپی و اجرای مجدد در موبایل.'
      }
    ],
    commands: [
      {
        id: 'ch09-cmd1',
        title: '۱. نصب سراسری PM2 روی سرور',
        plainExplanation: 'مدیر فرآیند PM2 را نصب می‌کند تا برنامه Node.js شما دائماً فعال بماند.',
        command: 'sudo npm install -g pm2 && pm2 -v',
        expectedOutput: '5.4.x',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch09-cmd2',
        title: '۲. اجرای سایت با PM2 و بررسی وضعیت',
        plainExplanation: 'اسکریپت start موجود در package.json را در پس‌زمینه با نام banner-ara اجرا می‌کند.',
        command: 'cd /var/www/banner-ara && pm2 start npm --name "banner-ara" -- start && pm2 status',
        expectedOutput: '│ 0  │ banner-ara │ fork │ online │ 0 │',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch09-cmd3',
        title: '۳. بررسی لاگ‌های زنده برای اطمینان از نبود خطا',
        plainExplanation: '۳۰ خط آخر خروجی برنامه را نشان می‌دهد (با CTRL + C از نمایش زنده خارج نمی‌شویم چون از --nostream استفاده کردیم).',
        command: 'pm2 logs banner-ara --lines 30 --nostream',
        expectedOutput: 'Server listening on port <APP_PORT>\nDatabase connected successfully',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch09-cmd4',
        title: '۴. تست پاسخ‌گویی سایت از داخل خود سرور',
        plainExplanation: 'بررسی می‌کند آیا برنامه واقعاً روی پورت داخلی سایت پاسخ می‌دهد یا نه.',
        command: 'curl -I http://127.0.0.1:<APP_PORT>',
        expectedOutput: 'HTTP/1.1 200 OK\nContent-Type: text/html; charset=utf-8',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch09-cmd5',
        title: '۵. ساخت سرویس استارت خودکار و ذخیره لیست PM2',
        plainExplanation: 'دستور اول خط راه‌انداز را چاپ می‌کند؛ آن خط را کپی و اجرا کنید و سپس دستور دوم (pm2 save) را بزنید.',
        command: 'pm2 startup',
        expectedOutput: '[PM2] To setup the Startup Script, copy/paste the following command:\nsudo env PATH=$PATH:/usr/bin ...',
        safetyNote: 'بعد از اجرای خط چاپ شده، حتماً دستور pm2 save را بزنید.',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch09-cmd6',
        title: '۶. ذخیره دائمی وضعیت فعلی PM2',
        plainExplanation: 'تضمین می‌کند پس از هر بار ریستارت سرور، همین سرویس‌ها دوباره بالا بیایند.',
        command: 'pm2 save',
        expectedOutput: '[PM2] Saving current process list...\n[PM2] Successfully saved in /home/<LINUX_USER>/.pm2/dump.pm2',
        runsOn: 'vps-ssh'
      }
    ],
    troubleshooting: [
      {
        id: 'ch09-err1',
        errorTitle: 'وضعیت errored یا بالا رفتن مداوم عدد restart در PM2',
        errorSnippet: 'status: errored / restart: 15',
        cause: 'برنامه بلافاصله بعد از اجرا به خاطر خطای فایل .env، کمبود پکیج یا پورت اشغال‌شده بسته می‌شود.',
        safeFix: 'بلافاصله خطاهای قرمز برنامه را با دستور زیر بخوانید تا علت دقیق مشخص شود.',
        fixCommand: 'pm2 logs banner-ara --err --lines 40 --nostream'
      },
      {
        id: 'ch09-err2',
        errorTitle: 'خطای EADDRINUSE: address already in use',
        errorSnippet: 'Error: listen EADDRINUSE: address already in use :::3000',
        cause: 'پورت 3000 از قبل توسط یک اجرای قدیمی‌تر یا فرآیند دیگری اشغال شده است.',
        safeFix: 'فهرست PM2 را چک کنید و اگر اجرای تکراری دارد آن را مدیریت کنید یا پورت را در .env تغییر دهید.',
        fixCommand: 'pm2 list && sudo ss -tulpn | grep :<APP_PORT>'
      }
    ],
    completionChecklist: [
      'سایت با وضعیت online در جدول pm2 status نمایش داده می‌شود.',
      'با دستور pm2 logs هیچ خطای اتصال به دیتابیس ندیدم.',
      'دستور curl -I http://127.0.0.1:<APP_PORT> پاسخ HTTP 200 OK برگرداند.',
      'مراحل pm2 startup و pm2 save را کامل انجام دادم.'
    ]
  },
  {
    id: 'ch-10',
    number: 10,
    title: 'تنظیم Nginx، دامنه و گواهی SSL',
    subtitle: 'اتصال دامنه در پنل ایرانی با کروم گوشی، تنظیم Reverse Proxy در Nginx و دریافت قفل سبز HTTPS',
    estimatedMinutes: 22,
    levelLabel: 'دامنه و امنیت HTTPS',
    goalSummary: 'وصل کردن دامنه واقعی به IP سرور، هدایت ترافیک از Nginx به پورت داخلی Node.js و نصب گواهی رایگان و خودکار SSL.',
    plainLanguageIntro: [
      'الان سایت ما روی پورت داخلی سرور (مثلاً ۳۰۰۰) کار می‌کند، اما مشتری‌ها نباید آدرس IP و شماره پورت تایپ کنند! آن ها فقط باید آدرس اصلی دامنه (`https://<YOUR_DOMAIN>`) را بزنند.',
      'نقش **Nginx** مثل یک «مهماندار حرفه‌ای در لابی ساختمان» است: درخواست‌های پورت ۸۰ و ۴۴۳ دامنه شما را می‌گیرد، قفل امنیتی SSL را بررسی می‌کند و درخواست را با امنیت کامل به برنامه Node.js روی `127.0.0.1:3000` تحویل می‌دهد.',
      'ابتدا در پنل شرکت ثبت دامنه (در مرورگر کروم گوشی)، دو رکورد `A` برای دامنه اصلی (`@`) و `www` می‌سازیم که به `<SERVER_IP>` اشاره کنند. سپس Nginx و Certbot (Let\'s Encrypt) را نصب می‌کنیم.'
    ],
    androidTouchSteps: [
      'در گوشی مرورگر Chrome را باز کنید و وارد پنل مدیریتی دامنه (یا سرویس DNS مثل ابر آروان / پنل شرکت ثبت دامنه) شوید.',
      'بخش «مدیریت DNS» یا «DNS Records» را لمس کنید.',
      'یک رکورد جدید بسازید: Type روی `A`، Name روی `@` (یا خالی بگذارید طبق راهنمای پنل)، Value روی `<SERVER_IP>` و اگر ابر پروکسی وجود دارد فعلاً هنگام دریافت SSL آن را خاموش (خاکستری/DNS Only) بگذارید تا گواهی SSL با موفقیت صادر شود.',
      'یک رکورد `A` دوم هم با Name برابر با `www` و Value برابر با `<SERVER_IP>` بسازید و ذخیره کنید.',
      'صبر کنید (از ۵ دقیقه تا نیم ساعت) تا با دستور `dig +short <YOUR_DOMAIN>` در Termux آدرس IP سرور شما برگردد، سپس سراغ تنظیم Nginx و Certbot بروید.'
    ],
    storyboardScenes: [
      {
        id: 'ch10-s1',
        sceneNumber: 1,
        title: 'تنظیم رکورد A در پنل دامنه با گوشی',
        durationSec: 45,
        screenType: 'android-chrome',
        screenHeader: 'مدیریت DNS دامنه (Chrome موبایل)',
        screenUrlOrTitle: 'https://domain-panel.ir/dns',
        screenLines: [
          'رکورد اول:  Type: A  |  Name: @    |  Value: <SERVER_IP>',
          'رکورد دوم:  Type: A  |  Name: www  |  Value: <SERVER_IP>',
          'TTL: 300 (یا خودکار)',
          'نکته: اگر از CDN (ابر نارنجی) استفاده می‌کنید، قبل از گرفتن Certbot ابر را خاموش کنید.'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'رکورد A با مقدار @',
            instruction: 'آدرس IP سرور خودتان را دقیقاً بدون فاصله در کادر Value وارد و Save را لمس کنید.'
          }
        ],
        narrationScript:
          'در کروم گوشی وارد پنل دامنه می‌شویم و دو رکورد نوع A اضافه می‌کنیم: یکی برای خود دامنه با علامت ات‌ساین @ و یکی برای www؛ و هر دو را به IP سرور وصل می‌کنیم. اگر از سرویس‌های ابر/CDN استفاده می‌کنید، فقط در زمان گرفتن گواهی SSL حالت ابر را موقتاً خاموش کنید تا Certbot بتواند سرور شما را ببیند.',
        visualDirectorNote: 'جدول تنظیم DNS روی صفحه کروم موبایل با هایلایت دو رکورد A.'
      },
      {
        id: 'ch10-s2',
        sceneNumber: 2,
        title: 'تنظیم فایل Nginx و دریافت قفل سبز HTTPS',
        durationSec: 50,
        screenType: 'termux',
        screenHeader: 'Termux — تنظیم Nginx و Certbot',
        screenUrlOrTitle: '/etc/nginx/sites-available/banner-ara',
        screenLines: [
          '$ sudo nginx -t',
          'nginx: configuration file /etc/nginx/nginx.conf test is successful',
          '$ sudo systemctl reload nginx',
          '$ sudo certbot --nginx -d <YOUR_DOMAIN> -d www.<YOUR_DOMAIN>',
          'Successfully deployed certificate for <YOUR_DOMAIN>'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'دستور nginx -t',
            instruction: 'همیشه قبل از reload کردن Nginx، با nginx -t از نبود خطای تایپی مطمئن شوید.'
          }
        ],
        narrationScript:
          'پس از نصب Nginx و نوشتن فایل تنظیمات سایت، حتماً دستور sudo nginx -t را می‌زنیم تا از درست بودن تنظیمات مطمئن شویم. در نهایت دستور certbot --nginx را اجرا می‌کنیم؛ ایمیل خودمان را وارد کرده و شرایط را تایید می‌کنیم تا گواهی SSL رایگان نصب شود و سایت با آدرس امن https بالا بیاید.',
        visualDirectorNote: 'پاسخ successful از Nginx و نصب خودکار گواهی SSL توسط Certbot.'
      }
    ],
    commands: [
      {
        id: 'ch10-cmd1',
        title: '۱. بررسی انتشار DNS دامنه قبل از تنظیم SSL',
        plainExplanation: 'باید دقیقاً آدرس IP سرور شما را برگرداند. اگر خالی بود، کمی صبر کنید تا DNS در اینترنت منتشر شود.',
        command: 'dig +short <YOUR_DOMAIN> && dig +short www.<YOUR_DOMAIN>',
        expectedOutput: '<SERVER_IP>\n<SERVER_IP>',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch10-cmd2',
        title: '۲. نصب Nginx و Certbot',
        plainExplanation: 'وب‌سرور Nginx و ابزار دریافت خودکار گواهی SSL رایگان (Let\'s Encrypt) را نصب می‌کند.',
        command: 'sudo apt install -y nginx certbot python3-certbot-nginx && sudo systemctl enable --now nginx',
        expectedOutput: 'Created symlink /etc/systemd/system/multi-user.target.wants/nginx.service...',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch10-cmd3',
        title: '۳. ساخت فایل تنظیمات Reverse Proxy برای Nginx',
        plainExplanation: 'این دستور یکباره و تمیز فایل تنظیمات Nginx را برای دامنه شما می‌سازد و ترافیک را به پورت داخلی Node.js هدایت می‌کند.',
        command: `sudo tee /etc/nginx/sites-available/banner-ara > /dev/null <<'EOF'
server {
    listen 80;
    server_name <YOUR_DOMAIN> www.<YOUR_DOMAIN>;

    client_max_body_size 20M;

    location / {
        proxy_pass http://127.0.0.1:<APP_PORT>;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
EOF`,
        expectedOutput: '<LINUX_USER>@vps:~$',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch10-cmd4',
        title: '۴. فعال‌سازی سایت، تست خطای نگارشی و بارگذاری Nginx',
        plainExplanation: 'فایل را به پوشه فعال وصل می‌کند، صحت تنظیمات را تست می‌کند و Nginx را بدون قطعی به‌روزرسانی می‌کند.',
        command: 'sudo ln -sf /etc/nginx/sites-available/banner-ara /etc/nginx/sites-enabled/ && sudo rm -f /etc/nginx/sites-enabled/default && sudo nginx -t && sudo systemctl reload nginx',
        expectedOutput: 'nginx: the configuration file /etc/nginx/nginx.conf syntax is ok\nnginx: configuration file /etc/nginx/nginx.conf test is successful',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch10-cmd5',
        title: '۵. دریافت و نصب خودکار گواهی امنیتی SSL (HTTPS)',
        plainExplanation: 'گواهی رایگان ۹۰ روزه با تمدید خودکار را نصب می‌کند. هنگام اجرا ایمیل معتبر خود را بدهید و با کلید Y موافقت کنید.',
        command: 'sudo certbot --nginx -d <YOUR_DOMAIN> -d www.<YOUR_DOMAIN>',
        expectedOutput: 'Successfully received certificate.\nDeploying certificate...\nCongratulations! You have successfully enabled HTTPS on https://<YOUR_DOMAIN>',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch10-cmd6',
        title: '۶. تست آزمایشی تمدید خودکار گواهی SSL',
        plainExplanation: 'اطمینان می‌دهد که Certbot هر ۳ ماه به صورت خودکار گواهی را تمدید خواهد کرد.',
        command: 'sudo certbot renew --dry-run',
        expectedOutput: 'Congratulations, all simulated renewals succeeded',
        runsOn: 'vps-ssh'
      }
    ],
    troubleshooting: [
      {
        id: 'ch10-err1',
        errorTitle: 'خطای 502 Bad Gateway هنگام باز کردن سایت در مرورگر',
        errorSnippet: '502 Bad Gateway - nginx',
        cause: 'Nginx درست کار می‌کند اما برنامه Node.js روی پورت مورد نظر خاموش است یا با PM2 اجرا نشده است.',
        safeFix: 'در Termux وضعیت pm2 status و شماره PORT داخل فایل .env را با proxy_pass فایل Nginx چک کنید که دقیقاً یکی باشند.',
        fixCommand: 'pm2 status && curl -I http://127.0.0.1:<APP_PORT>'
      },
      {
        id: 'ch10-err2',
        errorTitle: 'خطای Certbot در تایید دامنه (Timeout during connect / DNS problem)',
        errorSnippet: 'Certbot failed to authenticate some domains',
        cause: 'رکورد DNS هنوز در اینترنت منتشر نشده، فایروال پورت 80 را بسته یا ابر CDN روشن است.',
        safeFix: 'با dig +short مطمئن شوید IP درست برمی‌گردد، ufw status را چک کنید که 80/tcp باز باشد و ابر CDN را موقتاً خاموش کنید.'
      }
    ],
    completionChecklist: [
      'رکوردهای A برای دامنه اصلی و www ثبت شدند و dig آدرس IP سرور را نشان می‌دهد.',
      'تست sudo nginx -t عبارت successful را برگرداند.',
      'گواهی SSL نصب شد و تست renew --dry-run با موفقیت انجام شد.'
    ]
  },
  {
    id: 'ch-11',
    number: 11,
    title: 'تست کامل سایت، پنل مدیریت، ثبت‌نام، ورود، سفارش‌ها و ذخیره اطلاعات',
    subtitle: 'آزمایش جامع تمام بخش‌های زنده BANNER ARA TRADING با گوشی اندروید و بررسی ماندگاری داده‌ها',
    estimatedMinutes: 18,
    levelLabel: 'کنترل کیفیت و تست',
    goalSummary: 'اطمینان ۱۰۰٪ از اینکه صفحه اصلی، ثبت‌نام، ورود، پنل مدیریت و ثبت سفارش با موفقیت در PostgreSQL ذخیره می‌شوند و پس از ریستارت سرور از بین نمی‌روند.',
    plainLanguageIntro: [
      'قبل از اینکه لینک سایت را به مشتری‌ها بدهید، باید خودتان در نقش یک مشتری واقعی با مرورگر کروم گوشی (ترجیحاً در حالت ناشناس / Incognito) کل مسیر سایت را امتحان کنید.',
      'علاوه بر تست ظاهری در گوشی، در Termux هم یک بار وضعیت لاگ‌های PM2 و تعداد رکوردهای واقعی داخل جدول‌های پایگاه داده را نگاه می‌کنیم و برنامه را با `pm2 restart` یک بار ریستارت می‌کنیم تا مطمئن شویم سفارش آزمایشی ما در PostgreSQL مانده است و در حافظه موقت ذخیره نشده بوده است!'
    ],
    androidTouchSteps: [
      'در گوشی مرورگر Chrome را باز کنید، آیکون سه نقطه بالا را بزنید و «New Incognito tab» (برگه ناشناس) را لمس کنید تا مطمئن شوید هیچ کش قدیمی وجود ندارد.',
      'آدرس `https://<YOUR_DOMAIN>` را تایپ و باز کنید. کنار آدرس باید آیکون قفل بسته (اتصال امن HTTPS) دیده شود.',
      'روی بخش ثبت‌نام (Sign Up) بزنید و یک حساب کاربری آزمایشی بسازید. سپس خارج شوید و با همان ایمیل و رمز دوباره وارد (Login) شوید.',
      'یک سفارش آزمایشی ثبت کنید، صفحه مرورگر را Refresh (کشیدن صفحه به پایین) کنید و مطمئن شوید سفارش همچنان در لیست تاریخچه شما هست.',
      'وارد پنل مدیریت (Admin Panel) سایت شوید و بررسی کنید آیا آن کاربر و سفارش آزمایشی در پنل مدیر نمایش داده می‌شوند یا خیر.',
      'حالا به Termux برگردید، دستور ریستارت PM2 را بزنید و دوباره صفحه کروم را رفرش کنید: اگر حساب و سفارش همچنان سر جایش بود، سایت شما ۱۰۰٪ روی PostgreSQL دائمی شده است!'
    ],
    storyboardScenes: [
      {
        id: 'ch11-s1',
        sceneNumber: 1,
        title: 'چک‌لیست تست در برگه ناشناس کروم گوشی',
        durationSec: 45,
        screenType: 'android-chrome',
        screenHeader: 'Chrome Incognito — تست زنده کاربر نهایی',
        screenUrlOrTitle: 'https://<YOUR_DOMAIN>',
        screenLines: [
          '✓ آیکون قفل HTTPS بدون هیچ اخطار گواهینامه',
          '✓ باز شدن صفحه اصلی BANNER ARA TRADING بدون خطای کنسول',
          '✓ ثبت‌نام کاربر آزمایشی و ورود مجدد (Auth Session)',
          '✓ ثبت سفارش و نمایش موفق در تاریخچه و پنل مدیریت'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'آیکون قفل کنار آدرس سایت',
            instruction: 'روی آیکون کنار آدرس سایت در کروم بزنید و چک کنید عبارت Connection is secure دیده شود.'
          }
        ],
        narrationScript:
          'در گوشی یک برگه ناشناس کروم باز می‌کنیم و آدرس کامل https سایت را می‌زنیم. اول قفل امنیت را چک می‌کنیم، بعد مراحل ثبت‌نام، ورود، ثبت یک سفارش آزمایشی و نمایش آن در پنل مدیریت را مرحله‌به‌مرحله انجام می‌دهیم.',
        visualDirectorNote: 'چک‌لیست سبز شدن تست‌های تجربه کاربری در کروم اندروید.'
      },
      {
        id: 'ch11-s2',
        sceneNumber: 2,
        title: 'آزمون ماندگاری اطلاعات پس از ریستارت سرور',
        durationSec: 40,
        screenType: 'termux',
        screenHeader: 'Termux — بررسی ماندگاری در PostgreSQL',
        screenUrlOrTitle: 'pm2 restart banner-ara',
        screenLines: [
          '$ pm2 restart banner-ara',
          '[PM2] Applying action restartProcessId on app [banner-ara]',
          '$ pm2 logs banner-ara --lines 15 --nostream',
          '$ psql -h 127.0.0.1 -U <DB_USER> -d <DB_NAME> -c "\\dt+"',
          '(سایز جدول‌ها و داده‌ها در دیتابیس حفظ شده است)'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'تست پس از pm2 restart',
            instruction: 'پس از ریستارت کردن سرویس با PM2، صفحه مرورگر گوشی را رفرش کنید و مطمئن شوید اطلاعات سر جایشان هستند.'
          }
        ],
        narrationScript:
          'یک آزمایش بسیار مهم که خیلی‌ها فراموش می‌کنند: از داخل Termux سرویس را با pm2 restart مجدداً راه‌اندازی می‌کنیم. بعد برمی‌گردیم به کروم و صفحه را رفرش می‌کنیم. اگر کاربر و سفارش آزمایشی ما هنوز سر جایش بود، یعنی پایگاه داده PostgreSQL به درستی متصل است و اطلاعات واقعی ذخیره می‌شوند.',
        visualDirectorNote: 'ریستارت PM2 در Termux و بررسی ردیف‌های ذخیره شده در دیتابیس.'
      }
    ],
    commands: [
      {
        id: 'ch11-cmd1',
        title: '۱. بررسی سلامت پاسخ سرور روی آدرس عمومی HTTPS',
        plainExplanation: 'بررسی می‌کند دامنه شما با HTTPS پاسخ ۲۰۰ برگرداند و بدون خطا بالا باشد.',
        command: 'curl -I https://<YOUR_DOMAIN>',
        expectedOutput: 'HTTP/2 200\nserver: nginx',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch11-cmd2',
        title: '۲. مشاهده لاگ زنده هنگام تست ثبت‌نام و سفارش در گوشی',
        plainExplanation: 'هنگام کار با سایت در گوشی می‌توانید خطاهای احتمالی API را در لحظه ببینید (با زدن CTRL و C از حالت زنده خارج شوید).',
        command: 'pm2 logs banner-ara --lines 20',
        expectedOutput: 'POST /api/auth/register 201\nPOST /api/orders 201',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch11-cmd3',
        title: '۳. آزمون ماندگاری: ریستارت PM2 و بررسی وضعیت جدول‌ها',
        plainExplanation: 'سرویس را یک بار ریستارت می‌کند و حجم اشغال‌شده توسط جدول‌های PostgreSQL را نشان می‌دهد.',
        command: 'pm2 restart banner-ara && psql -h 127.0.0.1 -U <DB_USER> -d <DB_NAME> -c "\\dt+"',
        expectedOutput: '[PM2] Process successfully started\n public | users  | table | ... | 16 kB\n public | orders | table | ... | 16 kB',
        runsOn: 'vps-ssh'
      }
    ],
    troubleshooting: [
      {
        id: 'ch11-err1',
        errorTitle: 'باز نشدن صفحه‌های داخلی React بعد از Refresh (خطای 404 Not Found)',
        errorSnippet: '404 Not Found when refreshing /admin or /orders',
        cause: 'بک‌اند Node/Express مسیرهای SPA فرانت‌اند را برای روت‌های غیراز API به dist/index.html هدایت نمی‌کند.',
        safeFix: 'بررسی کنید در بک‌اند Node.js یک fallback route بعد از مسیرهای /api وجود داشته باشد که index.html داخل dist را سرو کند، یا در Nginx برای فایل‌های استاتیک try_files اضافه شود.'
      },
      {
        id: 'ch11-err2',
        errorTitle: 'عدم ثبت ورود (Login) یا پریدن سشن بعد از رفرش',
        errorSnippet: 'ورود موفق پیام می‌دهد ولی بعد از رفرش دوباره خارج می‌شود',
        cause: 'کوکی امنیتی (Secure Cookie) تنظیم شده اما هدر X-Forwarded-Proto از Nginx به Express نرسیده یا trust proxy فعال نیست.',
        safeFix: 'اطمینان حاصل کنید در تنظیمات Nginx خط proxy_set_header X-Forwarded-Proto $scheme; وجود دارد و در Express تنظیم app.set("trust proxy", 1) فعال است.'
      }
    ],
    completionChecklist: [
      'سایت با HTTPS و آیکون قفل بسته در برگه ناشناس کروم گوشی باز شد.',
      'ثبت‌نام، ورود، ثبت سفارش و پنل مدیریت بدون خطا کار کردند.',
      'بعد از اجرای pm2 restart تمام اطلاعات ثبت شده همچنان در سایت و پایگاه داده موجود بودند.'
    ]
  },
  {
    id: 'ch-12',
    number: 12,
    title: 'پشتیبان‌گیری و بازیابی اطلاعات',
    subtitle: 'تهیه نسخه پشتیبان خودکار روزانه از PostgreSQL، انتقال کپی امن به گوشی اندروید و تمرین بازیابی بدون خطر',
    estimatedMinutes: 20,
    levelLabel: 'پشتیبان‌گیری و بکاپ',
    goalSummary: 'ساخت سیستم بکاپ‌گیری خودکار شبانه روی سرور، یادگیری دانلود نسخه پشتیبان روی حافظه گوشی با Termux و تست بازیابی امن در دیتابیس آزمایشی.',
    illustrationPath: '/src/assets/images/diagram_backup_recovery_1796987837549.jpg',
    illustrationCaption: 'ساخت نسخه پشتیبان فشرده از PostgreSQL، نگهداری خودکار روزانه و انتقال امن یک کپی به گوشی اندرویدی',
    plainLanguageIntro: [
      'سایتی که بکاپ نداشته باشد، دیر یا زود در خطر از دست دادن زحمات چند ماهه است. برای PostgreSQL بهترین و امن‌ترین روش، ابزار رسمی `pg_dump` با فرمت فشرده و سفارشی (`-Fc`) است که حتی در حالی که کاربران مشغول کار با سایت هستند، یک تصویر کامل و سالم از تمام جدول‌ها و داده‌ها می‌گیرد.',
      'یک بکاپ واقعی دو قانون دارد: ۱) روی خود سرور به صورت خودکار روزانه گرفته شود (با `cron`) و فایل‌های قدیمی‌تر از ۱۴ روز برای پر نشدن هارد خودکار مدیریت شوند؛ ۲) حداقل هفته‌ای یک‌بار یک نسخه را روی گوشی یا فضای ابری خودتان دانلود کنید تا اگر کل سرور دیتاسنتر مشکلی پیدا کرد، همه داده‌ها را داشته باشید.',
      'در این فصل، برای اینکه هیچ‌وقت بکاپِ خراب نداشته باشید، بازیابی (`pg_restore`) را **فقط داخل یک پایگاه داده جداگانه آزمایشی** (`banner_ara_restore_test`) تمرین می‌کنیم تا هیچ خطری متوجه دیتابیس اصلی و زنده سایت نباشد!'
    ],
    androidTouchSteps: [
      'برای ذخیره بکاپ در پوشه Downloads گوشی: داخل Termux (روی خود گوشی، قبل از SSH) یک‌بار دستور `termux-setup-storage` را بزنید و در پنجره پاپ‌آپ اندروید گزینه «Allow» (اجازه دسترسی به حافظه) را لمس کنید.',
      'برای دانلود آخرین فایل بکاپ از سرور به پوشه Downloads گوشی، از دستور `scp` در محیط گوشی Termux استفاده کنید.',
      'هرگز فایل بکاپ را در کانال‌های عمومی یا گروه‌های چت نفرستید؛ در فضای ابری شخصی رمزنگاری‌شده یا حافظه امن گوشی نگهداری کنید.'
    ],
    storyboardScenes: [
      {
        id: 'ch12-s1',
        sceneNumber: 1,
        title: 'ساخت اسکریپت بکاپ روزانه و زمان‌بندی خودکار',
        durationSec: 50,
        screenType: 'termux',
        screenHeader: 'Termux — اسکریپت بکاپ PostgreSQL',
        screenUrlOrTitle: '/var/backups/banner-ara',
        screenLines: [
          '$ sudo mkdir -p /var/backups/banner-ara',
          '$ sudo chown -R $USER:$USER /var/backups/banner-ara',
          '$ /home/<LINUX_USER>/backup-db.sh',
          'Backup created: banner_ara_2026-12-11_03-00.dump (420 KB)',
          '$ crontab -e  (تنظیم اجرای خودکار ساعت ۳ بامداد هر روز)'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'فایل .dump فشرده',
            instruction: 'پسوند .dump بسیار کم‌حجم است و در لحظه بدون کند شدن سایت از تمام اطلاعات کپی می‌گیرد.'
          }
        ],
        narrationScript:
          'در فصل آخر خیال خودمان را از امنیت اطلاعات راحت می‌کنیم. یک پوشه مخصوص بکاپ می‌سازیم و با کمک pg_dump یک اسکریپت ساده می‌نویسیم که هر شب ساعت ۳ بامداد به صورت خودکار یک فایل فشرده از تمام مشتریان و سفارش‌ها بگیرد. برای جلوگیری از پر شدن هارد سرور، اسکریپت طوری نوشته می‌شود که فقط ۱۴ نسخه آخر را نگه دارد.',
        visualDirectorNote: 'اجرای اسکریپت بکاپ و ذخیره فایل تاریخ‌دار در پوشه /var/backups/banner-ara.'
      },
      {
        id: 'ch12-s2',
        sceneNumber: 2,
        title: 'دانلود نسخه پشتیبان روی گوشی و تست بازیابی ایمن',
        durationSec: 50,
        screenType: 'android-files',
        screenHeader: 'Termux گوشی ← پوشه Downloads اندروید',
        screenUrlOrTitle: '~/storage/downloads/',
        screenLines: [
          '~ $ termux-setup-storage  (فقط یک‌بار روی گوشی)',
          '~ $ scp <LINUX_USER>@<SERVER_IP>:/var/backups/banner-ara/*.dump ~/storage/downloads/',
          'banner_ara_2026-12-11.dump   100%   420KB',
          'فایل مستقیم در پوشه Downloads گوشی شما ذخیره شد!'
        ],
        touchHighlights: [
          {
            stepNumber: 1,
            targetLabel: 'Allow دسترسی حافظه',
            instruction: 'بعد از زدن termux-setup-storage در کادر سیستم اندروید روی Allow بزنید تا پوشه ~/storage/downloads فعال شود.'
          }
        ],
        narrationScript:
          'حالا یاد می‌گیریم هر زمان خواستید یک نسخه از اطلاعات را داخل گوشی خودتان هم داشته باشید: در محیط خود گوشی Termux دستور termux-setup-storage را می‌زنیم و با scp فایل بکاپ را مستقیم در پوشه Downloads گوشی دریافت می‌کنیم. همچنین با ساخت یک دیتابیس تست جداگانه، بازیابی فایل بکاپ را تمرین می‌کنیم تا صددرصد مطمئن باشیم بکاپ‌هایمان سالم هستند.',
        visualDirectorNote: 'انتقال امن فایل بکاپ از سرور اوبونتو به پوشه Downloads گوشی اندرویدی.'
      }
    ],
    commands: [
      {
        id: 'ch12-cmd1',
        title: '۱. ساخت پوشه بکاپ امن روی سرور',
        plainExplanation: 'پوشه‌ای مخصوص نگهداری نسخه‌های پشتیبان می‌سازد و دسترسی آن را محدود می‌کند.',
        command: 'sudo mkdir -p /var/backups/banner-ara && sudo chown -R $USER:$USER /var/backups/banner-ara && chmod 700 /var/backups/banner-ara',
        expectedOutput: '<LINUX_USER>@vps:~$',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch12-cmd2',
        title: '۲. گرفتن اولین بکاپ دستی و تایید سلامت فایل',
        plainExplanation: 'یک فایل پشتیبان فشرده (-Fc) از کل پایگاه داده می‌گیرد. هنگام اجرا رمز دیتابیس را می‌پرسد.',
        command: 'pg_dump -h 127.0.0.1 -U <DB_USER> -d <DB_NAME> -Fc -f /var/backups/banner-ara/manual_$(date +%F_%H-%M).dump && ls -lh /var/backups/banner-ara/',
        expectedOutput: '-rw-r--r-- 1 <LINUX_USER> <LINUX_USER> 42K ... manual_2026-12-11_03-15.dump',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch12-cmd3',
        title: '۳. تنظیم فایل .pgpass برای بکاپ خودکار شبانه بدون نیاز به تایپ رمز',
        plainExplanation: 'به ابزار pg_dump اجازه می‌دهد نیمه‌شب به صورت خودکار و با امنیت کامل فایل (chmod 600) متصل شود. به جای <DB_PASSWORD> رمز واقعی دیتابیس را بگذارید.',
        command: 'echo "127.0.0.1:5432:<DB_NAME>:<DB_USER>:<DB_PASSWORD>" > ~/.pgpass && chmod 600 ~/.pgpass',
        expectedOutput: '<LINUX_USER>@vps:~$',
        safetyNote: 'فایل .pgpass حتماً باید chmod 600 باشد وگرنه PostgreSQL از آن استفاده نمی‌کند.',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch12-cmd4',
        title: '۴. ساخت اسکریپت بکاپ روزانه (نگهداری ۳۰ روزه و تست اجرا)',
        plainExplanation: 'اسکریپتی می‌سازد که بکاپ روزانه می‌گیرد و فایل‌های بیش از ۳۰ روز را پاک می‌کند تا دیسک پر نشود.',
        command: `cat <<'EOF' > ~/backup-db.sh
#!/bin/bash
set -e
BACKUP_DIR="/var/backups/banner-ara"
STAMP=$(date +%F_%H-%M)
pg_dump -h 127.0.0.1 -U <DB_USER> -d <DB_NAME> -Fc -f "$BACKUP_DIR/auto_$STAMP.dump"
chmod 600 "$BACKUP_DIR/auto_$STAMP.dump"
find "$BACKUP_DIR" -name "auto_*.dump" -type f -mtime +30 -delete
EOF
chmod +x ~/backup-db.sh && ~/backup-db.sh && ls -lh /var/backups/banner-ara/`,
        expectedOutput: '-rw------- 1 <LINUX_USER> ... auto_2026-12-11_03-20.dump',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch12-cmd5',
        title: '۵. فعال‌سازی اجرای خودکار ساعت ۳ بامداد هر روز (Cron)',
        plainExplanation: 'این دستور خط زمان‌بند را بدون نیاز به ویرایش دستی به crontab اضافه می‌کند.',
        command: '(crontab -l 2>/dev/null; echo "0 3 * * * /home/<LINUX_USER>/backup-db.sh >> /var/backups/banner-ara/backup.log 2>&1") | crontab - && crontab -l',
        expectedOutput: '0 3 * * * /home/<LINUX_USER>/backup-db.sh >> /var/backups/banner-ara/backup.log 2>&1',
        runsOn: 'vps-ssh'
      },
      {
        id: 'ch12-cmd6',
        title: '۶. دانلود بکاپ به پوشه Downloads گوشی اندروید (از محیط گوشی Termux)',
        plainExplanation: 'ابتدا از سرور خارج شوید (یا یک تب جدید در Termux گوشی باز کنید) و این دستور را در گوشی اجرا کنید تا کپی بکاپ به موبایل منتقل شود.',
        command: 'termux-setup-storage && scp <LINUX_USER>@<SERVER_IP>:/var/backups/banner-ara/auto_*.dump ~/storage/downloads/',
        expectedOutput: 'auto_2026-12-11_03-20.dump   100%   42KB   120.4KB/s',
        runsOn: 'android-termux'
      },
      {
        id: 'ch12-cmd7',
        title: '۷. تمرین بازیابی امن در یک دیتابیس جداگانه آزمایشی (بدون دست زدن به دیتابیس اصلی)',
        plainExplanation: 'یک دیتابیس موقت می‌سازد، فایل بکاپ را در آن بازیابی می‌کند و پس از تایید سلامت داده‌ها می‌توانید آن دیتابیس تست را نگه دارید یا با بررسی مطمئن شوید.',
        command: 'sudo -u postgres createdb -O <DB_USER> banner_ara_restore_test && pg_restore -h 127.0.0.1 -U <DB_USER> -d banner_ara_restore_test /var/backups/banner-ara/auto_*.dump && psql -h 127.0.0.1 -U <DB_USER> -d banner_ara_restore_test -c "\\dt"',
        expectedOutput: ' public | users  | table | <DB_USER>\n public | orders | table | <DB_USER>',
        safetyNote: 'توجه کنید که این تست در دیتابیس جداگانه banner_ara_restore_test انجام می‌شود و دیتابیس زنده سایت شما دست‌نخورده می‌ماند.',
        runsOn: 'vps-ssh'
      }
    ],
    troubleshooting: [
      {
        id: 'ch12-err1',
        errorTitle: 'خطای Permission denied در termux هنگام اجرای scp به پوشه downloads',
        errorSnippet: 'scp: ~/storage/downloads/: Permission denied',
        cause: 'به Termux اجازه دسترسی به حافظه گوشی داده نشده است.',
        safeFix: 'دستور termux-setup-storage را در گوشی بزنید و در پنجره اندروید روی Allow ضربه بزنید، یا فایل را مستقیم در پوشه خانگی Termux (~/) دریافت کنید.'
      },
      {
        id: 'ch12-err2',
        errorTitle: 'نگرفتن بکاپ خودکار توسط cron به خاطر مجوز فایل .pgpass',
        errorSnippet: 'WARNING: password file "/home/deploy/.pgpass" has group or world access; permissions should be u=rw (0600)',
        cause: 'دسترسی فایل .pgpass بیش از حد باز است و PostgreSQL آن را نادیده می‌گیرد.',
        safeFix: 'مجوز فایل را دقیقاً روی 600 قرار دهید و اسکریپت را دوباره تست کنید.',
        fixCommand: 'chmod 600 ~/.pgpass && ~/backup-db.sh'
      }
    ],
    completionChecklist: [
      'اولین فایل بکاپ فشرده .dump در /var/backups/banner-ara ساخته شد.',
      'زمان‌بند شبانه ساعت ۳ بامداد با crontab -l ثبت شد.',
      'یک کپی از بکاپ را با scp روی پوشه Downloads گوشی دانلود کردم.',
      'بازیابی بکاپ را در دیتابیس جداگانه آزمایشی تست کردم و جدول‌ها سالم برگشتند.'
    ]
  }
];
