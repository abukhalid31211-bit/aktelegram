import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Wifi,
  WifiOff,
  Clock,
  AlertCircle,
  CheckCircle2,
  Info,
  ChevronDown,
  ChevronUp,
  Activity,
  Crown,
  Lightbulb,
  X,
  Keyboard,
  HelpCircle,
  ExternalLink,
  BookOpen,
  Zap,
  Shield,
  Globe
} from 'lucide-react';

interface SectionHeaderProps {
  sectionId: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  badge?: {
    text: string;
    type: 'success' | 'warning' | 'error' | 'info' | 'premium';
  };
  actions?: {
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
    variant?: 'primary' | 'secondary' | 'ghost';
  }[];
}

// نصائح احترافية لكل قسم
const SECTION_TIPS: Record<string, string[]> = {
  accounts: [
    'استخدم بروكسيات مختلفة لكل حساب لتقليل مخاطر الحظر',
    'تفعيل التحقق بخطوتين يحمي حساباتك من الاختراق',
    'قم بفحص الحسابات بانتظام للتأكد من صحتها',
    'استخدم فترات تأخير عشوائية بين العمليات',
  ],
  extract: [
    'استخرج الأعضاء النشطين فقط للحصول على نتائج أفضل',
    'تجنب الاستخراج السريع - استخدم فترات زمنية مناسبة',
    'احفظ القوائم المستخرجة بصيغ مختلفة للاستخدام لاحقاً',
    'استهدف المجموعات ذات الأعضاء النشطين',
  ],
  transfer: [
    'نقل الأعضاء يكون أفضل في ساعات الذروة',
    'قم بتدوير الحسابات لتجنب القيود',
    'راقب معدل النجاح وعدّل السرعة بناءً عليه',
    'تجنب نقل أكثر من 50 عضو في الساعة لكل حساب',
  ],
  groups: [
    'انضم للمجموعات ذات الأعضاء النشطين للحصول على نتائج أفضل',
    'تحقق من المجموعة قبل الانضمام لتجنب المجموعات المشبوهة',
    'راقب إحصائيات كل مجموعة لتحديد الأفضل أداءً',
    'ركز على المجموعات المستهدفة لجمهورك',
  ],
  messages: [
    'استخدم المتغيرات {name} و {username} لتخصيص كل رسالة',
    'جدول رسائلك لأفضل أوقات التفاعل',
    'اختبر قوالب مختلفة لمعرفة الأفضل أداءً',
    'تجنب الكلمات المحظورة والروابط المشبوهة',
  ],
  filters: [
    'استخدم الفلاتر لاستهداف جمهورك بدقة عالية',
    'فلترة الأعضاء النشطين تزيد من معدل النجاح',
    'احفظ الفلاتر المستخدمة بكثرة كقوالب جاهزة',
    'ادمج عدة فلاتر للحصول على نتائج أدق',
  ],
  schedule: [
    'جدول مهامك لتعمل تلقائياً حتى أثناء غيابك',
    'أفضل أوقات النشر: 9-11 صباحاً و 7-9 مساءً',
    'استخدم الجدولة المتكررة للمهام الدورية',
    'راقب أداء المهام المجدولة وعدّلها حسب النتائج',
  ],
  proxies: [
    'استخدم بروكسيات سكنية للحصول على نتائج أفضل',
    'وزع البروكسيات على دول مختلفة لتنويع المخاطر',
    'قم بتدوير البروكسيات بانتظام للحفاظ على جودتها',
    'اختبر البروكسيات بشكل دوري للتأكد من عملها',
  ],
  reports: [
    'راجع التقارير يومياً لتحسين استراتيجيتك',
    'قارن الإحصائيات الأسبوعية لمعرفة التطور',
    'استخدم البيانات لاتخاذ قرارات مدروسة',
    'صدّر التقارير للاحتفاظ بسجل كامل',
  ],
  security: [
    'قم بتحديث كلمات المرور بانتظام',
    'فعّل جميع طبقات الحماية المتاحة',
    'راجع سجل الأنشطة للكشف عن أي نشاط مشبوه',
    'استخدم المصادقة الثنائية لحماية حسابك',
  ],
  settings: [
    'خصص الإعدادات لتناسب طريقة عملك',
    'احفظ نسخة احتياطية من إعداداتك بانتظام',
    'ضبط الإشعارات يساعدك على البقاء محدثاً',
    'راجع الإعدادات الافتراضية وعدّلها حسب حاجتك',
  ],
  default: [
    'استكشف جميع الميزات للاستفادة القصوى من النظام',
    'راجع دليل الاستخدام للتعلم السريع',
    'ابدأ بالميزات الأساسية ثم انتقل للمتقدمة',
    'تواصل مع الدعم لأي استفسار',
  ],
};

