import React, { useState } from 'react';
import { Shield, Users, Network, Rocket, CheckCircle2, ArrowLeft, ArrowRight, X } from 'lucide-react';

interface Props { onComplete: () => void; }

const STEPS = ['مرحباً بك', 'إضافة حساب', 'إعداد البروكسي', 'جاهز للبدء'];

export default function OnboardingWizard({ onComplete }: Props) {
  const [step, setStep] = useState(0);
  const [phone, setPhone] = useState('');
  const [apiId, setApiId] = useState('');
  const [apiHash, setApiHash] = useState('');
  const [proxyIp, setProxyIp] = useState('');
  const [proxyPort, setProxyPort] = useState('');

  const handleNext = () => { if (step < 3) setStep(step + 1); else onComplete(); };
  const handleSkip = () => onComplete();

  const features = [
    { icon: Users, title: 'إدارة الأعضاء', desc: 'استخراج ونقل أعضاء المجموعات بسهولة' },
    { icon: Shield, title: 'الأمان والحماية', desc: 'نظام متكامل لحماية حساباتك من القيود' },
    { icon: Network, title: 'إدارة البروكسيات', desc: 'دعم كامل لبروكسيات HTTP، SOCKS4، SOCKS5' },
  ];

  return (
    <div className="min-h-screen w-full bg-[#f3f3f3] flex items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-[560px] bg-white rounded-xl shadow-lg border border-[#e5e5e5] overflow-hidden">
        <div className="px-8 pt-8 pb-0">
          <div className="flex items-center justify-between mb-6">
            <div className="flex gap-2">
              {STEPS.map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                    i < step ? 'bg-[#107c10] border-[#107c10] text-white' :
                    i === step ? 'border-[#0078d4] text-[#0078d4]' :
                    'border-[#e5e5e5] text-[#c1c1c1]'
                  }`}>
                    {i < step ? <CheckCircle2 size={14} /> : i + 1}
                  </div>
                  {i < STEPS.length - 1 && <div className={`h-0.5 w-8 transition-all ${i < step ? 'bg-[#107c10]' : 'bg-[#e5e5e5]'}`} />}
                </div>
              ))}
            </div>
            <button onClick={handleSkip} className="p-1.5 hover:bg-[#f3f2f1] rounded-md text-[#616161] transition-colors">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="px-8 pb-8">
          {step === 0 && (
            <div className="text-center space-y-6">
              <div className="w-20 h-20 rounded-2xl bg-[#0078d4] flex items-center justify-center mx-auto shadow-lg">
                <Rocket size={40} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#242424]">مرحباً بك في Ak-TeleMatrix!</h2>
                <p className="text-sm text-[#616161] mt-2">نظام إدارة تيليجرام الاحترافي — دعنا نساعدك على البدء بسرعة</p>
              </div>
              <div className="space-y-3 text-right">
                {features.map((f, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-[#f9f9f9] rounded-lg border border-[#e5e5e5]">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <f.icon size={20} className="text-[#0078d4]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#242424]">{f.title}</p>
                      <p className="text-xs text-[#616161] mt-0.5">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-[#242424]">إضافة أول حساب تيليجرام</h2>
                <p className="text-sm text-[#616161] mt-1">يمكنك تخطي هذه الخطوة وإضافة الحساب لاحقاً من "إدارة الحسابات"</p>
              </div>
              <div className="p-3 bg-blue-50 border border-blue-100 rounded-md text-xs text-[#0078d4]">
                💡 احصل على API ID وAPI Hash من <span className="font-mono font-bold">my.telegram.org</span>
              </div>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[#242424]">رقم الهاتف</label>
                  <input value={phone} onChange={e => setPhone(e.target.value)} type="text" placeholder="+966501234567" dir="ltr"
                    className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4]" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-[#242424]">API ID</label>
                    <input value={apiId} onChange={e => setApiId(e.target.value)} type="text" placeholder="12345678" dir="ltr"
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-[#242424]">API Hash</label>
                    <input value={apiHash} onChange={e => setApiHash(e.target.value)} type="text" placeholder="abc123..." dir="ltr"
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-[#242424]">إعداد البروكسي (اختياري)</h2>
                <p className="text-sm text-[#616161] mt-1">البروكسي يحمي حساباتك ويتجنب القيود الجغرافية</p>
              </div>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[#242424]">نوع البروكسي</label>
                  <select className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                    <option>HTTP</option><option>SOCKS4</option><option>SOCKS5</option>
                  </select>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2 space-y-1.5">
                    <label className="text-sm font-medium text-[#242424]">عنوان IP</label>
                    <input value={proxyIp} onChange={e => setProxyIp(e.target.value)} type="text" placeholder="192.168.1.1" dir="ltr"
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-[#242424]">المنفذ</label>
                    <input value={proxyPort} onChange={e => setProxyPort(e.target.value)} type="text" placeholder="8080" dir="ltr"
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                <CheckCircle2 size={48} className="text-[#107c10]" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#242424]">أنت جاهز للبدء!</h2>
                <p className="text-sm text-[#616161] mt-2">تم إعداد نظامك بنجاح. يمكنك الآن الاستفادة من جميع مميزات Ak-TeleMatrix</p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-right">
                {['استخراج الأعضاء', 'نقل الأعضاء', 'إرسال الرسائل', 'الفلاتر الذكية'].map(f => (
                  <div key={f} className="flex items-center gap-2 p-3 bg-green-50 border border-green-100 rounded-lg text-sm text-[#107c10] font-medium">
                    <CheckCircle2 size={16} /> {f}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-between items-center mt-8 pt-6 border-t border-[#e5e5e5]">
            <button onClick={handleSkip} className="text-sm text-[#616161] hover:text-[#242424] transition-colors">
              تخطي الإعداد
            </button>
            <div className="flex gap-3">
              {step > 0 && (
                <button onClick={() => setStep(step - 1)} className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
                  <ArrowRight size={16} /> السابق
                </button>
              )}
              <button onClick={handleNext} className="flex items-center gap-2 px-6 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors shadow-sm">
                {step === 3 ? 'ابدأ الاستخدام' : <>{step === 1 || step === 2 ? 'التالي' : 'هيا نبدأ'} <ArrowLeft size={16} /></>}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
