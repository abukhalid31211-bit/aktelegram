import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  ShieldCheck, 
  ShieldAlert, 
  Lock, 
  UserX, 
  Activity, 
  Settings2, 
  Save, 
  RefreshCw, 
  Play,
  AlertTriangle,
  CheckCircle2,
  Info,
  Smartphone,
  Zap,
  Scan
} from 'lucide-react';
import SectionHeader from './SectionHeader';

export default function SecurityManager() {
  const [activeTab, setActiveTab] = useState<'mechanisms' | 'status' | 'restrictions'>('mechanisms');

  // --- Settings State ---
  const defaultSettings = {
    // Smart Limits
    maxPerHour: 50,
    maxPerDay: 300,
    maxPerAccount: 100,
    restPeriodMins: 15,
    switchAccountAfter: 20,
    
    // Human Behavior
    randomDelay: true,
    minDelaySecs: 2,
    maxDelaySecs: 10,
    readBeforeClick: true,
    randomScroll: true,
    variableTyping: true,
    variableWorkHours: true,
    
    // Risk Detection
    detectTempBan: true,
    detectPermBan: true,
    detectRestrictions: true,
    detectVerification: true,
    autoStopOps: true,
    notifyOnDetection: true
  };

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('telegram_security_settings');
    return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem('telegram_security_settings', JSON.stringify(settings));
  }, [settings]);

  const updateSetting = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSaveSettings = () => {
    alert('تم حفظ إعدادات الحماية بنجاح.');
  };

  // --- Accounts Data ---
  const [accounts, setAccounts] = useState<any[]>([]);
  
  useEffect(() => {
    const saved = localStorage.getItem('telegram_accounts');
    if (saved) {
      setAccounts(JSON.parse(saved));
    }
  }, []);

  const restrictedAccounts = accounts.filter(a => a.status === 'محظور' || a.status === 'مقيد');
  const activeAccounts = accounts.filter(a => a.status === 'يعمل' || !a.status);

  // --- Protection Status Logic ---
  let protectionScore = 100;
  if (!settings.randomDelay) protectionScore -= 10;
  if (!settings.autoStopOps) protectionScore -= 15;
  if (settings.maxPerHour > 50) protectionScore -= 10;
  if (settings.maxPerDay > 300) protectionScore -= 10;
  if (restrictedAccounts.length > 0) protectionScore -= (restrictedAccounts.length * 5);

  let protectionLevel = 'ممتاز';
  let protectionColor = 'text-green-600';
  let protectionBg = 'bg-green-50 border-green-200';
  let ProtectionIcon = ShieldCheck;

  if (protectionScore < 60) {
    protectionLevel = 'ضعيف';
    protectionColor = 'text-red-600';
    protectionBg = 'bg-red-50 border-red-200';
    ProtectionIcon = ShieldAlert;
  } else if (protectionScore < 85) {
    protectionLevel = 'متوسط';
    protectionColor = 'text-yellow-600';
    protectionBg = 'bg-yellow-50 border-yellow-200';
    ProtectionIcon = AlertTriangle;
  }

  const recommendations = [];
  if (!settings.randomDelay) recommendations.push('قم بتفعيل "تأخير عشوائي" لمحاكاة السلوك البشري.');
  if (!settings.autoStopOps) recommendations.push('قم بتفعيل "إيقاف العمليات تلقائياً" عند اكتشاف مخاطر.');
  if (settings.maxPerHour > 50) recommendations.push('الحد الأقصى في الساعة مرتفع، يفضل تقليله إلى 50 أو أقل.');
  if (restrictedAccounts.length > 0) recommendations.push('يوجد حسابات مقيدة، يرجى مراجعتها وإيقاف استخدامها مؤقتاً.');
  if (recommendations.length === 0) recommendations.push('إعدادات الحماية لديك مثالية، استمر على هذا النحو.');

  // --- Handlers ---
  const handleCheckStatus = (phone: string) => {
    alert(`جاري فحص حالة الحساب ${phone}...`);
  };

  const handleResume = (phone: string) => {
    alert(`تم إرسال طلب استئناف العمليات للحساب ${phone}.`);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-[#e5e5e5] overflow-hidden">
      {/* Enhanced Section Header */}
      <SectionHeader
        sectionId="security"
        title="نظام الحماية والأمان"
        description="نظام حماية متعدد الطبقات يضمن أمان حساباتك واستمرارية عملك"
        icon={<Shield size={24} />}
        badge={{ text: protectionLevel, type: protectionScore >= 85 ? 'success' : protectionScore >= 60 ? 'warning' : 'error' }}
        actions={[
          {
            label: 'فحص شامل',
            icon: <RefreshCw size={16} />,
            onClick: () => alert('جاري فحص جميع الحسابات...'),
            variant: 'ghost'
          },
          {
            label: 'حفظ الإعدادات',
            icon: <Save size={16} />,
            onClick: handleSaveSettings,
            variant: 'primary'
          }
        ]}
      />

      {/* Header Tabs */}
      <div className="px-6 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5] flex justify-end items-center">
        <div className="flex bg-white rounded-md border border-[#c1c1c1] p-1">
          <button 
            onClick={() => setActiveTab('mechanisms')}
            className={`px-4 py-1.5 text-sm font-medium rounded-sm transition-colors ${activeTab === 'mechanisms' ? 'bg-[#0078d4] text-white' : 'text-[#616161] hover:bg-[#f3f2f1]'}`}
          >
            آليات الحماية
          </button>
          <button 
            onClick={() => setActiveTab('status')}
            className={`px-4 py-1.5 text-sm font-medium rounded-sm transition-colors ${activeTab === 'status' ? 'bg-[#0078d4] text-white' : 'text-[#616161] hover:bg-[#f3f2f1]'}`}
          >
            حالة الحماية
          </button>
          <button 
            onClick={() => setActiveTab('restrictions')}
            className={`px-4 py-1.5 text-sm font-medium rounded-sm transition-colors ${activeTab === 'restrictions' ? 'bg-[#0078d4] text-white' : 'text-[#616161] hover:bg-[#f3f2f1]'}`}
          >
            القيود المفروضة
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 bg-[#f3f2f1]">
        
        {/* 1. Protection Mechanisms */}
        {activeTab === 'mechanisms' && (
          <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-300">
            
            {/* Smart Limits */}
            <div className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm overflow-hidden">
              <div className="px-6 py-4 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                <h2 className="text-lg font-bold text-[#242424] flex items-center gap-2">
                  <Settings2 size={20} className="text-[#0078d4]" />
                  الحدود الذكية
                </h2>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#242424]">الحد الأقصى في الساعة</label>
                  <input type="number" value={settings.maxPerHour} onChange={(e) => updateSetting('maxPerHour', Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#242424]">الحد الأقصى في اليوم</label>
                  <input type="number" value={settings.maxPerDay} onChange={(e) => updateSetting('maxPerDay', Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#242424]">الحد الأقصى لكل حس��ب</label>
                  <input type="number" value={settings.maxPerAccount} onChange={(e) => updateSetting('maxPerAccount', Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#242424]">فترة الراحة (دقائق)</label>
                  <input type="number" value={settings.restPeriodMins} onChange={(e) => updateSetting('restPeriodMins', Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-[#242424]">تبديل الحساب بعد (عملية)</label>
                  <input type="number" value={settings.switchAccountAfter} onChange={(e) => updateSetting('switchAccountAfter', Number(e.target.value))} className="w-full md:w-1/2 px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                </div>
              </div>
            </div>

            {/* Human Behavior */}
            <div className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm overflow-hidden">
              <div className="px-6 py-4 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                <h2 className="text-lg font-bold text-[#242424] flex items-center gap-2">
                  <Activity size={20} className="text-[#0078d4]" />
                  محاكاة السلوك البشري
                </h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center gap-4 pb-4 border-b border-[#e5e5e5]">
                  <label className="flex items-center gap-2 text-sm font-medium text-[#242424] cursor-pointer min-w-[150px]">
                    <input type="checkbox" checked={settings.randomDelay} onChange={(e) => updateSetting('randomDelay', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    تأخير عشوائي
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-[#616161]">الحد الأدنى (ثواني)</span>
                    <input type="number" disabled={!settings.randomDelay} value={settings.minDelaySecs} onChange={(e) => updateSetting('minDelaySecs', Number(e.target.value))} className="w-20 px-2 py-1 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] disabled:bg-[#f3f2f1]" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-[#616161]">الحد الأقصى (ثواني)</span>
                    <input type="number" disabled={!settings.randomDelay} value={settings.maxDelaySecs} onChange={(e) => updateSetting('maxDelaySecs', Number(e.target.value))} className="w-20 px-2 py-1 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] disabled:bg-[#f3f2f1]" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" checked={settings.readBeforeClick} onChange={(e) => updateSetting('readBeforeClick', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    قراءة الرسائل قبل النقر
                  </label>
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" checked={settings.randomScroll} onChange={(e) => updateSetting('randomScroll', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    التمرير العشوائي
                  </label>
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" checked={settings.variableTyping} onChange={(e) => updateSetting('variableTyping', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    كتابة بسرعات متفاوتة
                  </label>
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" checked={settings.variableWorkHours} onChange={(e) => updateSetting('variableWorkHours', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    أوقات عمل متغيرة
                  </label>
                </div>
              </div>
            </div>

            {/* Risk Detection */}
            <div className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm overflow-hidden">
              <div className="px-6 py-4 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                <h2 className="text-lg font-bold text-[#242424] flex items-center gap-2">
                  <ShieldAlert size={20} className="text-[#0078d4]" />
                  الكشف عن المخاطر
                </h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4 border-b border-[#e5e5e5]">
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" checked={settings.detectTempBan} onChange={(e) => updateSetting('detectTempBan', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    كشف الحظر المؤقت
                  </label>
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" checked={settings.detectPermBan} onChange={(e) => updateSetting('detectPermBan', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    كشف الحظر الدائم
                  </label>
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" checked={settings.detectRestrictions} onChange={(e) => updateSetting('detectRestrictions', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    كشف القيود (Spam)
                  </label>
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" checked={settings.detectVerification} onChange={(e) => updateSetting('detectVerification', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    كشف التحقق المطلوب
                  </label>
                </div>
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm font-medium text-[#242424] cursor-pointer">
                    <input type="checkbox" checked={settings.autoStopOps} onChange={(e) => updateSetting('autoStopOps', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    إيقاف العمليات تلقائياً عند اكتشاف خطر
                  </label>
                  <label className="flex items-center gap-2 text-sm font-medium text-[#242424] cursor-pointer">
                    <input type="checkbox" checked={settings.notifyOnDetection} onChange={(e) => updateSetting('notifyOnDetection', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    إرسال إشعار عند الكشف عن خطر
                  </label>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button onClick={handleSaveSettings} className="px-6 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors shadow-sm flex items-center gap-2">
                <Save size={16} />
                حفظ الإعدادات
              </button>
            </div>
          </div>
        )}

        {/* 2. Protection Status */}
        {activeTab === 'status' && (
          <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-300">
            
            {/* Overall Status Card */}
            <div className={`p-6 rounded-xl border ${protectionBg} flex items-center justify-between shadow-sm`}>
              <div className="flex items-center gap-4">
                <div className={`w-16 h-16 rounded-full bg-white flex items-center justify-center ${protectionColor} shadow-sm`}>
                  <ProtectionIcon size={32} />
                </div>
                <div>
                  <h2 className={`text-2xl font-bold ${protectionColor}`}>حالة الحماية: {protectionLevel}</h2>
                  <p className="text-sm text-[#616161] mt-1">مؤشر الحماية العام بناءً على الإعدادات وحالة الحسابات</p>
                </div>
              </div>
              <div className="text-center">
                <span className={`text-4xl font-bold ${protectionColor}`}>{protectionScore}%</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-lg border border-[#e5e5e5] shadow-sm flex items-center gap-3">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><Smartphone size={20} /></div>
                <div>
                  <p className="text-sm text-[#616161]">إجمالي الحسابات</p>
                  <p className="text-xl font-bold text-[#242424]">{accounts.length}</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-[#e5e5e5] shadow-sm flex items-center gap-3">
                <div className="p-3 bg-green-50 text-green-600 rounded-lg"><CheckCircle2 size={20} /></div>
                <div>
                  <p className="text-sm text-[#616161]">حسابات آمنة</p>
                  <p className="text-xl font-bold text-[#242424]">{activeAccounts.length}</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-[#e5e5e5] shadow-sm flex items-center gap-3">
                <div className="p-3 bg-red-50 text-red-600 rounded-lg"><UserX size={20} /></div>
                <div>
                  <p className="text-sm text-[#616161]">حسابات مقيدة/محظورة</p>
                  <p className="text-xl font-bold text-red-600">{restrictedAccounts.length}</p>
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm overflow-hidden">
              <div className="px-6 py-4 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                <h2 className="text-lg font-bold text-[#242424] flex items-center gap-2">
                  <Info size={20} className="text-[#0078d4]" />
                  التوصيات لتحسين الحماية
                </h2>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  {recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-[#242424]">
                      <CheckCircle2 size={16} className={protectionScore === 100 ? "text-green-600 mt-0.5" : "text-[#0078d4] mt-0.5"} />
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        )}

        {/* 3. Imposed Restrictions */}
        {activeTab === 'restrictions' && (
          <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-300">
            <div className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm overflow-hidden">
              <div className="px-6 py-4 bg-[#f9f9f9] border-b border-[#e5e5e5] flex justify-between items-center">
                <h2 className="text-lg font-bold text-[#242424] flex items-center gap-2">
                  <Lock size={20} className="text-red-600" />
                  القيود المفروضة على الحسابات
                </h2>
                <span className="px-3 py-1 bg-red-100 text-red-800 text-xs font-bold rounded-full">
                  {restrictedAccounts.length} حساب مقيد
                </span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-right">
                  <thead className="bg-[#f3f2f1] text-[#616161] border-b border-[#e5e5e5]">
                    <tr>
                      <th className="px-4 py-3 font-medium">الحساب</th>
                      <th className="px-4 py-3 font-medium">نوع القيد</th>
                      <th className="px-4 py-3 font-medium">تاريخ البدء</th>
                      <th className="px-4 py-3 font-medium">تاريخ الانتهاء</th>
                      <th className="px-4 py-3 font-medium text-center">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e5e5]">
                    {restrictedAccounts.length > 0 ? restrictedAccounts.map((acc, idx) => (
                      <tr key={idx} className="hover:bg-[#f9f9f9]">
                        <td className="px-4 py-3 font-medium text-[#0078d4]" dir="ltr">{acc.phone}</td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-0.5 bg-red-100 text-red-800 rounded text-xs font-medium">
                            {acc.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-[#616161]" dir="ltr">2026-02-20</td>
                        <td className="px-4 py-3 text-[#616161]" dir="ltr">{acc.status === 'محظور' ? 'دائم' : '2026-03-01'}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-2">
                            <button 
                              onClick={() => handleCheckStatus(acc.phone)}
                              className="px-3 py-1.5 bg-white border border-[#c1c1c1] text-[#242424] text-xs font-medium rounded hover:bg-[#f3f2f1] transition-colors flex items-center gap-1"
                            >
                              <RefreshCw size={14} /> فحص الحالة
                            </button>
                            <button 
                              onClick={() => handleResume(acc.phone)}
                              disabled={acc.status === 'محظور'}
                              className="px-3 py-1.5 bg-white border border-[#0078d4] text-[#0078d4] text-xs font-medium rounded hover:bg-blue-50 transition-colors flex items-center gap-1 disabled:opacity-50 disabled:border-[#c1c1c1] disabled:text-[#c1c1c1]"
                            >
                              <Play size={14} /> استئناف العمليات
                            </button>
                          </div>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={5} className="px-4 py-16 text-center text-[#616161]">
                          <div className="flex flex-col items-center justify-center">
                            <ShieldCheck size={48} className="text-green-500 mb-4" />
                            <p className="text-lg font-medium text-[#242424]">لا توجد أي قيود مفروضة</p>
                            <p className="text-sm mt-1">جميع الحسابات تعمل بشكل سليم وآمن</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
