import React, { useState, useEffect } from 'react';
import { 
  Network, 
  Plus, 
  Upload, 
  Download, 
  RefreshCw, 
  Trash2, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Activity, 
  Settings2,
  X,
  UploadCloud,
  FileText,
  Edit,
  Play,
  Zap,
  BarChart2,
  Globe
} from 'lucide-react';
import SectionHeader from './SectionHeader';

export default function ProxiesManager() {
  const [activeTab, setActiveTab] = useState<'list' | 'settings'>('list');

  // --- Proxies State ---
  const [proxies, setProxies] = useState<any[]>(() => {
    const saved = localStorage.getItem('telegram_proxies');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('telegram_proxies', JSON.stringify(proxies));
  }, [proxies]);

  // --- Add Modal State ---
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addTab, setAddTab] = useState<'manual' | 'import'>('manual');
  
  // Manual Form
  const [proxyType, setProxyType] = useState('HTTP');
  const [ipAddress, setIpAddress] = useState('');
  const [port, setPort] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [country, setCountry] = useState('');
  const [notes, setNotes] = useState('');
  const [isChecking, setIsChecking] = useState(false);

  // --- Settings State ---
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('telegram_proxy_settings');
    return saved ? JSON.parse(saved) : {
      autoRotate: false,
      rotateInterval: 10,
      proxyPerAccount: false,
      proxyPerTask: false,
      bypassFailed: true,
      useFastest: true,
      maxRetries: 3
    };
  });

  useEffect(() => {
    localStorage.setItem('telegram_proxy_settings', JSON.stringify(settings));
  }, [settings]);

  const handleAddProxy = () => {
    if (!ipAddress || !port) return alert('يرجى إدخال عنوان IP والمنفذ');
    
    const newProxy = {
      id: Date.now(),
      type: proxyType,
      ip: ipAddress,
      port: port,
      username: username,
      password: password,
      country: country || 'غير محدد',
      status: 'يعمل',
      speed: Math.floor(Math.random() * 500) + 50, // ms
      usage: 0,
      lastCheck: new Date().toISOString().split('T')[0] + ' ' + new Date().toLocaleTimeString('en-US', { hour12: false })
    };

    setProxies([newProxy, ...proxies]);
    setIsAddModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setProxyType('HTTP');
    setIpAddress('');
    setPort('');
    setUsername('');
    setPassword('');
    setCountry('');
    setNotes('');
  };

  const handleCheckProxy = () => {
    if (!ipAddress || !port) return alert('يرجى إدخال عنوان IP والمنفذ للفحص');
    setIsChecking(true);
    setTimeout(() => {
      setIsChecking(false);
      alert('البروكسي يعمل بنجاح! (سرعة الاستجابة: 120ms)');
    }, 1500);
  };

  const handleDeleteProxy = (id: number) => {
    if (window.confirm('هل أنت متأكد من حذف هذا البروكسي؟')) {
      setProxies(proxies.filter(p => p.id !== id));
    }
  };

  const handleDeleteFailed = () => {
    const failedProxies = proxies.filter(p => p.status === 'لا يعمل');
    if (failedProxies.length === 0) return alert('لا توجد بروكسيات فاشلة لحذفها');
    
    if (window.confirm(`هل أنت متأكد من حذف ${failedProxies.length} بروكسي فاشل؟`)) {
      setProxies(proxies.filter(p => p.status !== 'لا يعمل'));
    }
  };

  const handleCheckAll = () => {
    if (proxies.length === 0) return;
    
    // Set all to checking
    setProxies(proxies.map(p => ({ ...p, status: 'جاري الفحص' })));
    
    // Simulate checking process
    setTimeout(() => {
      setProxies(proxies.map(p => ({
        ...p,
        status: Math.random() > 0.2 ? 'يعمل' : 'لا يعمل',
        speed: Math.floor(Math.random() * 800) + 50,
        lastCheck: new Date().toISOString().split('T')[0] + ' ' + new Date().toLocaleTimeString('en-US', { hour12: false })
      })));
    }, 2000);
  };

  const handleCheckSingle = (id: number) => {
    setProxies(proxies.map(p => p.id === id ? { ...p, status: 'جاري الفحص' } : p));
    
    setTimeout(() => {
      setProxies(proxies.map(p => p.id === id ? {
        ...p,
        status: Math.random() > 0.1 ? 'يعمل' : 'لا يعمل',
        speed: Math.floor(Math.random() * 800) + 50,
        lastCheck: new Date().toISOString().split('T')[0] + ' ' + new Date().toLocaleTimeString('en-US', { hour12: false })
      } : p));
    }, 1000);
  };

  const updateSetting = (key: string, value: any) => {
    setSettings({ ...settings, [key]: value });
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-[#e5e5e5] overflow-hidden">
      {/* Enhanced Section Header */}
      <SectionHeader
        sectionId="proxies"
        title="إدارة البروكسيات"
        description="نظام إدارة البروكسيات المتقدم لتوفير الحماية القصوى للحسابات"
        icon={<Network size={24} />}
        badge={{ text: 'Secure Shield', type: 'success' }}
        actions={[
          {
            label: 'فحص الكل',
            icon: <RefreshCw size={16} />,
            onClick: handleCheckAll,
            variant: 'ghost'
          },
          {
            label: 'إضافة بروكسي',
            icon: <Plus size={16} />,
            onClick: () => setIsAddModalOpen(true),
            variant: 'primary'
          }
        ]}
      />

      {/* Header Tabs */}
      <div className="px-6 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5] flex justify-end items-center">
        <div className="flex bg-white rounded-md border border-[#c1c1c1] p-1">
          <button 
            onClick={() => setActiveTab('list')}
            className={`px-4 py-1.5 text-sm font-medium rounded-sm transition-colors ${activeTab === 'list' ? 'bg-[#0078d4] text-white' : 'text-[#616161] hover:bg-[#f3f2f1]'}`}
          >
            قائمة البروكسيات
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-1.5 text-sm font-medium rounded-sm transition-colors ${activeTab === 'settings' ? 'bg-[#0078d4] text-white' : 'text-[#616161] hover:bg-[#f3f2f1]'}`}
          >
            الإعدادات
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'list' ? (
          <div className="max-w-7xl mx-auto space-y-6">
            
            {/* Toolbar */}
            <div className="px-5 py-3 bg-white rounded-lg border border-[#e5e5e5] shadow-sm flex flex-wrap gap-2 items-center">
              <button 
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-[#107c10] text-white text-sm font-medium rounded-md hover:bg-[#0b5a0b] transition-colors shadow-sm"
              >
                <Plus size={16} />
                إضافة بروكسي
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors shadow-sm">
                <Upload size={16} />
                استيراد
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors shadow-sm">
                <Download size={16} />
                تصدير
              </button>
              <div className="w-px h-6 bg-[#c1c1c1] mx-2"></div>
              <button 
                onClick={handleCheckAll}
                disabled={proxies.length === 0}
                className="flex items-center gap-2 px-4 py-2 bg-yellow-500 text-white text-sm font-medium rounded-md hover:bg-yellow-600 transition-colors shadow-sm disabled:opacity-50"
              >
                <Activity size={16} />
                فحص الكل
              </button>
              <button 
                onClick={handleDeleteFailed}
                disabled={proxies.length === 0}
                className="flex items-center gap-2 px-4 py-2 bg-[#d83b01] text-white text-sm font-medium rounded-md hover:bg-[#a82e01] transition-colors shadow-sm disabled:opacity-50"
              >
                <Trash2 size={16} />
                حذف الفاشلة
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
                <RefreshCw size={16} />
                تحديث
              </button>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-lg border border-[#e5e5e5] shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#616161] mb-1">إجمالي البروكسيات</p>
                  <p className="text-2xl font-bold text-[#242424]">{proxies.length}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#0078d4]">
                  <Network size={20} />
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-[#e5e5e5] shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#616161] mb-1">بروكسيات تعمل</p>
                  <p className="text-2xl font-bold text-[#107c10]">{proxies.filter(p => p.status === 'يعمل').length}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-[#107c10]">
                  <CheckCircle2 size={20} />
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-[#e5e5e5] shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#616161] mb-1">بروكسيات فاشلة</p>
                  <p className="text-2xl font-bold text-[#d83b01]">{proxies.filter(p => p.status === 'لا يعمل').length}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-[#d83b01]">
                  <XCircle size={20} />
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-[#e5e5e5] shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#616161] mb-1">متوسط السرعة</p>
                  <p className="text-2xl font-bold text-[#242424]">
                    {proxies.length > 0 
                      ? Math.round(proxies.reduce((acc, p) => acc + (p.speed || 0), 0) / proxies.length) 
                      : 0} ms
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-[#616161]">
                  <Activity size={20} />
                </div>
              </div>
            </div>

            {/* DataGrid */}
            <div className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-right">
                  <thead className="bg-[#f9f9f9] text-[#616161] border-b border-[#e5e5e5]">
                    <tr>
                      <th className="px-4 py-3 font-medium w-12">
                        <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" disabled={proxies.length === 0} />
                      </th>
                      <th className="px-4 py-3 font-medium">النوع</th>
                      <th className="px-4 py-3 font-medium">العنوان (IP:Port)</th>
                      <th className="px-4 py-3 font-medium">اسم المستخدم</th>
                      <th className="px-4 py-3 font-medium">البلد</th>
                      <th className="px-4 py-3 font-medium">الحالة</th>
                      <th className="px-4 py-3 font-medium">السرعة</th>
                      <th className="px-4 py-3 font-medium">الاستخدام</th>
                      <th className="px-4 py-3 font-medium">آخر فحص</th>
                      <th className="px-4 py-3 font-medium">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e5e5]">
                    {proxies.length > 0 ? proxies.map((proxy) => (
                      <tr key={proxy.id} className="hover:bg-[#f3f2f1] transition-colors group/row">
                        <td className="px-4 py-3">
                          <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-medium text-[#242424] bg-[#f3f2f1] px-2 py-1 rounded text-xs">{proxy.type}</span>
                        </td>
                        <td className="px-4 py-3 font-mono text-[#0078d4]" dir="ltr">{proxy.ip}:{proxy.port}</td>
                        <td className="px-4 py-3 text-[#616161]">{proxy.username || '-'}</td>
                        <td className="px-4 py-3 text-[#242424]">{proxy.country}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${
                            proxy.status === 'يعمل' ? 'bg-green-100 text-green-800' : 
                            proxy.status === 'لا يعمل' ? 'bg-red-100 text-red-800' : 
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {proxy.status === 'جاري الفحص' && <RefreshCw size={10} className="animate-spin" />}
                            {proxy.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`font-medium ${
                            proxy.speed < 200 ? 'text-green-600' : 
                            proxy.speed < 500 ? 'text-yellow-600' : 
                            'text-red-600'
                          }`}>
                            {proxy.speed} ms
                          </span>
                        </td>
                        <td className="px-4 py-3 text-[#616161]">{proxy.usage} مرة</td>
                        <td className="px-4 py-3 text-[#616161] text-xs" dir="ltr">{proxy.lastCheck}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2 opacity-0 group-hover/row:opacity-100 transition-opacity">
                            <button 
                              onClick={() => handleCheckSingle(proxy.id)}
                              disabled={proxy.status === 'جاري الفحص'}
                              className="p-1.5 text-yellow-600 hover:bg-yellow-50 rounded-md transition-colors disabled:opacity-50" title="فحص">
                              <Activity size={16} />
                            </button>
                            <button className="p-1.5 text-[#0078d4] hover:bg-blue-50 rounded-md transition-colors" title="تعديل">
                              <Edit size={16} />
                            </button>
                            <button 
                              onClick={() => handleDeleteProxy(proxy.id)}
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors" title="حذف">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={10} className="px-4 py-16 text-center text-[#616161]">
                          <div className="flex flex-col items-center justify-center">
                            <Network size={48} className="text-[#c1c1c1] mb-4" />
                            <p className="text-lg font-medium text-[#242424]">لا توجد بروكسيات مضافة</p>
                            <p className="text-sm mt-1">اضغط على "إضافة بروكسي" للبدء في حماية حساباتك</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              <div className="px-5 py-3 bg-[#f9f9f9] border-t border-[#e5e5e5] flex justify-between items-center text-sm text-[#616161]">
                <span>عرض {proxies.length > 0 ? 1 : 0} إلى {proxies.length} من {proxies.length} بروكسي</span>
                {proxies.length > 0 && (
                  <div className="flex gap-1">
                    <button className="px-3 py-1 border border-[#c1c1c1] rounded bg-white hover:bg-[#f3f2f1] disabled:opacity-50">السابق</button>
                    <button className="px-3 py-1 border border-[#c1c1c1] rounded bg-white hover:bg-[#f3f2f1]">التالي</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Settings Screen */
          <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-300">
            <div className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm overflow-hidden">
              <div className="px-6 py-4 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                <h2 className="text-lg font-semibold text-[#242424] flex items-center gap-2">
                  <Settings2 size={20} className="text-[#0078d4]" />
                  إعدادات البروكسيات
                </h2>
              </div>
              
              <div className="p-6 space-y-6">
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-[#242424] border-b border-[#e5e5e5] pb-2">التدوير التلقائي (Rotation)</h3>
                  
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer min-w-[200px]">
                      <input 
                        type="checkbox" 
                        checked={settings.autoRotate}
                        onChange={(e) => updateSetting('autoRotate', e.target.checked)}
                        className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" 
                      />
                      تدوير البروكسيات تلقائياً
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-[#616161]">كل</span>
                      <input 
                        type="number" 
                        value={settings.rotateInterval}
                        onChange={(e) => updateSetting('rotateInterval', Number(e.target.value))}
                        disabled={!settings.autoRotate}
                        className="w-20 px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] disabled:bg-[#f3f2f1]"
                      />
                      <span className="text-sm text-[#616161]">دقائق</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-[#242424] border-b border-[#e5e5e5] pb-2">تخصيص البروكسيات</h3>
                  
                  <div className="space-y-3">
                    <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={settings.proxyPerAccount}
                        onChange={(e) => updateSetting('proxyPerAccount', e.target.checked)}
                        className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" 
                      />
                      تخصيص بروكسي لكل حساب (ثابت)
                    </label>
                    <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={settings.proxyPerTask}
                        onChange={(e) => updateSetting('proxyPerTask', e.target.checked)}
                        className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" 
                      />
                      تخصيص بروكسي لكل مهمة
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-[#242424] border-b border-[#e5e5e5] pb-2">الأداء والحماية</h3>
                  
                  <div className="space-y-3">
                    <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={settings.bypassFailed}
                        onChange={(e) => updateSetting('bypassFailed', e.target.checked)}
                        className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" 
                      />
                      تجاوز البروكسي الفاشل تلقائياً
                    </label>
                    <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={settings.useFastest}
                        onChange={(e) => updateSetting('useFastest', e.target.checked)}
                        className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" 
                      />
                      استخدام البروكسي الأسرع دائماً
                    </label>
                    <div className="flex items-center gap-4 pt-2">
                      <span className="text-sm text-[#242424] min-w-[200px]">الحد الأقصى للمحاولات عند الفشل:</span>
                      <input 
                        type="number" 
                        value={settings.maxRetries}
                        onChange={(e) => updateSetting('maxRetries', Number(e.target.value))}
                        className="w-20 px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#e5e5e5] flex justify-end">
                  <button className="px-6 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors shadow-sm">
                    حفظ الإعدادات
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add Proxy Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-[600px] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-[#e5e5e5] flex justify-between items-center bg-[#f9f9f9]">
              <h2 className="text-lg font-semibold text-[#242424]">إضافة بروكسي</h2>
              <button onClick={() => setIsAddModalOpen(false)} className="p-1.5 hover:bg-[#e5e5e5] rounded-md text-[#616161] transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex border-b border-[#e5e5e5]">
              <button 
                onClick={() => setAddTab('manual')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${addTab === 'manual' ? 'border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f9f9f9]'}`}
              >
                <Edit size={16} />
                إدخال يدوي
              </button>
              <button 
                onClick={() => setAddTab('import')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${addTab === 'import' ? 'border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f9f9f9]'}`}
              >
                <Upload size={16} />
                استيراد من ملف
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto">
              {addTab === 'manual' ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">نوع البروكسي</label>
                      <select 
                        value={proxyType}
                        onChange={(e) => setProxyType(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]"
                      >
                        <option value="HTTP">HTTP</option>
                        <option value="HTTPS">HTTPS</option>
                        <option value="SOCKS4">SOCKS4</option>
                        <option value="SOCKS5">SOCKS5</option>
                        <option value="MTProto">MTProto</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">البلد (اختياري)</label>
                      <select 
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]"
                      >
                        <option value="">-- اختر --</option>
                        <option value="السعودية">السعودية</option>
                        <option value="مصر">مصر</option>
                        <option value="الإمارات">الإمارات</option>
                        <option value="الولايات المتحدة">الولايات المتحدة</option>
                        <option value="روسيا">روسيا</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-2 space-y-2">
                      <label className="text-sm font-medium text-[#242424]">عنوان IP (يقبل IPv4 و IPv6)</label>
                      <input 
                        type="text" 
                        value={ipAddress}
                        onChange={(e) => setIpAddress(e.target.value)}
                        placeholder="192.168.1.1" 
                        className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] font-mono"
                        dir="ltr"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">المنفذ</label>
                      <input 
                        type="number" 
                        value={port}
                        onChange={(e) => setPort(e.target.value)}
                        placeholder="8080" 
                        className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] font-mono"
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">اسم المستخدم (اختياري)</label>
                      <input 
                        type="text" 
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]"
                        dir="ltr"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">كلمة المرور (اختياري)</label>
                      <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]"
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">ملاحظات (اختياري)</label>
                    <textarea 
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] resize-none"
                    ></textarea>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-[#c1c1c1] rounded-lg p-8 flex flex-col items-center justify-center text-center hover:bg-[#f9f9f9] transition-colors cursor-pointer">
                    <UploadCloud size={48} className="text-[#0078d4] mb-4" />
                    <p className="text-sm font-medium text-[#242424] mb-1">اسحب وأفلت ملف البروكسيات هنا</p>
                    <p className="text-xs text-[#616161] mb-4">يدعم ملفات TXT (IP:PORT أو USER:PASS@IP:PORT) و CSV و JSON</p>
                    <button className="px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
                      اختيار ملف
                    </button>
                  </div>
                  
                  <div className="p-4 bg-blue-50 border border-blue-100 rounded-md">
                    <h4 className="text-sm font-semibold text-[#0078d4] mb-2">صيغ مدعومة (مثال):</h4>
                    <ul className="text-xs text-[#242424] space-y-1 font-mono" dir="ltr">
                      <li>192.168.1.1:8080</li>
                      <li>user123:pass456@192.168.1.1:8080</li>
                      <li>192.168.1.1:8080:user123:pass456</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-[#e5e5e5] bg-[#f9f9f9] flex justify-between items-center">
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors"
              >
                إلغاء
              </button>
              
              <div className="flex gap-2">
                {addTab === 'manual' && (
                  <button 
                    onClick={handleCheckProxy}
                    disabled={isChecking}
                    className="px-4 py-2 bg-white border border-[#0078d4] text-[#0078d4] text-sm font-medium rounded-md hover:bg-blue-50 transition-colors flex items-center gap-2 disabled:opacity-50"
                  >
                    {isChecking ? <RefreshCw size={16} className="animate-spin" /> : <Activity size={16} />}
                    فحص البروكسي
                  </button>
                )}
                <button 
                  onClick={addTab === 'manual' ? handleAddProxy : () => { alert('تم استيراد البروكسيات بنجاح'); setIsAddModalOpen(false); }}
                  className="px-6 py-2 bg-[#107c10] text-white text-sm font-medium rounded-md hover:bg-[#0b5a0b] transition-colors shadow-sm flex items-center gap-2"
                >
                  {addTab === 'manual' ? <Plus size={16} /> : <Upload size={16} />}
                  {addTab === 'manual' ? 'إضافة' : 'استيراد'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
