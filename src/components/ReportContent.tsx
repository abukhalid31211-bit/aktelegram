import React, { useState } from 'react';
import { Flag, AlertTriangle, X, CheckCircle2, Plus, Search, Clock, ChevronDown, Shield, ExternalLink, RefreshCw, Users } from 'lucide-react';

type ReportType = 'spam' | 'violence' | 'fake' | 'porn' | 'copyright' | 'drugs' | 'terrorism' | 'fraud';
type ReportStatus = 'pending' | 'processing' | 'done' | 'rejected';

interface Report {
  id: number; type: ReportType; target: string; targetType: string;
  reason: string; count: number; status: ReportStatus; createdAt: string;
  updatedAt: string; accountUsed: string;
}

const REPORT_TYPES: { id: ReportType; label: string; description: string; emoji: string }[] = [
  { id: 'spam', label: 'رسائل مزعجة', description: 'إرسال رسائل غير مرغوب فيها أو دعاية ترويجية', emoji: '📩' },
  { id: 'fake', label: 'انتحال هوية', description: 'ادعاء شخصية أو مؤسسة أخرى', emoji: '🎭' },
  { id: 'violence', label: 'عنف وتهديد', description: 'محتوى يحرض على العنف أو التهديد', emoji: '⚔️' },
  { id: 'porn', label: 'محتوى إباحي', description: 'نشر مواد إباحية غير مصرح بها', emoji: '🔞' },
  { id: 'drugs', label: 'تعاطي المخدرات', description: 'الترويج للمخدرات أو بيعها', emoji: '💊' },
  { id: 'terrorism', label: 'إرهاب', description: 'دعم أو تحريض على الأعمال الإرهابية', emoji: '⚠️' },
  { id: 'fraud', label: 'احتيال مالي', description: 'عمليات نصب واحتيال مالي', emoji: '💸' },
  { id: 'copyright', label: 'انتهاك حقوق', description: 'نشر محتوى مقرصن بدون إذن', emoji: '©️' },
];

const STATUS_INFO: Record<ReportStatus, { label: string; color: string; bg: string }> = {
  pending:    { label: 'قيد الانتظار', color: 'text-yellow-700', bg: 'bg-yellow-100' },
  processing: { label: 'جاري المعالجة', color: 'text-blue-700',   bg: 'bg-blue-100' },
  done:       { label: 'تمت المعالجة',  color: 'text-green-700',  bg: 'bg-green-100' },
  rejected:   { label: 'مرفوض',         color: 'text-red-700',    bg: 'bg-red-100' },
};

const MOCK_REPORTS: Report[] = [
  { id: 1, type: 'spam', target: '@spam_channel_xyz', targetType: 'قناة', reason: 'إرسال رسائل ترويجية يومياً لآلاف المستخدمين', count: 50, status: 'processing', createdAt: '2026-05-23 14:20', updatedAt: '2026-05-23 15:10', accountUsed: 'حساب +9665xxx' },
  { id: 2, type: 'fraud', target: '@fake_investment_bot', targetType: 'بوت', reason: 'يدعي استثمارات بعائد يومي وهمي', count: 100, status: 'done', createdAt: '2026-05-22 10:00', updatedAt: '2026-05-22 18:30', accountUsed: 'حساب +9665xxx' },
  { id: 3, type: 'fake', target: 't.me/fake_ministry_channel', targetType: 'قناة', reason: 'تنتحل صفة جهة حكومية رسمية', count: 75, status: 'pending', createdAt: '2026-05-24 09:15', updatedAt: '2026-05-24 09:15', accountUsed: 'حساب +9715xxx' },
];

