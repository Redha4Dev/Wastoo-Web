import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Database,
  ExternalLink,
  FileCheck2,
  FileText,
  Fingerprint,
  Globe2,
  LockKeyhole,
  MapPin,
  RefreshCw,
  ShieldCheck,
  ShoppingCart,
  Trash2,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "سياسة الخصوصية وحماية البيانات الشخصية – Wastoo",
  description:
    "سياسة Wastoo بشأن جمع البيانات الشخصية واستخدامها وحمايتها وحقوق المستخدمين.",
};

const sections = [
  { id: "introduction", title: "مقدمة", icon: FileText },
  { id: "collected-data", title: "البيانات التي نجمعها", icon: Database },
  { id: "data-use", title: "كيفية استخدام البيانات", icon: RefreshCw },
  { id: "location", title: "الموقع الجغرافي", icon: MapPin },
  { id: "images-documents", title: "الصور والوثائق", icon: FileCheck2 },
  { id: "wallet", title: "المحفظة والمعاملات المالية", icon: ShoppingCart },
  { id: "notifications", title: "الإشعارات والموافقات", icon: ShieldCheck },
  { id: "sharing", title: "مشاركة البيانات", icon: Users },
  { id: "security", title: "حماية البيانات وأمنها", icon: LockKeyhole },
  { id: "retention", title: "مدة الاحتفاظ بالبيانات", icon: Trash2 },
  { id: "rights", title: "حقوق المستخدم", icon: Fingerprint },
  { id: "external-services", title: "الخدمات الخارجية ونقل البيانات", icon: ExternalLink },
  { id: "minors", title: "خصوصية القُصّر", icon: Users },
  { id: "updates", title: "تعديلات سياسة الخصوصية", icon: RefreshCw },
  { id: "contact", title: "التواصل معنا", icon: Building2 },
] as const;

function SectionHeading({
  number,
  id,
  title,
  icon: Icon,
  inverted = false,
}: {
  number: number;
  id: string;
  title: string;
  icon: typeof FileText;
  inverted?: boolean;
}) {
  return (
    <div className="mb-5 flex items-center gap-3 scroll-mt-28" id={id}>
      <span
        className={
          inverted
            ? "flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-emerald-300"
            : "flex size-10 shrink-0 items-center justify-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-700"
        }
      >
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h2
        className={
          inverted
            ? "text-xl font-bold tracking-tight text-white sm:text-2xl"
            : "text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
        }
      >
        <span className={inverted ? "ml-2 text-emerald-300" : "ml-2 text-emerald-600"}>
          {number}.
        </span>
        {title}
      </h2>
    </div>
  );
}

