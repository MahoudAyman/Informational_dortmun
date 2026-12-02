import Link from 'next/link';

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface RelatedLink {
  href: string;
  title: string;
  desc: string;
}

export interface ServiceSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ServiceStep {
  title: string;
  text: string;
}

export interface ServicePageProps {
  slug: string;
  serviceName: string;
  serviceType: string;
  h1: string;
  intro: string[];
  sections: ServiceSection[];
  steps: ServiceStep[];
  faqs: ServiceFaq[];
  related: RelatedLink[];
}

const SITE_URL = 'https://dortmun.site';
const AREA_SERVED = [
  'القاهرة الكبرى',
  'الجيزة',
  'العاصمة الإدارية الجديدة',
  'الإسكندرية والساحل الشمالي',
  'جميع محافظات مصر',
];

// كل صفحات الخدمات العشر — النصوص منسوخة حرفياً من بلوك «خدماتنا بالتفصيل» في الصفحة الرئيسية.
const ALL_SERVICES: { href: string; title: string; desc: string }[] = [
  {
    href: '/takseer-hammamat',
    title: 'تكسير حمامات',
    desc: 'تجريد وتكسير الحمام حتى الطوب الأحمر، وتسليمه جاهزاً للتشطيب.',
  },
  {
    href: '/takseer-matabekh',
    title: 'تكسير مطابخ',
    desc: 'تجريد وتكسير المطبخ القديم، مع تكسير حوائط وتوسيع.',
  },
  {
    href: '/takseer-seramik',
    title: 'تكسير سيراميك',
    desc: 'تكسير سيراميك الحوائط والأرضيات وتشييله.',
  },
  {
    href: '/hadm-takseer-buyoot',
    title: 'هدم وتكسير بيوت',
    desc: 'هدم كامل للبيوت والفلل مع تأمين الموقع وتنظيفه.',
  },
  {
    href: '/ommal-takseer',
    title: 'عمال تكسير',
    desc: 'عمال تكسير مدربون على الهيلتي والكمبروسر.',
  },
  {
    href: '/ommal-tashween',
    title: 'عمال تشوين',
    desc: 'عمال تشوين رملة وأسمنت للأدوار العليا بالأوناش.',
  },
  {
    href: '/tashween-ramla-asmant',
    title: 'تشوين رملة وأسمنت',
    desc: 'رملة مغسولة وأسمنت بورتلاندي وسن، مع رفع بالأوناش.',
  },
  {
    href: '/nadafat-mawaqe',
    title: 'نظافة مواقع ورفع أنقاض',
    desc: 'رفع الردش بسيارات مرخصة وتسليم الموقع نظيفاً.',
  },
  {
    href: '/saer-takseer-seramik',
    title: 'سعر تكسير سيراميك',
    desc: 'عوامل سعر تكسير السيراميك، والمعاينة المجانية قبل تحديد السعر.',
  },
  {
    href: '/saer-takseer-heetan',
    title: 'سعر تكسير حيطان',
    desc: 'عوامل سعر تكسير الحيطان، والفحص الهندسي قبل تحديد السعر.',
  },
];

