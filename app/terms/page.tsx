import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Building2,
  CircleHelp,
  FileText,
  Handshake,
  Leaf,
  LockKeyhole,
  RefreshCw,
  ShieldAlert,
  ShoppingCart,
  UserRound,
} from "lucide-react";

export const metadata: Metadata = {
  title: "شروط الاستخدام – Wastoo",
  description: "الشروط والأحكام التي تنظم استخدام منصة Wastoo وخدماتها.",
};

const sections = [
  { id: "acceptance", title: "الموافقة على الشروط", icon: BadgeCheck },
  { id: "platform", title: "عن المنصة والخدمات", icon: Leaf },
  { id: "account", title: "الحساب والأهلية", icon: UserRound },
  { id: "responsibilities", title: "مسؤوليات المستخدم", icon: Handshake },
  { id: "posts", title: "المنشورات وعمليات الجمع", icon: FileText },
  { id: "wallet", title: "المحفظة والمعاملات", icon: ShoppingCart },
  { id: "prohibited", title: "الاستخدامات المحظورة", icon: ShieldAlert },
  { id: "availability", title: "توفر الخدمة والتعديلات", icon: RefreshCw },
  { id: "termination", title: "تعليق الحساب وإنهاؤه", icon: LockKeyhole },
  { id: "contact", title: "التواصل والاستفسارات", icon: CircleHelp },
] as const;

const listClass = "space-y-3 text-[15px] leading-8 text-slate-600";

function SectionHeading({
  number,
  id,
  title,
  icon: Icon,
}: {
  number: number;
  id: string;
  title: string;
  icon: typeof FileText;
}) {
  return (
    <div id={id} className="mb-5 flex scroll-mt-28 items-center gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-700">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
        <span className="ml-2 text-emerald-600">{number}.</span>
        {title}
      </h2>
    </div>
  );
}

function TermsSection({
  number,
  id,
  title,
  icon,
  children,
}: {
  number: number;
  id: string;
  title: string;
  icon: typeof FileText;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <SectionHeading number={number} id={id} title={title} icon={icon} />
      <div className={listClass}>{children}</div>
    </section>
  );
}

