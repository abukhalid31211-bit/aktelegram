import React, { useState } from 'react';
import { Eye, EyeOff, Shield, KeyRound, LogIn } from 'lucide-react';

interface Props { onLogin: () => void; }

export default function LoginScreen({ onLogin }: Props) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [licenseMode, setLicenseMode] = useState(false);
  const [licenseKey, setLicenseKey] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (licenseMode) {
      if (!licenseKey.trim()) { setError('يرجى إدخال مفتاح الترخيص'); return; }
      setLoading(true);
      setTimeout(() => { setLoading(false); if (remember) localStorage.setItem('ak_session', '1'); onLogin(); }, 1200);
      return;
    }
    if (!username.trim() || !password.trim()) { setError('يرجى إدخال اسم المستخدم وكلمة المرور'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (username === 'admin' && password === 'admin') {
        if (remember) localStorage.setItem('ak_session', '1');
        onLogin();
      } else {
        setError('اسم المستخدم أو كلمة المرور غير صحيحة');
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full bg-[#f3f3f3] flex flex-col items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-[440px]">
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-2xl bg-[#0078d4] flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Shield size={40} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-[#242424]">Ak-TeleMatrix System</h1>
          <p className="text-sm text-[#616161] mt-1">نظام إدارة تيليجرام الاحترافي</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 border border-[#e5e5e5]">
          <div className="flex bg-[#f3f3f3] rounded-lg p-1 mb-6">
            <button onClick={() => setLicenseMode(false)} className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${!licenseMode ? 'bg-white shadow-sm text-[#0078d4]' : 'text-[#616161] hover:text-[#242424]'}`}>
              تسجيل دخول
            </button>
            <button onClick={() => setLicenseMode(true)} className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${licenseMode ? 'bg-white shadow-sm text-[#0078d4]' : 'text-[#616161] hover:text-[#242424]'}`}>
              مفتاح الترخيص
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {!licenseMode ? (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#242424]">اسم المستخدم</label>
                  <input
                    type="text"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    placeholder="أدخل اسم المستخدم"
                    className="w-full px-3 py-2.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all"
                    autoComplete="username"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#242424]">كلمة المرور</label>
                  <div className="relative">
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="أدخل كلمة المرور"
                      className="w-full px-3 py-2.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all pl-10"
                      autoComplete="current-password"
                    />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#616161] hover:text-[#242424]">
                      {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    تذكرني
                  </label>
                  <button type="button" className="text-sm text-[#0078d4] hover:text-[#106ebe]">نسيت كلمة المرور؟</button>
                </div>
              </>
            ) : (
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#242424] flex items-center gap-2">
                  <KeyRound size={16} className="text-[#0078d4]" />
                  مفتاح الترخيص
                </label>
                <input
                  type="text"
                  value={licenseKey}
                  onChange={e => setLicenseKey(e.target.value)}
                  placeholder="XXXX-XXXX-XXXX-XXXX"
                  className="w-full px-3 py-2.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all font-mono tracking-widest text-center"
                  dir="ltr"
                />
                <p className="text-xs text-[#616161]">أدخل مفتاح الترخيص الذي حصلت عليه عند الشراء</p>
                <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer mt-2">
                  <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                  حفظ الجلسة
                </label>
              </div>
            )}

            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
                <span>⚠️</span> {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors shadow-sm flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? (
                <><span className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> جاري التحقق...</>
              ) : (
                <><LogIn size={18} /> {licenseMode ? 'تفعيل الترخيص' : 'تسجيل الدخول'}</>
              )}
            </button>
          </form>

          {!licenseMode && (
            <p className="text-xs text-center text-[#616161] mt-4">
              للتجربة: المستخدم <span className="font-mono text-[#0078d4]">admin</span> / كلمة المرور <span className="font-mono text-[#0078d4]">admin</span>
            </p>
          )}
        </div>

        <p className="text-center text-xs text-[#616161] mt-6">
          الإصدار v1.0.0 &nbsp;|&nbsp; © 2026 Ak-TeleMatrix
        </p>
      </div>
    </div>
  );
}
