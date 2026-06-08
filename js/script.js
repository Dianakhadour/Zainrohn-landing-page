/* ───── STATE ───── */
let lang = 'en';
let theme = 'dark';

/* ───── TRANSLATIONS ───── */
const T = {
  en: {
    logoSub: 'For Financial Services LLC',
    langBtn: 'عربي',
    'nav-about': 'About', 'nav-services': 'Services', 'nav-leadership': 'Leadership',
    'nav-team': 'Team', 'nav-clients': 'Clients', 'nav-contact': 'Contact',
    'mnav-about': 'About', 'mnav-services': 'Services', 'mnav-leadership': 'Leadership',
    'mnav-team': 'Team', 'mnav-clients': 'Clients', 'mnav-contact': 'Contact',
    'h-eyebrow': 'Financial Accounting & Advisory',
    'h-sub': 'For Financial Services LLC',
    'h-tagline': '"Where Financial Expertise Meets Exceptional Service"',
    's1': 'Years Combined Experience', 's2': 'Major Clients', 's3': 'Service Categories', 's4': 'Countries Worldwide',
    'h-cta1': 'Our Services', 'h-cta2': 'Get In Touch',
    'ab-eyebrow': 'Who We Are', 'ab-title': 'About Zainrohn',
    'ab-p1': 'Zainrohn for Financial Services LLC is a professional limited liability company providing assurance, accounting, consulting, financial advisory, tax, and financial services to clients inside Syria and worldwide.',
    'ab-p2': 'We combine deep technical expertise with a modern, client-centric approach — delivering clarity, precision and confidence to every business we serve.',
    'v1': 'Integrity', 'v2': 'Professionalism', 'v3': 'Client Focus', 'v4': 'Service Quality', 'v5': 'Partnership',
    'mv1-label': 'Our Vision', 'mv2-label': 'Our Mission', 'mv3-label': 'Company Details',
    'mv1-text': 'To redefine professional financial services through a modern, expert-led approach that empowers every business we serve to grow with clarity and confidence.',
    'mv2-text': 'We combine professional expertise with modern thinking to provide accurate, reliable financial services — helping companies achieve their goals with confidence.',
    'mv3-emp': '12 Full-Time Employees',
    'mv3-addr': 'Tala Tower – 3rd Floor – Office No. 44<br>Western Villas – Mazzeh – Damascus – Syria',
    'sv-eyebrow': 'What We Offer', 'sv-title': 'Our Services',
    'sc1-title': 'Audit & Assurance', 'sc1-desc': 'Independent assurance with Big-4 expertise, ensuring compliance with international standards.',
    'sc1-t1': 'Statutory Audit', 'sc1-t2': 'IFRS 9 Validation', 'sc1-t3': 'Specialized Audit', 'sc1-t4': 'Internal Audit',
    'sc2-title': 'Accounting Services', 'sc2-desc': 'From bookkeeping to strategic Virtual CFO — keeping your finances precise and insightful.',
    'sc2-t1': 'Bookkeeping', 'sc2-t2': 'Virtual CFO', 'sc2-t3': 'Financial Reporting', 'sc2-t4': 'Accounting Advisory',
    'sc3-title': 'Taxation', 'sc3-desc': 'End-to-end tax compliance and optimization, locally and internationally.',
    'sc3-t1': 'Tax Accounting', 'sc3-t2': 'Tax Consulting', 'sc3-t3': 'VAT & Return Filing', 'sc3-t4': 'Real Estate Tax',
    'sc4-title': 'Advisory', 'sc4-desc': 'Strategic advice powered by deep IFRS expertise — navigating complex financial decisions.',
    'sc4-t1': 'IFRS Standards', 'sc4-t2': 'Due Diligence', 'sc4-t3': 'Business Valuation', 'sc4-t4': 'Feasibility Study',
    'sc5-title': 'Business Training', 'sc5-desc': 'Tailored programs building financial capability — from accounting fundamentals to advanced IFRS workshops.',
    'sc5-t1': 'IFRS Workshops', 'sc5-t2': 'Accounting Fundamentals', 'sc5-t3': 'Financial Capability',
    'ld-eyebrow': 'Co-Founder & CEO', 'ld-title': 'Leadership', 'ld-name': 'Ahmad Al Nouri',
    'ld-role': 'CEO & Co-Founder · Partner Acting as Manager',
    'ld-bio': 'Ahmad brings over 19 years of professional experience in financial services, including 14 years at Ernst & Young in the Assurance Department as Audit Manager. His expertise spans banking, real estate development, construction, manufacturing, NGOs, retail, hotels, restaurants, and brokerage firms.',
    'cert1': 'Certified Public Accountant<br>License No. 3257 — Guam, USA',
    'cert2': 'Certified Management Accountant<br>IMA Global · ID No. 1133632',
    'cert3': 'Syrian Certified Public Accountant<br>License No. 11/511',
    'cert4': 'QuickBooks ProAdvisor<br>4+ Years · QuickBooks Online',
    'ey-label': 'Ernst & Young',
    'ey-sub': 'Assurance Department · Audit Manager<br>Banking · Real Estate · Construction · Manufacturing · NGO · Retail',
    'tm-eyebrow': 'Our People', 'tm-title': 'Meet the Team',
    'tm-r1': 'Assistant Manager', 'tm-e1': '7 Years Experience',
    'tm-r2': 'Senior', 'tm-e2': '4 Years Experience',
    'tm-r3': 'Accountant', 'tm-e3': '4 Years Experience',
    'tm-r4': 'Marketing & Admin', 'tm-e4': '1 Year Experience',
    'tm-r5': 'Accountant', 'tm-e5': '2 Years Experience',
    'tm-r6': 'Accountant', 'tm-e6': '1 Year Experience',
    'cl-eyebrow': 'Who We Serve', 'cl-title': 'Major Clients',
    'tab-intl': 'International', 'tab-local': 'Local — Syria',
    'th-company': 'Company', 'th-industry': 'Industry', 'th-service': 'Service', 'th-location': 'Location',
    'th-company2': 'Company', 'th-industry2': 'Industry', 'th-service2': 'Service',
    'ct-eyebrow': 'Get In Touch', 'ct-title': 'Contact Us',
    'ct-web-label': 'Website', 'ct-email-label': 'Email', 'ct-phone-label': 'Phone & WhatsApp', 'ct-addr-label': 'Office Address',
    'ct-addr-val': 'Tala Tower – 3rd Floor – Office No. 44<br>Western Villas – Mazzeh – Damascus – Syria',
    'cta-h3': 'Let\'s Work Together',
    'cta-p': 'Whether you need audit services, tax advisory, or a virtual CFO — our team of certified professionals is ready to help your business grow with clarity and confidence.',
    'cta-email-btn': 'Send Email', 'cta-wa-btn': 'WhatsApp',
    'ft-brand-sub': 'For Financial Services LLC',
    'ft-desc': 'Professional financial services — assurance, accounting, consulting, advisory, and tax — for clients in Syria and worldwide.',
    'ft-col1': 'Navigation', 'ft-col2': 'Contact',
    'ft-l1': 'About', 'ft-l2': 'Services', 'ft-l3': 'Leadership', 'ft-l4': 'Team', 'ft-l5': 'Clients', 'ft-l6': 'Contact',
    'ft-copy': '© 2026 Zainrohn for Financial Services LLC. All rights reserved.',
    'ft-lic': 'CPA License No. 3257 — Guam, USA',
  },
  ar: {
    logoSub: 'لخدمات الأعمال المالية ش.م.م',
    langBtn: 'EN',
    'nav-about': 'من نحن', 'nav-services': 'خدماتنا', 'nav-leadership': 'القيادة',
    'nav-team': 'الفريق', 'nav-clients': 'العملاء', 'nav-contact': 'تواصل معنا',
    'mnav-about': 'من نحن', 'mnav-services': 'خدماتنا', 'mnav-leadership': 'القيادة',
    'mnav-team': 'الفريق', 'mnav-clients': 'العملاء', 'mnav-contact': 'تواصل معنا',
    'h-eyebrow': 'المحاسبة المالية والاستشارات',
    'h-sub': 'لخدمات الأعمال المالية ش.م.م',
    'h-tagline': '"حيث تلتقي الخبرة المالية بالخدمة الاستثنائية"',
    's1': 'سنوات خبرة مشتركة', 's2': 'عميل رئيسي', 's3': 'فئات خدمات', 's4': 'دول حول العالم',
    'h-cta1': 'خدماتنا', 'h-cta2': 'تواصل معنا',
    'ab-eyebrow': 'من نحن', 'ab-title': 'عن زينرون',
    'ab-p1': 'زينرون لخدمات الأعمال المالية ش.م.م هي شركة ذات مسؤولية محدودة متخصصة تقدم خدمات التدقيق والمحاسبة والاستشارات والاستشارات المالية والضرائب والخدمات المالية للعملاء داخل سوريا وعلى مستوى العالم.',
    'ab-p2': 'نجمع بين الخبرة التقنية العميقة والنهج العصري المرتكز على العميل — لتقديم الوضوح والدقة والثقة لكل عمل نخدمه.',
    'v1': 'النزاهة', 'v2': 'الاحترافية', 'v3': 'التركيز على العميل', 'v4': 'جودة الخدمة', 'v5': 'الشراكة',
    'mv1-label': 'رؤيتنا', 'mv2-label': 'مهمتنا', 'mv3-label': 'تفاصيل الشركة',
    'mv1-text': 'إعادة تعريف الخدمات المالية المهنية من خلال نهج عصري يقوده الخبراء يُمكّن كل عمل نخدمه من النمو بوضوح وثقة.',
    'mv2-text': 'نجمع بين الخبرة المهنية والتفكير العصري لتقديم خدمات مالية دقيقة وموثوقة — تساعد الشركات على تحقيق أهدافها بثقة.',
    'mv3-emp': '12 موظفاً بدوام كامل',
    'mv3-addr': 'برج تالا – الطابق الثالث – مكتب رقم 44<br>الفلل الغربية – المزة – دمشق – سوريا',
    'sv-eyebrow': 'ما نقدمه', 'sv-title': 'خدماتنا',
    'sc1-title': 'التدقيق والتأكيد', 'sc1-desc': 'تأكيد مستقل بخبرة مستوى Big-4، يضمن الامتثال للمعايير الدولية.',
    'sc1-t1': 'التدقيق القانوني', 'sc1-t2': 'التحقق من IFRS 9', 'sc1-t3': 'التدقيق المتخصص', 'sc1-t4': 'التدقيق الداخلي',
    'sc2-title': 'خدمات المحاسبة', 'sc2-desc': 'من مسك الدفاتر إلى الرئيس المالي الافتراضي الاستراتيجي — لإبقاء أموالك دقيقة وواضحة.',
    'sc2-t1': 'مسك الدفاتر', 'sc2-t2': 'رئيس مالي افتراضي', 'sc2-t3': 'التقارير المالية', 'sc2-t4': 'الاستشارة المحاسبية',
    'sc3-title': 'الضرائب', 'sc3-desc': 'امتثال ضريبي شامل وتحسين محلياً ودولياً.',
    'sc3-t1': 'المحاسبة الضريبية', 'sc3-t2': 'الاستشارة الضريبية', 'sc3-t3': 'ضريبة القيمة المضافة', 'sc3-t4': 'ضريبة العقارات',
    'sc4-title': 'الاستشارات', 'sc4-desc': 'نصائح استراتيجية مدعومة بخبرة IFRS العميقة — للتنقل في القرارات المالية المعقدة.',
    'sc4-t1': 'معايير IFRS', 'sc4-t2': 'العناية الواجبة', 'sc4-t3': 'تقييم الأعمال', 'sc4-t4': 'دراسة الجدوى',
    'sc5-title': 'التدريب المهني', 'sc5-desc': 'برامج مخصصة لبناء القدرة المالية — من أساسيات المحاسبة إلى ورش عمل IFRS المتقدمة.',
    'sc5-t1': 'ورش عمل IFRS', 'sc5-t2': 'أساسيات المحاسبة', 'sc5-t3': 'القدرة المالية',
    'ld-eyebrow': 'المؤسس المشارك والرئيس التنفيذي', 'ld-title': 'القيادة', 'ld-name': 'أحمد النوري',
    'ld-role': 'الرئيس التنفيذي والمؤسس المشارك · شريك يعمل كمدير',
    'ld-bio': 'يمتلك أحمد أكثر من 19 عاماً من الخبرة المهنية في الخدمات المالية، منها 14 عاماً في Ernst & Young في قسم التدقيق كمدير تدقيق. تشمل خبرته المصارف والتطوير العقاري والبناء والتصنيع والمنظمات غير الحكومية والتجزئة والفنادق والمطاعم وشركات الوساطة.',
    'cert1': 'محاسب قانوني معتمد<br>رخصة رقم 3257 — غوام، الولايات المتحدة',
    'cert2': 'محاسب إداري معتمد<br>IMA عالمي · رقم العضوية 1133632',
    'cert3': 'محاسب قانوني معتمد سوري<br>رخصة رقم 11/511',
    'cert4': 'مستشار QuickBooks المعتمد<br>أكثر من 4 سنوات · QuickBooks Online',
    'ey-label': 'Ernst & Young',
    'ey-sub': 'قسم التأكيد · مدير التدقيق<br>المصارف · العقارات · البناء · التصنيع · المنظمات غير الحكومية · التجزئة',
    'tm-eyebrow': 'فريقنا', 'tm-title': 'تعرف على الفريق',
    'tm-r1': 'مساعد مدير', 'tm-e1': '7 سنوات خبرة',
    'tm-r2': 'محاسب أول', 'tm-e2': '4 سنوات خبرة',
    'tm-r3': 'محاسب', 'tm-e3': '4 سنوات خبرة',
    'tm-r4': 'تسويق وإدارة', 'tm-e4': 'سنة خبرة',
    'tm-r5': 'محاسب', 'tm-e5': 'سنتا خبرة',
    'tm-r6': 'محاسب', 'tm-e6': 'سنة خبرة',
    'cl-eyebrow': 'من نخدم', 'cl-title': 'العملاء الرئيسيون',
    'tab-intl': 'دولي', 'tab-local': 'محلي — سوريا',
    'th-company': 'الشركة', 'th-industry': 'القطاع', 'th-service': 'الخدمة المقدمة', 'th-location': 'الموقع',
    'th-company2': 'الشركة', 'th-industry2': 'القطاع', 'th-service2': 'الخدمة المقدمة',
    'ct-eyebrow': 'تواصل معنا', 'ct-title': 'اتصل بنا',
    'ct-web-label': 'الموقع الإلكتروني', 'ct-email-label': 'البريد الإلكتروني', 'ct-phone-label': 'الهاتف وواتساب', 'ct-addr-label': 'عنوان المكتب',
    'ct-addr-val': 'برج تالا – الطابق الثالث – مكتب رقم 44<br>الفلل الغربية – المزة – دمشق – سوريا',
    'cta-h3': 'لنعمل معاً',
    'cta-p': 'سواء كنت بحاجة إلى خدمات التدقيق أو الاستشارة الضريبية أو رئيس مالي افتراضي — فريقنا من المحترفين المعتمدين مستعد لمساعدة عملك على النمو بوضوح وثقة.',
    'cta-email-btn': 'أرسل بريداً إلكترونياً', 'cta-wa-btn': 'واتساب',
    'ft-brand-sub': 'لخدمات الأعمال المالية ش.م.م',
    'ft-desc': 'خدمات مالية مهنية — تدقيق ومحاسبة واستشارات وضرائب — للعملاء في سوريا وحول العالم.',
    'ft-col1': 'التنقل', 'ft-col2': 'التواصل',
    'ft-l1': 'من نحن', 'ft-l2': 'خدماتنا', 'ft-l3': 'القيادة', 'ft-l4': 'الفريق', 'ft-l5': 'العملاء', 'ft-l6': 'اتصل بنا',
    'ft-copy': '© 2026 زينرون لخدمات الأعمال المالية ش.م.م. جميع الحقوق محفوظة.',
    'ft-lic': 'رخصة CPA رقم 3257 — غوام، الولايات المتحدة',
  }
};

