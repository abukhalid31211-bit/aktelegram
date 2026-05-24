import React, { useState, useEffect } from 'react';
import {
  Plus,
  Download,
  Upload,
  Trash2,
  RefreshCw,
  CheckCircle,
  Search,
  Filter,
  RotateCcw,
  MoreVertical,
  Edit,
  Eye,
  LogOut,
  X,
  Smartphone,
  QrCode,
  FileJson,
  Image as ImageIcon,
  UploadCloud,
  ShieldAlert,
  Clock,
  Settings,
  BarChart2,
  User,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function AccountsManager() {
  const [accounts, setAccounts] = useState<any[]>(() => {
    const saved = localStorage.getItem('telegram_accounts');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('telegram_accounts', JSON.stringify(accounts));
  }, [accounts]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<any>(null);
  
  const [isImportSystemOpen, setIsImportSystemOpen] = useState(false);
  const [importTab, setImportTab] = useState('single');

  // Import System Modals State
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [showTwoFactorModal, setShowTwoFactorModal] = useState(false);
  const [showBulkVerificationModal, setShowBulkVerificationModal] = useState(false);
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [showResultsModal, setShowResultsModal] = useState(false);

  // Add Modal State
  const [addTab, setAddTab] = useState<'phone' | 'qr' | 'session'>('phone');
  const [qrTimeLeft, setQrTimeLeft] = useState(120);
  
  // Form State
  const [countryCode, setCountryCode] = useState('+966');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [sessionString, setSessionString] = useState('');
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [codeSent, setCodeSent] = useState(false);

  // View Modal State
  const [viewTab, setViewTab] = useState<'info' | 'stats' | 'settings'>('info');

  useEffect(() => {
    let timer: any;
    if (isAddModalOpen && addTab === 'qr' && qrTimeLeft > 0) {
      timer = setInterval(() => setQrTimeLeft(prev => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [isAddModalOpen, addTab, qrTimeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleSendCode = () => {
    if (!phoneNumber) return alert('يرجى إدخال رقم الهاتف أولاً');
    setIsSendingCode(true);
    
    // Simulate API call for UI delivery
    setTimeout(() => {
      setIsSendingCode(false);
      setCodeSent(true);
      alert('تم إرسال طلب الكود بنجاح.\n\n(ملاحظة هامة للمطور: هذه واجهة أمامية جاهزة للتسليم. الإرسال الفعلي لرسائل تيليجرام يتطلب ربط النظام برمجياً مع Telegram API باستخدام API_ID و API_HASH عبر خادم خلفي Backend أو مكتبات مثل GramJS).');
    }, 1500);
  };

  const handleAddAccount = () => {
    if (addTab === 'phone' && !phoneNumber) return alert('يرجى إدخال رقم الهاتف');
    if (addTab === 'session' && !sessionString) return alert('يرجى إدخال سلسلة الجلسة');

    const newAccount = {
      id: Date.now(),
      name: addTab === 'phone' ? `حساب جديد` : 'حساب مستورد',
      username: `@user_${Math.floor(Math.random() * 10000)}`,
      phone: addTab === 'phone' ? `${countryCode}${phoneNumber}` : '+000000000000',
      status: 'نشط',
      groupsJoined: 0,
      groupsMax: 50,
      proxy: '',
      lastActive: new Date().toISOString().split('T')[0],
      avatar: ''
    };

    setAccounts([newAccount, ...accounts]);
    setIsAddModalOpen(false);
    setPhoneNumber('');
    setSessionString('');
    setCodeSent(false);
  };

  const handleDeleteAccount = (id: number) => {
    if (window.confirm('هل أنت متأكد من حذف هذا الحساب؟')) {
      setAccounts(accounts.filter(acc => acc.id !== id));
    }
  };

  const handleDeleteSelected = () => {
    if (accounts.length === 0) return;
    if (window.confirm('هل أنت متأكد من حذف جميع الحسابات؟ (للتجربة)')) {
      setAccounts([]);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-[#e5e5e5] overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-[#e5e5e5]">
        <h1 className="text-2xl font-semibold text-[#242424]">إدارة الحسابات</h1>
        <p className="text-sm text-[#616161] mt-1">جميع حسابات تيليجرام المضافة إلى النظام</p>
      </div>

      {/* Toolbar */}
      <div className="px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5] flex flex-wrap gap-2 items-center">
        <button 
          onClick={() => setIsImportSystemOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#107c10] text-white text-sm font-medium rounded-md hover:bg-[#0b5a0b] transition-colors"
        >
          🧩 نظام إضافة واستيراد الحسابات
        </button>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors"
        >
          <Plus size={16} />
          إضافة حساب
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
          <Upload size={16} />
          استيراد
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
          <Download size={16} />
          تصدير
        </button>
        <button 
          onClick={handleDeleteSelected}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-red-300 text-red-600 text-sm font-medium rounded-md hover:bg-red-50 transition-colors"
        >
          <Trash2 size={16} />
          حذف
        </button>
        <div className="w-px h-6 bg-[#c1c1c1] mx-2"></div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
          <RefreshCw size={16} />
          تحديث
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
          <CheckCircle size={16} />
          فحص
        </button>
      </div>

      {/* Search & Filter */}
      <div className="px-5 py-4 border-b border-[#e5e5e5] grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-[#242424]">البحث</label>
          <div className="relative">
            <input 
              type="text" 
              placeholder="ابحث في الحسابات..." 
              className="w-full pl-3 pr-10 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all"
            />
            <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#616161] pointer-events-none" />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-[#242424]">الحالة</label>
          <select className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all">
            <option>الكل</option>
            <option>نشط</option>
            <option>محدود</option>
            <option>محظور</option>
            <option>غير متصل</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-[#242424]">المجموعة</label>
          <select className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all">
            <option>الكل</option>
            <option>التسويق</option>
            <option>الدعم</option>
          </select>
        </div>
        <div className="flex gap-2">
          <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors">
            <Filter size={16} />
            تطبيق
          </button>
          <button className="flex items-center justify-center px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors" title="إعادة تعيين">
            <RotateCcw size={16} />
          </button>
        </div>
      </div>

      {/* DataGrid */}
      <div className="flex-1 overflow-auto">
        <table className="w-full text-sm text-right">
          <thead className="bg-[#f9f9f9] text-[#616161] border-b border-[#e5e5e5] sticky top-0 z-10">
            <tr>
              <th className="px-4 py-3 font-medium w-12">
                <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
              </th>
              <th className="px-4 py-3 font-medium">الحساب</th>
              <th className="px-4 py-3 font-medium">الرقم</th>
              <th className="px-4 py-3 font-medium">الحالة</th>
              <th className="px-4 py-3 font-medium">المجموعات</th>
              <th className="px-4 py-3 font-medium">البروكسي</th>
              <th className="px-4 py-3 font-medium">آخر نشاط</th>
              <th className="px-4 py-3 font-medium">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e5e5e5]">
            {accounts.length > 0 ? accounts.map((acc) => (
              <tr key={acc.id} className="hover:bg-[#f3f2f1] transition-colors group">
                <td className="px-4 py-3">
                  <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#e5e5e5] flex items-center justify-center overflow-hidden flex-shrink-0">
                      {acc.avatar ? <img src={acc.avatar} alt={acc.name} className="w-full h-full object-cover" /> : <User size={20} className="text-[#616161]" />}
                    </div>
                    <div>
                      <div className="font-medium text-[#242424]">{acc.name}</div>
                      <div className="text-xs text-[#616161]">{acc.username}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-[#242424]" dir="ltr">{acc.phone}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                    acc.status === 'نشط' ? 'bg-green-100 text-green-800' :
                    acc.status === 'محدود' ? 'bg-yellow-100 text-yellow-800' :
                    acc.status === 'محظور' ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {acc.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-[#616161]">{acc.groupsJoined} / {acc.groupsMax}</td>
                <td className="px-4 py-3 text-[#616161]">{acc.proxy || 'بدون بروكسي'}</td>
                <td className="px-4 py-3 text-[#616161]">{acc.lastActive}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 text-[#0078d4] hover:bg-blue-50 rounded-md transition-colors" title="تعديل">
                      <Edit size={16} />
                    </button>
                    <button 
                      onClick={() => { setSelectedAccount(acc); setIsViewModalOpen(true); }}
                      className="p-1.5 text-[#616161] hover:bg-[#e5e5e5] rounded-md transition-colors" title="عرض">
                      <Eye size={16} />
                    </button>
                    <button className="p-1.5 text-orange-600 hover:bg-orange-50 rounded-md transition-colors" title="تسجيل خروج">
                      <LogOut size={16} />
                    </button>
                    <button 
                      onClick={() => handleDeleteAccount(acc.id)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors" title="حذف">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={8} className="px-4 py-12 text-center text-[#616161]">
                  <div className="flex flex-col items-center justify-center">
                    <User size={48} className="text-[#c1c1c1] mb-4" />
                    <p className="text-lg font-medium text-[#242424]">لا توجد حسابات مضافة</p>
                    <p className="text-sm mt-1">قم بإضافة حساب جديد للبدء في استخدام النظام</p>
                    <button 
                      onClick={() => setIsAddModalOpen(true)}
                      className="mt-4 flex items-center gap-2 px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors"
                    >
                      <Plus size={16} />
                      إضافة حساب
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-5 py-3 bg-[#f9f9f9] border-t border-[#e5e5e5] flex flex-wrap justify-between items-center gap-4 text-sm text-[#616161]">
        <div className="flex items-center gap-4">
          <span>عرض {accounts.length > 0 ? 1 : 0} إلى {accounts.length} من {accounts.length} حساب</span>
          <div className="flex items-center gap-2">
            <span>العناصر في الصفحة:</span>
            <select className="px-2 py-1 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] transition-all">
              <option>10</option>
              <option>25</option>
              <option>50</option>
              <option>100</option>
            </select>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-1.5 border border-[#c1c1c1] rounded bg-white hover:bg-[#f3f2f1] disabled:opacity-50 flex items-center gap-1" disabled>
            <ChevronRight size={16} />
            السابق
          </button>
          <div className="flex items-center px-2 gap-1">
            <button className="w-8 h-8 flex items-center justify-center rounded bg-[#0078d4] text-white font-medium">1</button>
          </div>
          <button className="p-1.5 border border-[#c1c1c1] rounded bg-white hover:bg-[#f3f2f1] disabled:opacity-50 flex items-center gap-1" disabled>
            التالي
            <ChevronLeft size={16} />
          </button>
        </div>
      </div>

      {/* Add Account Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-[500px] max-h-[600px] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-[#e5e5e5] flex justify-between items-center bg-[#f9f9f9]">
              <h2 className="text-lg font-semibold text-[#242424]">إضافة حساب جديد</h2>
              <button onClick={() => setIsAddModalOpen(false)} className="p-1.5 hover:bg-[#e5e5e5] rounded-md text-[#616161] transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex border-b border-[#e5e5e5]">
              <button 
                onClick={() => setAddTab('phone')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${addTab === 'phone' ? 'border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f9f9f9]'}`}
              >
                <Smartphone size={16} />
                رقم الهاتف
              </button>
              <button 
                onClick={() => { setAddTab('qr'); setQrTimeLeft(120); }}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${addTab === 'qr' ? 'border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f9f9f9]'}`}
              >
                <QrCode size={16} />
                QR Code
              </button>
              <button 
                onClick={() => setAddTab('session')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${addTab === 'session' ? 'border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f9f9f9]'}`}
              >
                <FileJson size={16} />
                استيراد جلسة
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto">
              {addTab === 'phone' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">رقم الهاتف</label>
                    <div className="flex gap-2" dir="ltr">
                      <select 
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="w-32 px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all"
                      >
                        <option value="+966">🇸🇦 +966</option>
                        <option value="+20">🇪🇬 +20</option>
                        <option value="+971">🇦🇪 +971</option>
                        <option value="+1">🇺🇸 +1</option>
                      </select>
                      <input 
                        type="text" 
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="5xxxxxxxxx" 
                        className="flex-1 px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all"
                      />
                    </div>
                  </div>
                  <button 
                    onClick={handleSendCode}
                    disabled={isSendingCode || codeSent}
                    className={`w-full py-2 text-sm font-medium rounded-md transition-colors border ${
                      codeSent 
                        ? 'bg-green-50 text-green-700 border-green-200' 
                        : 'bg-[#f3f2f1] text-[#242424] hover:bg-[#e5e5e5] border-[#c1c1c1]'
                    } disabled:opacity-70`}
                  >
                    {isSendingCode ? 'جاري الإرسال...' : codeSent ? 'تم إرسال الكود' : 'إرسال الكود'}
                  </button>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">كود التحقق</label>
                    <input 
                      type="text" 
                      placeholder="12345" 
                      maxLength={5}
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all text-center tracking-[0.5em] font-mono"
                      dir="ltr"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">كلمة مرور التحقق بخطوتين (إن وجدت)</label>
                    <input 
                      type="password" 
                      placeholder="••••••••" 
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all"
                      dir="ltr"
                    />
                  </div>
                </div>
              )}

              {addTab === 'qr' && (
                <div className="flex flex-col items-center space-y-6">
                  <div className="w-[200px] h-[200px] bg-white border-2 border-[#e5e5e5] rounded-lg flex items-center justify-center p-2 shadow-sm relative">
                    <QrCode size={150} className="text-[#242424]" />
                    {qrTimeLeft === 0 && (
                      <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center rounded-lg">
                        <span className="text-red-600 font-medium text-sm bg-white px-3 py-1 rounded-full shadow-sm">انتهت الصلاحية</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm font-medium text-[#616161]">
                    <Clock size={16} />
                    <span>صلاحية الكود:</span>
                    <span className={`font-mono ${qrTimeLeft < 30 ? 'text-red-600' : 'text-[#0078d4]'}`}>{formatTime(qrTimeLeft)}</span>
                  </div>

                  <div className="flex gap-3 w-full">
                    <button 
                      onClick={() => setQrTimeLeft(120)}
                      className="flex-1 flex items-center justify-center gap-2 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors"
                    >
                      <RefreshCw size={16} />
                      تحديث
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
                      <ImageIcon size={16} />
                      حفظ كصورة
                    </button>
                  </div>

                  <div className="bg-[#f9f9f9] p-4 rounded-md w-full border border-[#e5e5e5]">
                    <h4 className="font-medium text-[#242424] mb-2 text-sm">تعليمات:</h4>
                    <ol className="list-decimal list-inside text-sm text-[#616161] space-y-1">
                      <li>افتح تطبيق تيليجرام على هاتفك</li>
                      <li>اذهب إلى الإعدادات &gt; الأجهزة</li>
                      <li>اختر "ربط جهاز سطح المكتب"</li>
                      <li>قم بتوجيه الكاميرا لمسح الكود أعلاه</li>
                    </ol>
                  </div>
                </div>
              )}

              {addTab === 'session' && (
                <div className="space-y-6">
                  <div className="border-2 border-dashed border-[#c1c1c1] rounded-lg p-8 flex flex-col items-center justify-center text-center hover:bg-[#f9f9f9] transition-colors cursor-pointer">
                    <UploadCloud size={48} className="text-[#0078d4] mb-4" />
                    <p className="text-sm font-medium text-[#242424] mb-1">اسحب وأفلت ملف الجلسة هنا</p>
                    <p className="text-xs text-[#616161] mb-4">أو انقر لاختيار ملف (.session)</p>
                    <button className="px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
                      اختيار ملف
                    </button>
                  </div>
                  
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-[#e5e5e5]"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-[#616161]">أو إدخال يدوي</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">سلسلة الجلسة (Session String)</label>
                    <textarea 
                      rows={4}
                      value={sessionString}
                      onChange={(e) => setSessionString(e.target.value)}
                      placeholder="أدخل سلسلة الجلسة هنا..." 
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all font-mono"
                      dir="ltr"
                    ></textarea>
                  </div>

                  <button className="w-full py-2 bg-[#f3f2f1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#e5e5e5] transition-colors border border-[#c1c1c1]">
                    التحقق من الجلسة
                  </button>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-[#e5e5e5] bg-[#f9f9f9] flex justify-end gap-3">
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors"
              >
                إلغاء
              </button>
              <button 
                onClick={handleAddAccount}
                className="px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors shadow-sm"
              >
                {addTab === 'session' ? 'استيراد الحساب' : 'إضافة الحساب'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Import System Modal */}
      {isImportSystemOpen && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-2 md:p-4">
          <div className="bg-white rounded-lg shadow-xl w-[98vw] max-w-[1600px] h-[95vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-[#e5e5e5] flex justify-between items-center bg-[#f9f9f9] shrink-0">
              <h2 className="text-lg font-semibold text-[#242424]">🧩 نظام إضافة واستيراد الحسابات (Account Import System)</h2>
              <button onClick={() => setIsImportSystemOpen(false)} className="p-1.5 hover:bg-[#e5e5e5] rounded-md text-[#616161] transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-auto">
              <div className="flex min-h-full min-w-[1200px]">
                {/* Sidebar for Tabs */}
                <div className="w-64 shrink-0 bg-[#f9f9f9] border-l border-[#e5e5e5] flex flex-col">
                <div className="p-4 font-semibold text-[#242424] border-b border-[#e5e5e5]">مركز إضافة الحسابات</div>
                <div className="flex-1 py-2">
                  {[
                    { id: 'single', label: '1️⃣ إضافة حساب فردي' },
                    { id: 'bulk', label: '2️⃣ تسجيل الدخول الجماعي' },
                    { id: 'sessions', label: '3️⃣ استيراد الجلسات' },
                    { id: 'desktop', label: '4️⃣ استيراد من Telegram Desktop' },
                    { id: 'files', label: '5️⃣ الاستيراد من ملفات (CSV / JSON)' },
                    { id: 'check', label: '6️⃣ فحص الحسابات قبل الإدخال' },
                    { id: 'settings', label: '7️⃣ إعدادات الاستيراد' },
                    { id: 'logs', label: '8️⃣ سجل عمليات الاستيراد' },
                    { id: 'advanced_tech', label: '🧠 التقنيات المتقدمة' },
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setImportTab(tab.id)}
                      className={`w-full text-right px-4 py-3 text-sm font-medium transition-colors ${importTab === tab.id ? 'bg-white border-r-4 border-[#0078d4] text-[#0078d4] shadow-sm' : 'text-[#616161] hover:bg-[#e5e5e5] hover:text-[#242424]'}`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Content Area */}
              <div className="flex-1 p-6 bg-white">
                <h3 className="text-xl font-semibold text-[#242424] mb-4">
                  {importTab === 'single' && 'إضافة حساب فردي'}
                  {importTab === 'bulk' && 'تسجيل الدخول الجماعي'}
                  {importTab === 'sessions' && 'استيراد الجلسات'}
                  {importTab === 'desktop' && 'استيراد من Telegram Desktop'}
                  {importTab === 'files' && 'الاستيراد من ملفات (CSV / JSON)'}
                  {importTab === 'check' && 'فحص الحسابات قبل الإدخال'}
                  {importTab === 'settings' && 'إعدادات الاستيراد'}
                  {importTab === 'logs' && 'سجل عمليات الاستيراد'}
                  {importTab === 'advanced_tech' && 'التقنيات المتقدمة لإضافة حسابات تيليجرام'}
                </h3>
                
                {importTab === 'advanced_tech' ? (
                  <div className="w-full pb-4">
                    <div className="space-y-6 text-right" dir="rtl">
                      <div className="grid grid-cols-4 gap-4">
                        {/* 1️⃣ Phone Login */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">1️⃣ إضافة حساب عبر الهاتف</h5>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">رقم الهاتف</label>
                              <input type="text" placeholder="+967XXXXXXXX" className="w-full px-2 py-1.5 text-sm border border-[#e5e5e5] rounded focus:outline-none focus:border-[#0078d4]" />
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">API ID</label>
                              <input type="text" placeholder="____________" className="w-full px-2 py-1.5 text-sm border border-[#e5e5e5] rounded focus:outline-none focus:border-[#0078d4]" />
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">API HASH</label>
                              <input type="text" placeholder="________________" className="w-full px-2 py-1.5 text-sm border border-[#e5e5e5] rounded focus:outline-none focus:border-[#0078d4]" />
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">البروكسي</label>
                              <select className="w-full px-2 py-1.5 text-sm border border-[#e5e5e5] rounded focus:outline-none focus:border-[#0078d4] bg-white">
                                <option>اختيار بروكسي ▼</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">مجموعة الحساب</label>
                              <select className="w-full px-2 py-1.5 text-sm border border-[#e5e5e5] rounded focus:outline-none focus:border-[#0078d4] bg-white">
                                <option>Accounts Group ▼</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">وسوم الحساب</label>
                              <button className="w-full px-2 py-1.5 text-sm border border-dashed border-[#0078d4] text-[#0078d4] rounded hover:bg-[#f3f9fd] transition-colors">
                                + Add Tag
                              </button>
                            </div>
                            <div className="flex flex-col gap-1 mt-2">
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                                <span className="text-xs text-[#242424]">فحص الحساب بعد الإضافة</span>
                              </label>
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                                <span className="text-xs text-[#242424]">تشغيل Warmup</span>
                              </label>
                            </div>
                            <button onClick={() => setShowVerificationModal(true)} className="w-full mt-2 py-1.5 bg-[#0078d4] text-white text-sm rounded hover:bg-[#106ebe] transition-colors font-medium">
                              إرسال الكود
                            </button>
                          </div>
                        </div>

                        {/* 2️⃣ Session Files */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">2️⃣ استيراد الجلسات</h5>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-xs text-[#616161] mb-2">طريقة الاستيراد</label>
                              <div className="flex flex-col gap-1">
                                <label className="flex items-center gap-2 cursor-pointer">
                                  <input type="radio" name="tech_session_type" defaultChecked className="text-[#0078d4] focus:ring-[#0078d4]" />
                                  <span className="text-xs text-[#242424]">رفع ملفات session</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                  <input type="radio" name="tech_session_type" className="text-[#0078d4] focus:ring-[#0078d4]" />
                                  <span className="text-xs text-[#242424]">لصق String Session</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                  <input type="radio" name="tech_session_type" className="text-[#0078d4] focus:ring-[#0078d4]" />
                                  <span className="text-xs text-[#242424]">استيراد مجلد جلسات</span>
                                </label>
                              </div>
                            </div>
                            <button className="w-full py-1.5 border border-[#e5e5e5] bg-white text-sm rounded hover:bg-[#f3f3f3] transition-colors flex items-center justify-center gap-2">
                              <UploadCloud size={14} /> Upload Files
                            </button>
                            <div className="bg-white border border-[#e5e5e5] rounded p-2 text-xs text-[#616161] dir-ltr text-left h-16 overflow-y-auto">
                              <div>session1.session</div>
                              <div>session2.session</div>
                            </div>
                            <p className="text-xs font-medium text-[#0078d4]">عدد الحسابات: 2</p>
                            <div className="flex flex-col gap-1">
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                                <span className="text-xs text-[#242424]">فحص الجلسات</span>
                              </label>
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                                <span className="text-xs text-[#242424]">تعيين بروكسي تلقائي</span>
                              </label>
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                                <span className="text-xs text-[#242424]">إزالة المكررات</span>
                              </label>
                            </div>
                            <button onClick={() => setShowProgressModal(true)} className="w-full mt-2 py-1.5 bg-[#0078d4] text-white text-sm rounded hover:bg-[#106ebe] transition-colors font-medium">
                              استيراد الحسابات
                            </button>
                          </div>
                        </div>

                        {/* 3️⃣ Telegram Desktop Import */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">3️⃣ استيراد من Telegram Desktop</h5>
                          <div className="space-y-3">
                            <label className="block text-xs text-[#616161]">حدد مجلد tdata</label>
                            <button className="w-full py-1.5 border border-[#e5e5e5] bg-white text-sm rounded hover:bg-[#f3f3f3] transition-colors flex items-center justify-center gap-2">
                              <UploadCloud size={14} /> Select Folder
                            </button>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">المجلد</label>
                              <div className="bg-white border border-[#e5e5e5] rounded p-2 text-xs text-[#616161] dir-ltr text-left">
                                C:\Telegram\tdata
                              </div>
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">الحسابات المكتشفة</label>
                              <p className="text-sm font-medium text-[#0078d4]">5 حسابات</p>
                            </div>
                            <div className="flex flex-col gap-1">
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" defaultChecked className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                                <span className="text-xs text-[#242424]">تحويل إلى Telethon session</span>
                              </label>
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                                <span className="text-xs text-[#242424]">فحص الحسابات</span>
                              </label>
                            </div>
                            <button onClick={() => setShowProgressModal(true)} className="w-full mt-2 py-1.5 bg-[#0078d4] text-white text-sm rounded hover:bg-[#106ebe] transition-colors font-medium">
                              استيراد الحسابات
                            </button>
                          </div>
                        </div>

                        {/* 4️⃣ QR Login */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">4️⃣ تسجيل الدخول عبر QR</h5>
                          <div className="space-y-3 flex flex-col items-center">
                            <p className="text-xs text-[#616161] text-center w-full">امسح الكود باستخدام Telegram</p>
                            <div className="w-32 h-32 bg-white border-2 border-dashed border-[#e5e5e5] rounded flex items-center justify-center">
                              <QrCode size={64} className="text-[#242424]" />
                            </div>
                            <div className="text-center w-full">
                              <p className="text-xs text-[#616161]">الحالة</p>
                              <p className="text-sm font-medium text-[#d83b01]">بانتظار المسح</p>
                            </div>
                            <button className="w-full py-1.5 border border-[#e5e5e5] bg-white text-sm rounded hover:bg-[#f3f3f3] transition-colors flex items-center justify-center gap-2">
                              <RefreshCw size={14} /> تحديث الكود
                            </button>
                            <div className="w-full p-2 bg-[#fdf3f4] border border-[#f4b9b8] rounded text-center mt-2 hidden">
                              <p className="text-xs text-[#a4262c]">بعد المسح:</p>
                              <p className="text-xs font-medium text-[#a4262c]">تم تسجيل الدخول<br/>تم إنشاء الجلسة</p>
                            </div>
                          </div>
                        </div>

                        {/* 5️⃣ CSV Import */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">5️⃣ استيراد CSV</h5>
                          <div className="space-y-3">
                            <button className="w-full py-1.5 border border-[#e5e5e5] bg-white text-sm rounded hover:bg-[#f3f3f3] transition-colors flex items-center justify-center gap-2">
                              <UploadCloud size={14} /> Upload CSV
                            </button>
                            <div className="bg-white border border-[#e5e5e5] rounded p-2 text-xs text-[#616161] dir-ltr text-left overflow-x-auto font-mono">
                              <div>phone,api_id,api_hash</div>
                              <div>+123456789,12345,abcdef</div>
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">عدد الحسابات</label>
                              <p className="text-sm font-medium text-[#0078d4]">50</p>
                            </div>
                            <div className="flex flex-col gap-1">
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" defaultChecked className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                                <span className="text-xs text-[#242424]">إنشاء جلسة لكل حساب</span>
                              </label>
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                                <span className="text-xs text-[#242424]">تعيين بروكسي تلقائي</span>
                              </label>
                            </div>
                            <button onClick={() => setShowProgressModal(true)} className="w-full mt-2 py-1.5 bg-[#0078d4] text-white text-sm rounded hover:bg-[#106ebe] transition-colors font-medium">
                              بدء الاستيراد
                            </button>
                          </div>
                        </div>

                        {/* 6️⃣ JSON Import */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">6️⃣ استيراد JSON</h5>
                          <div className="space-y-3">
                            <button className="w-full py-1.5 border border-[#e5e5e5] bg-white text-sm rounded hover:bg-[#f3f3f3] transition-colors flex items-center justify-center gap-2">
                              <FileJson size={14} /> Upload JSON
                            </button>
                            <div className="bg-white border border-[#e5e5e5] rounded p-2 text-xs text-[#616161] dir-ltr text-left overflow-x-auto font-mono whitespace-pre">
{`{
 "phone": "+123456789",
 "api_id": "12345"
}`}
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">عدد الحسابات المكتشفة</label>
                              <p className="text-sm font-medium text-[#0078d4]">20</p>
                            </div>
                            <button onClick={() => setShowProgressModal(true)} className="w-full mt-2 py-1.5 bg-[#0078d4] text-white text-sm rounded hover:bg-[#106ebe] transition-colors font-medium">
                              استيراد الحسابات
                            </button>
                          </div>
                        </div>

                        {/* 7️⃣ Import from Tools */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">7️⃣ استيراد من أدوات أخرى</h5>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">الأداة</label>
                              <select className="w-full px-2 py-1.5 text-sm border border-[#e5e5e5] rounded focus:outline-none focus:border-[#0078d4] bg-white">
                                <option>Jarvee ▼</option>
                                <option>Socinator</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">نوع البيانات</label>
                              <select className="w-full px-2 py-1.5 text-sm border border-[#e5e5e5] rounded focus:outline-none focus:border-[#0078d4] bg-white">
                                <option>Session Files ▼</option>
                                <option>Database</option>
                              </select>
                            </div>
                            <button className="w-full py-1.5 border border-[#e5e5e5] bg-white text-sm rounded hover:bg-[#f3f3f3] transition-colors flex items-center justify-center gap-2">
                              <UploadCloud size={14} /> Upload Files
                            </button>
                            <div className="flex flex-col gap-1">
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" defaultChecked className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                                <span className="text-xs text-[#242424]">تحويل الجلسات تلقائياً</span>
                              </label>
                            </div>
                            <button onClick={() => setShowProgressModal(true)} className="w-full mt-2 py-1.5 bg-[#0078d4] text-white text-sm rounded hover:bg-[#106ebe] transition-colors font-medium">
                              استيراد
                            </button>
                          </div>
                        </div>

                        {/* 8️⃣ Bot Authorization */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">8️⃣ إضافة حساب عبر Bot API</h5>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">Bot Token</label>
                              <input type="text" placeholder="________________" className="w-full px-2 py-1.5 text-sm border border-[#e5e5e5] rounded focus:outline-none focus:border-[#0078d4]" />
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">Bot Name</label>
                              <input type="text" placeholder="________________" className="w-full px-2 py-1.5 text-sm border border-[#e5e5e5] rounded focus:outline-none focus:border-[#0078d4]" />
                            </div>
                            <button className="w-full mt-2 py-1.5 bg-[#0078d4] text-white text-sm rounded hover:bg-[#106ebe] transition-colors font-medium">
                              إضافة الحساب
                            </button>
                          </div>
                        </div>

                        {/* 9️⃣ Database Import */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">9️⃣ استيراد من قاعدة بيانات</h5>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">Database Type</label>
                              <select className="w-full px-2 py-1.5 text-sm border border-[#e5e5e5] rounded focus:outline-none focus:border-[#0078d4] bg-white">
                                <option>PostgreSQL ▼</option>
                                <option>MySQL</option>
                                <option>SQLite</option>
                              </select>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="block text-xs text-[#616161] mb-1">Host</label>
                                <input type="text" placeholder="________" className="w-full px-2 py-1.5 text-sm border border-[#e5e5e5] rounded focus:outline-none focus:border-[#0078d4]" />
                              </div>
                              <div>
                                <label className="block text-xs text-[#616161] mb-1">Database</label>
                                <input type="text" placeholder="________" className="w-full px-2 py-1.5 text-sm border border-[#e5e5e5] rounded focus:outline-none focus:border-[#0078d4]" />
                              </div>
                              <div>
                                <label className="block text-xs text-[#616161] mb-1">User</label>
                                <input type="text" placeholder="________" className="w-full px-2 py-1.5 text-sm border border-[#e5e5e5] rounded focus:outline-none focus:border-[#0078d4]" />
                              </div>
                              <div>
                                <label className="block text-xs text-[#616161] mb-1">Password</label>
                                <input type="password" placeholder="________" className="w-full px-2 py-1.5 text-sm border border-[#e5e5e5] rounded focus:outline-none focus:border-[#0078d4]" />
                              </div>
                            </div>
                            <button className="w-full py-1.5 border border-[#0078d4] text-[#0078d4] bg-white text-sm rounded hover:bg-[#f3f9fd] transition-colors font-medium">
                              اختبار الاتصال
                            </button>
                            <button onClick={() => setShowProgressModal(true)} className="w-full py-1.5 bg-[#0078d4] text-white text-sm rounded hover:bg-[#106ebe] transition-colors font-medium">
                              استيراد الحسابات
                            </button>
                          </div>
                        </div>

                        {/* 🔟 Folder Import */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">🔟 استيراد مجلد جلسات</h5>
                          <div className="space-y-3">
                            <button className="w-full py-1.5 border border-[#e5e5e5] bg-white text-sm rounded hover:bg-[#f3f3f3] transition-colors flex items-center justify-center gap-2">
                              <UploadCloud size={14} /> Select Folder
                            </button>
                            <div className="bg-white border border-[#e5e5e5] rounded p-2 text-xs text-[#616161] dir-ltr text-left">
                              /sessions
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">تم العثور على</label>
                              <p className="text-sm font-medium text-[#0078d4]">125 جلسة</p>
                            </div>
                            <div className="flex flex-col gap-1">
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" defaultChecked className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                                <span className="text-xs text-[#242424]">فحص الجلسات</span>
                              </label>
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" defaultChecked className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                                <span className="text-xs text-[#242424]">إزالة المكررات</span>
                              </label>
                            </div>
                            <button onClick={() => setShowProgressModal(true)} className="w-full mt-2 py-1.5 bg-[#0078d4] text-white text-sm rounded hover:bg-[#106ebe] transition-colors font-medium">
                              استيراد الحسابات
                            </button>
                          </div>
                        </div>

                        {/* 11️⃣ API Import */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">11️⃣ API Import</h5>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">Endpoint</label>
                              <div className="bg-white border border-[#e5e5e5] rounded p-2 text-xs text-[#242424] dir-ltr text-left font-mono">
                                POST /import_accounts
                              </div>
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">API Token</label>
                              <input type="text" placeholder="____________" className="w-full px-2 py-1.5 text-sm border border-[#e5e5e5] rounded focus:outline-none focus:border-[#0078d4]" />
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">Payload</label>
                              <div className="bg-white border border-[#e5e5e5] rounded p-2 text-xs text-[#616161] dir-ltr text-left font-mono whitespace-pre">
{`{
 "phone": "+123456789"
}`}
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <button className="w-full py-1.5 border border-[#0078d4] text-[#0078d4] bg-white text-sm rounded hover:bg-[#f3f9fd] transition-colors font-medium">
                                اختبار الاتصال
                              </button>
                              <button className="w-full py-1.5 bg-[#0078d4] text-white text-sm rounded hover:bg-[#106ebe] transition-colors font-medium">
                                تفعيل الاستيراد
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* 12️⃣ Remote Worker Import */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">12️⃣ Remote Worker Import</h5>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">Worker Address</label>
                              <div className="bg-white border border-[#e5e5e5] rounded p-2 text-xs text-[#242424] dir-ltr text-left font-mono">
                                192.168.1.10
                              </div>
                            </div>
                            <div className="flex justify-between items-center">
                              <label className="block text-xs text-[#616161]">Worker Status</label>
                              <span className="text-xs font-medium text-[#107c10] flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#107c10]"></span> Online</span>
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">الحسابات المتاحة</label>
                              <p className="text-sm font-medium text-[#0078d4]">120</p>
                            </div>
                            <button onClick={() => setShowProgressModal(true)} className="w-full mt-2 py-1.5 bg-[#0078d4] text-white text-sm rounded hover:bg-[#106ebe] transition-colors font-medium">
                              استيراد الحسابات
                            </button>
                          </div>
                        </div>

                        {/* 13️⃣ Browser Login */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">13️⃣ Telegram Web Login</h5>
                          <div className="space-y-4 flex flex-col items-center justify-center h-full pb-4">
                            <button className="w-full py-2 border border-[#0078d4] text-[#0078d4] bg-white text-sm rounded hover:bg-[#f3f9fd] transition-colors font-medium flex items-center justify-center gap-2">
                              <Search size={16} /> فتح المتصفح
                            </button>
                            <p className="text-sm text-[#242424] text-center">قم بتسجيل الدخول عبر Telegram Web</p>
                            <p className="text-xs text-[#616161] text-center">بعد تسجيل الدخول سيتم استخراج الجلسة</p>
                          </div>
                        </div>

                        {/* 14️⃣ Mobile Import */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">14️⃣ Mobile Import</h5>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center">
                              <label className="block text-xs text-[#616161]">Device Connected</label>
                              <span className="text-xs font-medium text-[#107c10] flex items-center gap-1"><Smartphone size={14} /> متصل</span>
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">Device ID</label>
                              <div className="bg-white border border-[#e5e5e5] rounded p-2 text-xs text-[#242424] dir-ltr text-left font-mono">
                                ANDROID-23234
                              </div>
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">الحسابات المكتشفة</label>
                              <p className="text-sm font-medium text-[#0078d4]">2</p>
                            </div>
                            <button onClick={() => setShowProgressModal(true)} className="w-full mt-2 py-1.5 bg-[#0078d4] text-white text-sm rounded hover:bg-[#106ebe] transition-colors font-medium">
                              استيراد
                            </button>
                          </div>
                        </div>

                        {/* 15️⃣ Authorization Link */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">15️⃣ Authorization Link Login</h5>
                          <div className="space-y-4">
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">الرابط</label>
                              <div className="bg-white border border-[#e5e5e5] rounded p-2 text-xs text-[#0078d4] dir-ltr text-left font-mono truncate">
                                https://telegram.org/auth/...
                              </div>
                            </div>
                            <button className="w-full py-1.5 border border-[#0078d4] text-[#0078d4] bg-white text-sm rounded hover:bg-[#f3f9fd] transition-colors font-medium">
                              فتح الرابط
                            </button>
                            <p className="text-xs text-[#616161] text-center">بعد تسجيل الدخول سيتم إضافة الحساب</p>
                          </div>
                        </div>

                        {/* 16️⃣ Auto Login */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">16️⃣ Auto Login</h5>
                          <div className="space-y-3">
                            <label className="block text-xs text-[#616161]">Upload Phone List</label>
                            <div className="bg-white border border-[#e5e5e5] rounded p-2 text-xs text-[#616161] dir-ltr text-left font-mono h-16 overflow-y-auto">
                              <div>+123456789</div>
                              <div>+123456780</div>
                            </div>
                            <div className="flex flex-col gap-1">
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" defaultChecked className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                                <span className="text-xs text-[#242424]">Auto code detection</span>
                              </label>
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" defaultChecked className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                                <span className="text-xs text-[#242424]">Assign proxy</span>
                              </label>
                            </div>
                            <button onClick={() => setShowProgressModal(true)} className="w-full mt-2 py-1.5 bg-[#0078d4] text-white text-sm rounded hover:bg-[#106ebe] transition-colors font-medium">
                              بدء التسجيل
                            </button>
                          </div>
                        </div>

                        {/* 17️⃣ Device Emulation */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">17️⃣ Device Emulation Login</h5>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">Device Type</label>
                              <select className="w-full px-2 py-1.5 text-sm border border-[#e5e5e5] rounded focus:outline-none focus:border-[#0078d4] bg-white">
                                <option>Android ▼</option>
                                <option>iOS</option>
                                <option>Desktop</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">App Version</label>
                              <div className="bg-white border border-[#e5e5e5] rounded p-2 text-xs text-[#242424] dir-ltr text-left font-mono">
                                Telegram 10.0
                              </div>
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">System Version</label>
                              <div className="bg-white border border-[#e5e5e5] rounded p-2 text-xs text-[#242424] dir-ltr text-left font-mono">
                                Android 13
                              </div>
                            </div>
                            <button className="w-full mt-2 py-1.5 bg-[#0078d4] text-white text-sm rounded hover:bg-[#106ebe] transition-colors font-medium">
                              تسجيل الدخول
                            </button>
                          </div>
                        </div>

                        {/* 18️⃣ Backup Restore */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">18️⃣ Restore Backup</h5>
                          <div className="space-y-3">
                            <button className="w-full py-1.5 border border-[#e5e5e5] bg-white text-sm rounded hover:bg-[#f3f3f3] transition-colors flex items-center justify-center gap-2">
                              <UploadCloud size={14} /> Upload Backup
                            </button>
                            <div className="bg-white border border-[#e5e5e5] rounded p-2 text-xs text-[#616161] dir-ltr text-left font-mono">
                              backup_sessions.zip
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">عدد الحسابات</label>
                              <p className="text-sm font-medium text-[#0078d4]">150</p>
                            </div>
                            <button onClick={() => setShowProgressModal(true)} className="w-full mt-2 py-1.5 bg-[#0078d4] text-white text-sm rounded hover:bg-[#106ebe] transition-colors font-medium">
                              استعادة الحسابات
                            </button>
                          </div>
                        </div>

                        {/* 19️⃣ Cloud Import */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">19️⃣ Cloud Import</h5>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">Source</label>
                              <select className="w-full px-2 py-1.5 text-sm border border-[#e5e5e5] rounded focus:outline-none focus:border-[#0078d4] bg-white">
                                <option>Google Drive ▼</option>
                                <option>Dropbox</option>
                                <option>AWS S3</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs text-[#616161] mb-1">Folder</label>
                              <div className="bg-white border border-[#e5e5e5] rounded p-2 text-xs text-[#242424] dir-ltr text-left font-mono">
                                /sessions
                              </div>
                            </div>
                            <button onClick={() => setShowProgressModal(true)} className="w-full mt-2 py-1.5 bg-[#0078d4] text-white text-sm rounded hover:bg-[#106ebe] transition-colors font-medium">
                              استيراد الحسابات
                            </button>
                          </div>
                        </div>

                        {/* 20️⃣ Import Progress */}
                        <div className="text-right w-full p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                          <h5 className="font-bold text-[#242424] mb-4">20️⃣ Import Progress</h5>
                          <div className="space-y-4">
                            <div>
                              <div className="flex justify-between text-xs mb-1">
                                <span className="text-[#242424] font-medium">التقدم</span>
                                <span className="text-[#0078d4] font-medium">40%</span>
                              </div>
                              <div className="w-full bg-[#e5e5e5] rounded-full h-2">
                                <div className="bg-[#0078d4] h-2 rounded-full" style={{ width: '40%' }}></div>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                              <div className="p-2 bg-white rounded border border-[#e5e5e5]">
                                <span className="text-[#616161] block mb-1">Accounts</span>
                                <span className="font-semibold text-[#242424]">300</span>
                              </div>
                              <div className="p-2 bg-white rounded border border-[#e5e5e5]">
                                <span className="text-[#616161] block mb-1">Processed</span>
                                <span className="font-semibold text-[#0078d4]">120</span>
                              </div>
                              <div className="p-2 bg-[#f3f9fd] rounded border border-[#b3d9ff]">
                                <span className="text-[#616161] block mb-1">Success</span>
                                <span className="font-semibold text-[#107c10]">110</span>
                              </div>
                              <div className="p-2 bg-[#fdf3f4] rounded border border-[#f4b9b8]">
                                <span className="text-[#616161] block mb-1">Failed</span>
                                <span className="font-semibold text-[#a4262c]">10</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 p-6 bg-[#e6f2ff] border border-[#b3d9ff] rounded-lg">
                        <h4 className="text-lg font-bold text-[#0078d4] mb-3">🧠 التقنيات التي أنصحك بها فعلاً</h4>
                        <p className="text-sm text-[#242424] mb-2">لكي تكون أداتك الأقوى في السوق يجب دعم هذه الطرق على الأقل:</p>
                        <div className="flex flex-wrap gap-2">
                          {['Phone Login', 'Session Import', 'String Session', 'Telegram Desktop Import', 'CSV Import', 'JSON Import', 'QR Login', 'Folder Import', 'API Import'].map(tech => (
                            <span key={tech} className="px-3 py-1 bg-white border border-[#0078d4] text-[#0078d4] rounded-full text-sm font-medium">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : importTab === 'single' ? (
                  <div className="space-y-6 text-right" dir="rtl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-[#242424] mb-1">رقم الهاتف</label>
                          <input type="text" placeholder="+967XXXXXXXX" className="w-full px-3 py-2 border border-[#e5e5e5] rounded-md focus:outline-none focus:border-[#0078d4]" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#242424] mb-1">API ID</label>
                          <input type="text" placeholder="____________" className="w-full px-3 py-2 border border-[#e5e5e5] rounded-md focus:outline-none focus:border-[#0078d4]" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#242424] mb-1">API HASH</label>
                          <input type="text" placeholder="________________________" className="w-full px-3 py-2 border border-[#e5e5e5] rounded-md focus:outline-none focus:border-[#0078d4]" />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-[#242424] mb-1">البروكسي (اختياري)</label>
                          <select className="w-full px-3 py-2 border border-[#e5e5e5] rounded-md focus:outline-none focus:border-[#0078d4] bg-white text-right">
                            <option>اختيار بروكسي ▼</option>
                            <option>Proxy 1 (US)</option>
                            <option>Proxy 2 (UK)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#242424] mb-1">وسوم الحساب</label>
                          <button className="w-full px-3 py-2 border border-dashed border-[#0078d4] text-[#0078d4] rounded-md hover:bg-[#f3f9fd] transition-colors text-right">
                            + إضافة وسم
                          </button>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#242424] mb-1">مجموعة الحسابات</label>
                          <select className="w-full px-3 py-2 border border-[#e5e5e5] rounded-md focus:outline-none focus:border-[#0078d4] bg-white text-right">
                            <option>اختيار مجموعة ▼</option>
                            <option>Group A</option>
                            <option>Group B</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 mt-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                        <span className="text-sm text-[#242424]">فحص الحساب بعد الإضافة</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                        <span className="text-sm text-[#242424]">تفعيل Warmup للحساب</span>
                      </label>
                    </div>
                    <div className="pt-4 border-t border-[#e5e5e5]">
                      <button 
                        onClick={() => setShowVerificationModal(true)}
                        className="px-6 py-2 bg-[#0078d4] text-white rounded-md hover:bg-[#106ebe] transition-colors font-medium"
                      >
                        إرسال كود تسجيل الدخول
                      </button>
                    </div>
                  </div>
                ) : importTab === 'bulk' ? (
                  <div className="space-y-6 text-right" dir="rtl">
                    <div>
                      <label className="block text-sm font-medium text-[#242424] mb-2">إدخال أرقام الهواتف (كل رقم في سطر)</label>
                      <textarea 
                        rows={6} 
                        className="w-full px-3 py-2 border border-[#e5e5e5] rounded-md focus:outline-none focus:border-[#0078d4] text-left"
                        dir="ltr"
                        placeholder="+123456789&#10;+123456780&#10;+123456781&#10;+123456782"
                      ></textarea>
                    </div>
                    <div className="flex justify-between items-center">
                      <button className="px-4 py-2 border border-[#e5e5e5] text-[#242424] rounded-md hover:bg-[#f9f9f9] transition-colors flex items-center gap-2">
                        <UploadCloud size={16} />
                        استيراد من ملف
                      </button>
                      <span className="text-sm font-medium text-[#0078d4]">عدد الحسابات المكتشفة: 4</span>
                    </div>
                    <div className="pt-4 border-t border-[#e5e5e5]">
                      <button 
                        onClick={() => setShowBulkVerificationModal(true)}
                        className="px-6 py-2 bg-[#0078d4] text-white rounded-md hover:bg-[#106ebe] transition-colors font-medium"
                      >
                        إرسال الأكواد
                      </button>
                    </div>
                  </div>
                ) : importTab === 'sessions' ? (
                  <div className="space-y-6 text-right" dir="rtl">
                    <div>
                      <label className="block text-sm font-medium text-[#242424] mb-3">اختر طريقة الاستيراد</label>
                      <div className="flex gap-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="session_import_type" defaultChecked className="text-[#0078d4] focus:ring-[#0078d4]" />
                          <span className="text-sm text-[#242424]">رفع ملفات الجلسة</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="session_import_type" className="text-[#0078d4] focus:ring-[#0078d4]" />
                          <span className="text-sm text-[#242424]">لصق String Sessions</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="session_import_type" className="text-[#0078d4] focus:ring-[#0078d4]" />
                          <span className="text-sm text-[#242424]">استيراد مجلد جلسات</span>
                        </label>
                      </div>
                    </div>
                    
                    <div className="border-2 border-dashed border-[#e5e5e5] rounded-lg p-6 text-center">
                      <button className="px-4 py-2 bg-[#f9f9f9] border border-[#e5e5e5] text-[#242424] rounded-md hover:bg-[#e5e5e5] transition-colors inline-flex items-center gap-2 mb-4">
                        <UploadCloud size={18} />
                        رفع الملفات
                      </button>
                      <div className="text-sm text-[#616161] text-left dir-ltr max-w-xs mx-auto bg-white p-3 rounded border border-[#e5e5e5]">
                        <div>session1.session</div>
                        <div>session2.session</div>
                        <div>session3.session</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex flex-col gap-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                          <span className="text-sm text-[#242424]">فحص الجلسات قبل الإضافة</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                          <span className="text-sm text-[#242424]">تعيين بروكسي تلقائي</span>
                        </label>
                      </div>
                      <span className="text-sm font-medium text-[#0078d4]">عدد الجلسات: 3</span>
                    </div>
                    
                    <div className="pt-4 border-t border-[#e5e5e5]">
                      <button 
                        onClick={() => setShowProgressModal(true)}
                        className="px-6 py-2 bg-[#0078d4] text-white rounded-md hover:bg-[#106ebe] transition-colors font-medium"
                      >
                        استيراد الحسابات
                      </button>
                    </div>
                  </div>
                ) : importTab === 'desktop' ? (
                  <div className="space-y-6 text-right" dir="rtl">
                    <div>
                      <label className="block text-sm font-medium text-[#242424] mb-2">ارفع مجلد tdata</label>
                      <div className="flex gap-4 items-center">
                        <button className="px-4 py-2 bg-[#f9f9f9] border border-[#e5e5e5] text-[#242424] rounded-md hover:bg-[#e5e5e5] transition-colors inline-flex items-center gap-2">
                          <UploadCloud size={18} />
                          اختيار المجلد
                        </button>
                        <div className="text-sm text-[#616161] bg-[#f3f9fd] px-3 py-2 rounded border border-[#b3d9ff] flex-1 text-left dir-ltr">
                          المجلد المحدد: C:\Telegram\tdata
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex flex-col gap-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" defaultChecked className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                          <span className="text-sm text-[#242424]">تحويل الجلسات تلقائياً</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                          <span className="text-sm text-[#242424]">فحص الحسابات بعد التحويل</span>
                        </label>
                      </div>
                      <span className="text-sm font-medium text-[#0078d4]">عدد الحسابات المكتشفة: 5</span>
                    </div>
                    
                    <div className="pt-4 border-t border-[#e5e5e5]">
                      <button 
                        onClick={() => setShowProgressModal(true)}
                        className="px-6 py-2 bg-[#0078d4] text-white rounded-md hover:bg-[#106ebe] transition-colors font-medium"
                      >
                        استيراد الحسابات
                      </button>
                    </div>
                  </div>
                ) : importTab === 'files' ? (
                  <div className="space-y-6 text-right" dir="rtl">
                    <div className="flex gap-4 items-end">
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-[#242424] mb-1">نوع الملف</label>
                        <select className="w-full px-3 py-2 border border-[#e5e5e5] rounded-md focus:outline-none focus:border-[#0078d4] bg-white text-right">
                          <option>CSV ▼</option>
                          <option>JSON ▼</option>
                        </select>
                      </div>
                      <button className="px-4 py-2 bg-[#f9f9f9] border border-[#e5e5e5] text-[#242424] rounded-md hover:bg-[#e5e5e5] transition-colors inline-flex items-center gap-2 h-[42px]">
                        <UploadCloud size={18} />
                        رفع الملف
                      </button>
                    </div>
                    
                    <div className="bg-[#f9f9f9] border border-[#e5e5e5] rounded-md p-4 text-left dir-ltr font-mono text-sm text-[#616161] overflow-x-auto">
                      <div>phone,api_id,api_hash,proxy</div>
                      <div>+123456789,12345,abcdef,127.0.0.1:1080</div>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                        <span className="text-sm text-[#242424]">إنشاء جلسة لكل حساب</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                        <span className="text-sm text-[#242424]">تعيين بروكسي تلقائي</span>
                      </label>
                    </div>
                    
                    <div className="pt-4 border-t border-[#e5e5e5]">
                      <button 
                        onClick={() => setShowProgressModal(true)}
                        className="px-6 py-2 bg-[#0078d4] text-white rounded-md hover:bg-[#106ebe] transition-colors font-medium"
                      >
                        بدء الاستيراد
                      </button>
                    </div>
                  </div>
                ) : importTab === 'check' ? (
                  <div className="space-y-6 text-right" dir="rtl">
                    <div className="border border-[#e5e5e5] rounded-lg overflow-hidden">
                      <table className="w-full text-right">
                        <thead className="bg-[#f9f9f9] border-b border-[#e5e5e5]">
                          <tr>
                            <th className="px-4 py-3 text-sm font-medium text-[#616161]">الحساب</th>
                            <th className="px-4 py-3 text-sm font-medium text-[#616161]">الحالة</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#e5e5e5]">
                          <tr>
                            <td className="px-4 py-3 text-sm text-[#242424] dir-ltr text-right">+123456789</td>
                            <td className="px-4 py-3 text-sm text-[#107c10] flex items-center gap-1"><CheckCircle size={16}/> صالح</td>
                          </tr>
                          <tr>
                            <td className="px-4 py-3 text-sm text-[#242424] dir-ltr text-right">+123456780</td>
                            <td className="px-4 py-3 text-sm text-[#d83b01] flex items-center gap-1"><ShieldAlert size={16}/> محدود</td>
                          </tr>
                          <tr>
                            <td className="px-4 py-3 text-sm text-[#242424] dir-ltr text-right">+123456781</td>
                            <td className="px-4 py-3 text-sm text-[#a4262c] flex items-center gap-1"><X size={16}/> محظور</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    
                    <div className="flex gap-4 text-sm font-medium">
                      <span className="text-[#107c10]">الحسابات الصالحة: 1</span>
                      <span className="text-[#d83b01]">الحسابات المحدودة: 1</span>
                      <span className="text-[#a4262c]">الحسابات المحظورة: 1</span>
                    </div>
                    
                    <div className="pt-4 border-t border-[#e5e5e5]">
                      <button className="px-6 py-2 bg-[#0078d4] text-white rounded-md hover:bg-[#106ebe] transition-colors font-medium">
                        إضافة الحسابات الصالحة فقط
                      </button>
                    </div>
                  </div>
                ) : importTab === 'settings' ? (
                  <div className="space-y-6 text-right" dir="rtl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-[#242424] mb-1">البروكسي</label>
                          <select className="w-full px-3 py-2 border border-[#e5e5e5] rounded-md focus:outline-none focus:border-[#0078d4] bg-white text-right">
                            <option>تعيين تلقائي</option>
                            <option>بدون بروكسي</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#242424] mb-1">مجموعة الحسابات</label>
                          <select className="w-full px-3 py-2 border border-[#e5e5e5] rounded-md focus:outline-none focus:border-[#0078d4] bg-white text-right">
                            <option>Accounts Group A ▼</option>
                            <option>Accounts Group B</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#242424] mb-1">وسوم الحساب</label>
                          <input type="text" defaultValue="Imported Accounts" className="w-full px-3 py-2 border border-[#e5e5e5] rounded-md focus:outline-none focus:border-[#0078d4]" />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex flex-col gap-3 mt-6">
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" defaultChecked className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                            <span className="text-sm text-[#242424]">فحص الحساب بعد الإضافة</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                            <span className="text-sm text-[#242424]">تشغيل Warmup</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" defaultChecked className="rounded border-[#e5e5e5] text-[#0078d4] focus:ring-[#0078d4]" />
                            <span className="text-sm text-[#242424]">كشف الحسابات المكررة</span>
                          </label>
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-[#e5e5e5]">
                      <button className="px-6 py-2 bg-[#0078d4] text-white rounded-md hover:bg-[#106ebe] transition-colors font-medium">
                        حفظ الإعدادات
                      </button>
                    </div>
                  </div>
                ) : importTab === 'logs' ? (
                  <div className="space-y-6 text-right" dir="rtl">
                    <div className="border border-[#e5e5e5] rounded-lg overflow-hidden">
                      <table className="w-full text-right">
                        <thead className="bg-[#f9f9f9] border-b border-[#e5e5e5]">
                          <tr>
                            <th className="px-4 py-3 text-sm font-medium text-[#616161]">التاريخ</th>
                            <th className="px-4 py-3 text-sm font-medium text-[#616161]">الحسابات</th>
                            <th className="px-4 py-3 text-sm font-medium text-[#616161]">الحالة</th>
                            <th className="px-4 py-3 text-sm font-medium text-[#616161]">المستخدم</th>
                            <th className="px-4 py-3 text-sm font-medium text-[#616161]"></th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#e5e5e5]">
                          <tr>
                            <td className="px-4 py-3 text-sm text-[#242424]">2026-03-11</td>
                            <td className="px-4 py-3 text-sm text-[#242424]">120</td>
                            <td className="px-4 py-3 text-sm text-[#107c10]">نجاح</td>
                            <td className="px-4 py-3 text-sm text-[#242424]">Admin</td>
                            <td className="px-4 py-3 text-sm text-left">
                              <button onClick={() => setShowResultsModal(true)} className="text-[#0078d4] hover:underline">عرض التفاصيل</button>
                            </td>
                          </tr>
                          <tr>
                            <td className="px-4 py-3 text-sm text-[#242424]">2026-03-10</td>
                            <td className="px-4 py-3 text-sm text-[#242424]">80</td>
                            <td className="px-4 py-3 text-sm text-[#d83b01]">فشل جزئي</td>
                            <td className="px-4 py-3 text-sm text-[#242424]">Admin</td>
                            <td className="px-4 py-3 text-sm text-left">
                              <button onClick={() => setShowResultsModal(true)} className="text-[#0078d4] hover:underline">عرض التفاصيل</button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <div className="text-[#616161] text-sm border-2 border-dashed border-[#e5e5e5] rounded-lg p-8 text-center flex flex-col items-center justify-center h-64">
                    <UploadCloud size={48} className="text-[#0078d4] mb-4" />
                    <p className="text-lg font-medium text-[#242424] mb-2">محتوى قسم: {importTab}</p>
                    <p className="mt-2 text-sm text-[#616161]">سيتم إضافة الواجهة المخصصة لهذا القسم هنا</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* View Account Modal */}
      {isViewModalOpen && selectedAccount && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-[600px] max-h-[80vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-[#e5e5e5] flex justify-between items-center bg-[#f9f9f9]">
              <h2 className="text-lg font-semibold text-[#242424]">تفاصيل الحساب</h2>
              <button onClick={() => setIsViewModalOpen(false)} className="p-1.5 hover:bg-[#e5e5e5] rounded-md text-[#616161] transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex border-b border-[#e5e5e5]">
              <button 
                onClick={() => setViewTab('info')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${viewTab === 'info' ? 'border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f9f9f9]'}`}
              >
                <User size={16} />
                المعلومات الأساسية
              </button>
              <button 
                onClick={() => setViewTab('stats')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${viewTab === 'stats' ? 'border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f9f9f9]'}`}
              >
                <BarChart2 size={16} />
                الإحصائيات
              </button>
              <button 
                onClick={() => setViewTab('settings')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${viewTab === 'settings' ? 'border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f9f9f9]'}`}
              >
                <Settings size={16} />
                الإعدادات
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto">
              {viewTab === 'info' && (
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <div className="w-[100px] h-[100px] rounded-full bg-[#e5e5e5] flex items-center justify-center overflow-hidden flex-shrink-0 border-4 border-white shadow-sm">
                      {selectedAccount.avatar ? <img src={selectedAccount.avatar} alt={selectedAccount.name} className="w-full h-full object-cover" /> : <User size={48} className="text-[#c1c1c1]" />}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-[#242424]">{selectedAccount.name}</h3>
                      <p className="text-[#616161] mb-2">{selectedAccount.username}</p>
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        selectedAccount.status === 'نشط' ? 'bg-green-100 text-green-800' :
                        selectedAccount.status === 'محدود' ? 'bg-yellow-100 text-yellow-800' :
                        selectedAccount.status === 'محظور' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {selectedAccount.status}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-[#f9f9f9] rounded-md border border-[#e5e5e5]">
                      <p className="text-xs text-[#616161] mb-1">رقم الهاتف</p>
                      <p className="text-sm font-medium text-[#242424]" dir="ltr">{selectedAccount.phone}</p>
                    </div>
                    <div className="p-3 bg-[#f9f9f9] rounded-md border border-[#e5e5e5]">
                      <p className="text-xs text-[#616161] mb-1">معرف المستخدم (User ID)</p>
                      <p className="text-sm font-medium text-[#242424] font-mono">1234567890</p>
                    </div>
                    <div className="p-3 bg-[#f9f9f9] rounded-md border border-[#e5e5e5]">
                      <p className="text-xs text-[#616161] mb-1">تاريخ إنشاء الحساب</p>
                      <p className="text-sm font-medium text-[#242424]">2023-01-15</p>
                    </div>
                    <div className="p-3 bg-[#f9f9f9] rounded-md border border-[#e5e5e5]">
                      <p className="text-xs text-[#616161] mb-1">تاريخ آخر ظهور</p>
                      <p className="text-sm font-medium text-[#242424]">{selectedAccount.lastActive}</p>
                    </div>
                  </div>
                </div>
              )}

              {viewTab === 'stats' && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white rounded-lg border border-[#e5e5e5] shadow-sm flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-semibold text-[#0078d4] mb-1">{selectedAccount.groupsJoined}</span>
                    <span className="text-sm text-[#616161]">المجموعات المشترك فيها</span>
                  </div>
                  <div className="p-4 bg-white rounded-lg border border-[#e5e5e5] shadow-sm flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-semibold text-[#0078d4] mb-1">12</span>
                    <span className="text-sm text-[#616161]">القنوات المشترك فيها</span>
                  </div>
                  <div className="p-4 bg-white rounded-lg border border-[#e5e5e5] shadow-sm flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-semibold text-[#0078d4] mb-1">45</span>
                    <span className="text-sm text-[#616161]">جهات الاتصال</span>
                  </div>
                  <div className="p-4 bg-white rounded-lg border border-[#e5e5e5] shadow-sm flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-semibold text-[#0078d4] mb-1">1,204</span>
                    <span className="text-sm text-[#616161]">الرسائل المرسلة</span>
                  </div>
                  <div className="p-4 bg-white rounded-lg border border-[#e5e5e5] shadow-sm flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-semibold text-[#0078d4] mb-1">8</span>
                    <span className="text-sm text-[#616161]">عمليات النقل</span>
                  </div>
                  <div className="p-4 bg-white rounded-lg border border-[#e5e5e5] shadow-sm flex flex-col items-center justify-center text-center">
                    <span className="text-sm font-semibold text-[#242424] mb-1">{selectedAccount.lastActive}</span>
                    <span className="text-sm text-[#616161]">آخر نشاط</span>
                  </div>
                </div>
              )}

              {viewTab === 'settings' && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">تخصيص بروكسي للحساب</label>
                    <select className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all">
                      <option>بدون بروكسي (استخدام الاتصال المباشر)</option>
                      <option>بروكسي 1 (192.168.1.1:8080)</option>
                      <option>بروكسي 2 (10.0.0.1:1080)</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">الحد الأقصى للعمليات اليومية</label>
                    <input 
                      type="number" 
                      defaultValue={50}
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">إعدادات الوقت والتوقف (ثواني)</label>
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <span className="text-xs text-[#616161] block mb-1">الحد الأدنى</span>
                        <input type="number" defaultValue={30} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all" />
                      </div>
                      <span className="text-[#616161] mt-4">-</span>
                      <div className="flex-1">
                        <span className="text-xs text-[#616161] block mb-1">الحد الأقصى</span>
                        <input type="number" defaultValue={60} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all" />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#e5e5e5] flex flex-col gap-3">
                    <button className="w-full py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors shadow-sm">
                      حفظ الإعدادات
                    </button>
                    <button className="w-full py-2 bg-white border border-red-300 text-red-600 text-sm font-medium rounded-md hover:bg-red-50 transition-colors flex items-center justify-center gap-2">
                      <LogOut size={16} />
                      تسجيل الخروج من الحساب
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      {/* Verification Code Modal */}
      {showVerificationModal && (
        <div className="fixed inset-0 bg-black/50 z-[110] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-[400px] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-[#e5e5e5] flex justify-between items-center bg-[#f9f9f9]">
              <h2 className="text-lg font-semibold text-[#242424]">تأكيد تسجيل الدخول</h2>
              <button onClick={() => setShowVerificationModal(false)} className="p-1.5 hover:bg-[#e5e5e5] rounded-md text-[#616161] transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4 text-right" dir="rtl">
              <p className="text-sm text-[#242424]">تم إرسال كود إلى الرقم</p>
              <p className="text-lg font-medium text-[#0078d4] dir-ltr text-right">+967XXXXXXXX</p>
              
              <div>
                <label className="block text-sm font-medium text-[#242424] mb-2">كود التحقق</label>
                <div className="flex justify-between gap-2 dir-ltr">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <input key={i} type="text" maxLength={1} className="w-12 h-12 text-center text-xl border border-[#e5e5e5] rounded-md focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4]" />
                  ))}
                </div>
              </div>
              
              <div className="pt-4 mt-2">
                <button 
                  onClick={() => {
                    setShowVerificationModal(false);
                    setShowTwoFactorModal(true);
                  }}
                  className="w-full py-2 bg-[#0078d4] text-white rounded-md hover:bg-[#106ebe] transition-colors font-medium"
                >
                  تأكيد
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Two Factor Auth Modal */}
      {showTwoFactorModal && (
        <div className="fixed inset-0 bg-black/50 z-[110] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-[400px] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-[#e5e5e5] flex justify-between items-center bg-[#f9f9f9]">
              <h2 className="text-lg font-semibold text-[#242424]">التحقق بخطوتين</h2>
              <button onClick={() => setShowTwoFactorModal(false)} className="p-1.5 hover:bg-[#e5e5e5] rounded-md text-[#616161] transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4 text-right" dir="rtl">
              <div>
                <label className="block text-sm font-medium text-[#242424] mb-2">كلمة مرور الحساب</label>
                <input type="password" placeholder="____________________" className="w-full px-3 py-2 border border-[#e5e5e5] rounded-md focus:outline-none focus:border-[#0078d4]" />
              </div>
              
              <div className="pt-4 mt-2">
                <button 
                  onClick={() => {
                    setShowTwoFactorModal(false);
                    alert('تم إنشاء الجلسة بنجاح\nتم إضافة الحساب للنظام');
                  }}
                  className="w-full py-2 bg-[#0078d4] text-white rounded-md hover:bg-[#106ebe] transition-colors font-medium"
                >
                  تسجيل الدخول
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Verification Modal */}
      {showBulkVerificationModal && (
        <div className="fixed inset-0 bg-black/50 z-[110] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-[500px] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-[#e5e5e5] flex justify-between items-center bg-[#f9f9f9]">
              <h2 className="text-lg font-semibold text-[#242424]">إدخال أكواد التحقق</h2>
              <button onClick={() => setShowBulkVerificationModal(false)} className="p-1.5 hover:bg-[#e5e5e5] rounded-md text-[#616161] transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4 text-right" dir="rtl">
              <div className="border border-[#e5e5e5] rounded-lg overflow-hidden">
                <table className="w-full text-right">
                  <thead className="bg-[#f9f9f9] border-b border-[#e5e5e5]">
                    <tr>
                      <th className="px-4 py-3 text-sm font-medium text-[#616161]">الهاتف</th>
                      <th className="px-4 py-3 text-sm font-medium text-[#616161]">الكود</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e5e5]">
                    {['+123456789', '+123456780', '+123456781', '+123456782'].map((phone, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-3 text-sm text-[#242424] dir-ltr text-right">{phone}</td>
                        <td className="px-4 py-3 text-sm">
                          <input type="text" placeholder="_____" className="w-24 px-2 py-1 border border-[#e5e5e5] rounded text-center focus:outline-none focus:border-[#0078d4]" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="pt-4 mt-2">
                <button 
                  onClick={() => {
                    setShowBulkVerificationModal(false);
                    setShowProgressModal(true);
                  }}
                  className="w-full py-2 bg-[#0078d4] text-white rounded-md hover:bg-[#106ebe] transition-colors font-medium"
                >
                  تأكيد تسجيل الدخول
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Progress Modal */}
      {showProgressModal && (
        <div className="fixed inset-0 bg-black/50 z-[110] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-[500px] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-[#e5e5e5] flex justify-between items-center bg-[#f9f9f9]">
              <h2 className="text-lg font-semibold text-[#242424]">جاري استيراد الحسابات</h2>
              <button onClick={() => setShowProgressModal(false)} className="p-1.5 hover:bg-[#e5e5e5] rounded-md text-[#616161] transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-6 text-right" dir="rtl">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[#242424] font-medium">التقدم</span>
                  <span className="text-[#0078d4] font-medium">40%</span>
                </div>
                <div className="w-full bg-[#e5e5e5] rounded-full h-2.5">
                  <div className="bg-[#0078d4] h-2.5 rounded-full" style={{ width: '40%' }}></div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="p-3 bg-[#f9f9f9] rounded border border-[#e5e5e5]">
                  <span className="text-[#616161] block mb-1">Accounts</span>
                  <span className="font-semibold text-[#242424]">300</span>
                </div>
                <div className="p-3 bg-[#f9f9f9] rounded border border-[#e5e5e5]">
                  <span className="text-[#616161] block mb-1">Processed</span>
                  <span className="font-semibold text-[#0078d4]">120</span>
                </div>
                <div className="p-3 bg-[#f3f9fd] rounded border border-[#b3d9ff]">
                  <span className="text-[#616161] block mb-1">Success</span>
                  <span className="font-semibold text-[#107c10]">110</span>
                </div>
                <div className="p-3 bg-[#fdf3f4] rounded border border-[#f4b9b8]">
                  <span className="text-[#616161] block mb-1">Failed</span>
                  <span className="font-semibold text-[#a4262c]">10</span>
                </div>
              </div>
              
              <div className="pt-4 mt-2">
                <button 
                  onClick={() => {
                    setShowProgressModal(false);
                    setShowResultsModal(true);
                  }}
                  className="w-full py-2 bg-white border border-[#d83b01] text-[#d83b01] rounded-md hover:bg-[#fdf3f4] transition-colors font-medium"
                >
                  إيقاف العملية
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results Modal */}
      {showResultsModal && (
        <div className="fixed inset-0 bg-black/50 z-[110] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-[500px] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-[#e5e5e5] flex justify-between items-center bg-[#f9f9f9]">
              <h2 className="text-lg font-semibold text-[#242424]">نتائج الاستيراد</h2>
              <button onClick={() => setShowResultsModal(false)} className="p-1.5 hover:bg-[#e5e5e5] rounded-md text-[#616161] transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-6 text-right" dir="rtl">
              <div className="flex gap-4 text-center">
                <div className="flex-1 p-4 bg-[#f9f9f9] rounded-lg border border-[#e5e5e5]">
                  <span className="block text-2xl font-bold text-[#242424] mb-1">300</span>
                  <span className="text-sm text-[#616161]">إجمالي الحسابات</span>
                </div>
                <div className="flex-1 p-4 bg-[#f3f9fd] rounded-lg border border-[#b3d9ff]">
                  <span className="block text-2xl font-bold text-[#107c10] mb-1">280</span>
                  <span className="text-sm text-[#616161]">تمت الإضافة</span>
                </div>
                <div className="flex-1 p-4 bg-[#fdf3f4] rounded-lg border border-[#f4b9b8]">
                  <span className="block text-2xl font-bold text-[#a4262c] mb-1">20</span>
                  <span className="text-sm text-[#616161]">فشل</span>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-[#242424] mb-3">الأسباب</h4>
                <ul className="space-y-2 text-sm text-[#616161] dir-ltr text-right bg-[#f9f9f9] p-4 rounded border border-[#e5e5e5]">
                  <li className="flex items-center justify-between">
                    <span>Invalid session</span>
                    <span className="bg-[#e5e5e5] px-2 py-0.5 rounded text-xs">12</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Banned account</span>
                    <span className="bg-[#e5e5e5] px-2 py-0.5 rounded text-xs">5</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Login error</span>
                    <span className="bg-[#e5e5e5] px-2 py-0.5 rounded text-xs">3</span>
                  </li>
                </ul>
              </div>
              
              <div className="pt-4 mt-2">
                <button 
                  onClick={() => setShowResultsModal(false)}
                  className="w-full py-2 bg-[#0078d4] text-white rounded-md hover:bg-[#106ebe] transition-colors font-medium flex justify-center items-center gap-2"
                >
                  <Download size={18} />
                  تصدير التقرير
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