export default function ReportContent() {
  const [tab, setTab] = useState<'report' | 'history' | 'guide'>('report');
  const [step, setStep] = useState(1);
  const [reports, setReports] = useState<Report[]>(MOCK_REPORTS);
  const [searchQ, setSearchQ] = useState('');

  const [selectedType, setSelectedType] = useState<ReportType | null>(null);
  const [targetLink, setTargetLink] = useState('');
  const [targetType, setTargetType] = useState('قناة');
  const [reason, setReason] = useState('');
  const [count, setCount] = useState('10');
  const [account, setAccount] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const accounts = JSON.parse(localStorage.getItem('telegram_accounts') || '[]');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedType || !targetLink || !reason) { alert('يرجى ملء جميع الحقول المطلوبة'); return; }
    setSubmitting(true);
    setTimeout(() => {
      const newReport: Report = {
        id: reports.length + 1,
        type: selectedType,
        target: targetLink,
        targetType,
        reason,
        count: Number(count),
        status: 'pending',
        createdAt: new Date().toLocaleString('ar'),
        updatedAt: new Date().toLocaleString('ar'),
        accountUsed: account || 'حساب افتراضي',
      };
      setReports(prev => [newReport, ...prev]);
      setSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  const resetForm = () => {
    setSubmitted(false);
    setStep(1);
    setSelectedType(null);
    setTargetLink('');
    setReason('');
    setCount('10');
  };

  const filteredReports = reports.filter(r =>
    !searchQ || r.target.includes(searchQ) || r.reason.includes(searchQ)
  );

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden">
      <div className="px-6 py-4 border-b border-[#e5e5e5]">
        <h1 className="text-2xl font-semibold text-[#242424]">الإبلاغ عن المحتوى</h1>
        <p className="text-sm text-[#616161] mt-1">أداة الإبلاغ الجماعي عن الحسابات والقنوات المسيئة</p>
      </div>

      <div className="flex border-b border-[#e5e5e5]">
        {([['report', 'إبلاغ جديد', Flag], ['history', 'السجل', Clock], ['guide', 'الإرشادات', Shield]] as const).map(([id, label, Icon]) => (
          <button key={id} onClick={() => setTab(id)} className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors ${tab === id ? 'border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:text-[#242424]'}`}>
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {tab === 'report' && (
          <div className="max-w-2xl mx-auto">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center bg-green-50 rounded-lg border border-green-200 space-y-4">
                <CheckCircle2 size={56} className="text-[#107c10]" />
                <div>
                  <h3 className="text-xl font-bold text-[#242424]">تم تقديم البلاغ بنجاح!</h3>
                  <p className="text-sm text-[#616161] mt-1">سيتم مراجعة بلاغك من قبل تيليجرام خلال 24-72 ساعة</p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setTab('history')} className="px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1]">عرض السجل</button>
                  <button onClick={resetForm} className="px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe]">بلاغ جديد</button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  {[1, 2, 3].map(s => (
                    <div key={s} className="flex items-center gap-2">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        step > s ? 'bg-[#107c10] text-white' : step === s ? 'bg-[#0078d4] text-white' : 'bg-[#e5e5e5] text-[#616161]'
                      }`}>{step > s ? <CheckCircle2 size={14} /> : s}</div>
                      <span className={`text-xs font-medium ${step >= s ? 'text-[#242424]' : 'text-[#c1c1c1]'}`}>
                        {s === 1 ? 'نوع البلاغ' : s === 2 ? 'تفاصيل الهدف' : 'إعدادات الإرسال'}
                      </span>
                      {s < 3 && <div className={`h-0.5 w-8 ${step > s ? 'bg-[#107c10]' : 'bg-[#e5e5e5]'}`} />}
                    </div>
                  ))}
                </div>

                {step === 1 && (
                  <div className="space-y-4">
                    <h3 className="text-base font-semibold text-[#242424]">اختر سبب الإبلاغ</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {REPORT_TYPES.map(rt => (
                        <button key={rt.id} type="button" onClick={() => setSelectedType(rt.id)}
                          className={`flex items-start gap-3 p-4 border-2 rounded-lg text-right transition-all ${selectedType === rt.id ? 'border-[#0078d4] bg-blue-50' : 'border-[#e5e5e5] hover:border-[#c1c1c1] bg-white'}`}>
                          <span className="text-2xl flex-shrink-0">{rt.emoji}</span>
                          <div>
                            <p className={`text-sm font-semibold ${selectedType === rt.id ? 'text-[#0078d4]' : 'text-[#242424]'}`}>{rt.label}</p>
                            <p className="text-xs text-[#616161] mt-0.5 leading-snug">{rt.description}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-end mt-4">
                      <button onClick={() => selectedType ? setStep(2) : alert('اختر سبب الإبلاغ')}
                        className="px-6 py-2.5 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] shadow-sm">
                        التالي ←
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5">
                    <h3 className="text-base font-semibold text-[#242424]">تفاصيل المحتوى المُبلَّغ عنه</h3>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-[#242424]">رابط أو معرّف الهدف *</label>
                      <input value={targetLink} onChange={e => setTargetLink(e.target.value)} type="text"
                        placeholder="@channel_name أو t.me/username أو رابط منشور..." dir="ltr"
                        className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-[#242424]">نوع الهدف</label>
                      <div className="flex gap-3">
                        {['قناة', 'مجموعة', 'مستخدم', 'بوت', 'منشور'].map(t => (
                          <button key={t} type="button" onClick={() => setTargetType(t)}
                            className={`px-3 py-1.5 text-sm font-medium rounded-md border transition-colors ${targetType === t ? 'bg-[#0078d4] text-white border-[#0078d4]' : 'bg-white border-[#c1c1c1] text-[#242424] hover:bg-[#f3f2f1]'}`}>
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-[#242424]">وصف تفصيلي للمشكلة *</label>
                      <textarea value={reason} onChange={e => setReason(e.target.value)} rows={4}
                        placeholder="اشرح سبب الإبلاغ بالتفصيل — كلما كان الوصف أوضح كلما كانت المعالجة أسرع..."
                        className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] resize-none" />
                    </div>
                    <div className="flex justify-between">
                      <button onClick={() => setStep(1)} className="px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1]">← السابق</button>
                      <button onClick={() => targetLink && reason ? setStep(3) : alert('أكمل جميع الحقول المطلوبة')}
                        className="px-6 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] shadow-sm">التالي ←</button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="text-base font-semibold text-[#242424]">إعدادات الإرسال الجماعي</h3>

                    <div className="p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg space-y-2">
                      <h4 className="text-sm font-semibold text-[#242424]">ملخص البلاغ</h4>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div><span className="text-[#616161]">نوع البلاغ: </span><span className="font-medium text-[#242424]">{REPORT_TYPES.find(r => r.id === selectedType)?.label}</span></div>
                        <div><span className="text-[#616161]">نوع الهدف: </span><span className="font-medium text-[#242424]">{targetType}</span></div>
                        <div className="col-span-2"><span className="text-[#616161]">الهدف: </span><span className="font-medium text-[#242424] break-all" dir="ltr">{targetLink}</span></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-sm font-medium text-[#242424]">عدد البلاغات</label>
                        <input value={count} onChange={e => setCount(e.target.value)} type="number" min="1" max="200"
                          className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                        <p className="text-xs text-[#616161]">يُستخدم حساب مختلف لكل بلاغ</p>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-sm font-medium text-[#242424]">الحساب المستخدم</label>
                        <select value={account} onChange={e => setAccount(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                          <option value="">كل الحسابات النشطة</option>
                          {accounts.map((a: any) => <option key={a.id} value={a.id}>{a.name}</option>)}
                        </select>
                      </div>
                    </div>

                    <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-xs text-yellow-800 flex gap-2">
                      <AlertTriangle size={16} className="flex-shrink-0 mt-0.5 text-yellow-600" />
                      <span>يُستخدم هذا الإبلاغ لمواجهة المحتوى المسيء فقط. الإساءة في استخدام أداة الإبلاغ قد تعرّض حساباتك للقيود.</span>
                    </div>

                    <div className="flex justify-between">
                      <button type="button" onClick={() => setStep(2)} className="px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1]">← السابق</button>
                      <button type="submit" disabled={submitting}
                        className="flex items-center gap-2 px-6 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 shadow-sm disabled:opacity-70">
                        {submitting ? <><RefreshCw size={14} className="animate-spin" /> جاري الإرسال...</> : <><Flag size={14} /> إرسال {count} بلاغ</>}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        )}

        {tab === 'history' && (
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <input value={searchQ} onChange={e => setSearchQ(e.target.value)} placeholder="بحث في البلاغات..."
                  className="w-full pr-4 pl-4 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
              </div>
            </div>
            <div className="grid grid-cols-4 gap-3 text-center text-sm">
              {(['pending', 'processing', 'done', 'rejected'] as ReportStatus[]).map(s => (
                <div key={s} className={`${STATUS_INFO[s].bg} rounded-lg p-3 border border-[#e5e5e5]`}>
                  <p className={`text-xl font-bold ${STATUS_INFO[s].color}`}>{reports.filter(r => r.status === s).length}</p>
                  <p className="text-xs text-[#616161] mt-0.5">{STATUS_INFO[s].label}</p>
                </div>
              ))}
            </div>
            <div className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm divide-y divide-[#e5e5e5] overflow-hidden">
              {filteredReports.length === 0 ? (
                <div className="py-12 text-center text-[#616161] text-sm">لا توجد بلاغات</div>
              ) : filteredReports.map(r => (
                <div key={r.id} className="flex items-start gap-4 px-5 py-4 hover:bg-[#f9f9f9] transition-colors">
                  <div className="text-2xl flex-shrink-0">{REPORT_TYPES.find(rt => rt.id === r.type)?.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <p className="text-sm font-semibold text-[#242424]">{REPORT_TYPES.find(rt => rt.id === r.type)?.label}</p>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${STATUS_INFO[r.status].bg} ${STATUS_INFO[r.status].color}`}>{STATUS_INFO[r.status].label}</span>
                      <span className="text-xs text-[#616161]">{r.targetType}</span>
                    </div>
                    <p className="text-xs text-[#0078d4] font-mono mb-1" dir="ltr">{r.target}</p>
                    <p className="text-xs text-[#616161] line-clamp-1">{r.reason}</p>
                  </div>
                  <div className="text-right text-xs text-[#616161] flex-shrink-0">
                    <p className="font-semibold text-[#242424]">{r.count} بلاغ</p>
                    <p>{r.createdAt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'guide' && (
          <div className="max-w-2xl mx-auto space-y-5">
            <div className="p-5 bg-blue-50 border border-blue-200 rounded-lg">
              <h2 className="text-base font-semibold text-[#0078d4] mb-2 flex items-center gap-2"><Shield size={18} /> كيف تعمل أداة الإبلاغ</h2>
              <p className="text-sm text-[#242424] leading-relaxed">تستخدم الأداة حساباتك النشطة لإرسال بلاغات متعددة على المحتوى المسيء. البلاغات الجماعية تزيد من فرص مراجعة تيليجرام بشكل أسرع وأكثر جدية.</p>
            </div>
            {[
              { title: '✅ متى تُبلّغ؟', items: ['القنوات التي تنشر محتوى إباحياً أو عنيفاً', 'البوتات والحسابات المخصصة للاحتيال والنصب', 'حسابات تنتحل صفة مؤسسات أو شخصيات رسمية', 'القنوات التي تروج للمخدرات أو الأنشطة غير المشروعة'] },
              { title: '❌ متى لا تُبلّغ؟', items: ['المخالفات الشخصية البسيطة مع أفراد معروفين لك', 'الخلافات الشخصية أو الدعاوى القانونية المستمرة', 'المحتوى الذي لا يخالف شروط الخدمة رسمياً', 'الإبلاغ الكيدي أو بغرض الإضرار بمستخدمين شرفاء'] },
              { title: '⚙️ نصائح لتحقيق أفضل نتيجة', items: ['كلما زاد عدد البلاغات من حسابات مختلفة كلما كانت المعالجة أسرع', 'اذكر تفاصيل دقيقة ومثبتة في وصف البلاغ', 'أرفق روابط المنشورات المسيئة تحديداً وليس فقط اسم القناة', 'انتظر 48-72 ساعة قبل الإبلاغ مجدداً عن نفس الهدف'] },
            ].map(section => (
              <div key={section.title} className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm overflow-hidden">
                <div className="px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                  <h3 className="text-sm font-semibold text-[#242424]">{section.title}</h3>
                </div>
                <ul className="p-5 space-y-2">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[#616161]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0078d4] flex-shrink-0 mt-1.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