/* ───── TRANSLATE ───── */
function applyLang(l) {
  const t = T[l];
  Object.keys(t).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = t[id];
  });
  const html = document.documentElement;
  if (l === 'ar') {
    html.setAttribute('lang', 'ar');
    html.setAttribute('dir', 'rtl');
    document.body.classList.add('rtl');
  } else {
    html.setAttribute('lang', 'en');
    html.setAttribute('dir', 'ltr');
    document.body.classList.remove('rtl');
  }
}

function toggleLang() {
  lang = lang === 'en' ? 'ar' : 'en';
  applyLang(lang);
}

/* ───── THEME ───── */
function toggleTheme() {
  theme = theme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('themeIcon').textContent = theme === 'dark' ? '☀' : '☾';
}

/* ───── NAV SCROLL ───── */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (window.scrollY > 40) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

/* ───── MOBILE NAV ───── */
function toggleMobileNav() {
  document.getElementById('mobileNav').classList.toggle('open');
}
function closeMobileNav() {
  document.getElementById('mobileNav').classList.remove('open');
}

/* ───── TABS ───── */
function switchTab(id, btn) {
  document.querySelectorAll('.client-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('panel-' + id).classList.add('active');
  btn.classList.add('active');
}

/* ───── SCROLL REVEAL ───── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ───── INIT ───── */
applyLang('en');