function BulletList({ items }: { items: readonly React.ReactNode[] }) {
  return (
    <ul className="space-y-3 text-[15px] leading-8 text-slate-600">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3">
          <span className="mt-[13px] size-1.5 shrink-0 rounded-full bg-emerald-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function PrivacyPage() {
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
            <span className="text-lg font-bold text-slate-900">Wasto</span>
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
                <ShieldCheck className="size-4" aria-hidden="true" />
                الخصوصية وحماية البيانات
              </div>
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[44px]">
                سياسة الخصوصية وحماية البيانات الشخصية
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                توضح هذه السياسة كيفية جمع بياناتك واستخدامها وحمايتها والحقوق
                التي تتمتع بها عند استخدام منصة Wastoo.
              </p>
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500">
                <span>
                  <strong className="ml-1 font-semibold text-slate-700">آخر تحديث:</strong>
                  12 ديسمبر 2026
                </span>
                <span>
                  <strong className="ml-1 font-semibold text-slate-700">تاريخ السريان:</strong>
                  12 ديسمبر 2026
                </span>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:py-12">
          <aside className="hidden lg:block">
            <nav
              className="sticky top-26 rounded-2xl border border-slate-200 bg-white p-4"
              aria-label="فهرس سياسة الخصوصية"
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
            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <SectionHeading number={1} id="introduction" title="مقدمة" icon={FileText} />
              <div className="space-y-4 text-[15px] leading-8 text-slate-600">
                <p>مرحباً بك في منصة Wastoo.</p>
                <p>
                  تحترم Wastoo خصوصية مستخدميها وتلتزم بحماية بياناتهم الشخصية
                  ومعالجتها بطريقة مسؤولة وشفافة، وفقاً للتشريعات الجزائرية المعمول بها،
                  ولا سيما القانون رقم 18-07 المتعلق بحماية الأشخاص الطبيعيين في مجال
                  معالجة البيانات ذات الطابع الشخصي، المعدّل والمتمّم بالقانون رقم 25-11.
                </p>
                <p>
                  توضّح هذه السياسة أنواع البيانات التي نجمعها، وأسباب استخدامها،
                  وكيفية حمايتها، والحقوق التي يتمتع بها المستخدم.
                </p>
                <p>
                  باستخدامك للمنصة، فإنك تقر باطلاعك على هذه السياسة. ولا يُعتبر ذلك
                  موافقة تلقائية على عمليات المعالجة التي تتطلب موافقة صريحة ومنفصلة.
                </p>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <SectionHeading number={2} id="collected-data" title="البيانات التي نجمعها" icon={Database} />
              <div className="space-y-6">
                <div>
                  <h3 className="mb-3 font-bold text-slate-900">أ. بيانات الحساب والهوية</h3>
                  <BulletList items={[
                    "الاسم واللقب.",
                    "رقم الهاتف والبريد الإلكتروني.",
                    "كلمة المرور بعد معالجتها وتخزينها بصورة آمنة.",
                    "صورة الملف الشخصي، إن وُجدت.",
                    "نوع الحساب والصلاحيات المرتبطة به.",
                  ]} />
                </div>
                <div>
                  <h3 className="mb-3 font-bold text-slate-900">ب. بيانات الموقع الجغرافي</h3>
                  <BulletList items={[
                    "الموقع الجغرافي عند استخدام خدمات الخريطة.",
                    "عنوان استلام النفايات أو تسليمها.",
                    "بيانات الموقع اللازمة لتنظيم عمليات الجمع والتوصيل.",
                  ]} />
                </div>
                <div>
                  <h3 className="mb-3 font-bold text-slate-900">ج. بيانات النفايات والمنشورات</h3>
                  <BulletList items={[
                    "الصور التي يرفعها المستخدم.",
                    "نوع النفايات وكميتها أو وزنها.",
                    "وصف المنشور ومعلومات الاستلام.",
                    "نتائج التصنيف المقترحة بواسطة أنظمة الذكاء الاصطناعي.",
                  ]} />
                </div>
                <div>
                  <h3 className="mb-3 font-bold text-slate-900">هـ. بيانات التحقق من الهوية</h3>
                  <p className="text-[15px] leading-8 text-slate-600">
                    قد يُطلب من جامعي النفايات تقديم وثائق تثبت هويتهم، كما قد يُطلب
                    من الجمعيات تقديم وثائق تثبت صفتها القانونية قبل تفعيل حسابها.
                  </p>
                </div>
                <div>
                  <h3 className="mb-3 font-bold text-slate-900">و. البيانات التقنية</h3>
                  <BulletList items={[
                    "نوع الجهاز ونظام التشغيل.",
                    "معلومات الاتصال بالمنصة.",
                    "سجلات الدخول والأنشطة الأمنية.",
                    "بيانات الأعطال والأخطاء التقنية.",
                  ]} />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <SectionHeading number={3} id="data-use" title="كيفية استخدام البيانات" icon={RefreshCw} />
              <BulletList items={[
                "إنشاء الحسابات وإدارتها والتحقق منها.",
                "توفير خدمات نشر النفايات وتصنيفها.",
                "عرض نقاط الجمع ومراكز إعادة التدوير القريبة.",
                "تنظيم طلبات الاستلام وتحديد مواقعها.",
                "متابعة عمليات الجمع وتأكيدها.",
                // "إدارة المحفظة والعملات البيئية والمعاملات.",
                "تشغيل خدمات البيع والشراء والتبرع.",
                // "احتساب الأثر البيئي للنشاطات.",
                "إرسال إشعارات متعلقة بالخدمات والعمليات.",
                "حماية المنصة من الاحتيال والاستخدام غير المشروع.",
                "تحسين جودة الخدمات والأداء التقني.",
              ]} />
              <p className="mt-5 border-r-4 border-emerald-500 bg-emerald-50 px-4 py-3 text-[15px] leading-8 text-slate-700">
                لا يجوز استخدام البيانات لغرض مختلف جوهرياً عن الغرض الذي جُمعت من أجله
                دون وجود أساس قانوني مناسب.
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <SectionHeading number={4} id="location" title="الموقع الجغرافي" icon={MapPin} />
              <div className="space-y-4 text-[15px] leading-8 text-slate-600">
                <p>تستخدم Wastoo بيانات الموقع لتوفير خدمات الخريطة، وعرض المنشورات القريبة، وتسهيل عمليات جمع النفايات.</p>
                <p>لا يتم طلب إذن الوصول إلى الموقع إلا عند الحاجة إلى وظيفة تعتمد عليه. ويمكن للمستخدم رفض إذن الموقع أو سحبه من إعدادات جهازه.</p>
                <p>قد يؤدي رفض مشاركة الموقع إلى عدم إمكانية استخدام بعض الخدمات التي تعتمد عليه، مع إمكانية إدخال العنوان يدوياً عندما تكون هذه الخاصية متاحة.</p>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <SectionHeading number={5} id="images-documents" title="الصور والوثائق" icon={FileCheck2} />
              <p className="mb-4 text-[15px] leading-8 text-slate-600">قد تُستخدم الصور التي يرفعها المستخدم من أجل:</p>
              <BulletList items={[
                "عرض منشورات النفايات.",
                "اقتراح تصنيف مناسب للنفايات باستخدام الذكاء الاصطناعي.",
                "توثيق بعض عمليات الجمع أو التسليم عند الحاجة.",
              ]} />
              <div className="mt-5 space-y-4 text-[15px] leading-8 text-slate-600">
                <p>تُستخدم وثائق التحقق من الهوية لأغراض التحقق من أهلية جامعي النفايات أو الجمعيات.</p>
                <p>يقتصر الوصول إلى الوثائق الحساسة على الأشخاص والأنظمة المخوّلة، وتُحتفظ بها للمدة اللازمة للتحقق أو للوفاء بالالتزامات القانونية.</p>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <SectionHeading number={6} id="wallet" title="المحفظة والمعاملات المالية" icon={ShoppingCart} />
              <div className="space-y-4 text-[15px] leading-8 text-slate-600">
                <p>توفر Wastoo محفظة للعملات البيئية تُمكّن المستخدم من متابعة رصيده وسجل معاملاته واستخدام العملات وفقاً للشروط المعتمدة.</p>
                <p>تُسجل المعاملات المؤكدة وعمليات الجمع والتبرع والبيع لأغراض التتبع والمراجعة وحماية حقوق الأطراف.</p>
                <p>لا تخزن Wastoo بيانات البطاقات البنكية الكاملة على خوادمها. وعند توفير خدمات الدفع، تتم معالجة بيانات الدفع من خلال مزود خدمة دفع خارجي وفقاً لشروطه ومعايير الأمان المعمول بها.</p>
                <p>قد تخضع بعض سجلات المعاملات والعمليات لفترات احتفاظ قانونية، حتى بعد إغلاق الحساب.</p>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <SectionHeading number={7} id="notifications" title="الإشعارات والموافقات" icon={ShieldCheck} />
              <div className="space-y-4 text-[15px] leading-8 text-slate-600">
                <p>قد ترسل Wastoo إشعارات ضرورية تتعلق بالحساب، أو طلبات الاستلام، أو المعاملات، أو التغييرات المهمة في الخدمة.</p>
                <p>أما الإشعارات التسويقية والعروض الترويجية، فتتطلب موافقة صريحة ومسبقة من المستخدم.</p>
                <p>يمكن للمستخدم سحب موافقته على الإشعارات التسويقية أو مشاركة الموقع أو أي معالجة اختيارية من خلال إعدادات الحساب أو الوسائل المتاحة داخل المنصة.</p>
                <p>تُسجل الموافقات وتواريخ منحها وسحبها لأغراض إثبات الاختيار وإدارة التفضيلات.</p>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <SectionHeading number={8} id="sharing" title="مشاركة البيانات مع أطراف أخرى" icon={Users} />
              <p className="mb-4 text-[15px] leading-8 text-slate-600">لا تبيع Wastoo البيانات الشخصية للمستخدمين. قد تتم مشاركة البيانات بالقدر الضروري لتقديم الخدمات في الحالات التالية:</p>
              <BulletList items={[
                "مع جامع النفايات المعني لتنفيذ طلب الاستلام.",
                "مع مراكز إعادة التدوير أو الجمعيات عند الحاجة لتنفيذ عملية محددة.",
                "مع مزودي الاستضافة والتخزين والخدمات التقنية.",
                "مع مزودي خدمات الدفع عند تنفيذ المعاملات المالية.",
                "مع مزودي الخرائط والإشعارات وخدمات التصنيف الآلي.",
                "مع الجهات المختصة عندما يفرض القانون ذلك.",
              ]} />
              <p className="mt-5 text-[15px] leading-8 text-slate-600">تُحدد البيانات المشتركة بحسب طبيعة الخدمة، ولا يُفترض أن يحصل الطرف الآخر على وصول غير ضروري إلى بيانات المستخدم.</p>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <SectionHeading number={9} id="security" title="حماية البيانات وأمنها" icon={LockKeyhole} />
              <p className="mb-4 text-[15px] leading-8 text-slate-600">تعمل Wastoo على تطبيق تدابير تقنية وتنظيمية مناسبة لحماية البيانات الشخصية من الوصول غير المصرح به أو التعديل أو الفقدان أو الإفصاح غير المشروع. تشمل التدابير الأمنية المستهدفة، بحسب ما يتم تطبيقه فعلياً:</p>
              <BulletList items={[
                "تشفير البيانات الحساسة المخزنة.",
                "حماية الاتصالات بين المستخدم والمنصة.",
                "تقييد الوصول إلى البيانات وفق الصلاحيات.",
                "حماية الحسابات والجلسات من الاستخدام غير المصرح به.",
                "مراقبة الأنشطة الأمنية وتسجيل العمليات المهمة.",
                "إجراء النسخ الاحتياطي واختبارات الأمان.",
              ]} />
              <p className="mt-5 text-[15px] leading-8 text-slate-600">تدرك Wastoo أنه لا يمكن ضمان أمن مطلق لأي نظام رقمي، لكنها تعمل باستمرار على تقليل المخاطر وتحسين وسائل الحماية.</p>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <SectionHeading number={10} id="retention" title="مدة الاحتفاظ بالبيانات" icon={Trash2} />
              <p className="mb-4 text-[15px] leading-8 text-slate-600">تحتفظ Wastoo بالبيانات الشخصية للمدة اللازمة لتحقيق الأغراض الموضحة في هذه السياسة، أو للمدة التي تفرضها الالتزامات القانونية والتنظيمية. قد تختلف مدة الاحتفاظ بحسب نوع البيانات، ومن ذلك:</p>
              <BulletList items={[
                "بيانات الحساب: طوال فترة نشاط الحساب، والمدة اللازمة بعد إغلاقه لمعالجة الالتزامات المرتبطة به.",
                "وثائق التحقق: للمدة اللازمة للتحقق والوفاء بالالتزامات القانونية.",
                "سجلات المعاملات وتأكيد عمليات الجمع: وفق متطلبات التتبع والاحتفاظ القانونية، وقد تصل مدة بعض سجلات التدقيق إلى سبع سنوات وفق متطلبات المشروع.",
                "بيانات الموقع: للمدة اللازمة لتنفيذ الخدمة أو معالجة النزاعات المرتبطة بها.",
              ]} />
              <p className="mt-5 text-[15px] leading-8 text-slate-600">عند انتهاء الحاجة إلى البيانات، تُحذف أو تُجهّل هويتها متى لم يوجد التزام قانوني يقتضي الاحتفاظ بها.</p>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <SectionHeading number={11} id="rights" title="حقوق المستخدم" icon={Fingerprint} />
              <p className="mb-4 text-[15px] leading-8 text-slate-600">وفقاً للتشريعات الجزائرية المتعلقة بحماية البيانات الشخصية، يمكن للمستخدم ممارسة الحقوق التي يقررها القانون، بما في ذلك، بحسب الحالة:</p>
              <BulletList items={[
                "طلب معرفة البيانات الشخصية التي تتم معالجتها.",
                "طلب الاطلاع على بياناته.",
                "طلب تصحيح البيانات غير الدقيقة.",
                "طلب تحديث البيانات.",
                "طلب حذف البيانات عندما يسمح القانون بذلك.",
                "الاعتراض على بعض عمليات المعالجة وفق الشروط القانونية.",
                "سحب الموافقة على المعالجات التي تعتمد على الموافقة.",
              ]} />
              <div className="mt-5 space-y-4 text-[15px] leading-8 text-slate-600">
                <p>لممارسة هذه الحقوق، يمكن للمستخدم التواصل مع Wastoo عبر بيانات الاتصال الموضحة في نهاية هذه السياسة.</p>
                <p>قد تطلب Wastoo معلومات إضافية للتحقق من هوية مقدم الطلب قبل تنفيذ الطلب.</p>
                <p>لا يمنع طلب الحذف الاحتفاظ بالبيانات التي يتطلب القانون الاحتفاظ بها، مثل بعض سجلات المعاملات أو الوثائق ذات الالتزامات القانونية.</p>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <SectionHeading number={12} id="external-services" title="الخدمات الخارجية ونقل البيانات" icon={Globe2} />
              <div className="space-y-4 text-[15px] leading-8 text-slate-600">
                <p>قد تعتمد Wastoo على خدمات تقنية يقدمها أطراف خارجيون، مثل خدمات الاستضافة والتخزين والخرائط والإشعارات والدفع والتصنيف الآلي.</p>
                {/* <p>قد تتم معالجة بعض البيانات خارج الجزائر بحسب مواقع خوادم مزودي هذه الخدمات.</p> */}
                {/* <p>تعمل Wastoo على تقييم هذه الخدمات واتخاذ الإجراءات القانونية والتنظيمية اللازمة قبل أي نقل للبيانات إلى خارج الجزائر، وفقاً للتشريعات المعمول بها.</p> */}
                <p>تخضع الخدمات الخارجية أيضاً لشروط وسياسات الخصوصية الخاصة بمزوديها.</p>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <SectionHeading number={13} id="minors" title="خصوصية القُصّر" icon={Users} />
              <div className="space-y-4 text-[15px] leading-8 text-slate-600">
                <p>خدمات Wastoo ليست موجهة للأطفال دون السن القانونية اللازمة لاستخدامها بصورة مستقلة.</p>
                <p>إذا تبين أن بيانات طفل قد جُمعت دون وجود الأساس القانوني أو موافقة الممثل القانوني عند اشتراطها، فستتخذ Wastoo الإجراءات المناسبة لمعالجة الوضع.</p>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <SectionHeading number={14} id="updates" title="تعديلات على سياسة الخصوصية" icon={RefreshCw} />
              <div className="space-y-4 text-[15px] leading-8 text-slate-600">
                <p>قد تقوم Wastoo بتحديث هذه السياسة عند إضافة خدمات جديدة أو تغيير طريقة معالجة البيانات أو استجابةً للتعديلات القانونية.</p>
                <p>سيتم نشر النسخة المحدّثة داخل المنصة مع توضيح تاريخ آخر تحديث.</p>
                <p>وعندما يتطلب التغيير موافقة جديدة أو إخطاراً خاصاً، ستتخذ Wastoo الإجراءات المناسبة قبل تطبيقه.</p>
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-emerald-200 bg-emerald-950 p-6 text-white sm:p-8">
              <div id="contact" className="scroll-mt-28">
                <SectionHeading number={15} id="contact-heading" title="التواصل معنا" icon={Building2} inverted />
                <p className="mb-6 text-[15px] leading-8 text-emerald-100">
                  للاستفسارات أو الطلبات المتعلقة بالخصوصية وحماية البيانات الشخصية،
                  يمكن التواصل مع Wastoo عبر:
                </p>
                <dl className="grid gap-3 text-sm sm:grid-cols-2">
                  {[
                    ["الجهة المسؤولة عن المنصة", "Wastoo لتبادل خدمات إعادة التدوير"],
                    ["البريد الإلكتروني", "watoo.team@gmail.com"],
                    ["مسؤول حماية البيانات الشخصية", "watoo.team@gmail.com"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <dt className="mb-1 text-xs text-emerald-300">{label}</dt>
                      <dd className="font-semibold text-white">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 text-sm leading-7 text-emerald-100">
                  تسعى Wastoo إلى معالجة طلبات المستخدمين المتعلقة ببياناتهم الشخصية
                  وفق الإجراءات والآجال القانونية المعمول بها.
                </p>
              </div>
            </section>

            <aside className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-7 text-amber-900">
              <strong className="block mb-1">تنبيه:</strong>
              تم إعداد هذه السياسة لتوضيح ممارسات Wastoo المستهدفة في معالجة البيانات.
              ويجب استكمال بيانات الجهة المسؤولة ومراجعة الممارسات التقنية الفعلية
              والعقود مع مزودي الخدمات قبل نشرها رسمياً.
            </aside>
          </article>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© 2026 Wastoo لتبادل خدمات إعادة التدوير</span>
          <Link href="/login" className="font-semibold text-emerald-700 hover:text-emerald-800">
            العودة إلى تسجيل الدخول
          </Link>
        </div>
      </footer>
    </div>
  );
}
