import React, { useState, useEffect } from 'react';
import { 
  ArrowRightLeft, 
  RefreshCw, 
  Users, 
  CheckCircle2, 
  XCircle, 
  ChevronDown, 
  ChevronUp, 
  Play, 
  Pause, 
  Square, 
  Save, 
  Download,
  List,
  Settings2,
  Filter,
  Clock,
  Activity,
  FileText,
  Trash2,
  Plus,
  Upload,
  Printer,
  Zap,
  BarChart2,
  Target
} from 'lucide-react';
import SectionHeader from './SectionHeader';

export default function TransferMembers() {
  const [activeTab, setActiveTab] = useState<'transfer' | 'lists'>('transfer');

  // --- Transfer Screen State ---
  const [sourceAccount, setSourceAccount] = useState('');
  const [sourceGroup, setSourceGroup] = useState('');
  const [useSavedList, setUseSavedList] = useState(false);

  const [targetAccount, setTargetAccount] = useState('');
  const [targetGroup, setTargetGroup] = useState('');
  const [targetValidity, setTargetValidity] = useState<'none' | 'valid' | 'invalid'>('none');

  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  
  // Transfer Process State
  const [transferStatus, setTransferStatus] = useState<'idle' | 'running' | 'paused' | 'stopped'>('idle');
  const [progress, setProgress] = useState(0);
  const [stats, setStats] = useState({
    selected: 0,
    transferred: 0,
    remaining: 0,
    successRate: 0,
    timeElapsed: '00:00:00',
    timeRemaining: '00:00:00',
    speed: 0
  });

  // --- Lists Screen State ---
  const [savedLists, setSavedLists] = useState<any[]>(() => {
    const saved = localStorage.getItem('telegram_saved_lists');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('telegram_saved_lists', JSON.stringify(savedLists));
  }, [savedLists]);

  // Accounts from localStorage (to populate dropdowns)
  const [accounts, setAccounts] = useState<any[]>([]);
  useEffect(() => {
    const savedAccounts = localStorage.getItem('telegram_accounts');
    if (savedAccounts) {
      setAccounts(JSON.parse(savedAccounts));
    }
  }, []);

  const handleCheckValidity = () => {
    if (!targetAccount || !targetGroup) return alert('يرجى اختيار الحساب والمجموعة الهدف أولاً');
    // Simulate checking validity
    setTargetValidity('valid');
  };

  const handleStartTransfer = () => {
    if (!sourceAccount && !useSavedList) return alert('يرجى اختيار المصدر');
    if (!targetAccount || !targetGroup) return alert('يرجى اختيار الهدف');
    
    setTransferStatus('running');
    setStats({
      selected: 150,
      transferred: 0,
      remaining: 150,
      successRate: 100,
      timeElapsed: '00:00:00',
      timeRemaining: '00:35:00',
      speed: 3
    });
    setProgress(0);
  };

  const handleStopTransfer = () => {
    setTransferStatus('stopped');
  };

  const handlePauseTransfer = () => {
    setTransferStatus(prev => prev === 'running' ? 'paused' : 'running');
  };

  // Simulate progress
  useEffect(() => {
    let interval: any;
    if (transferStatus === 'running') {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setTransferStatus('stopped');
            return 100;
          }
          return prev + 1;
        });
        setStats(prev => ({
          ...prev,
          transferred: Math.floor((progress / 100) * prev.selected),
          remaining: prev.selected - Math.floor((progress / 100) * prev.selected),
          successRate: 94 + Math.floor(Math.random() * 5)
        }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [transferStatus, progress]);

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-[#e5e5e5] overflow-hidden">
      {/* Enhanced Section Header */}
      <SectionHeader
        sectionId="transfer"
        title="نقل الأعضاء"
        description="نقل الأعضاء بين المجموعات بأمان وكفاءة عالية مع تتبع مباشر للتقدم"
        icon={<ArrowRightLeft size={24} />}
        badge={{ text: 'Safe Transfer', type: 'success' }}
        actions={[
          {
            label: 'تقرير النقل',
            icon: <BarChart2 size={16} />,
            onClick: () => alert('جاري إنشاء التقرير...'),
            variant: 'ghost'
          },
          {
            label: 'بدء النقل',
            icon: <Zap size={16} />,
            onClick: handleStartTransfer,
            variant: 'primary'
          }
        ]}
      />

      {/* Header Tabs */}
      <div className="px-6 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5] flex justify-end items-center">
        <div className="flex bg-white rounded-md border border-[#c1c1c1] p-1">
          <button 
            onClick={() => setActiveTab('transfer')}
            className={`px-4 py-1.5 text-sm font-medium rounded-sm transition-colors ${activeTab === 'transfer' ? 'bg-[#0078d4] text-white' : 'text-[#616161] hover:bg-[#f3f2f1]'}`}
          >
            عملية النقل
          </button>
          <button 
            onClick={() => setActiveTab('lists')}
            className={`px-4 py-1.5 text-sm font-medium rounded-sm transition-colors ${activeTab === 'lists' ? 'bg-[#0078d4] text-white' : 'text-[#616161] hover:bg-[#f3f2f1]'}`}
          >
            قوائم الأعضاء
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'transfer' ? (
          <div className="max-w-6xl mx-auto space-y-6">
            
            {/* Source and Target Section */}
            <div className="flex flex-col md:flex-row gap-6">
              
              {/* Source Section */}
              <div className="flex-1 bg-white border border-[#e5e5e5] rounded-lg shadow-sm overflow-hidden">
                <div className="px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                  <h2 className="text-base font-bold text-[#242424]">المصدر</h2>
                </div>
                <div className="p-5 space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">اختر الحساب</label>
                    <select 
                      value={sourceAccount}
                      onChange={(e) => setSourceAccount(e.target.value)}
                      disabled={useSavedList}
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] disabled:bg-[#f3f2f1] disabled:text-[#a1a1a1]"
                    >
                      <option value="">-- اختر حساباً --</option>
                      {accounts.map(acc => (
                        <option key={acc.id} value={acc.id}>{acc.name} ({acc.phone})</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">اختر المجموعة</label>
                    <select 
                      value={sourceGroup}
                      onChange={(e) => setSourceGroup(e.target.value)}
                      disabled={useSavedList || !sourceAccount}
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] disabled:bg-[#f3f2f1] disabled:text-[#a1a1a1]"
                    >
                      <option value="">-- اختر مجموعة --</option>
                      {sourceAccount && <option value="g1">مجموعة التسويق العامة (1,200 عضو)</option>}
                    </select>
                  </div>
                  
                  {sourceGroup && !useSavedList && (
                    <div className="p-3 bg-blue-50 border border-blue-100 rounded-md text-sm text-[#242424]">
                      <p><strong>الاسم:</strong> مجموعة التسويق العامة</p>
                      <p><strong>عدد الأعضاء:</strong> 1,200</p>
                      <p><strong>النوع:</strong> مجموعة عامة (Megagroup)</p>
                    </div>
                  )}

                  <div className="flex items-center gap-3 pt-2">
                    <button disabled={useSavedList} className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] disabled:opacity-50">
                      <RefreshCw size={16} />
                      تحديث قائمة الأعضاء
                    </button>
                    <button disabled={useSavedList} className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] disabled:opacity-50">
                      <Users size={16} />
                      عرض الأعضاء
                    </button>
                  </div>

                  <div className="pt-2 border-t border-[#e5e5e5]">
                    <label className="flex items-center gap-2 text-sm font-medium text-[#242424] cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={useSavedList}
                        onChange={(e) => setUseSavedList(e.target.checked)}
                        className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" 
                      />
                      استخدام قائمة محفوظة
                    </label>
                    {useSavedList && (
                      <select className="w-full mt-2 px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                        <option value="">-- اختر قائمة --</option>
                        {savedLists.map(list => (
                          <option key={list.id} value={list.id}>{list.name} ({list.count} عضو)</option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>
              </div>

              {/* Transfer Icon Indicator */}
              <div className="hidden md:flex flex-col items-center justify-center text-[#c1c1c1]">
                <ArrowRightLeft size={32} />
              </div>

              {/* Target Section */}
              <div className="flex-1 bg-white border border-[#e5e5e5] rounded-lg shadow-sm overflow-hidden">
                <div className="px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                  <h2 className="text-base font-bold text-[#242424]">الهدف</h2>
                </div>
                <div className="p-5 space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">اختر الحساب</label>
                    <select 
                      value={targetAccount}
                      onChange={(e) => setTargetAccount(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]"
                    >
                      <option value="">-- اختر حساباً --</option>
                      {accounts.map(acc => (
                        <option key={acc.id} value={acc.id}>{acc.name} ({acc.phone})</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">اختر المجموعة</label>
                    <select 
                      value={targetGroup}
                      onChange={(e) => setTargetGroup(e.target.value)}
                      disabled={!targetAccount}
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] disabled:bg-[#f3f2f1]"
                    >
                      <option value="">-- اختر مجموعة --</option>
                      {targetAccount && <option value="g2">مجموعتي الخاصة (45 عضو)</option>}
                    </select>
                  </div>

                  {targetGroup && (
                    <div className="p-3 bg-blue-50 border border-blue-100 rounded-md text-sm text-[#242424]">
                      <p><strong>الاسم:</strong> مجموعتي الخاصة</p>
                      <p><strong>عدد الأعضاء:</strong> 45</p>
                      <p><strong>النوع:</strong> مجموعة عامة</p>
                    </div>
                  )}

                  <div className="pt-2 flex items-center justify-between">
                    <button 
                      onClick={handleCheckValidity}
                      className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1]"
                    >
                      <CheckCircle2 size={16} />
                      التحقق من الصلاحيات
                    </button>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-[#616161]">مؤشر الصلاحية:</span>
                      {targetValidity === 'none' && <div className="w-4 h-4 rounded-full bg-gray-300" title="لم يتم التحقق"></div>}
                      {targetValidity === 'valid' && <div className="w-4 h-4 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" title="يمكن الإضافة"></div>}
                      {targetValidity === 'invalid' && <div className="w-4 h-4 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]" title="لا يمكن الإضافة"></div>}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Filters Section */}
            <div className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm overflow-hidden">
              <button 
                onClick={() => setIsFiltersOpen(!isFiltersOpen)}
                className="w-full px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5] flex justify-between items-center hover:bg-[#f3f2f1] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Filter size={18} className="text-[#0078d4]" />
                  <h2 className="text-base font-bold text-[#242424]">فلاتر الأعضاء</h2>
                </div>
                {isFiltersOpen ? <ChevronUp size={20} className="text-[#616161]" /> : <ChevronDown size={20} className="text-[#616161]" />}
              </button>
              
              {isFiltersOpen && (
                <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Activity Filters */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-[#0078d4] border-b border-[#e5e5e5] pb-1">فلاتر النشاط</h3>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-[#616161]">آخر ظهور</label>
                      <select className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                        <option>أي وقت</option>
                        <option>أقل من 24 ساعة</option>
                        <option>أقل من أسبوع</option>
                        <option>أقل من شهر</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-[#616161]">حالة الاتصال</label>
                      <select className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                        <option>الكل</option>
                        <option>متصل الآن</option>
                        <option>متصل مؤخراً</option>
                        <option>غير متصل</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-[#616161]">تاريخ الانضمام (من - إلى)</label>
                      <div className="flex gap-2">
                        <input type="date" className="w-full px-2 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-xs focus:outline-none focus:border-[#0078d4]" />
                        <input type="date" className="w-full px-2 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-xs focus:outline-none focus:border-[#0078d4]" />
                      </div>
                    </div>
                  </div>

                  {/* Profile Filters */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-[#0078d4] border-b border-[#e5e5e5] pb-1">فلاتر الملف الشخصي</h3>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-[#616161]">الاسم يحتوي على</label>
                      <input type="text" className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-[#616161]">السيرة الذاتية تحتوي على</label>
                      <input type="text" className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                    </div>
                    <div className="flex flex-col gap-2 pt-1">
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        يوجد يوزرنيم (@username)
                      </label>
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        يوجد صورة شخصية
                      </label>
                    </div>
                  </div>

                  {/* Advanced Filters */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-[#0078d4] border-b border-[#e5e5e5] pb-1">فلاتر متقدمة</h3>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-[#616161]">البلد</label>
                      <select className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                        <option>الكل</option>
                        <option>السعودية</option>
                        <option>مصر</option>
                        <option>الإمارات</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-[#616161]">نوع ال��ساب</label>
                      <select className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                        <option>الكل</option>
                        <option>حقيقي</option>
                        <option>بوت</option>
                      </select>
                    </div>
                    <div className="pt-1">
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        تجنب المحظورين (افتراضي)
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Settings Section */}
            <div className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm overflow-hidden">
              <div className="px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                <h2 className="text-base font-bold text-[#242424] flex items-center gap-2">
                  <Settings2 size={18} className="text-[#0078d4]" />
                  إعدادات النقل
                </h2>
              </div>
              <div className="p-5 grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-[#616161]">عدد الأعضاء في الدفعة</label>
                  <input type="number" defaultValue={10} className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-[#616161]">الفاصل الزمني (ثواني)</label>
                  <input type="number" defaultValue={30} className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-[#616161]">الحد الأقصى في الساعة</label>
                  <input type="number" defaultValue={50} className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-[#616161]">تبديل الحساب بعد (عملية)</label>
                  <input type="number" placeholder="بدون تبديل" className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                </div>
                
                <div className="md:col-span-4 flex flex-wrap gap-6 pt-2 border-t border-[#e5e5e5]">
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    تجنب المتكررين
                  </label>
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    تخطي الأخطاء
                  </label>
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    إيقاف عند حظر الحساب
                  </label>
                </div>
              </div>
            </div>

            {/* Progress & Controls Section */}
            <div className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm overflow-hidden">
              <div className="p-5 space-y-6">
                
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-medium text-[#242424]">
                    <span>نسبة الإنجاز</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="w-full bg-[#e5e5e5] rounded-full h-3 overflow-hidden">
                    <div 
                      className={`h-3 rounded-full transition-all duration-500 ${transferStatus === 'paused' ? 'bg-yellow-500' : transferStatus === 'stopped' && progress < 100 ? 'bg-red-500' : 'bg-[#107c10]'}`} 
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Live Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 text-center">
                  <div className="bg-[#f9f9f9] p-3 rounded-md border border-[#e5e5e5]">
                    <p className="text-xs text-[#616161] mb-1">الأعضاء المحددون</p>
                    <p className="text-lg font-semibold text-[#242424]">{stats.selected}</p>
                  </div>
                  <div className="bg-[#f9f9f9] p-3 rounded-md border border-[#e5e5e5]">
                    <p className="text-xs text-[#616161] mb-1">تم النقل</p>
                    <p className="text-lg font-semibold text-[#107c10]">{stats.transferred}</p>
                  </div>
                  <div className="bg-[#f9f9f9] p-3 rounded-md border border-[#e5e5e5]">
                    <p className="text-xs text-[#616161] mb-1">المتبقي</p>
                    <p className="text-lg font-semibold text-[#0078d4]">{stats.remaining}</p>
                  </div>
                  <div className="bg-[#f9f9f9] p-3 rounded-md border border-[#e5e5e5]">
                    <p className="text-xs text-[#616161] mb-1">نسبة النجاح</p>
                    <p className="text-lg font-semibold text-[#242424]">{stats.successRate}%</p>
                  </div>
                  <div className="bg-[#f9f9f9] p-3 rounded-md border border-[#e5e5e5]">
                    <p className="text-xs text-[#616161] mb-1">الوقت المنقضي</p>
                    <p className="text-lg font-semibold text-[#242424] font-mono">{stats.timeElapsed}</p>
                  </div>
                  <div className="bg-[#f9f9f9] p-3 rounded-md border border-[#e5e5e5]">
                    <p className="text-xs text-[#616161] mb-1">الوقت المتوقع</p>
                    <p className="text-lg font-semibold text-[#242424] font-mono">{stats.timeRemaining}</p>
                  </div>
                  <div className="bg-[#f9f9f9] p-3 rounded-md border border-[#e5e5e5]">
                    <p className="text-xs text-[#616161] mb-1">السرعة</p>
                    <p className="text-lg font-semibold text-[#242424]">{stats.speed} أعضاء/د</p>
                  </div>
                </div>

                {/* Control Buttons */}
                <div className="flex flex-wrap gap-3 pt-4 border-t border-[#e5e5e5]">
                  <button 
                    onClick={handleStartTransfer}
                    disabled={transferStatus === 'running'}
                    className="flex-1 min-w-[120px] flex items-center justify-center gap-2 px-4 py-3 bg-[#107c10] text-white text-sm font-medium rounded-md hover:bg-[#0b5a0b] disabled:opacity-50 transition-colors shadow-sm"
                  >
                    <Play size={18} />
                    بدء النقل
                  </button>
                  <button 
                    onClick={handlePauseTransfer}
                    disabled={transferStatus === 'idle' || transferStatus === 'stopped'}
                    className="flex-1 min-w-[120px] flex items-center justify-center gap-2 px-4 py-3 bg-yellow-500 text-white text-sm font-medium rounded-md hover:bg-yellow-600 disabled:opacity-50 transition-colors shadow-sm"
                  >
                    <Pause size={18} />
                    {transferStatus === 'paused' ? 'استئناف' : 'إيقاف مؤقت'}
                  </button>
                  <button 
                    onClick={handleStopTransfer}
                    disabled={transferStatus === 'idle' || transferStatus === 'stopped'}
                    className="flex-1 min-w-[120px] flex items-center justify-center gap-2 px-4 py-3 bg-[#d83b01] text-white text-sm font-medium rounded-md hover:bg-[#a82e01] disabled:opacity-50 transition-colors shadow-sm"
                  >
                    <Square size={18} />
                    إيقاف نهائي
                  </button>
                  <div className="w-px bg-[#e5e5e5] hidden md:block"></div>
                  <button className="flex-1 min-w-[120px] flex items-center justify-center gap-2 px-4 py-3 bg-white border border-[#0078d4] text-[#0078d4] text-sm font-medium rounded-md hover:bg-blue-50 transition-colors">
                    <Save size={18} />
                    حفظ الإعدادات
                  </button>
                  <button className="flex-1 min-w-[120px] flex items-center justify-center gap-2 px-4 py-3 bg-[#f3f2f1] border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#e5e5e5] transition-colors">
                    <Download size={18} />
                    تحميل قائمة CSV
                  </button>
                </div>
              </div>
            </div>

          </div>
        ) : (
          /* Lists Screen */
          <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-300">
            {/* Toolbar */}
            <div className="px-5 py-3 bg-white rounded-lg border border-[#e5e5e5] shadow-sm flex flex-wrap gap-2 items-center">
              <button className="flex items-center gap-2 px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors">
                <Plus size={16} />
                قائمة جديدة
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
                <Upload size={16} />
                استيراد
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
                <Download size={16} />
                تصدير
              </button>
              <div className="w-px h-6 bg-[#c1c1c1] mx-2"></div>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
                <List size={16} />
                دمج
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
                <Filter size={16} />
                إزالة التكرارات
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-red-300 text-red-600 text-sm font-medium rounded-md hover:bg-red-50 transition-colors">
                <Trash2 size={16} />
                حذف
              </button>
            </div>

            {/* Lists DataGrid */}
            <div className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-right">
                  <thead className="bg-[#f9f9f9] text-[#616161] border-b border-[#e5e5e5]">
                    <tr>
                      <th className="px-5 py-3 font-medium w-12">
                        <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                      </th>
                      <th className="px-5 py-3 font-medium">اسم القائمة</th>
                      <th className="px-5 py-3 font-medium">عدد الأعضاء</th>
                      <th className="px-5 py-3 font-medium">تاريخ الإنشاء</th>
                      <th className="px-5 py-3 font-medium">تاريخ آخر تحديث</th>
                      <th className="px-5 py-3 font-medium">ملاحظات</th>
                      <th className="px-5 py-3 font-medium">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e5e5]">
                    {savedLists.length > 0 ? savedLists.map((list) => (
                      <tr key={list.id} className="hover:bg-[#f3f2f1] transition-colors group">
                        <td className="px-5 py-3">
                          <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        </td>
                        <td className="px-5 py-3 font-medium text-[#242424]">{list.name}</td>
                        <td className="px-5 py-3 text-[#0078d4] font-medium">{list.count}</td>
                        <td className="px-5 py-3 text-[#616161]">{list.createdAt}</td>
                        <td className="px-5 py-3 text-[#616161]">{list.updatedAt}</td>
                        <td className="px-5 py-3 text-[#616161]">{list.notes}</td>
                        <td className="px-5 py-3">
                          <button className="text-[#0078d4] hover:text-[#106ebe] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                            عرض القائمة
                          </button>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={7} className="px-5 py-12 text-center text-[#616161]">
                          <div className="flex flex-col items-center justify-center">
                            <List size={48} className="text-[#c1c1c1] mb-4" />
                            <p className="text-lg font-medium text-[#242424]">لا توجد قوائم محفوظة</p>
                            <p className="text-sm mt-1">قم بإنشاء قائمة جديدة أو استيراد قائمة للبدء</p>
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