// اختصارات لوحة المفاتيح لكل قسم
const SECTION_SHORTCUTS: Record<string, { key: string; action: string }[]> = {
  accounts: [
    { key: 'Ctrl + N', action: 'إضافة حساب جديد' },
    { key: 'Ctrl + R', action: 'تحديث الحسابات' },
    { key: 'Ctrl + F', action: 'البحث في الحسابات' },
  ],
  extract: [
    { key: 'Ctrl + S', action: 'بدء الاستخراج' },
    { key: 'Ctrl + E', action: 'تصدير النتائج' },
    { key: 'Esc', action: 'إيقاف العملية' },
  ],
  transfer: [
    { key: 'Ctrl + S', action: 'بدء النقل' },
    { key: 'Space', action: 'إيقاف مؤقت' },
    { key: 'Esc', action: 'إلغاء العملية' },
  ],
  groups: [
    { key: 'Ctrl + J', action: 'انضمام لمجموعة' },
    { key: 'Ctrl + R', action: 'تحديث المجموعات' },
    { key: 'Ctrl + F', action: 'البحث' },
  ],
  messages: [
    { key: 'Ctrl + Enter', action: 'إرسال الرسالة' },
    { key: 'Ctrl + S', action: 'حفظ كقالب' },
    { key: 'Ctrl + P', action: 'معاينة' },
  ],
  schedule: [
    { key: 'Ctrl + N', action: 'مهمة جديدة' },
    { key: 'Ctrl + D', action: 'تكرار المهمة' },
    { key: 'Del', action: 'حذف المهمة' },
  ],
  proxies: [
    { key: 'Ctrl + N', action: 'إضافة بروكسي' },
    { key: 'Ctrl + T', action: 'اختبار الكل' },
    { key: 'Ctrl + I', action: 'استيراد' },
  ],
  default: [
    { key: 'Ctrl + S', action: 'حفظ' },
    { key: 'Ctrl + R', action: 'تحديث' },
    { key: 'Esc', action: 'إغلاق' },
  ],
};

// روابط المساعدة لكل قسم
const SECTION_HELP: Record<string, { title: string; url: string }> = {
  accounts: { title: 'دليل إدارة الحسابات', url: '#help-accounts' },
  extract: { title: 'دليل استخراج الأعضاء', url: '#help-extract' },
  transfer: { title: 'دليل نقل الأعضاء', url: '#help-transfer' },
  groups: { title: 'دليل إدارة المجموعات', url: '#help-groups' },
  messages: { title: 'دليل الرسائل', url: '#help-messages' },
  schedule: { title: 'دليل الجدولة', url: '#help-schedule' },
  proxies: { title: 'دليل البروكسيات', url: '#help-proxies' },
  reports: { title: 'دليل التقارير', url: '#help-reports' },
  security: { title: 'دليل الأمان', url: '#help-security' },
  settings: { title: 'دليل الإعدادات', url: '#help-settings' },
  filters: { title: 'دليل الفلاتر', url: '#help-filters' },
  default: { title: 'دليل المستخدم', url: '#help' },
};

