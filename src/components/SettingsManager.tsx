import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  Globe, 
  Shield, 
  Wifi, 
  Bell, 
  Sliders, 
  Save,
  FolderOpen,
  Database,
  Trash2,
  Key,
  Lock,
  FileText,
  RefreshCw,
  Download,
  Upload,
  AlertTriangle,
  Zap
} from 'lucide-react';
import SectionHeader from './SectionHeader';

export default function SettingsManager() {
  const [activeTab, setActiveTab] = useState('general');

  // Default Settings
  const defaultSettings = {
    // General
    language: 'ar',
    timezone: 'Asia/Riyadh',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '24h',
    firstDayOfWeek: 'sunday',
    theme: 'light',
    accentColor: '#0078d4',
    fontSize: 50, // slider 0-100
    uiDensity: 'normal',
    sidebarWidth: 50, // slider 0-100
    dataPath: 'C:\\TelegramMarketingPro\\Data',
    autoBackup: true,
    backupFrequency: 'daily',
    backupCount: 7,
    
    // Security
    enablePassword: true,
    autoLock: true,
    autoLockMins: 15,
    requirePasswordSensitive: true,
    encryptDb: true,
    encryptSessions: true,
    encryptBackups: true,
    logLogins: true,
    logOperations: true,
    logErrors: true,
    logRetentionDays: 30,

    // Connection
    connTimeout: 30,
    respTimeout: 60,
    reconnectAttempts: 5,
    reconnectInterval: 10,
    concurrentConnections: 10,
    cacheSize: 500,
    autoClearCache: true,

    // Notifications
    enableNotifications: true,
    desktopNotifications: true,
    soundNotifications: true,
    emailNotifications: false,
    emailAddress: '',
    telegramNotifications: true,
    telegramId: '',
    notifyTaskComplete: true,
    notifyTaskFail: true,
    notifyAccountBanned: true,
    notifyExpiration: true,

    // Advanced
    logLevel: 'normal',
    debugMode: false
  };

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('telegram_app_settings');
    return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem('telegram_app_settings', JSON.stringify(settings));
  }, [settings]);

  const updateSetting = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleResetSettings = () => {
    if (window.confirm('هل أنت متأكد من إعادة تعيين جميع الإعدادات إلى الوضع الافتراضي؟ لا يمكن التراجع عن هذا الإجراء.')) {
      setSettings(defaultSettings);
      alert('تمت إعادة تعيين الإعدادات بنجاح.');
    }
  };

  const handleBackupNow = () => {
    alert('تم إنشاء نسخة احتياطية بنجاح في المسار المحدد.');
  };

  const handleClearTempData = () => {
    if (window.confirm('هل أنت متأكد من مسح البيانات المؤقتة (Cache)؟')) {
      alert('تم مسح البيانات المؤقتة بنجاح.');
    }
  };

  const handleClearLogs = () => {
    if (window.confirm('هل أنت متأكد من مسح سجل الأحداث؟')) {
      localStorage.setItem('telegram_system_logs', '[]');
      alert('تم مسح سجل الأحداث بنجاح.');
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-[#e5e5e5] overflow-hidden">
      {/* Enhanced Section Header */}
      <SectionHeader
        sectionId="settings"
        title="الإعدادات والتخصيص"
        description="خيارات تخصيص شاملة لتكييف البرنامج مع احتياجاتك"
        icon={<Settings size={24} />}
        badge={{ text: 'Full Control', type: 'info' }}
        actions={[
          {
            label: 'استعادة الافتراضي',
            icon: <RefreshCw size={16} />,
            onClick: handleResetSettings,
            variant: 'ghost'
          },
          {
            label: 'حفظ التغييرات',
            icon: <Save size={16} />,
            onClick: () => alert('تم حفظ الإعدادات بنجاح'),
            variant: 'primary'
          }
        ]}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Tabs */}
        <div className="w-64 bg-[#f9f9f9] border-l border-[#e5e5e5] flex flex-col">
          <button 
            onClick={() => setActiveTab('general')}
            className={`flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors border-r-4 ${activeTab === 'general' ? 'bg-white border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:bg-[#f3f2f1] hover:text-[#242424]'}`}
          >
            <Globe size={18} />
            الإعدادات العامة
          </button>
          <button 
            onClick={() => setActiveTab('security')}
            className={`flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors border-r-4 ${activeTab === 'security' ? 'bg-white border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:bg-[#f3f2f1] hover:text-[#242424]'}`}
          >
            <Shield size={18} />
            إعدادات الأمان
          </button>
          <button 
            onClick={() => setActiveTab('connection')}
            className={`flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors border-r-4 ${activeTab === 'connection' ? 'bg-white border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:bg-[#f3f2f1] hover:text-[#242424]'}`}
          >
            <Wifi size={18} />
            إعدادات الاتصال
          </button>
          <button 
            onClick={() => setActiveTab('notifications')}
            className={`flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors border-r-4 ${activeTab === 'notifications' ? 'bg-white border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:bg-[#f3f2f1] hover:text-[#242424]'}`}
          >
            <Bell size={18} />
            إعدادات الإشعارات
          </button>
          <button 
            onClick={() => setActiveTab('advanced')}
            className={`flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors border-r-4 ${activeTab === 'advanced' ? 'bg-white border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:bg-[#f3f2f1] hover:text-[#242424]'}`}
          >
            <Sliders size={18} />
            إعدادات متقدمة
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 bg-white">
          <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-300">
            
            {/* 1. General Settings */}
            {activeTab === 'general' && (
              <>
                {/* Language & Region */}
                <section className="space-y-4">
                  <h3 className="text-lg font-bold text-[#0078d4] border-b border-[#e5e5e5] pb-2">اللغة والمنطقة</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">لغة الواجهة</label>
                      <select value={settings.language} onChange={(e) => updateSetting('language', e.target.value)} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                        <option value="ar">العربية</option>
                        <option value="en">English</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">المنطقة الزمنية</label>
                      <select value={settings.timezone} onChange={(e) => updateSetting('timezone', e.target.value)} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                        <option value="Asia/Riyadh">Asia/Riyadh (توقيت السعودية)</option>
                        <option value="Africa/Cairo">Africa/Cairo (توقيت مصر)</option>
                        <option value="Asia/Dubai">Asia/Dubai (توقيت الإمارات)</option>
                        <option value="UTC">UTC (التوقيت العالمي)</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">تنسيق التاريخ</label>
                      <select value={settings.dateFormat} onChange={(e) => updateSetting('dateFormat', e.target.value)} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                        <option value="DD/MM/YYYY">يوم/شهر/سنة (31/12/2026)</option>
                        <option value="MM/DD/YYYY">شهر/يوم/سنة (12/31/2026)</option>
                        <option value="YYYY-MM-DD">سنة-شهر-يوم (2026-12-31)</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">تنسيق الوقت</label>
                      <select value={settings.timeFormat} onChange={(e) => updateSetting('timeFormat', e.target.value)} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                        <option value="12h">12 ساعة (AM/PM)</option>
                        <option value="24h">24 ساعة</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">اليوم الأول في الأسبوع</label>
                      <select value={settings.firstDayOfWeek} onChange={(e) => updateSetting('firstDayOfWeek', e.target.value)} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                        <option value="saturday">السبت</option>
                        <option value="sunday">الأحد</option>
                        <option value="monday">الإثنين</option>
                      </select>
                    </div>
                  </div>
                </section>

                {/* Appearance */}
                <section className="space-y-4">
                  <h3 className="text-lg font-bold text-[#0078d4] border-b border-[#e5e5e5] pb-2">المظهر</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">الوضع</label>
                      <select value={settings.theme} onChange={(e) => updateSetting('theme', e.target.value)} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                        <option value="light">نهاري</option>
                        <option value="dark">ليلي</option>
                        <option value="auto">تلقائي (حسب النظام)</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">لون التمييز</label>
                      <div className="flex gap-2">
                        {['#0078d4', '#107c10', '#d83b01', '#5c2d91', '#00188f'].map(color => (
                          <button 
                            key={color}
                            onClick={() => updateSetting('accentColor', color)}
                            className={`w-8 h-8 rounded-full border-2 ${settings.accentColor === color ? 'border-[#242424]' : 'border-transparent'}`}
                            style={{ backgroundColor: color }}
                          ></button>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424] flex justify-between">
                        حجم الخط <span>{settings.fontSize < 33 ? 'صغير' : settings.fontSize > 66 ? 'كبير' : 'متوسط'}</span>
                      </label>
                      <input type="range" min="0" max="100" value={settings.fontSize} onChange={(e) => updateSetting('fontSize', Number(e.target.value))} className="w-full accent-[#0078d4]" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">كثافة الواجهة</label>
                      <select value={settings.uiDensity} onChange={(e) => updateSetting('uiDensity', e.target.value)} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                        <option value="compact">مضغوطة</option>
                        <option value="normal">عادية</option>
                        <option value="comfortable">مريحة</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424] flex justify-between">
                        عرض القائمة الجانبية <span>{settings.sidebarWidth}%</span>
                      </label>
                      <input type="range" min="0" max="100" value={settings.sidebarWidth} onChange={(e) => updateSetting('sidebarWidth', Number(e.target.value))} className="w-full accent-[#0078d4]" />
                    </div>
                  </div>
                </section>

                {/* Storage */}
                <section className="space-y-4">
                  <h3 className="text-lg font-bold text-[#0078d4] border-b border-[#e5e5e5] pb-2">التخزين</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">مجلد حفظ البيانات</label>
                      <div className="flex gap-2">
                        <input type="text" value={settings.dataPath} onChange={(e) => updateSetting('dataPath', e.target.value)} className="flex-1 px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" dir="ltr" />
                        <button className="px-4 py-2 bg-[#f3f2f1] border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#e5e5e5] transition-colors flex items-center gap-2">
                          <FolderOpen size={16} /> تصفح
                        </button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                          <input type="checkbox" checked={settings.autoBackup} onChange={(e) => updateSetting('autoBackup', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                          النسخ الاحتياطي التلقائي
                        </label>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-[#616161]">فترة النسخ</span>
                          <select disabled={!settings.autoBackup} value={settings.backupFrequency} onChange={(e) => updateSetting('backupFrequency', e.target.value)} className="flex-1 px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] disabled:bg-[#f3f2f1]">
                            <option value="daily">يومي</option>
                            <option value="weekly">أسبوعي</option>
                            <option value="monthly">شهري</option>
                          </select>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-[#616161]">عدد النسخ المحفوظة</span>
                          <input type="number" disabled={!settings.autoBackup} value={settings.backupCount} onChange={(e) => updateSetting('backupCount', Number(e.target.value))} className="w-20 px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] disabled:bg-[#f3f2f1]" />
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2 justify-end">
                        <button onClick={handleBackupNow} className="w-full px-4 py-2 bg-white border border-[#0078d4] text-[#0078d4] text-sm font-medium rounded-md hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
                          <Database size={16} /> إنشاء نسخة احتياطية الآن
                        </button>
                        <button className="w-full px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors flex items-center justify-center gap-2">
                          <Upload size={16} /> استعادة نسخة
                        </button>
                        <button onClick={handleClearTempData} className="w-full px-4 py-2 bg-white border border-red-300 text-red-600 text-sm font-medium rounded-md hover:bg-red-50 transition-colors flex items-center justify-center gap-2">
                          <Trash2 size={16} /> مسح البيانات المؤقتة
                        </button>
                      </div>
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* 2. Security Settings */}
            {activeTab === 'security' && (
              <>
                {/* Password */}
                <section className="space-y-4">
                  <h3 className="text-lg font-bold text-[#0078d4] border-b border-[#e5e5e5] pb-2">كلمة المرور</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <button className="px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors flex items-center gap-2">
                        <Key size={16} /> تغيير كلمة المرور
                      </button>
                    </div>
                    <div className="space-y-3">
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" checked={settings.enablePassword} onChange={(e) => updateSetting('enablePassword', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        تفعيل كلمة المرور عند فتح البرنامج
                      </label>
                      <div className="flex items-center gap-2">
                        <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                          <input type="checkbox" checked={settings.autoLock} onChange={(e) => updateSetting('autoLock', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                          قفل تلقائي بعد
                        </label>
                        <input type="number" disabled={!settings.autoLock} value={settings.autoLockMins} onChange={(e) => updateSetting('autoLockMins', Number(e.target.value))} className="w-16 px-2 py-1 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] disabled:bg-[#f3f2f1]" />
                        <span className="text-sm text-[#616161]">دقائق من الخمول</span>
                      </div>
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" checked={settings.requirePasswordSensitive} onChange={(e) => updateSetting('requirePasswordSensitive', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        طلب كلمة المرور للعمليات الحساسة (مثل حذف الحسابات)
                      </label>
                    </div>
                  </div>
                </section>

                {/* Encryption */}
                <section className="space-y-4">
                  <h3 className="text-lg font-bold text-[#0078d4] border-b border-[#e5e5e5] pb-2">التشفير</h3>
                  <div className="space-y-3">
                    <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                      <input type="checkbox" checked={settings.encryptDb} onChange={(e) => updateSetting('encryptDb', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                      تشفير قاعدة البيانات المحلية
                    </label>
                    <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                      <input type="checkbox" checked={settings.encryptSessions} onChange={(e) => updateSetting('encryptSessions', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                      تشفير ملفات الجلسات (Sessions)
                    </label>
                    <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                      <input type="checkbox" checked={settings.encryptBackups} onChange={(e) => updateSetting('encryptBackups', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                      تشفير النسخ الاحتياطية
                    </label>
                  </div>
                </section>

                {/* Event Log */}
                <section className="space-y-4">
                  <h3 className="text-lg font-bold text-[#0078d4] border-b border-[#e5e5e5] pb-2">سجل الأحداث</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" checked={settings.logLogins} onChange={(e) => updateSetting('logLogins', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        تسجيل عمليات تسجيل الدخول
                      </label>
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" checked={settings.logOperations} onChange={(e) => updateSetting('logOperations', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        تسجيل العمليات (نقل، إرسال، إلخ)
                      </label>
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" checked={settings.logErrors} onChange={(e) => updateSetting('logErrors', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        تسجيل الأخطاء
                      </label>
                      <div className="flex items-center gap-2 pt-2">
                        <span className="text-sm text-[#616161]">مدة حفظ السجل</span>
                        <input type="number" value={settings.logRetentionDays} onChange={(e) => updateSetting('logRetentionDays', Number(e.target.value))} className="w-20 px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                        <span className="text-sm text-[#616161]">أيام</span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 justify-end">
                      <button className="w-full px-4 py-2 bg-white border border-[#0078d4] text-[#0078d4] text-sm font-medium rounded-md hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
                        <FileText size={16} /> عرض السجل
                      </button>
                      <button onClick={handleClearLogs} className="w-full px-4 py-2 bg-white border border-red-300 text-red-600 text-sm font-medium rounded-md hover:bg-red-50 transition-colors flex items-center justify-center gap-2">
                        <Trash2 size={16} /> مسح السجل
                      </button>
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* 3. Connection Settings */}
            {activeTab === 'connection' && (
              <section className="space-y-6">
                <h3 className="text-lg font-bold text-[#0078d4] border-b border-[#e5e5e5] pb-2">إعدادات الاتصال والشبكة</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">مهلة الاتصال (ثواني)</label>
                    <input type="number" value={settings.connTimeout} onChange={(e) => updateSetting('connTimeout', Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">مهلة الاستجابة (ثواني)</label>
                    <input type="number" value={settings.respTimeout} onChange={(e) => updateSetting('respTimeout', Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">عدد محاولات إعادة الاتصال</label>
                    <input type="number" value={settings.reconnectAttempts} onChange={(e) => updateSetting('reconnectAttempts', Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">الفاصل بين المحاولات (ثواني)</label>
                    <input type="number" value={settings.reconnectInterval} onChange={(e) => updateSetting('reconnectInterval', Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">عدد الاتصالات المتزامنة</label>
                    <input type="number" value={settings.concurrentConnections} onChange={(e) => updateSetting('concurrentConnections', Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">حجم ذاكرة التخزين المؤقت (ميجابايت)</label>
                    <input type="number" value={settings.cacheSize} onChange={(e) => updateSetting('cacheSize', Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  </div>
                </div>
                <div className="pt-2">
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" checked={settings.autoClearCache} onChange={(e) => updateSetting('autoClearCache', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    تنظيف الذاكرة المؤقتة تلقائياً عند إغلاق البرنامج
                  </label>
                </div>
              </section>
            )}

            {/* 4. Notifications Settings */}
            {activeTab === 'notifications' && (
              <section className="space-y-6">
                <h3 className="text-lg font-bold text-[#0078d4] border-b border-[#e5e5e5] pb-2">إعدادات الإشعارات</h3>
                
                <div className="space-y-4">
                  <label className="flex items-center gap-2 text-base font-bold text-[#242424] cursor-pointer">
                    <input type="checkbox" checked={settings.enableNotifications} onChange={(e) => updateSetting('enableNotifications', e.target.checked)} className="w-4 h-4 rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    تفعيل الإشعارات
                  </label>
                  
                  <div className={`space-y-4 pl-6 border-r-2 border-[#e5e5e5] pr-4 ${!settings.enableNotifications ? 'opacity-50 pointer-events-none' : ''}`}>
                    <div className="grid grid-cols-2 gap-4">
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" checked={settings.desktopNotifications} onChange={(e) => updateSetting('desktopNotifications', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        إشعارات سطح المكتب (Windows)
                      </label>
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" checked={settings.soundNotifications} onChange={(e) => updateSetting('soundNotifications', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        إشعارات صوتية
                      </label>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-[#e5e5e5]">
                      <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer min-w-[150px]">
                          <input type="checkbox" checked={settings.emailNotifications} onChange={(e) => updateSetting('emailNotifications', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                          إشعارات البريد الإلكتروني
                        </label>
                        <input type="email" disabled={!settings.emailNotifications} value={settings.emailAddress} onChange={(e) => updateSetting('emailAddress', e.target.value)} placeholder="example@email.com" className="flex-1 px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] disabled:bg-[#f3f2f1]" dir="ltr" />
                      </div>
                      <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer min-w-[150px]">
                          <input type="checkbox" checked={settings.telegramNotifications} onChange={(e) => updateSetting('telegramNotifications', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                          إشعارات تيليجرام (بوت)
                        </label>
                        <input type="text" disabled={!settings.telegramNotifications} value={settings.telegramId} onChange={(e) => updateSetting('telegramId', e.target.value)} placeholder="معرف الحساب (ID)" className="flex-1 px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] disabled:bg-[#f3f2f1]" dir="ltr" />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#e5e5e5]">
                      <h4 className="text-sm font-semibold text-[#616161] mb-3">أحداث الإشعارات</h4>
                      <div className="grid grid-cols-2 gap-3">
                        <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                          <input type="checkbox" checked={settings.notifyTaskComplete} onChange={(e) => updateSetting('notifyTaskComplete', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                          اكتمال المهمة
                        </label>
                        <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                          <input type="checkbox" checked={settings.notifyTaskFail} onChange={(e) => updateSetting('notifyTaskFail', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                          فشل المهمة
                        </label>
                        <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                          <input type="checkbox" checked={settings.notifyAccountBanned} onChange={(e) => updateSetting('notifyAccountBanned', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                          حظر حساب
                        </label>
                        <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                          <input type="checkbox" checked={settings.notifyExpiration} onChange={(e) => updateSetting('notifyExpiration', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                          انتهاء صلاحية الاشتراك
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* 5. Advanced Settings */}
            {activeTab === 'advanced' && (
              <section className="space-y-6">
                <h3 className="text-lg font-bold text-[#0078d4] border-b border-[#e5e5e5] pb-2">إعدادات متقدمة</h3>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">مستوى تسجيل الأحداث (Log Level)</label>
                    <select value={settings.logLevel} onChange={(e) => updateSetting('logLevel', e.target.value)} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                      <option value="simple">بسيط (الأخطاء فقط)</option>
                      <option value="normal">عادي (العمليات والأخطاء)</option>
                      <option value="detailed">مفصل (كل شيء - Debug)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" checked={settings.debugMode} onChange={(e) => updateSetting('debugMode', e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    وضع التصحيح (للمطورين)
                  </label>
                  {settings.debugMode && (
                    <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-md flex items-start gap-2 text-yellow-800 text-sm">
                      <AlertTriangle size={18} className="flex-shrink-0 mt-0.5" />
                      <p>تفعيل وضع التصحيح قد يؤدي إلى بطء في الأداء واستهلاك أكبر لمساحة التخزين بسبب كثرة السجلات.</p>
                    </div>
                  )}
                </div>

                <div className="pt-6 border-t border-[#e5e5e5] flex flex-col gap-4">
                  <div className="flex gap-4">
                    <button className="flex-1 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors flex items-center justify-center gap-2">
                      <Upload size={16} /> استيراد الإعدادات
                    </button>
                    <button className="flex-1 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors flex items-center justify-center gap-2">
                      <Download size={16} /> تصدير الإعدادات
                    </button>
                  </div>
                  <button onClick={handleResetSettings} className="w-full px-4 py-3 bg-red-50 border border-red-200 text-red-600 text-sm font-bold rounded-md hover:bg-red-100 transition-colors flex items-center justify-center gap-2">
                    <RefreshCw size={16} /> إعادة تعيين جميع الإعدادات للوضع الافتراضي
                  </button>
                </div>
              </section>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