export default function ServicePage({
  slug,
  serviceName,
  serviceType,
  h1,
  intro,
  sections,
  steps,
  faqs,
  related,
}: ServicePageProps) {
  const pageUrl = `${SITE_URL}/${slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: serviceName,
        serviceType,
        url: pageUrl,
        provider: {
          '@type': 'GeneralContractor',
          '@id': `${SITE_URL}/#organization`,
          name: 'شركة دورتمون للمقاولات والتوريدات العامة',
          url: SITE_URL,
          email: 'info@dortmun.site',
          telephone: ['+201029046651', '+201035633986'],
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'شارع التسعين الجنوبي، التجمع الخامس',
            addressLocality: 'القاهرة الجديدة',
            addressRegion: 'القاهرة',
            postalCode: '11835',
            addressCountry: 'EG',
          },
        },
        areaServed: AREA_SERVED.map((name) => ({
          '@type': 'AdministrativeArea',
          name,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'الرئيسية',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'خدماتنا',
            item: `${SITE_URL}/services`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: serviceName,
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen bg-white dark:bg-[#0a1628] text-slate-900 dark:text-white transition-colors duration-300 pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="مسار التنقل" className="mb-8 text-xs sm:text-sm font-bold text-slate-500 dark:text-gray-400">
            <Link href="/" className="hover:text-[#D4A843]">
              الرئيسية
            </Link>
            <span className="mx-2 text-[#D4A843]">/</span>
            <Link href="/services" className="hover:text-[#D4A843]">
              خدماتنا
            </Link>
            <span className="mx-2 text-[#D4A843]">/</span>
            <span className="text-slate-900 dark:text-white">{serviceName}</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-black mb-6 leading-tight text-slate-900 dark:text-white">
            {h1}
          </h1>

          {intro.map((p, i) => (
            <p key={i} className="text-base sm:text-lg text-slate-700 dark:text-gray-200 leading-relaxed mb-5">
              {p}
            </p>
          ))}

          {/* CTA */}
          <div className="flex flex-wrap gap-4 my-10">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-black text-[#0a1628] bg-gradient-to-r from-[#FDE68A] via-[#D4A843] to-[#B8922E] rounded-2xl shadow-xl hover:brightness-110 transition-all"
            >
              طلب عرض سعر
            </Link>
            <a
              href="tel:+201029046651"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-slate-800 dark:text-white bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 rounded-2xl hover:border-[#D4A843] transition-all"
            >
              اتصل بنا: <span dir="ltr">01029046651</span>
            </a>
          </div>

          {sections.map((section, i) => (
            <section key={i} className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-black mb-4 text-slate-900 dark:text-white">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, j) => (
                <p key={j} className="text-base text-slate-700 dark:text-gray-200 leading-relaxed mb-4">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-3 mt-4">
                  {section.bullets.map((b, k) => (
                    <li key={k} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-200">
                      <span className="w-5 h-5 rounded-full bg-[#D4A843]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-[#D4A843] text-xs font-black">✓</span>
                      </span>
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Steps */}
          <section className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-black mb-6 text-slate-900 dark:text-white">
              إزاي بيتم الشغل؟ خطوات التنفيذ
            </h2>
            <ol className="space-y-4">
              {steps.map((step, i) => (
                <li
                  key={i}
                  className="flex gap-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-5"
                >
                  <span className="w-9 h-9 rounded-full bg-[#D4A843] text-[#0a1628] font-black flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-black text-slate-900 dark:text-white mb-1">{step.title}</h3>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-gray-300 leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* FAQ */}
          <section className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-black mb-6 text-slate-900 dark:text-white">
              أسئلة شائعة عن {serviceName}
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-5"
                >
                  <h3 className="font-black text-slate-900 dark:text-white mb-2">{faq.q}</h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-gray-300 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Related services */}
          <section className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-black mb-6 text-slate-900 dark:text-white">
              خدمات مرتبطة ممكن تحتاجها
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block bg-white dark:bg-[#0d1f3c] border border-slate-200 dark:border-white/10 rounded-2xl p-5 hover:border-[#D4A843] transition-all"
                >
                  <span className="block font-black text-slate-900 dark:text-white mb-2">
                    {link.title}
                  </span>
                  <span className="block text-sm text-slate-600 dark:text-gray-300 leading-relaxed">
                    {link.desc}
                  </span>
                </Link>
              ))}
            </div>
            <p className="mt-6 text-sm sm:text-base">
              <Link href="/" className="font-bold text-[#D4A843] hover:underline">
                العودة إلى الرئيسية
              </Link>
              <span className="text-slate-500 dark:text-gray-400"> — أو تصفح </span>
              <Link href="/services" className="font-bold text-[#D4A843] hover:underline">
                كل خدمات دورتمون
              </Link>
            </p>
          </section>

          {/* All services */}
          <section className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-black mb-6 text-slate-900 dark:text-white">
              كل خدمات دورتمون
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {ALL_SERVICES.filter((s) => s.href !== `/${slug}`).map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="block bg-white dark:bg-[#0d1f3c] border border-slate-200 dark:border-white/10 rounded-2xl p-5 hover:border-[#D4A843] transition-all"
                >
                  <span className="block font-black text-slate-900 dark:text-white mb-2">
                    {s.title}
                  </span>
                  <span className="block text-sm text-slate-600 dark:text-gray-300 leading-relaxed">
                    {s.desc}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Trust line */}
          <section className="bg-[#D4A843]/10 border border-[#D4A843]/30 rounded-3xl p-6 text-center">
            <p className="text-sm sm:text-base font-bold text-slate-800 dark:text-gray-100 leading-relaxed">
              شركة دورتمون مسجلة ضريبياً برقم 781-865-344 وتصدر فواتير ضريبية معتمدة.
              المعاينة مجانية، والرد خلال 24 ساعة، والمتابعة مباشرة مع إدارة المشاريع.
            </p>
            <p className="text-sm text-slate-600 dark:text-gray-300 mt-3">
              للتواصل: <a href="tel:+201029046651" className="font-bold" dir="ltr">01029046651</a>
              {' — '}
              <a href="tel:+201035633986" className="font-bold" dir="ltr">01035633986</a>
              {' — '}
              <a href="mailto:info@dortmun.site" className="font-bold">info@dortmun.site</a>
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
