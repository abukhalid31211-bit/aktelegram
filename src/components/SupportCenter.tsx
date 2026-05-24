import React, { useState } from 'react';
import { Headset, ChevronDown, ChevronUp, Search, Send, MessageSquare, Mail, Phone, BookOpen, FileText, HelpCircle, CheckCircle2 } from 'lucide-react';

const FAQ_ITEMS = [
  { q: 'كيف أضيف حساباً جديداً وما المعلومات المطلوبة؟', a: 'اذهب إلى "إدارة الحسابات" ← "إضافة حساب". ستحتاج إلى API ID وAPI Hash من my.telegram.org، ورقم هاتفك لاستقبال كود التحقق. يمكنك أيضاً إضافة الحساب برقم الهاتف مباشرةً.', cat: 'الحسابات' },
  { q: 'ماذا أفعل إذا تم تقييد حسابي؟', a: 'عند تقييد حساب، يُعرض تنبيه في لوحة الأمان. أوقف جميع العمليات على هذا الحساب فوراً، وانتظر مدة التقييد (عادةً 24-48 ساعة)، ثم راجع إعدادات التأخير وتقليل سرعة العمليات.', cat: 'الحسابات' },
  { q: 'كيف أستخدم حسابات متعددة في نفس الوقت؟', a: 'يدعم النظام إدارة حسابات متعددة في آنٍ واحد. أضف حساباتك من "إدارة الحسابات"، ثم عند تشغيل أي عملية يمكنك اختيار "كل الحسابات النشطة" أو تحديد حسابات معينة من القائمة.', cat: 'الحسابات' },
  { q: 'ما الحد الأقصى لعدد الأعضاء القابلين للاستخراج؟', a: 'يمكن استخراج حتى 10,000 عضو في العملية الواحدة. للحصول على أعداد أكبر، استخدم أكثر من عملية استخراج أو قسّم الاستخراج على دفعات. تأكد من ضبط التأخير المناسب لتجنب قيود تيليجرام.', cat: 'الاستخراج والنقل' },
  { q: 'لماذا لا يمكن استخراج أعضاء مجموعة خاصة؟', a: 'المجموعات الخاصة تقيّد الوصول إلى قائمة الأعضاء. يمكن الاستخراج فقط إذا كان حسابك عضواً أو مشرفاً في المجموعة. المجموعات العامة (Public) يمكن استخراجها دائماً.', cat: 'الاستخراج والنقل' },
  { q: 'ما معنى رسالة "FloodWait"؟', a: 'FloodWait تعني أن تيليجرام فرض تأخيراً مؤقتاً بسبب كثرة الطلبات. يتوقف النظام تلقائياً للمدة المطلوبة ثم يستأنف. لتقليل حدوثها: زد الفاصل الزمني بين العمليات وقلل عدد الأعضاء في كل دفعة.', cat: 'الاستخراج والنقل' },
  { q: 'كيف أحفظ قائمة الأعضاء وأستخدمها لاحقاً؟', a: 'بعد اكتمال الاستخراج، انقر "تصدير" واختر الصيغة المناسبة (CSV/Excel/JSON). لاستخدامها في نقل الأعضاء، اذهب إلى "نقل الأعضاء" ← "استخدام قائمة محفوظة". يمكن أيضاً حفظها مباشرةً من نافذة نتائج الاستخراج.', cat: 'الاستخراج والنقل' },
  { q: 'هل يمكن إرسال رسائل مع صور ومرفقات؟', a: 'نعم، يدعم النظام إرسال الصور والفيديوهات والصوت والملفات مع الرسائل. في "الرسائل والإرسال الجماعي"، انقر على أيقونات المرفقات في محرر الرسائل لإضافة وسائط.', cat: 'الرسائل' },
  { q: 'ما الفرق بين الإرسال الجماعي والإرسال الفردي؟', a: 'الإرسال الجماعي يُرسل رسالة واحدة إلى عدد كبير من المستخدمين دفعةً واحدة. الإرسال الفردي يُرسل رسائل مخصصة لكل مستخدم. الإرسال الجماعي أسرع، بينما الفردي يتيح تخصيص كل رسالة باسم المستلم.', cat: 'الرسائل' },
  { q: 'كيف أنشئ فلتراً ذكياً مخصصاً؟', a: 'اذهب إلى "الفلاتر الذكية" وانقر "+ إنشاء فلتر جديد". أضف شروطاً (مثل: آخر ظهور < 7 أيام، يوجد username، البلد = السعودية)، ثم احفظ الفلتر بأي اسم. يمكن استخدام الفلتر المحفوظ في عمليات الاستخراج والنقل.', cat: 'الفلاتر' },
  { q: 'كيف أجدول عملية نقل تلقائية؟', a: 'اذهب إلى "الجدولة والتشغيل الآلي" ← "+ مهمة جديدة". اختر نوع المهمة (نقل أعضاء)، حدد المصدر والهدف، ثم في الخطوة الثالثة حدد التاريخ والوقت. يدعم النظام المهام المتكررة يومياً أو أسبوعياً.', cat: 'الجدولة' },
  { q: 'ما أنواع البروكسيات المدعومة؟', a: 'يدعم النظام ثلاثة أنواع: HTTP، SOCKS4، وSOCKS5. يُنصح باستخدام SOCKS5 لأفضل أداء وأمان. يمكن إضافة البروكسيات يدوياً أو استيراد قائمة من ملف نصي.', cat: 'البروكسيات' },
  { q: 'كيف أعرف إذا كان البروكسي يعمل؟', a: 'في "إدارة البروكسيات"، انقر على "اختبار الكل" أو على أيقونة الاختبار بجانب أي بروكسي. يعرض النظام حالة الاتصال وسرعة الاستجابة (ms). البروكسيات الخضراء تعمل، والحمراء متوقفة.', cat: 'البروكسيات' },
  { q: 'كيف أصدّر بياناتي وتقاريري؟', a: 'تدعم معظم شاشات النظام تصدير البيانات. ابحث عن زر "تصدير" أو "⬇️" في شريط الأدوات. يمكن التصدير بصيغ CSV، Excel، JSON، أو PDF حسب نوع البيانات.', cat: 'عام' },
  { q: 'أين يتم حفظ بياناتي؟', a: 'تُحفظ جميع بياناتك محلياً في متصفحك (localStorage). لا يتم إرسال أي بيانات خارجية. لنقل بياناتك بين أجهزة، استخدم زر التصدير/الاستيراد في إعدادات النظام.', cat: 'عام' },
  { q: 'كيف أتواصل مع فريق الدعم؟', a: 'يمكنك التواصل معنا عبر التيليجرام @AkTeleSupport أو البريد الإلكتروني support@aktele.com. ساعات الدعم: السبت–الخميس 9 صباحاً – 10 مساءً (توقيت السعودية).', cat: 'عام' },
  { q: 'كيف أُفعّل الوضع الداكن؟', a: 'انقر على "المظهر" في شريط الأدوات العلوي، ثم اختر "داكن" أو "تلقائي (النظام)". سيتذكر النظام اختيارك في جميع الجلسات القادمة.', cat: 'عام' },
  { q: 'هل يمكنني استخدام البرنامج دون إنترنت؟', a: 'يمكن فتح واجهة البرنامج بدون إنترنت (بعد التحميل الأول)، لكن أي عملية تتطلب اتصالاً بتيليجرام لن تعمل. البيانات المحلية (الحسابات المحفوظة، الفلاتر) تبقى متاحة دون إنترنت.', cat: 'عام' },
  { q: 'كيف أُضيف متغيرات في قوالب الرسائل؟', a: 'يدعم النظام المتغيرات التالية داخل قوالب الرسائل: {اسم_المستلم} لاسم المستخدم، {وقت} للوقت الحالي، {تاريخ} للتاريخ، {اسم_المجموعة} لاسم المجموعة. مثال: "مرحباً {اسم_المستلم}، لدينا عرض خاص لك!"', cat: 'الرسائل' },
  { q: 'ما الحد الأقصى لسرعة نقل الأعضاء؟', a: 'يُنصح بعدم تجاوز 50 عضو في الساعة لكل حساب لتجنب القيود. يمكن زيادة السرعة باستخدام حسابات متعددة مع تبديل تلقائي (Rotate). النظام يضبط السرعة تلقائياً عند اكتشاف قيود.', cat: 'الاستخراج والنقل' },
];

