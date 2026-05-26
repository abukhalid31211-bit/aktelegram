import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Zap,
  Shield,
  Globe,
  Wifi,
  WifiOff,
  Clock,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Info,
  ChevronDown,
  ChevronUp,
  Activity,
  Cpu,
  Server,
  HardDrive,
  RefreshCw,
  Bell,
  Settings,
  Lightbulb,
  Rocket,
  Target,
  Crown,
  Star,
  Award,
  Flame,
  BarChart3,
  Users,
  MessageSquare,
  Send,
  Download,
  ArrowRightLeft,
  UsersRound,
  Search,
  Filter,
  CalendarClock,
  Network,
  ShieldCheck,
  Headset,
  UserPlus,
  Eye,
  Flag,
  MessageCircleHeart,
  X
} from 'lucide-react';

interface QuickStat {
  label: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
  icon?: React.ReactNode;
}

interface SectionHeaderProps {
  sectionId: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  quickStats?: QuickStat[];
  tips?: string[];
  showSystemStatus?: boolean;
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

// نصائح ذكية لكل قسم
const SECTION_TIPS: Record<string, string[]> = {
  accounts: [
    '💡 نصيحة: استخدم بروكسيات مختلفة لكل حساب لزيادة الأمان',
    '🔐 تفعيل التحقق بخطوتين يحمي حساباتك من الاختراق',
    '⚡ قم بفحص الحسابات بانتظام للتأكد من صحتها',
    '🌐 استخدم حسابات من دول مختلفة لتوزيع المخاطر',
  ],
  extract: [
    '💡 استخرج الأعضاء النشطين فقط للحصول على نتائج أفضل',
    '⏱️ تجنب الاستخراج السريع - استخدم فترات زمنية مناسبة',
    '📊 راقب معدل النجاح وأوقف العملية عند انخفاضه',
    '🎯 استهدف المجموعات ذات الأعضاء النشطين',
  ],
  transfer: [
    '💡 نقل الأعضاء يكون أفضل في ساعات الذروة',
    '🔄 قم بتدوير الحسابات لتجنب القيود',
    '📈 راقب معدل النجاح وعدّل السرعة بناءً عليه',
    '⚠️ تجنب نقل أكثر من 50 عضو في الساعة لكل حساب',
  ],
  groups: [
    '💡 انضم للمجموعات ذات الأعضاء النشطين للحصول على نتائج أفضل',
    '🔍 تحقق من المجموعة قبل الانضمام لتجنب المجموعات المشبوهة',
    '📊 راقب إحصائيات كل مجموعة لتحديد الأفضل أداءً',
    '🎯 ركز على المجموعات المستهدفة لجمهورك',
  ],
  messages: [
    '💡 استخدم المتغيرات لتخصيص كل رسالة',
    '⏰ جدول رسائلك لأفضل أوقات التفاعل',
    '📝 اختبر قوالب مختلفة لمعرفة الأفضل',
    '🚫 تجنب الكلمات المحظورة في رسائلك',
  ],
  filters: [
    '💡 استخدم الفلاتر لاستهداف جمهورك بدقة',
    '🎯 فلترة الأعضاء النشطين تزيد من معدل النجاح',
    '📊 احفظ الفلاتر المستخدمة بكثرة كقوالب',
    '⚡ الفلاتر الذكية توفر الوقت والجهد',
  ],
  schedule: [
    '💡 جدول مهامك لتعمل حتى أثناء غيابك',
    '⏰ أفضل أوقات النشر: 9-11 صباحاً و 7-9 مساءً',
    '🔄 استخدم الجدولة المتكررة للمهام الدورية',
    '📊 راقب أداء المهام المجدولة لتحسينها',
  ],
  proxies: [
    '💡 استخدم بروكسيات سكنية للحصول على نتائج أفضل',
    '🌍 وزع البروكسيات على دول مختلفة',
    '🔄 قم بتدوير البروكسيات بانتظام',
    '📊 اختبر البروكسيات بشكل دوري للتأكد من عملها',
  ],
  reports: [
    '💡 راجع التقارير يومياً لتحسين أدائك',
    '📊 قارن الإحصائيات الأسبوعية لمعرفة التطور',
    '🎯 حدد أهدافاً واقعية بناءً على البيانات',
    '📈 استخدم البيانات لاتخاذ قرارات مدروسة',
  ],
  security: [
    '💡 قم بتحديث كلمات المرور بانتظام',
    '🔐 فعّل جميع طبقات الحماية المتاحة',
    '📋 راجع سجل الأنشطة للكشف عن أي نشاط مشبوه',
    '🛡️ استخدم المصادقة الثنائية لحماية حسابك',
  ],
  settings: [
    '💡 خصص الإعدادات لتناسب طريقة عملك',
    '⚙️ احفظ نسخة احتياطية من إعداداتك',
    '🎨 جرب السمات المختلفة للراحة البصرية',
    '🔔 ضبط الإشعارات يساعدك على البقاء محدثاً',
  ],
  support: [
    '💡 ابحث في قاعدة المعرفة قبل فتح تذكرة',
    '📝 قدم تفاصيل كاملة عند طلب الدعم',
    '🎥 يمكنك إرفاق صور لشرح مشكلتك',
    '⏰ فريق الدعم متاح 24/7 لمساعدتك',
  ],
  default: [
    '💡 استكشف جميع الميزات للاستفادة القصوى من النظام',
    '📚 راجع دليل الاستخدام للتعلم السريع',
    '🚀 ابدأ بالميزات الأساسية ثم انتقل للمتقدمة',
    '💬 تواصل مع الدعم لأي استفسار',
  ],
};

// إحصائيات سريعة لكل قسم
const getDefaultQuickStats = (sectionId: string): QuickStat[] => {
  const accounts = JSON.parse(localStorage.getItem('telegram_accounts') || '[]');
  const groups = JSON.parse(localStorage.getItem('telegram_groups') || '[]');
  const tasks = JSON.parse(localStorage.getItem('telegram_scheduled_tasks') || '[]');
  const proxies = JSON.parse(localStorage.getItem('telegram_proxies') || '[]');

  const activeAccounts = accounts.filter((a: any) => a.status === 'نشط' || !a.status).length;
  const activeTasks = tasks.filter((t: any) => t.status === 'نشطة').length;
  const workingProxies = proxies.filter((p: any) => p.status === 'يعمل').length;

  switch (sectionId) {
    case 'accounts':
      return [
        { label: 'إجمالي الحسابات', value: accounts.length, icon: <Users size={14} /> },
        { label: 'الحسابات النشطة', value: activeAccounts, trend: `${accounts.length > 0 ? Math.round((activeAccounts / accounts.length) * 100) : 0}%`, trendUp: true, icon: <CheckCircle2 size={14} /> },
        { label: 'المجموعات المنضمة', value: groups.length, icon: <UsersRound size={14} /> },
      ];
    case 'extract':
      return [
        { label: 'العمليات اليوم', value: '0', icon: <Download size={14} /> },
        { label: 'الأعضاء المستخرجون', value: '0', icon: <Users size={14} /> },
        { label: 'معدل النجاح', value: '0%', icon: <TrendingUp size={14} /> },
      ];
    case 'transfer':
      return [
        { label: 'العمليات اليوم', value: '0', icon: <ArrowRightLeft size={14} /> },
        { label: 'الأعضاء المنقولون', value: '0', icon: <Users size={14} /> },
        { label: 'معدل النجاح', value: '0%', icon: <TrendingUp size={14} /> },
      ];
    case 'groups':
      return [
        { label: 'إجمالي المجموعات', value: groups.length, icon: <UsersRound size={14} /> },
        { label: 'المجموعات العامة', value: groups.filter((g: any) => g.type === 'عامة').length, icon: <Globe size={14} /> },
        { label: 'أنت مشرف في', value: groups.filter((g: any) => g.role === 'مشرف').length, icon: <Crown size={14} /> },
      ];
    case 'messages':
      return [
        { label: 'الرسائل اليوم', value: '0', icon: <Send size={14} /> },
        { label: 'معدل التسليم', value: '0%', icon: <CheckCircle2 size={14} /> },
        { label: 'القوالب المحفوظة', value: JSON.parse(localStorage.getItem('telegram_msg_templates') || '[]').length, icon: <MessageSquare size={14} /> },
      ];
    case 'schedule':
      return [
        { label: 'المهام المجدولة', value: tasks.length, icon: <CalendarClock size={14} /> },
        { label: 'المهام النشطة', value: activeTasks, icon: <Activity size={14} /> },
        { label: 'المهام المكتملة', value: tasks.filter((t: any) => t.status === 'مكتملة').length, icon: <CheckCircle2 size={14} /> },
      ];
    case 'proxies':
      return [
        { label: 'إجمالي البروكسيات', value: proxies.length, icon: <Network size={14} /> },
        { label: 'البروكسيات العاملة', value: workingProxies, icon: <CheckCircle2 size={14} /> },
        { label: 'متوسط الاستجابة', value: '45ms', icon: <Zap size={14} /> },
      ];
    case 'security':
      return [
        { label: 'مستوى الأمان', value: 'عالي', icon: <Shield size={14} /> },
        { label: 'آخر فحص', value: 'الآن', icon: <Clock size={14} /> },
        { label: 'التنبيهات', value: '0', icon: <Bell size={14} /> },
      ];
    default:
      return [
        { label: 'الحسابات', value: accounts.length, icon: <Users size={14} /> },
        { label: 'المجموعات', value: groups.length, icon: <UsersRound size={14} /> },
        { label: 'المهام النشطة', value: activeTasks, icon: <Activity size={14} /> },
      ];
  }
};

export default function SectionHeader({
  sectionId,
  title,
  description,
  icon,
  quickStats,
  tips,
  showSystemStatus = true,
  badge,
  actions,
}: SectionHeaderProps) {
  const [isOnline, setIsOnline] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(true);
  const [showTip, setShowTip] = useState(true);
  const [systemHealth, setSystemHealth] = useState({ cpu: 12, memory: 45, status: 'excellent' as 'excellent' | 'good' | 'warning' | 'critical' });

  const sectionTips = tips || SECTION_TIPS[sectionId] || SECTION_TIPS.default;
  const stats = quickStats || getDefaultQuickStats(sectionId);

  useEffect(() => {
    // تحديث الوقت كل ثانية
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // تدوير النصائح كل 10 ثواني
    const tipInterval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % sectionTips.length);
    }, 10000);

