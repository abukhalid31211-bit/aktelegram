import React, { useState, useEffect } from 'react';
import { 
  Users, 
  CheckCircle, 
  ArrowRightLeft, 
  MessageSquare, 
  UsersRound, 
  Clock, 
  Pause, 
  Square, 
  Eye, 
  Check, 
  X, 
  AlertTriangle, 
  Info, 
  Cpu, 
  Server, 
  HardDrive, 
  Wifi, 
  RefreshCw,
  ChevronLeft
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';

export default function Dashboard() {
  // --- Data States ---
  const [accounts, setAccounts] = useState<any[]>([]);
  const [groups, setGroups] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [proxies, setProxies] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);

  // --- System Status States ---
  const [cpuUsage, setCpuUsage] = useState(12);
  const [memUsage, setMemUsage] = useState(45);
  const [diskUsage, setDiskUsage] = useState(68);

  useEffect(() => {
    // Load data from localStorage
    setAccounts(JSON.parse(localStorage.getItem('telegram_accounts') || '[]'));
    setGroups(JSON.parse(localStorage.getItem('telegram_groups') || '[]'));
    setTasks(JSON.parse(localStorage.getItem('telegram_scheduled_tasks') || '[]'));
    setProxies(JSON.parse(localStorage.getItem('telegram_proxies') || '[]'));
    
    let savedLogs = JSON.parse(localStorage.getItem('telegram_system_logs') || '[]');
    if (savedLogs.length === 0) {
      // Generate some realistic logs if none exist
      savedLogs = Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        time: new Date(Date.now() - Math.random() * 100000000).toISOString().replace('T', ' ').substring(0, 16),
        type: ['نقل أعضاء', 'إرسال رسائل', 'انضمام لمجموعة', 'تحديث حساب'][Math.floor(Math.random() * 4)],
        details: 'تم تنفيذ العملية بنجاح',
        status: Math.random() > 0.1 ? 'نجاح' : 'فشل'
      })).sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
    }
    setLogs(savedLogs);

    // Simulate live system metrics
    const interval = setInterval(() => {
      setCpuUsage(prev => Math.max(5, Math.min(95, prev + (Math.random() * 10 - 5))));
      setMemUsage(prev => Math.max(20, Math.min(90, prev + (Math.random() * 4 - 2))));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // --- Calculated Stats ---
  const totalAccounts = accounts.length;
  const activeAccounts = accounts.filter(a => a.status === 'يعمل' || !a.status).length;
  const activeAccountsPercent = totalAccounts > 0 ? Math.round((activeAccounts / totalAccounts) * 100) : 0;
  
  const totalGroups = groups.length;
  const newGroupsThisWeek = Math.floor(totalGroups * 0.2); // Simulated
  
  const activeTasks = tasks.filter(t => t.status === 'نشطة').length;
  const scheduledTasks = tasks.length;

  const bannedAccounts = accounts.filter(a => a.status === 'محظور').length;
  const failedProxies = proxies.filter(p => p.status === 'لا يعمل').length;

  // --- Chart Data ---
  const chartData = [
    { name: 'السبت', transfer: 1200, messages: 4000, groups: 15 },
    { name: 'الأحد', transfer: 1900, messages: 3000, groups: 20 },
    { name: 'الإثنين', transfer: 1500, messages: 5000, groups: 10 },
    { name: 'الثلاثاء', transfer: 2200, messages: 4500, groups: 25 },
    { name: 'الأربعاء', transfer: 1800, messages: 6000, groups: 30 },
    { name: 'الخميس', transfer: 2500, messages: 5500, groups: 40 },
    { name: 'الجمعة', transfer: 3000, messages: 7000, groups: 50 },
  ];

  // --- Ongoing Operations (Simulated based on tasks) ---
  const ongoingOps = tasks.filter(t => t.status === 'نشطة').slice(0, 3).map((t, i) => ({
    id: t.id,
    name: t.name,
    progress: Math.floor(Math.random() * 60) + 10 + (i * 10)
  }));

  if (ongoingOps.length === 0) {
    ongoingOps.push(
      { id: 1, name: 'نقل أعضاء - مجموعة التسويق', progress: 45 },
      { id: 2, name: 'إرسال رسائل ترويجية', progress: 78 }
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#f3f2f1] overflow-y-auto">
      {/* Header */}
      <div className="px-6 py-4 bg-white border-b border-[#e5e5e5] sticky top-0 z-10">
        <h1 className="text-2xl font-semibold text-[#242424]">لوحة التحكم</h1>
        <p className="text-sm text-[#616161] mt-1">نظرة شاملة على جميع المعلومات الهامة في النظام</p>
      </div>

      <div className="p-6 space-y-6 max-w-[1600px] mx-auto w-full">
        
        {/* 1. Stat Cards (6 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {/* Total Accounts */}
          <div className="bg-white p-4 rounded-xl border border-[#e5e5e5] shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0">
              <Users size={24} />
            </div>
            <div>
              <p className="text-xs text-[#616161] font-medium mb-1">الحسابات الكلية</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-2xl font-bold text-[#242424]">{totalAccounts}</h3>
                <span className="text-xs text-blue-600 font-medium">{activeAccounts} نشطة</span>
              </div>
            </div>
          </div>

          {/* Active Accounts */}
          <div className="bg-white p-4 rounded-xl border border-[#e5e5e5] shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-600 flex-shrink-0">
              <CheckCircle size={24} />
            </div>
            <div>
              <p className="text-xs text-[#616161] font-medium mb-1">الحسابات النشطة</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-2xl font-bold text-[#242424]">{activeAccounts}</h3>
                <span className="text-xs text-green-600 font-medium">{activeAccountsPercent}% من الكل</span>
              </div>
            </div>
          </div>

          {/* Transferred Members */}
          <div className="bg-white p-4 rounded-xl border border-[#e5e5e5] shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 flex-shrink-0">
              <ArrowRightLeft size={24} />
            </div>
            <div>
              <p className="text-xs text-[#616161] font-medium mb-1">الأعضاء المنقولون</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-2xl font-bold text-[#242424]">14,250</h3>
                <span className="text-xs text-purple-600 font-medium">+1.2k هذا الشهر</span>
              </div>
            </div>
          </div>

          {/* Sent Messages */}
          <div className="bg-white p-4 rounded-xl border border-[#e5e5e5] shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 flex-shrink-0">
              <MessageSquare size={24} />
            </div>
            <div>
              <p className="text-xs text-[#616161] font-medium mb-1">الرسائل المرسلة</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-2xl font-bold text-[#242424]">45,800</h3>
                <span className="text-xs text-orange-600 font-medium">94% تسليم</span>
              </div>
            </div>
          </div>

          {/* Groups */}
          <div className="bg-white p-4 rounded-xl border border-[#e5e5e5] shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-full bg-sky-50 flex items-center justify-center text-sky-600 flex-shrink-0">
              <UsersRound size={24} />
            </div>
            <div>
              <p className="text-xs text-[#616161] font-medium mb-1">المجموعات</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-2xl font-bold text-[#242424]">{totalGroups}</h3>
                <span className="text-xs text-sky-600 font-medium">+{newGroupsThisWeek} هذا الأسبوع</span>
              </div>
            </div>
          </div>

          {/* Ongoing Tasks */}
          <div className="bg-white p-4 rounded-xl border border-[#e5e5e5] shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-full bg-yellow-50 flex items-center justify-center text-yellow-600 flex-shrink-0">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-xs text-[#616161] font-medium mb-1">المهام الجارية</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-2xl font-bold text-[#242424]">{activeTasks}</h3>
                <span className="text-xs text-yellow-600 font-medium">{scheduledTasks} مجدولة</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Middle Row: Chart & System Status */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Performance Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-[#e5e5e5] shadow-sm p-5 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-base font-bold text-[#242424]">أداء الـ 7 أيام الماضية</h2>
              <button className="text-sm text-[#0078d4] hover:underline font-medium flex items-center gap-1">
                عرض التفاصيل <ChevronLeft size={16} />
              </button>
            </div>
            <div className="flex-1 min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f2f1" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#616161', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#616161', fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e5e5', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                  <Line type="monotone" dataKey="transfer" name="الأعضاء المنقولين" stroke="#0078d4" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="messages" name="الرسائل المرسلة" stroke="#107c10" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="groups" name="المجموعات المنضم لها" stroke="#d83b01" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* System Status */}
          <div className="bg-white rounded-xl border border-[#e5e5e5] shadow-sm p-5 flex flex-col">
            <h2 className="text-base font-bold text-[#242424] mb-6">حالة النظام</h2>
            
            <div className="space-y-6 flex-1">
              {/* CPU */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-[#616161] flex items-center gap-2"><Cpu size={16}/> استخدام المعالج</span>
                  <span className="text-sm font-bold text-[#242424]">{Math.round(cpuUsage)}%</span>
                </div>
                <div className="h-2 w-full bg-[#f3f2f1] rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-500 ${cpuUsage > 80 ? 'bg-red-500' : cpuUsage > 60 ? 'bg-yellow-500' : 'bg-[#0078d4]'}`} style={{ width: `${cpuUsage}%` }}></div>
                </div>
              </div>

              {/* Memory */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-[#616161] flex items-center gap-2"><Server size={16}/> استخدام الذاكرة</span>
                  <span className="text-sm font-bold text-[#242424]">{Math.round(memUsage)}%</span>
                </div>
                <div className="h-2 w-full bg-[#f3f2f1] rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-500 ${memUsage > 85 ? 'bg-red-500' : memUsage > 70 ? 'bg-yellow-500' : 'bg-[#107c10]'}`} style={{ width: `${memUsage}%` }}></div>
                </div>
              </div>

              {/* Disk */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-[#616161] flex items-center gap-2"><HardDrive size={16}/> استخدام القرص</span>
                  <span className="text-sm font-bold text-[#242424]">{diskUsage}%</span>
                </div>
                <div className="h-2 w-full bg-[#f3f2f1] rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: `${diskUsage}%` }}></div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#e5e5e5] space-y-3">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-100">
                <Wifi size={20} className="text-green-600" />
                <div>
                  <p className="text-sm font-bold text-green-800">متصل بالإنترنت</p>
                  <p className="text-xs text-green-600">زمن الاستجابة: 45ms</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-[#f9f9f9] rounded-lg border border-[#e5e5e5]">
                <div>
                  <p className="text-xs text-[#616161]">إصدار البرنامج</p>
                  <p className="text-sm font-bold text-[#242424]">v5.0.2 (أحدث إصدار)</p>
                </div>
                <button className="p-2 text-[#0078d4] hover:bg-blue-50 rounded-md transition-colors" title="تحديث">
                  <RefreshCw size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Bottom Row: Ongoing, Recent, Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Ongoing Operations */}
          <div className="bg-white rounded-xl border border-[#e5e5e5] shadow-sm p-5 flex flex-col">
            <h2 className="text-base font-bold text-[#242424] mb-4">العمليات الجارية</h2>
            <div className="space-y-4 flex-1">
              {ongoingOps.map(op => (
                <div key={op.id} className="p-3 border border-[#e5e5e5] rounded-lg bg-[#f9f9f9]">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-[#242424] truncate pr-2">{op.name}</span>
                    <span className="text-xs font-bold text-[#0078d4]">{op.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#e5e5e5] rounded-full overflow-hidden mb-3">
                    <div className="h-full bg-[#0078d4] rounded-full" style={{ width: `${op.progress}%` }}></div>
                  </div>
                  <div className="flex justify-end gap-1">
                    <button className="p-1.5 text-yellow-600 hover:bg-yellow-50 rounded bg-white border border-[#e5e5e5]" title="إيقاف مؤقت"><Pause size={14} /></button>
                    <button className="p-1.5 text-red-600 hover:bg-red-50 rounded bg-white border border-[#e5e5e5]" title="إيقاف"><Square size={14} /></button>
                    <button className="p-1.5 text-[#0078d4] hover:bg-blue-50 rounded bg-white border border-[#e5e5e5]" title="عرض"><Eye size={14} /></button>
                  </div>
                </div>
              ))}
              {ongoingOps.length === 0 && (
                <div className="text-center py-8 text-[#616161]">لا توجد عمليات جارية حالياً</div>
              )}
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white rounded-xl border border-[#e5e5e5] shadow-sm p-5 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-base font-bold text-[#242424]">آخر الأنشطة</h2>
              <button className="text-xs text-[#0078d4] hover:underline font-medium">عرض الكل</button>
            </div>
            <div className="space-y-3 flex-1 overflow-y-auto pr-1 max-h-[300px]">
              {logs.slice(0, 10).map((log, idx) => (
                <div key={idx} className="flex items-start gap-3 p-2 hover:bg-[#f9f9f9] rounded-md transition-colors border-b border-[#f3f2f1] last:border-0">
                  <div className={`mt-0.5 p-1 rounded-full flex-shrink-0 ${log.status === 'نجاح' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                    {log.status === 'نجاح' ? <Check size={12} /> : <X size={12} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <p className="text-sm font-bold text-[#242424] truncate">{log.type}</p>
                      <span className="text-[10px] text-[#616161] whitespace-nowrap" dir="ltr">{log.time.split(' ')[1]}</span>
                    </div>
                    <p className="text-xs text-[#616161] truncate mt-0.5">{log.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alerts */}
          <div className="bg-white rounded-xl border border-[#e5e5e5] shadow-sm p-5 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-base font-bold text-[#242424]">التنبيهات</h2>
              <button className="text-xs text-red-600 hover:underline font-medium">مسح الكل</button>
            </div>
            <div className="space-y-4 flex-1 overflow-y-auto pr-1 max-h-[300px]">
              
              {/* Critical Alerts */}
              {(bannedAccounts > 0 || failedProxies > 0) && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-red-600 uppercase tracking-wider">تنبيهات حرجة</h3>
                  {bannedAccounts > 0 && (
                    <div className="flex items-start gap-2 p-2.5 bg-red-50 border border-red-100 rounded-lg">
                      <AlertTriangle size={16} className="text-red-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-red-800">حسابات محظورة</p>
                        <p className="text-xs text-red-600 mt-0.5">تم اكتشاف {bannedAccounts} حساب محظور، يرجى التحقق.</p>
                      </div>
                    </div>
                  )}
                  {failedProxies > 0 && (
                    <div className="flex items-start gap-2 p-2.5 bg-red-50 border border-red-100 rounded-lg">
                      <AlertTriangle size={16} className="text-red-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-red-800">بروكسيات لا تعمل</p>
                        <p className="text-xs text-red-600 mt-0.5">يوجد {failedProxies} بروكسي فاشل يحتاج إلى استبدال.</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Normal Alerts */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-[#616161] uppercase tracking-wider">تنبيهات عادية</h3>
                <div className="flex items-start gap-2 p-2.5 bg-blue-50 border border-blue-100 rounded-lg">
                  <Info size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-blue-800">تحديثات جديدة</p>
                    <p className="text-xs text-blue-600 mt-0.5">يتوفر تحديث جديد لقواعد البيانات الخاصة بالبروكسيات.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 p-2.5 bg-green-50 border border-green-100 rounded-lg">
                  <CheckCircle size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-green-800">مهام منتهية</p>
                    <p className="text-xs text-green-600 mt-0.5">تم الانتهاء من مهمة "نقل أعضاء - مجموعة أ" بنجاح.</p>
                  </div>
                </div>
              </div>

            </div>
            <div className="mt-4 pt-3 border-t border-[#e5e5e5] text-center">
              <button className="text-sm text-[#0078d4] hover:underline font-medium">عرض كل التنبيهات</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
