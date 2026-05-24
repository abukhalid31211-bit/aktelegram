import React, { useState } from 'react';
import { Eye, ThumbsUp, MessageCircle, Share2, Plus, Play, Pause, Square, Clock, TrendingUp, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

type ServiceType = 'views' | 'reactions' | 'comments' | 'shares';
type CampaignStatus = 'running' | 'paused' | 'done' | 'scheduled';

interface Campaign {
  id: number; type: ServiceType; target: string; total: number; done: number;
  speed: number; status: CampaignStatus; startTime: string; endTime?: string;
}

const TYPE_MAP: Record<ServiceType, { label: string; icon: React.ReactNode; color: string }> = {
  views:     { label: 'مشاهدات', icon: <Eye size={16} />,           color: 'bg-blue-100 text-blue-800' },
  reactions: { label: 'تفاعلات', icon: <ThumbsUp size={16} />,      color: 'bg-purple-100 text-purple-800' },
  comments:  { label: 'تعليقات', icon: <MessageCircle size={16} />, color: 'bg-green-100 text-green-800' },
  shares:    { label: 'مشاركات', icon: <Share2 size={16} />,        color: 'bg-orange-100 text-orange-800' },
};

const REACTION_TYPES = ['👍', '❤️', '🔥', '😂', '😢', '👏', '🤩', '😮'];

function generateChartData() {
  return Array.from({ length: 10 }, (_, i) => ({
    time: `${(i * 6).toString().padStart(2, '0')}:00`,
    views: Math.floor(Math.random() * 500) + 100,
    reactions: Math.floor(Math.random() * 80) + 10,
    comments: Math.floor(Math.random() * 40) + 5,
  }));
}

const MOCK_CAMPAIGNS: Campaign[] = [
  { id: 1, type: 'views', target: 'https://t.me/channel/123456', total: 5000, done: 3250, speed: 200, status: 'running', startTime: '14:20' },
  { id: 2, type: 'reactions', target: 'https://t.me/channel/789012', total: 1000, done: 1000, speed: 50, status: 'done', startTime: '13:00', endTime: '13:45' },
  { id: 3, type: 'comments', target: 'https://t.me/channel/345678', total: 200, done: 0, speed: 10, status: 'scheduled', startTime: '20:00' },
];

export default function ViewsInteractions() {
  const [tab, setTab] = useState<'dashboard' | 'new' | 'history'>('dashboard');
  const [campaigns, setCampaigns] = useState<Campaign[]>(MOCK_CAMPAIGNS);
  const [chartData] = useState(generateChartData());

  const [newType, setNewType] = useState<ServiceType>('views');
  const [postLink, setPostLink] = useState('');
  const [count, setCount] = useState('1000');
  const [speed, setSpeed] = useState('100');
  const [selectedReactions, setSelectedReactions] = useState<string[]>(['👍', '❤️']);
  const [commentTemplate, setCommentTemplate] = useState('');
  const [scheduleEnabled, setScheduleEnabled] = useState(false);
  const [scheduleTime, setScheduleTime] = useState('');

  const toggleOp = (id: number) =>
    setCampaigns(prev => prev.map(c => c.id === id ? { ...c, status: c.status === 'running' ? 'paused' : 'running' } : c));
  const stopOp = (id: number) =>
    setCampaigns(prev => prev.map(c => c.id === id ? { ...c, status: 'done', done: c.total } : c));

  const toggleReaction = (r: string) =>
    setSelectedReactions(prev => prev.includes(r) ? prev.filter(x => x !== r) : [...prev, r]);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postLink.trim()) { alert('يرجى إدخال رابط المنشور'); return; }
    const newCampaign: Campaign = {
      id: campaigns.length + 1,
      type: newType,
      target: postLink,
      total: Number(count),
      done: 0,
      speed: Number(speed),
      status: scheduleEnabled ? 'scheduled' : 'running',
      startTime: scheduleEnabled ? scheduleTime : new Date().toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit' }),
    };
    setCampaigns(prev => [newCampaign, ...prev]);
    setPostLink('');
    setTab('dashboard');
  };

  const stats = [
    { label: 'إجمالي المشاهدات', value: '32,450', icon: <Eye size={20} />, color: 'text-[#0078d4]', bg: 'bg-blue-50' },
    { label: 'إجمالي التفاعلات', value: '8,120', icon: <ThumbsUp size={20} />, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'التعليقات المُضافة', value: '2,340', icon: <MessageCircle size={20} />, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'الحملات الجارية', value: campaigns.filter(c => c.status === 'running').length, icon: <TrendingUp size={20} />, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden">
      <div className="px-6 py-4 border-b border-[#e5e5e5]">
        <h1 className="text-2xl font-semibold text-[#242424]">المشاهدات والتفاعلات</h1>
        <p className="text-sm text-[#616161] mt-1">إدارة حملات المشاهدات والتفاعلات على قنواتك</p>
      </div>

      <div className="flex border-b border-[#e5e5e5]">
        {([['dashboard', 'لوحة التحكم', TrendingUp], ['new', 'حملة جديدة', Plus], ['history', 'السجل', Clock]] as const).map(([id, label, Icon]) => (
          <button key={id} onClick={() => setTab(id)} className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors ${tab === id ? 'border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:text-[#242424]'}`}>
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {tab === 'dashboard' && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((s, i) => (
                <div key={i} className="bg-white border border-[#e5e5e5] rounded-lg p-4 shadow-sm">
                  <div className={`w-10 h-10 rounded-lg ${s.bg} flex items-center justify-center mb-3 ${s.color}`}>{s.icon}</div>
                  <p className="text-2xl font-bold text-[#242424]">{s.value}</p>
                  <p className="text-xs text-[#616161] mt-1">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm p-5">
              <h2 className="text-base font-semibold text-[#242424] mb-4">أداء الحملات — آخر 24 ساعة</h2>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#616161' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#616161' }} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e5e5' }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line type="monotone" dataKey="views" name="مشاهدات" stroke="#0078d4" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="reactions" name="تفاعلات" stroke="#8764b8" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="comments" name="تعليقات" stroke="#107c10" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-[#242424]">الحملات النشطة</h2>
                <button onClick={() => setTab('new')} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe]">
                  <Plus size={14} /> حملة جديدة
                </button>
              </div>
              {campaigns.filter(c => c.status !== 'done').map(c => (
                <div key={c.id} className="bg-white border border-[#e5e5e5] rounded-lg p-4 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className={`flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${TYPE_MAP[c.type].color}`}>
                          {TYPE_MAP[c.type].icon} {TYPE_MAP[c.type].label}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                          c.status === 'running' ? 'bg-blue-100 text-blue-800' :
                          c.status === 'paused' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>{c.status === 'running' ? 'جاري' : c.status === 'paused' ? 'موقوف' : 'مجدول'}</span>
                      </div>
                      <p className="text-xs text-[#616161] truncate mb-2" dir="ltr">{c.target}</p>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-[#616161]">
                          <span>التقدم</span>
                          <span>{c.done.toLocaleString()} / {c.total.toLocaleString()}</span>
                        </div>
                        <div className="w-full bg-[#e5e5e5] rounded-full h-1.5">
                          <div className="bg-[#0078d4] h-1.5 rounded-full transition-all" style={{ width: `${Math.round(c.done / c.total * 100)}%` }} />
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      {c.status !== 'scheduled' && (
                        <button onClick={() => toggleOp(c.id)} className="p-2 border border-[#c1c1c1] rounded-md hover:bg-[#f3f2f1] text-[#616161]">
                          {c.status === 'running' ? <Pause size={14} /> : <Play size={14} />}
                        </button>
                      )}
                      <button onClick={() => stopOp(c.id)} className="p-2 border border-red-200 rounded-md hover:bg-red-50 text-red-500">
                        <Square size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {campaigns.filter(c => c.status !== 'done').length === 0 && (
                <div className="py-12 text-center border border-dashed border-[#e5e5e5] rounded-lg bg-[#f9f9f9]">
                  <p className="text-sm text-[#616161]">لا توجد حملات نشطة</p>
                </div>
              )}
            </div>
          </>
        )}

        {tab === 'new' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm overflow-hidden">
              <div className="px-5 py-4 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                <h2 className="text-base font-semibold text-[#242424]">إنشاء حملة جديدة</h2>
              </div>
              <form onSubmit={handleStart} className="p-5 space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-[#242424]">نوع الخدمة</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {(Object.entries(TYPE_MAP) as [ServiceType, typeof TYPE_MAP[ServiceType]][]).map(([id, info]) => (
                      <button key={id} type="button" onClick={() => setNewType(id)}
                        className={`flex flex-col items-center gap-2 p-3 border-2 rounded-lg text-center transition-all ${newType === id ? 'border-[#0078d4] bg-blue-50' : 'border-[#e5e5e5] hover:border-[#c1c1c1]'}`}>
                        <span className={`${newType === id ? 'text-[#0078d4]' : 'text-[#616161]'}`}>{info.icon}</span>
                        <span className={`text-xs font-medium ${newType === id ? 'text-[#0078d4]' : 'text-[#242424]'}`}>{info.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[#242424]">رابط المنشور / القناة</label>
                  <input value={postLink} onChange={e => setPostLink(e.target.value)} type="text" placeholder="https://t.me/channel/123456" dir="ltr" required
                    className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-[#242424]">الكمية المطلوبة</label>
                    <input value={count} onChange={e => setCount(e.target.value)} type="number" min="1"
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-[#242424]">السرعة / ساعة</label>
                    <input value={speed} onChange={e => setSpeed(e.target.value)} type="number" min="1"
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  </div>
                </div>

                {newType === 'reactions' && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">أنواع التفاعلات</label>
                    <div className="flex flex-wrap gap-2">
                      {REACTION_TYPES.map(r => (
                        <button key={r} type="button" onClick={() => toggleReaction(r)}
                          className={`w-10 h-10 text-xl rounded-lg border-2 transition-all ${selectedReactions.includes(r) ? 'border-[#0078d4] bg-blue-50' : 'border-[#e5e5e5] hover:border-[#c1c1c1]'}`}>
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {newType === 'comments' && (
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-[#242424]">قالب التعليق (اختياري)</label>
                    <textarea value={commentTemplate} onChange={e => setCommentTemplate(e.target.value)} rows={3}
                      placeholder="أضف هنا نموذج التعليق، أو اتركه فارغاً للاختيار التلقائي..."
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] resize-none" />
                  </div>
                )}

                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" checked={scheduleEnabled} onChange={e => setScheduleEnabled(e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    جدولة الحملة
                  </label>
                  {scheduleEnabled && (
                    <input value={scheduleTime} onChange={e => setScheduleTime(e.target.value)} type="datetime-local"
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  )}
                </div>

                <div className="flex gap-3">
                  <button type="button" onClick={() => setTab('dashboard')} className="px-4 py-2.5 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1]">إلغاء</button>
                  <button type="submit" className="flex-1 py-2.5 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] flex items-center justify-center gap-2 shadow-sm">
                    <Play size={16} /> {scheduleEnabled ? 'جدولة الحملة' : 'بدء الحملة الآن'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {tab === 'history' && (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm overflow-hidden">
              <div className="px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                <h2 className="text-base font-semibold text-[#242424]">سجل جميع الحملات</h2>
              </div>
              <div className="divide-y divide-[#e5e5e5]">
                {campaigns.map(c => (
                  <div key={c.id} className="flex items-center gap-4 px-5 py-4 hover:bg-[#f9f9f9] transition-colors">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${TYPE_MAP[c.type].color}`}>
                      {TYPE_MAP[c.type].icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-[#242424]">{TYPE_MAP[c.type].label}</p>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                          c.status === 'done' ? 'bg-green-100 text-green-800' :
                          c.status === 'running' ? 'bg-blue-100 text-blue-800' :
                          c.status === 'paused' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'
                        }`}>{c.status === 'done' ? 'مكتمل' : c.status === 'running' ? 'جاري' : c.status === 'paused' ? 'موقوف' : 'مجدول'}</span>
                      </div>
                      <p className="text-xs text-[#616161] truncate mt-0.5" dir="ltr">{c.target}</p>
                    </div>
                    <div className="text-right text-xs text-[#616161]">
                      <p className="font-medium text-[#242424]">{c.done.toLocaleString()} / {c.total.toLocaleString()}</p>
                      <p>{c.startTime}{c.endTime ? ` ← ${c.endTime}` : ''}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