export default function TermsPage() {
  return (
    <div dir="rtl" lang="ar" className="min-h-screen bg-[#f6f8f6] text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            aria-label="العودة إلى الصفحة الرئيسية"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-600 shadow-sm shadow-emerald-600/20">
              <Image
                src="/logo_white.svg"
                alt=""
                width={28}
                height={28}
                className="size-7 object-contain"
              />
            </span>
            <span className="text-lg font-bold text-slate-900">Wastoo</span>
          </Link>
          <Link
            href="/login"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-semibold text-slate-600 transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            العودة
          </Link>
        </div>
      </header>

      <main>
        <section className="border-b border-slate-200 bg-white">
          <div className="relative mx-auto max-w-6xl overflow-hidden px-5 py-12 sm:px-8 sm:py-16">
            <div className="absolute -left-24 -top-24 size-64 rounded-full bg-emerald-100/70 blur-3xl" />
            <div className="relative max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-700">
                <FileText className="size-4" aria-hidden="true" />
                شروط وأحكام الاستخدام
              </div>
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[44px]">
                شروط استخدام منصة Wastoo
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                يرجى قراءة هذه الشروط بعناية قبل استخدام المنصة أو أي من خدماتها.
                وهي توضّح القواعد الأساسية لاستخدام Wastoo ومسؤوليات المستخدم.
              </p>
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500">
                <span>
                  <strong className="ml-1 font-semibold text-slate-700">آخر تحديث:</strong>
                  05 ديسمبر 2026
                </span>
                <span>
                  <strong className="ml-1 font-semibold text-slate-700">تاريخ السريان:</strong>
                  05 ديسمبر 2026
                </span>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:py-12">
          <aside className="hidden lg:block">
            <nav
              className="sticky top-26 rounded-2xl border border-slate-200 bg-white p-4"
              aria-label="فهرس شروط الاستخدام"
            >
              <p className="mb-3 px-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                محتويات الصفحة
              </p>
              <ul className="space-y-0.5">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex min-h-9 items-center rounded-lg px-2.5 text-sm text-slate-600 transition-colors hover:bg-emerald-50 hover:text-emerald-700"
                    >
                      <span className="ml-2 text-xs text-slate-400">{index + 1}</span>
                      <span className="truncate">{section.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="min-w-0 space-y-5">
            <TermsSection number={1} id="acceptance" title="الموافقة على الشروط" icon={BadgeCheck}>
              <p>
                باستخدامك لمنصة Wastoo أو إنشاء حساب فيها، فإنك تقر بأنك قرأت هذه
                الشروط وفهمتها وتوافق على الالتزام بها. إذا لم توافق عليها، يرجى
                التوقف عن استخدام المنصة.
              </p>
              <p>
                تشكل هذه الشروط، إلى جانب سياسة الخصوصية وأي شروط إضافية تظهر
                لخدمة معينة، الإطار المنظم لاستخدامك للمنصة.
              </p>
            </TermsSection>

            <TermsSection number={2} id="platform" title="عن المنصة والخدمات" icon={Leaf}>
              <p>
                Wastoo منصة تهدف إلى تسهيل نشر معلومات المواد القابلة لإعادة
                التدوير، وربط المستخدمين بجامعي النفايات ومراكز إعادة التدوير
                والجمعيات، ودعم عمليات الجمع والتسليم والتبرع والتبادل وفق
                الخدمات المتاحة داخل المنصة.
              </p>
              <p>
                قد تختلف الخدمات والخصائص بحسب نوع الحساب والمنطقة والإصدارات
                المتاحة. ويجوز أن تتغير تفاصيل الخدمة مع تطوير المنصة.
              </p>
              <p>
                تعمل Wastoo على تسهيل التواصل وتنظيم العمليات، ولا تضمن إتمام كل
                طلب أو توفر جامع أو مركز أو مشترٍ لكل منشور.
              </p>
            </TermsSection>

            <TermsSection number={3} id="account" title="الحساب والأهلية" icon={UserRound}>
              <ul className="list-disc space-y-2 pr-6 marker:text-emerald-600">
                <li>يجب تقديم معلومات صحيحة ومحدثة عند إنشاء الحساب واستخدامه.</li>
                <li>أنت مسؤول عن الحفاظ على سرية بيانات الدخول وعن الأنشطة التي تتم عبر حسابك.</li>
                <li>يجب إبلاغ Wastoo عند الاشتباه في استخدام غير مصرح به لحسابك.</li>
                <li>قد تتطلب بعض أنواع الحسابات التحقق من الهوية أو تقديم وثائق داعمة قبل تفعيل خصائص معينة.</li>
                <li>لا يجوز إنشاء حساب باسم شخص آخر أو تقديم معلومات مضللة بشأن الهوية أو الصفة.</li>
              </ul>
            </TermsSection>

            <TermsSection number={4} id="responsibilities" title="مسؤوليات المستخدم" icon={Handshake}>
              <p>عند استخدام المنصة، تتعهد بما يلي:</p>
              <ul className="list-disc space-y-2 pr-6 marker:text-emerald-600">
                <li>الالتزام بالقوانين والأنظمة المعمول بها واحترام حقوق الآخرين.</li>
                <li>تقديم معلومات دقيقة عن المواد المعروضة وكميتها وموقعها وحالتها.</li>
                <li>عدم نشر محتوى غير قانوني أو مضلل أو ينتهك حقوق الملكية أو الخصوصية.</li>
                <li>التعامل باحترام مع المستخدمين والجامعين ومراكز إعادة التدوير والجمعيات.</li>
                <li>عدم إساءة استخدام المنصة أو محاولة تعطيلها أو الوصول غير المصرح به إلى أنظمتها.</li>
              </ul>
            </TermsSection>

            <TermsSection number={5} id="posts" title="المنشورات وعمليات الجمع" icon={FileText}>
              <p>
                يتحمل المستخدم مسؤولية محتوى المنشورات والصور والمعلومات التي
                يرفعها، ويمنح Wastoo الإذن اللازم لعرضها ومعالجتها بالقدر المطلوب
                لتشغيل الخدمة وفق سياسة الخصوصية.
              </p>
              <p>
                يجب أن تكون المواد المعروضة موصوفة بدقة، وألا تتضمن مواد محظورة
                أو خطرة إلا إذا كانت الخدمة تسمح بها صراحةً وبما يتوافق مع
                الأنظمة وإجراءات السلامة.
              </p>
              <p>
                على أطراف عملية الجمع أو التسليم التحقق من تفاصيلها والاتفاق
                على ترتيباتها عبر الوسائل المتاحة. ولا تعتبر حالة الطلب أو
                معلومات التصنيف الآلي تأكيداً مستقلاً لجودة المواد أو سلامتها.
              </p>
            </TermsSection>

            <TermsSection number={6} id="wallet" title="المحفظة والمعاملات" icon={ShoppingCart}>
              <p>
                قد تتيح المنصة محفظة للعملات البيئية أو ميزات للبيع والشراء
                والتبرع والاستبدال. وتخضع هذه الميزات للشروط المعروضة داخل
                الخدمة عند إتاحتها.
              </p>
              <p>
                لا تمثل العملات البيئية نقوداً أو وديعة مصرفية، ولا يجوز افتراض
                إمكانية تحويلها إلى أموال أو سحبها إلا إذا أعلنت Wastoo عن ذلك
                صراحةً ووفق الشروط المنطبقة.
              </p>
              <p>
                يتحمل المستخدم مسؤولية مراجعة تفاصيل العملية قبل تأكيدها.
                وتُسجل العمليات المؤكدة لأغراض التتبع والمراجعة وحماية حقوق
                الأطراف، وفق سياسة الخصوصية والالتزامات القانونية.
              </p>
            </TermsSection>

            <TermsSection number={7} id="prohibited" title="الاستخدامات المحظورة" icon={ShieldAlert}>
              <p>يُحظر استخدام المنصة من أجل:</p>
              <ul className="list-disc space-y-2 pr-6 marker:text-emerald-600">
                <li>مخالفة القانون أو التحايل على إجراءات التحقق أو متطلبات السلامة.</li>
                <li>نشر معلومات كاذبة أو احتيالية أو انتحال صفة مستخدم آخر.</li>
                <li>عرض مواد لا تملك حق التصرف بها أو لا تملك صلاحية نشرها.</li>
                <li>إرسال رسائل مزعجة أو محتوى ضار أو محاولة الإضرار بالمنصة أو مستخدميها.</li>
                <li>جمع بيانات المستخدمين أو استخدامها خارج نطاق الخدمات المصرح بها.</li>
              </ul>
            </TermsSection>

            <TermsSection number={8} id="availability" title="توفر الخدمة والتعديلات" icon={RefreshCw}>
              <p>
                تسعى Wastoo إلى إبقاء المنصة متاحة وتحسين خدماتها، لكنها لا تضمن
                خلوها من الانقطاع أو الأخطاء. وقد تتوقف بعض الخدمات مؤقتاً
                لأسباب تقنية أو تشغيلية أو أمنية.
              </p>
              <p>
                يجوز تحديث هذه الشروط عند تطوير الخدمات أو استجابةً لمتطلبات
                قانونية. ستُنشر النسخة المحدّثة في المنصة مع تاريخ التحديث，
                وقد يُطلب منك قبولها من جديد عندما يكون ذلك لازماً.
              </p>
            </TermsSection>

            <TermsSection number={9} id="termination" title="تعليق الحساب وإنهاؤه" icon={LockKeyhole}>
              <p>
                يجوز تقييد الحساب أو تعليقه أو إنهاؤه عند الاشتباه في مخالفة
                هذه الشروط أو القانون، أو لحماية المستخدمين والمنصة، أو عند
                وجود التزام قانوني بذلك. وتسعى Wastoo إلى اتخاذ الإجراء المناسب
                بحسب طبيعة الحالة.
              </p>
              <p>
                يمكنك التوقف عن استخدام المنصة وطلب إغلاق حسابك عبر الوسائل
                المتاحة. وقد تُحتفظ ببعض السجلات بعد الإغلاق إذا تطلب القانون
                ذلك أو كانت لازمة لتسوية عمليات أو نزاعات قائمة.
              </p>
            </TermsSection>

            <TermsSection number={10} id="contact" title="التواصل والاستفسارات" icon={Building2}>
              <p>
                للاستفسار عن هذه الشروط أو الإبلاغ عن مشكلة متعلقة باستخدام
                المنصة، يرجى التواصل مع Wastoo عبر بيانات التواصل المنشورة في
                المنصة أو عبر البريد الإلكتروني: [البريد الإلكتروني المخصص للدعم].
              </p>
            </TermsSection>

            <aside className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-7 text-amber-900">
              <strong className="mb-1 block">تنبيه:</strong>
              هذه الشروط صياغة أولية عامة، ويجب استكمال بيانات الجهة المسؤولة
              ومراجعتها قانونياً ومواءمتها مع آلية عمل Wastoo الفعلية قبل اعتمادها
              أو نشرها بصفتها النهائية.
            </aside>
          </article>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© 2026 Wastoo لتبادل خدمات إعادة التدوير</span>
          <Link href="/privacy" className="font-semibold text-emerald-700 hover:text-emerald-800">
            سياسة الخصوصية
          </Link>
        </div>
      </footer>
    </div>
  );
}