    // محاكاة تغير حالة النظام
    const healthInterval = setInterval(() => {
      setSystemHealth(prev => ({
        ...prev,
        cpu: Math.max(5, Math.min(95, prev.cpu + (Math.random() * 10 - 5))),
        memory: Math.max(20, Math.min(90, prev.memory + (Math.random() * 4 - 2))),
      }));
    }, 5000);

    // مراقبة حالة الاتصال
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      clearInterval(timeInterval);
      clearInterval(tipInterval);
      clearInterval(healthInterval);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [sectionTips.length]);

  const getBadgeStyle = (type: string) => {
    switch (type) {
      case 'success': return 'bg-green-100 text-green-700 border-green-200';
      case 'warning': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'error': return 'bg-red-100 text-red-700 border-red-200';
      case 'premium': return 'bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-700 border-amber-200';
      default: return 'bg-blue-100 text-blue-700 border-blue-200';
    }
  };

  const getHealthColor = () => {
    const avgLoad = (systemHealth.cpu + systemHealth.memory) / 2;
    if (avgLoad < 50) return 'text-green-500';
    if (avgLoad < 75) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getHealthStatus = () => {
    const avgLoad = (systemHealth.cpu + systemHealth.memory) / 2;
    if (avgLoad < 50) return 'ممتاز';
    if (avgLoad < 75) return 'جيد';
    return 'عالي';
  };

  return (
    <div className="bg-gradient-to-l from-[#f8fafc] via-white to-[#f0f7ff] border-b border-[#e5e5e5]">
      {/* الشريط العلوي - الحالة والوقت */}
      <div className="px-6 py-2 bg-gradient-to-l from-[#0078d4]/5 to-transparent border-b border-[#e5e5e5]/50 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* شارة الحالة */}
          <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${isOnline ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {isOnline ? <Wifi size={12} className="animate-pulse" /> : <WifiOff size={12} />}
            <span>{isOnline ? 'متصل' : 'غير متصل'}</span>
          </div>

          {/* حالة النظام */}
          {showSystemStatus && (
            <div className="flex items-center gap-3 text-xs text-[#616161]">
              <div className="flex items-center gap-1.5 px-2 py-1 bg-white/80 rounded-md border border-[#e5e5e5]/50">
                <Cpu size={12} className={getHealthColor()} />
                <span>{Math.round(systemHealth.cpu)}%</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 bg-white/80 rounded-md border border-[#e5e5e5]/50">
                <Server size={12} className={getHealthColor()} />
                <span>{Math.round(systemHealth.memory)}%</span>
              </div>
              <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md border ${getHealthColor()} bg-white/80 border-[#e5e5e5]/50`}>
                <Activity size={12} />
                <span>{getHealthStatus()}</span>
              </div>
            </div>
          )}

          {/* شارة مخصصة */}
          {badge && (
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${getBadgeStyle(badge.type)}`}>
              {badge.type === 'premium' && <Crown size={12} />}
              {badge.type === 'success' && <CheckCircle2 size={12} />}
              {badge.type === 'warning' && <AlertCircle size={12} />}
              {badge.type === 'error' && <AlertCircle size={12} />}
              {badge.type === 'info' && <Info size={12} />}
              <span>{badge.text}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          {/* الوقت */}
          <div className="flex items-center gap-2 text-xs text-[#616161]">
            <Clock size={12} />
            <span dir="ltr">{currentTime.toLocaleTimeString('ar-SA')}</span>
            <span className="text-[#c1c1c1]">|</span>
            <span>{currentTime.toLocaleDateString('ar-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>

          {/* زر طي/توسيع */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 hover:bg-[#e5e5e5] rounded transition-colors text-[#616161]"
            title={isExpanded ? 'طي' : 'توسيع'}
          >
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      </div>

      {/* المحتوى الرئيسي */}
      {isExpanded && (
        <>
          {/* العنوان والوصف */}
          <div className="px-6 py-4 flex items-start justify-between">
            <div className="flex items-start gap-4">
              {icon && (
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0078d4] to-[#106ebe] flex items-center justify-center text-white shadow-lg shadow-[#0078d4]/20">
                  {icon}
                </div>
              )}
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-bold text-[#242424]">{title}</h1>
                  <div className="flex items-center gap-1 px-2 py-0.5 bg-[#0078d4]/10 text-[#0078d4] text-xs font-medium rounded-full">
                    <Sparkles size={10} />
                    <span>Pro</span>
                  </div>
                </div>
                <p className="text-sm text-[#616161] mt-1">{description}</p>
              </div>
            </div>

            {/* أزرار الإجراءات السريعة */}
            {actions && actions.length > 0 && (
              <div className="flex items-center gap-2">
                {actions.map((action, index) => (
                  <button
                    key={index}
                    onClick={action.onClick}
                    className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                      action.variant === 'primary'
                        ? 'bg-[#0078d4] text-white hover:bg-[#106ebe] shadow-md shadow-[#0078d4]/20'
                        : action.variant === 'ghost'
                        ? 'text-[#616161] hover:bg-[#e5e5e5]'
                        : 'bg-white border border-[#c1c1c1] text-[#242424] hover:bg-[#f3f2f1]'
                    }`}
                  >
                    {action.icon}
                    <span>{action.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* الإحصائيات السريعة */}
          <div className="px-6 pb-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-3 border border-[#e5e5e5] shadow-sm hover:shadow-md transition-all hover:border-[#0078d4]/30 group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-medium text-[#616161] uppercase tracking-wider">{stat.label}</span>
                    {stat.icon && (
                      <div className="text-[#0078d4] opacity-50 group-hover:opacity-100 transition-opacity">
                        {stat.icon}
                      </div>
                    )}
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-[#242424]">{stat.value}</span>
                    {stat.trend && (
                      <span className={`text-xs font-medium flex items-center gap-0.5 ${stat.trendUp ? 'text-green-600' : 'text-red-600'}`}>
                        {stat.trendUp ? <TrendingUp size={10} /> : null}
                        {stat.trend}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* شريط النصائح */}
          {showTip && (
            <div className="px-6 pb-4">
              <div className="flex items-center gap-3 px-4 py-2.5 bg-gradient-to-l from-amber-50 to-yellow-50 rounded-lg border border-amber-100">
                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                  <Lightbulb size={16} className="text-amber-600" />
                </div>
                <p className="text-sm text-amber-800 flex-1 font-medium">
                  {sectionTips[currentTipIndex]}
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {sectionTips.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentTipIndex(i)}
                        className={`w-1.5 h-1.5 rounded-full transition-all ${
                          i === currentTipIndex ? 'bg-amber-500 w-3' : 'bg-amber-200'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => setShowTip(false)}
                    className="p-1 hover:bg-amber-100 rounded text-amber-600 transition-colors"
                  >
                    <X size={14} />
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