export default function SectionHeader({
  sectionId,
  title,
  description,
  icon,
  badge,
  actions,
}: SectionHeaderProps) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [showTip, setShowTip] = useState(true);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const sectionTips = SECTION_TIPS[sectionId] || SECTION_TIPS.default;
  const shortcuts = SECTION_SHORTCUTS[sectionId] || SECTION_SHORTCUTS.default;
  const helpLink = SECTION_HELP[sectionId] || SECTION_HELP.default;

  useEffect(() => {
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    const tipInterval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % sectionTips.length);
    }, 8000);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      clearInterval(timeInterval);
      clearInterval(tipInterval);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [sectionTips.length]);

  const getBadgeStyle = (type: string) => {
    switch (type) {
      case 'success': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'warning': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'error': return 'bg-red-50 text-red-700 border-red-200';
      case 'premium': return 'bg-gradient-to-r from-violet-50 to-purple-50 text-purple-700 border-purple-200';
      default: return 'bg-sky-50 text-sky-700 border-sky-200';
    }
  };

  const getBadgeIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle2 size={11} />;
      case 'warning': return <AlertCircle size={11} />;
      case 'error': return <AlertCircle size={11} />;
      case 'premium': return <Crown size={11} />;
      default: return <Info size={11} />;
    }
  };

  return (
    <div className="bg-white border-b border-[#e5e5e5]">
      {/* الشريط العلوي المصغر */}
      <div className="px-4 py-1.5 bg-[#fafafa] border-b border-[#f0f0f0] flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          {/* حالة الاتصال */}
          <div className={`flex items-center gap-1.5 ${isOnline ? 'text-emerald-600' : 'text-red-500'}`}>
            {isOnline ? (
              <>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="font-medium">متصل</span>
              </>
            ) : (
              <>
                <WifiOff size={12} />
                <span className="font-medium">غير متصل</span>
              </>
            )}
          </div>

          <span className="text-[#d0d0d0]">|</span>

          {/* شارة القسم */}
          {badge && (
            <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${getBadgeStyle(badge.type)}`}>
              {getBadgeIcon(badge.type)}
              <span>{badge.text}</span>
            </div>
          )}

          {/* زر اختصارات لوحة المفاتيح */}
          <button
            onClick={() => setShowShortcuts(!showShortcuts)}
            className={`flex items-center gap-1 px-2 py-0.5 rounded text-[#616161] hover:bg-[#e5e5e5] transition-colors ${showShortcuts ? 'bg-[#e5e5e5]' : ''}`}
            title="اختصارات لوحة المفاتيح"
          >
            <Keyboard size={12} />
            <span className="hidden sm:inline">اختصارات</span>
          </button>

          {/* رابط المساعدة */}
          <a
            href={helpLink.url}
            className="flex items-center gap-1 px-2 py-0.5 rounded text-[#616161] hover:bg-[#e5e5e5] hover:text-[#0078d4] transition-colors"
            title={helpLink.title}
          >
            <BookOpen size={12} />
            <span className="hidden sm:inline">المساعدة</span>
          </a>
        </div>

        <div className="flex items-center gap-3">
          {/* الوقت */}
          <div className="flex items-center gap-1.5 text-[#616161]">
            <Clock size={11} />
            <span dir="ltr" className="font-mono">{currentTime.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}</span>
          </div>

          {/* زر طي/توسيع */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-0.5 hover:bg-[#e5e5e5] rounded transition-colors text-[#616161]"
            title={isCollapsed ? 'توسيع' : 'طي'}
          >
            {isCollapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
          </button>
        </div>
      </div>

      {/* نافذة الاختصارات */}
      {showShortcuts && (
        <div className="px-4 py-2 bg-[#f5f5f5] border-b border-[#e5e5e5]">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-xs font-medium text-[#424242]">اختصارات سريعة:</span>
            {shortcuts.map((shortcut, index) => (
              <div key={index} className="flex items-center gap-1.5 text-xs">
                <kbd className="px-1.5 py-0.5 bg-white border border-[#d0d0d0] rounded text-[10px] font-mono text-[#424242] shadow-sm">
                  {shortcut.key}
                </kbd>
                <span className="text-[#616161]">{shortcut.action}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* المحتوى الرئيسي */}
      {!isCollapsed && (
        <>
          {/* العنوان والوصف */}
          <div className="px-6 py-4 flex items-start justify-between">
            <div className="flex items-start gap-4">
              {icon && (
                <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-[#0078d4] to-[#005a9e] flex items-center justify-center text-white shadow-md">
                  {icon}
                </div>
              )}
              <div>
                <h1 className="text-xl font-bold text-[#242424] flex items-center gap-2">
                  {title}
                </h1>
                <p className="text-sm text-[#616161] mt-0.5 max-w-xl">{description}</p>
              </div>
            </div>

            {/* أزرار الإجراءات */}
            {actions && actions.length > 0 && (
              <div className="flex items-center gap-2">
                {actions.map((action, index) => (
                  <button
                    key={index}
                    onClick={action.onClick}
                    className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                      action.variant === 'primary'
                        ? 'bg-[#0078d4] text-white hover:bg-[#005a9e] shadow-sm'
                        : action.variant === 'ghost'
                        ? 'text-[#616161] hover:bg-[#f3f2f1] hover:text-[#242424]'
                        : 'bg-white border border-[#c1c1c1] text-[#424242] hover:bg-[#f3f2f1]'
                    }`}
                  >
                    {action.icon}
                    <span>{action.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* شريط النصائح */}
          {showTip && (
            <div className="px-6 pb-4">
              <div className="flex items-center gap-3 px-3 py-2 bg-gradient-to-l from-amber-50/80 to-yellow-50/80 rounded-lg border border-amber-100/80">
                <div className="w-7 h-7 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                  <Lightbulb size={14} className="text-amber-600" />
                </div>
                <p className="text-sm text-amber-800 flex-1">
                  {sectionTips[currentTipIndex]}
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {sectionTips.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentTipIndex(i)}
                        className={`w-1.5 h-1.5 rounded-full transition-all ${
                          i === currentTipIndex ? 'bg-amber-500 w-3' : 'bg-amber-200 hover:bg-amber-300'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => setShowTip(false)}
                    className="p-1 hover:bg-amber-100 rounded text-amber-500 transition-colors"
                    title="إخفاء النصائح"
                  >
                    <X size={12} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