const CATEGORIES_F = ['الكل', 'الحسابات', 'الاستخراج والنقل', 'الرسائل', 'الفلاتر', 'الجدولة', 'البروكسيات', 'عام'];

export default function SupportCenter() {
  const [tab, setTab] = useState<'faq' | 'docs' | 'contact'>('faq');
  const [faqSearch, setFaqSearch] = useState('');
  const [faqCat, setFaqCat] = useState('الكل');
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [priority, setPriority] = useState<'normal' | 'medium' | 'urgent'>('normal');
  const [category, setCategory] = useState('تقني');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const filtered = FAQ_ITEMS.filter(f => {
    if (faqCat !== 'الكل' && f.cat !== faqCat) return false;
    if (faqSearch && !f.q.includes(faqSearch) && !f.a.includes(faqSearch)) return false;
    return true;
  });

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !message) { alert('يرجى ملء الموضوع والرسالة'); return; }
    setSent(true);
  };

  const TABS = [
    { id: 'faq', label: 'الأسئلة الشائعة', icon: HelpCircle },
    { id: 'docs', label: 'التوثيق', icon: BookOpen },
    { id: 'contact', label: 'التواصل معنا', icon: MessageSquare },
  ] as const;

  const DOC_SECTIONS = [
    { title: 'البداية السريعة', items: ['إضافة أول حساب تيليجرام', 'إعداد البروكسي', 'استخراج أول قائمة أعضاء'] },
    { title: 'إدارة الحسابات', items: ['إضافة وإدارة الحسابات', 'تسجيل الدخول بـ API', 'التحقق من حالة الحساب'] },
    { title: 'استخراج الأعضاء', items: ['الاستخراج من مجموعة عامة', 'الاستخراج من القنوات', 'الاستخراج بالرقم أو المعرف', 'خيارات التصفية والتصدير'] },
    { title: 'نقل الأعضاء', items: ['إعداد المصدر والهدف', 'فلاتر الأعضاء', 'إعدادات السرعة والدفعات', 'قوائم الأعضاء المحفوظة'] },
    { title: 'الرسائل والإرسال', items: ['إنشاء قالب رسالة', 'إرسال جماعي', 'المتغيرات الديناميكية', 'إدارة القوالب'] },
    { title: 'الفلاتر الذكية', items: ['إنشاء فلتر مخصص', 'شروط الفلترة المتاحة', 'استخدام الفلاتر المحفوظة'] },
    { title: 'الجدولة والتشغيل الآلي', items: ['إنشاء مهمة مجدولة', 'أنواع المهام', 'إعدادات التكرار والتنبيهات'] },
    { title: 'إدارة البروكسيات', items: ['إضافة بروكسي يدوياً', 'استيراد قائمة بروكسيات', 'اختبار وإدارة البروكسيات'] },
  ];

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden">
      <div className="px-6 py-4 border-b border-[#e5e5e5]">
        <h1 className="text-2xl font-semibold text-[#242424]">الدعم الفني</h1>
        <p className="text-sm text-[#616161] mt-1">مركز المساعدة والتوثيق والتواصل مع الفريق</p>
      </div>

      <div className="flex border-b border-[#e5e5e5]">
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 px-6 py-3 text-sm font-medium border-b-2 transition-colors ${tab === t.id ? 'border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f9f9f9]'}`}>
            <t.icon size={16} /> {t.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {tab === 'faq' && (
          <div className="max-w-3xl mx-auto space-y-5">
            <div className="relative">
              <input value={faqSearch} onChange={e => setFaqSearch(e.target.value)}
                placeholder="ابحث في الأسئلة الشائعة..."
                className="w-full pr-10 pl-4 py-2.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4]" />
              <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#616161]" />
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES_F.map(c => (
                <button key={c} onClick={() => setFaqCat(c)} className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${faqCat === c ? 'bg-[#0078d4] text-white' : 'bg-[#f3f3f3] text-[#616161] hover:bg-[#e5e5e5]'}`}>{c}</button>
              ))}
            </div>
            <p className="text-sm text-[#616161]">{filtered.length} سؤال</p>
            <div className="border border-[#e5e5e5] rounded-lg divide-y divide-[#e5e5e5] overflow-hidden">
              {filtered.length === 0 ? (
                <div className="py-12 text-center text-[#616161] text-sm">لا توجد أسئلة مطابقة</div>
              ) : filtered.map((f, i) => (
                <div key={i}>
                  <button onClick={() => setOpenIdx(openIdx === i ? null : i)}
                    className="w-full flex justify-between items-center px-5 py-4 text-sm font-medium text-[#242424] hover:bg-[#f9f9f9] text-right transition-colors">
                    <span>{f.q}</span>
                    {openIdx === i ? <ChevronUp size={18} className="text-[#616161] flex-shrink-0 mr-3" /> : <ChevronDown size={18} className="text-[#616161] flex-shrink-0 mr-3" />}
                  </button>
                  {openIdx === i && (
                    <div className="px-5 py-4 text-sm text-[#616161] bg-[#f9f9f9] border-t border-[#e5e5e5] leading-relaxed">{f.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'docs' && (
          <div className="max-w-5xl mx-auto flex gap-6">
            <div className="w-60 flex-shrink-0 space-y-1">
              {DOC_SECTIONS.map((s, i) => (
                <div key={i}>
                  <p className="text-xs font-semibold text-[#0078d4] uppercase tracking-wide px-3 py-2">{s.title}</p>
                  {s.items.map((item, j) => (
                    <button key={j} className="w-full text-right text-sm text-[#616161] hover:text-[#242424] hover:bg-[#f3f2f1] px-3 py-1.5 rounded-md transition-colors">{item}</button>
                  ))}
                </div>
              ))}
            </div>
            <div className="flex-1 min-w-0">
              <div className="bg-white border border-[#e5e5e5] rounded-lg p-6 shadow-sm">
                <h2 className="text-xl font-bold text-[#242424] mb-2">البداية السريعة</h2>
                <p className="text-sm text-[#616161] mb-6">ابدأ استخدام Ak-TeleMatrix في خطوات بسيطة</p>
                <div className="space-y-6">
                  {[
                    { step: 1, title: 'إضافة حساب تيليجرام', body: 'اذهب إلى "إدارة الحسابات" وانقر "+ إضافة حساب". أدخل API ID وAPI Hash من my.telegram.org، ثم رقم هاتفك لاستقبال كود التحقق. بعد التحقق ستجد حسابك نشطاً في القائمة.' },
                    { step: 2, title: 'إعداد البروكسي (اختياري)', body: 'لحماية حساباتك، اذهب إلى "إدارة البروكسيات" وأضف بروكسي من نوع SOCKS5 أو HTTP. أدخل IP والمنفذ وبيانات الاعتماد إن وُجدت، ثم انقر "اختبار" للتحقق من عمله.' },
                    { step: 3, title: 'استخراج أول قائمة أعضاء', body: 'اذهب إلى "استخراج الأعضاء" وأدخل رابط مجموعة عامة. اختر الحد الأقصى للأعضاء ونوعهم، ثم انقر "بدء الاستخراج". بعد الاكتمال صدّر النتائج بالصيغة التي تريد.' },
                  ].map(s => (
                    <div key={s.step} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-[#0078d4] text-white text-sm font-bold flex items-center justify-center flex-shrink-0">{s.step}</div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#242424] mb-1">{s.title}</h3>
                        <p className="text-sm text-[#616161] leading-relaxed">{s.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-8 pt-4 border-t border-[#e5e5e5]">
                  <button className="flex items-center gap-2 text-sm text-[#616161] hover:text-[#242424]">← إدارة الحسابات</button>
                  <button className="flex items-center gap-2 text-sm text-[#0078d4] hover:text-[#106ebe]">استخراج الأعضاء →</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'contact' && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: MessageSquare, label: 'تيليجرام', value: '@AkTeleSupport', btn: 'فتح تيليجرام', color: 'bg-blue-50 border-blue-200' },
                { icon: Mail, label: 'البريد الإلكتروني', value: 'support@aktele.com', btn: 'إرسال بريد', color: 'bg-green-50 border-green-200' },
                { icon: Phone, label: 'واتساب', value: '+966 5x xxx xxxx', btn: 'فتح واتساب', color: 'bg-emerald-50 border-emerald-200' },
              ].map((c, i) => (
                <div key={i} className={`${c.color} border rounded-lg p-4 text-center space-y-3`}>
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mx-auto shadow-sm">
                    <c.icon size={22} className="text-[#0078d4]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#242424]">{c.label}</p>
                    <p className="text-xs text-[#616161] mt-0.5" dir="ltr">{c.value}</p>
                  </div>
                  <button className="w-full py-1.5 bg-white border border-[#c1c1c1] text-[#242424] text-xs font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">{c.btn}</button>
                </div>
              ))}
            </div>

            {sent ? (
              <div className="flex flex-col items-center justify-center py-12 text-center bg-green-50 rounded-lg border border-green-200">
                <CheckCircle2 size={48} className="text-[#107c10] mb-4" />
                <h3 className="text-lg font-semibold text-[#242424]">تم إرسال طلبك بنجاح!</h3>
                <p className="text-sm text-[#616161] mt-1">سيتواصل معك فريق الدعم خلال 24 ساعة</p>
                <button onClick={() => { setSent(false); setSubject(''); setMessage(''); }} className="mt-4 px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe]">إرسال طلب آخر</button>
              </div>
            ) : (
              <form onSubmit={handleSend} className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm overflow-hidden">
                <div className="px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                  <h2 className="text-base font-semibold text-[#242424] flex items-center gap-2"><FileText size={16} className="text-[#0078d4]" /> نموذج الإبلاغ عن مشكلة</h2>
                </div>
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-[#242424]">الاسم</label>
                      <input value={name} onChange={e => setName(e.target.value)} type="text" placeholder="اسمك" className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-[#242424]">البريد الإلكتروني</label>
                      <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="your@email.com" dir="ltr" className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-[#242424]">الموضوع</label>
                    <input value={subject} onChange={e => setSubject(e.target.value)} type="text" placeholder="عنوان مشكلتك..." className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-[#242424]">الفئة</label>
                      <select value={category} onChange={e => setCategory(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                        {['تقني', 'فوترة وترخيص', 'استفسار عام', 'اقتراح ميزة', 'الإبلاغ عن خطأ'].map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-[#242424]">الأولوية</label>
                      <div className="flex gap-3 pt-1">
                        {([['normal', '⚪ عادي'], ['medium', '🟡 متوسط'], ['urgent', '🔴 عاجل']] as const).map(([v, l]) => (
                          <label key={v} className="flex items-center gap-1.5 text-sm text-[#242424] cursor-pointer">
                            <input type="radio" name="priority" value={v} checked={priority === v} onChange={() => setPriority(v)} className="text-[#0078d4] focus:ring-[#0078d4]" /> {l}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-[#242424]">تفاصيل المشكلة</label>
                    <textarea value={message} onChange={e => setMessage(e.target.value)} rows={5} placeholder="اشرح مشكلتك بالتفصيل، وأضف خطوات إعادة الإنتاج إن أمكن..." className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] resize-none" />
                  </div>
                </div>
                <div className="px-5 py-3 bg-[#f9f9f9] border-t border-[#e5e5e5] flex justify-end gap-3">
                  <button type="button" onClick={() => { setSubject(''); setMessage(''); }} className="px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1]">مسح</button>
                  <button type="submit" className="flex items-center gap-2 px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] shadow-sm">
                    <Send size={16} /> إرسال الطلب
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
