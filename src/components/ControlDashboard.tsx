import React, { useState, useEffect } from 'react';
import { Activity, Users, Zap, AlertTriangle, RefreshCw, Play, Pause, Square, Clock, TrendingUp, CheckCircle2, XCircle, BarChart3 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

type OpStatus = 'running' | 'paused' | 'error' | 'done';

interface LiveOp {
  id: number;
  type: string;
  from: string;
  to: string;
  progress: number;
  status: OpStatus;
  speed: number;
  remaining: number;
}

interface LogEntry {
  time: string;
  event: string;
  detail: string;
  status: 'success' | 'warning' | 'error' | 'info';
}

function generateChartData() {
  const now = new Date();
  return Array.from({ length: 12 }, (_, i) => {
    const t = new Date(now.getTime() - (11 - i) * 5 * 60000);
    return {
      time: t.toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit' }),
      transfer: Math.floor(Math.random() * 40) + 5,
      messages: Math.floor(Math.random() * 30) + 2,
      extract: Math.floor(Math.random() * 20),
    };
  });
}

const INITIAL_OPS: LiveOp[] = [
  { id: 1, type: 'نقل أعضاء', from: 'مجموعة التسويق', to: 'مجموعتي الخاصة', progress: 65, status: 'running', speed: 3, remaining: 52 },
  { id: 2, type: 'إرسال رسائل', from: 'حساب +9665xxx', to: 'قائمة العملاء', progress: 30, status: 'running', speed: 5, remaining: 140 },
];

const INITIAL_LOGS: LogEntry[] = [
  { time: '14:32', event: 'نقل أعضاء', detail: 'مجموعة A → مجموعة B — 150 عضو', status: 'success' },
  { time: '14:28', event: 'استخراج أعضاء', detail: 'مجموعة التسويق — 450 عضو مستخرج', status: 'info' },
  { time: '14:15', event: 'تحذير حساب', detail: 'حساب +9665xxx — قيد مؤقت لمدة 30 دقيقة', status: 'warning' },
  { time: '13:58', event: 'إرسال رسائل', detail: '200 رسالة مُرسلة بنجاح', status: 'success' },
  { time: '13:44', event: 'خطأ بروكسي', detail: 'بروكسي 185.x.x.x — انتهت مهلة الاتصال', status: 'error' },
  { time: '13:30', event: 'جدولة مهمة', detail: 'مهمة نقل مجدولة للساعة 20:00', status: 'info' },
];

export default function ControlDashboard() {
  const [chartData, setChartData] = useState(generateChartData());
  const [ops, setOps] = useState<LiveOp[]>(INITIAL_OPS);
  const [logs] = useState<LogEntry[]>(INITIAL_LOGS);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const accounts = JSON.parse(localStorage.getItem('telegram_accounts') || '[]');

  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(() => {
      setChartData(generateChartData());
      setLastUpdate(new Date());
      setOps(prev => prev.map(op => ({
        ...op,
        progress: op.status === 'running' ? Math.min(100, op.progress + Math.random() * 3) : op.progress,
        remaining: op.status === 'running' ? Math.max(0, op.remaining - 1) : op.remaining,
      })));
    }, 5000);
    return () => clearInterval(interval);
  }, [autoRefresh]);

  const toggleOp = (id: number) =>
    setOps(prev => prev.map(op => op.id === id ? { ...op, status: op.status === 'running' ? 'paused' : 'running' } : op));
  const stopOp = (id: number) =>
    setOps(prev => prev.filter(op => op.id !== id));

  const stats = [
    { label: 'الحسابات النشطة', value: accounts.length || 0, sub: `من إجمالي ${accounts.length || 0}`, color: 'bg-[#0078d4]', pulse: true },
    { label: 'العمليات الجارية', value: ops.filter(o => o.status === 'running').length, sub: 'نقل + رسائل', color: 'bg-[#107c10]', pulse: true },
    { label: 'المعالجة / ساعة', value: '~180', sub: 'عضو / رسالة', color: 'bg-[#8764b8]', pulse: false },
    { label: 'التحذيرات النشطة', value: 1, sub: 'انقر للعرض', color: 'bg-yellow-500', pulse: false },
  ];

  const statusColor: Record<LogEntry['status'], string> = {
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    error: 'bg-red-100 text-red-800',
    info: 'bg-blue-100 text-blue-800',
  };
  const statusIcon: Record<LogEntry['status'], React.ReactNode> = {
    success: <CheckCircle2 size={14} className="text-green-600" />,
    warning: <AlertTriangle size={14} className="text-yellow-600" />,
    error: <XCircle size={14} className="text-red-600" />,
    info: <Activity size={14} className="text-blue-600" />,
  };

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden">
      <div className="px-6 py-4 border-b border-[#e5e5e5] flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#242424]">لوحة التحكم</h1>
          <p className="text-sm text-[#616161] mt-1">مراقبة حية لجميع العمليات والحسابات</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-[#616161]">آخر تحديث: {lastUpdate.toLocaleTimeString('ar')}</span>
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium border transition-colors ${autoRefresh ? 'bg-green-50 border-green-200 text-green-700' : 'bg-white border-[#c1c1c1] text-[#616161]'}`}
          >
            <RefreshCw size={14} className={autoRefresh ? 'animate-spin' : ''} />
            {autoRefresh ? 'تحديث تلقائي' : 'إيقاف التحديث'}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm p-4 relative overflow-hidden">
              <div className="flex justify-between items-start">
                <p className="text-xs text-[#616161] font-medium">{s.label}</p>
                <div className={`flex items-center gap-1`}>
                  {s.pulse && <span className={`inline-block w-2 h-2 rounded-full ${s.color} animate-pulse`} />}
                </div>
              </div>
              <p className="text-3xl font-bold text-[#242424] mt-2">{s.value}</p>
              <p className="text-xs text-[#616161] mt-1">{s.sub}</p>
              <div className={`absolute bottom-0 left-0 right-0 h-1 ${s.color} opacity-60`} />
            </div>
          ))}
        </div>

        <div className="flex gap-6">
          <div className="w-80 flex-shrink-0 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#242424] flex items-center gap-2">
                <Activity size={18} className="text-[#0078d4]" /> العمليات الجارية
              </h2>
              <span className="text-xs text-[#616161] bg-[#f3f3f3] px-2 py-0.5 rounded-full">{ops.length}</span>
            </div>
            {ops.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-[#e5e5e5] rounded-lg bg-[#f9f9f9]">
                <Activity size={36} className="text-[#c1c1c1] mb-3" strokeWidth={1} />
                <p className="text-sm text-[#616161]">لا توجد عمليات جارية</p>
              </div>
            ) : ops.map(op => (
              <div key={op.id} className={`bg-white rounded-lg border p-4 space-y-3 shadow-sm transition-all ${
                op.status === 'running' ? 'border-[#0078d4]/30' :
                op.status === 'paused' ? 'border-yellow-300' :
                op.status === 'error' ? 'border-red-300' : 'border-green-300'
              }`}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-[#242424]">{op.type}</p>
                    <p className="text-xs text-[#616161] mt-0.5">{op.from} ← {op.to}</p>
                  </div>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                    op.status === 'running' ? 'bg-blue-100 text-blue-800' :
                    op.status === 'paused' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                  }`}>{op.status === 'running' ? 'جاري' : op.status === 'paused' ? 'موقوف' : 'مكتمل'}</span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-[#616161]">
                    <span>التقدم</span><span className="font-medium text-[#242424]">{Math.floor(op.progress)}%</span>
                  </div>
                  <div className="w-full bg-[#e5e5e5] rounded-full h-1.5 overflow-hidden">
                    <div className={`h-1.5 rounded-full transition-all duration-500 ${op.status === 'paused' ? 'bg-yellow-500' : 'bg-[#0078d4]'}`} style={{ width: `${op.progress}%` }} />
                  </div>
                  <div className="flex justify-between text-xs text-[#616161]">
                    <span>المتبقي: {op.remaining}</span>
                    <span>السرعة: {op.speed}/دقيقة</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => toggleOp(op.id)} className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-white border border-[#c1c1c1] text-[#242424] text-xs font-medium rounded-md hover:bg-[#f3f2f1]">
                    {op.status === 'running' ? <><Pause size={12} /> إيقاف مؤقت</> : <><Play size={12} /> استئناف</>}
                  </button>
                  <button onClick={() => stopOp(op.id)} className="flex items-center justify-center gap-1 px-3 py-1.5 bg-white border border-red-200 text-red-600 text-xs font-medium rounded-md hover:bg-red-50">
                    <Square size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex-1 min-w-0 space-y-6">
            <div className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm p-4">
              <h2 className="text-base font-semibold text-[#242424] flex items-center gap-2 mb-4">
                <TrendingUp size={18} className="text-[#0078d4]" /> نشاط النظام — آخر 60 دقيقة
              </h2>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <defs>
                    <linearGradient id="tGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0078d4" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#0078d4" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="mGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#107c10" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#107c10" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#616161' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#616161' }} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e5e5' }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Area type="monotone" dataKey="transfer" name="نقل أعضاء" stroke="#0078d4" strokeWidth={2} fill="url(#tGrad)" />
                  <Area type="monotone" dataKey="messages" name="رسائل" stroke="#107c10" strokeWidth={2} fill="url(#mGrad)" />
                  <Area type="monotone" dataKey="extract" name="استخراج" stroke="#8764b8" strokeWidth={2} fill="none" strokeDasharray="5 3" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm overflow-hidden">
              <div className="px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5] flex justify-between items-center">
                <h2 className="text-base font-semibold text-[#242424] flex items-center gap-2">
                  <Clock size={16} className="text-[#0078d4]" /> سجل الأحداث الأخيرة
                </h2>
                <button className="text-xs text-[#0078d4] hover:text-[#106ebe]">عرض الكل</button>
              </div>
              <div className="divide-y divide-[#e5e5e5]">
                {logs.map((log, i) => (
                  <div key={i} className="flex items-start gap-3 px-5 py-3 hover:bg-[#f9f9f9] transition-colors">
                    <span className="text-xs text-[#616161] w-10 flex-shrink-0 mt-0.5 font-mono">{log.time}</span>
                    <span className="mt-0.5 flex-shrink-0">{statusIcon[log.status]}</span>
                    <div className="flex-1 min-w-0">
                      <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium mr-2 ${statusColor[log.status]}`}>{log.event}</span>
                      <span className="text-xs text-[#616161]">{log.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
