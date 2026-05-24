import React, { useMemo, useRef, useState } from 'react';
import {
  Plus,
  Upload,
  Trash2,
  RefreshCw,
  Search,
  RotateCcw,
  Edit,
  X,
  MessageSquare,
  Users,
  Play,
  Square,
  Settings,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Save,
  FileText,
  Eye,
} from 'lucide-react';

type NameItem = {
  id: number;
  name: string;
  status: 'نشط';
  createdAt: string;
};

type MessageItem = {
  id: number;
  content: string;
  preview: string;
  lines: number;
  length: number;
  status: 'نشط';
  createdAt: string;
};

type CampaignSettings = {
  targetBot: string;
  delaySeconds: number;
  cycles: number;
  shuffleMode: boolean;
  autoRestart: boolean;
};

type RunStats = {
  total: number;
  success: number;
  failed: number;
};

const today = () => new Date().toISOString().split('T')[0];

const initialSettings: CampaignSettings = {
  targetBot: '@my_bot',
  delaySeconds: 5,
  cycles: 1,
  shuffleMode: true,
  autoRestart: false,
};

const shuffle = <T,>(list: T[]) => [...list].sort(() => Math.random() - 0.5);

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const buildMessage = (id: number, content: string): MessageItem => {
  const trimmed = content.trim();
  const lines = trimmed ? trimmed.split('\n').length : 0;
  return {
    id,
    content: trimmed,
    preview: `${trimmed.slice(0, 50)}${trimmed.length > 50 ? '...' : ''}`,
    lines,
    length: trimmed.length,
    status: 'نشط',
    createdAt: today(),
  };
};

const parseMultiMessages = (raw: string): string[] => {
  const normalized = raw.replace(/\r/g, '').trim();
  if (!normalized) return [];

  const blocks = normalized
    .split(/\n\s*(?=\d+\s*$)/gm)
    .map((b) => b.trim())
    .filter(Boolean);

  const extracted = blocks
    .map((block) => {
      const lines = block.split('\n').map((line) => line.trimEnd());
      if (!/^\d+$/.test(lines[0]?.trim())) return '';
      return lines.slice(1).join('\n').trim();
    })
    .filter(Boolean);

  return extracted;
};

export default function RepliesTrustManager() {
  const [activeTab, setActiveTab] = useState<'names' | 'messages' | 'automation'>('names');

  const [names, setNames] = useState<NameItem[]>(() => {
    const saved = localStorage.getItem('campaign_names');
    return saved ? JSON.parse(saved) : [];
  });
  const [messages, setMessages] = useState<MessageItem[]>(() => {
    const saved = localStorage.getItem('campaign_messages');
    return saved ? JSON.parse(saved) : [];
  });
  const [settings, setSettings] = useState<CampaignSettings>(() => {
    const saved = localStorage.getItem('campaign_settings');
    return saved ? JSON.parse(saved) : initialSettings;
  });

  const [nameSearch, setNameSearch] = useState('');
  const [messageSearch, setMessageSearch] = useState('');
  const [nameStatus, setNameStatus] = useState('الكل');

  const [nameModalOpen, setNameModalOpen] = useState(false);
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [bulkMessageModalOpen, setBulkMessageModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [resultsModalOpen, setResultsModalOpen] = useState(false);

  const [nameDraft, setNameDraft] = useState('');
  const [messageDraft, setMessageDraft] = useState('');
  const [bulkDraft, setBulkDraft] = useState('');
  const [bulkPreview, setBulkPreview] = useState<string[]>([]);
  const [editNameId, setEditNameId] = useState<number | null>(null);
  const [editMessageId, setEditMessageId] = useState<number | null>(null);

  const [logs, setLogs] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [runStats, setRunStats] = useState<RunStats>({ total: 0, success: 0, failed: 0 });
  const stopRef = useRef(false);

  const [namePage, setNamePage] = useState(1);
  const [messagePage, setMessagePage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const saveNames = (next: NameItem[]) => {
    setNames(next);
    localStorage.setItem('campaign_names', JSON.stringify(next));
  };

  const saveMessages = (next: MessageItem[]) => {
    setMessages(next);
    localStorage.setItem('campaign_messages', JSON.stringify(next));
  };

  const saveSettings = (next: CampaignSettings) => {
    setSettings(next);
    localStorage.setItem('campaign_settings', JSON.stringify(next));
  };

  const filteredNames = useMemo(
    () => names.filter((item) => item.name.includes(nameSearch) && (nameStatus === 'الكل' || item.status === nameStatus)),
    [names, nameSearch, nameStatus],
  );

  const filteredMessages = useMemo(
    () => messages.filter((item) => item.content.includes(messageSearch)),
    [messages, messageSearch],
  );

  const paginatedNames = filteredNames.slice((namePage - 1) * perPage, namePage * perPage);
  const paginatedMessages = filteredMessages.slice((messagePage - 1) * perPage, messagePage * perPage);

  const pushLog = (line: string) => {
    const time = new Date().toLocaleTimeString('ar-SA', { hour12: false });
    setLogs((prev) => [...prev, `${time} | ${line}`]);
  };

  const handleStart = async () => {
    if (!names.length) return alert('يرجى إضافة أسماء أولاً');
    if (!messages.length) return alert('يرجى إضافة رسائل أولاً');
    if (!settings.targetBot.trim()) return alert('يرجى تحديد يوزر البوت المستهدف');

    setRunning(true);
    stopRef.current = false;
    setLogs([]);
    setRunStats({ total: 0, success: 0, failed: 0 });

    pushLog('🚀 بدء تشغيل الأتمتة...');
    pushLog(`📋 عدد الأسماء: ${names.length}`);
    pushLog(`📝 عدد الرسائل: ${messages.length}`);
    pushLog(`🤖 البوت المستهدف: ${settings.targetBot}`);

    let total = 0;
    let success = 0;
    let failed = 0;

    const namesList = settings.shuffleMode ? shuffle(names) : [...names];
    const messagesList = settings.shuffleMode ? shuffle(messages) : [...messages];

    for (let cycle = 1; cycle <= settings.cycles; cycle += 1) {
      if (stopRef.current) break;
      pushLog(`🔄 بدء الدورة ${cycle} من ${settings.cycles}`);

      for (const nameItem of namesList) {
        if (stopRef.current) break;
        for (const messageItem of messagesList) {
          if (stopRef.current) break;

          pushLog(`✏️ تغيير اسم الحساب إلى: ${nameItem.name}`);
          await wait(300);

          pushLog(`📤 إرسال إلى ${settings.targetBot}: ${messageItem.preview}`);
          const isSuccess = Math.random() <= 0.95;
          total += 1;

          if (isSuccess) {
            success += 1;
            pushLog(`✅ [${nameItem.name}] → تم الإرسال بنجاح`);
          } else {
            failed += 1;
            pushLog(`⚠️ [${nameItem.name}] → فشل الإرسال (قيود معدل الإرسال)`);
          }

          setRunStats({ total, success, failed });
          pushLog(`⏳ انتظار ${settings.delaySeconds} ثواني...`);
          await wait(settings.delaySeconds * 1000);
        }
      }
      pushLog(`✨ انتهت الدورة ${cycle}: نجاح ${success} رسالة`);
    }

    pushLog('🏁 انتهت الأتمتة.');
    pushLog(`📊 إجمالي المرسل: ${total}`);
    pushLog(`✅ ناجحة: ${success}`);
    pushLog(`❌ فاشلة: ${failed}`);
    setRunning(false);
    setResultsModalOpen(true);
  };

  const totalSuccessRate = runStats.total ? Math.round((runStats.success / runStats.total) * 100) : 0;

  return (
    <div className="flex flex-col h-full bg-white rounded-lg border border-[#e5e5e5] overflow-hidden" dir="rtl">
      <div className="px-6 py-4 border-b border-[#e5e5e5]">
        <h1 className="text-2xl font-semibold text-[#242424]">قسم الردود والثقة</h1>
        <p className="text-sm text-[#616161] mt-1">إدارة حملات التراسل عبر تيليغرام - تغيير تلقائي للأسماء</p>
      </div>

      <div className="p-5 grid grid-cols-1 md:grid-cols-4 gap-4 border-b border-[#e5e5e5] bg-[#f9f9f9]">
        {[
          { title: 'إجمالي الأسماء', value: names.length, icon: Users },
          { title: 'إجمالي الرسائل', value: messages.length, icon: MessageSquare },
          { title: 'نسبة النجاح', value: `${totalSuccessRate}%`, icon: BarChart3 },
          { title: 'إجمالي المرسل', value: runStats.total, icon: FileText },
        ].map((s) => (
          <div key={s.title} className="bg-white border border-[#e5e5e5] rounded-md px-4 py-3">
            <div className="text-[#616161] text-sm">{s.title}</div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-2xl font-semibold text-[#242424]" dir="ltr">{s.value}</span>
              <s.icon size={18} className="text-[#0078d4]" />
            </div>
          </div>
        ))}
      </div>

      <div className="px-5 py-3 border-b border-[#e5e5e5] flex gap-2 bg-white">
        {[{ id: 'names', label: 'الأسماء' }, { id: 'messages', label: 'الرسائل' }, { id: 'automation', label: 'التشغيل والإحصائيات' }].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab.id ? 'bg-[#0078d4] text-white' : 'bg-white border border-[#c1c1c1] text-[#242424] hover:bg-[#f3f2f1]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-auto p-5">
        {activeTab === 'names' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <button onClick={() => { setEditNameId(null); setNameDraft(''); setNameModalOpen(true); }} className="flex items-center gap-2 px-4 py-2 bg-[#0078d4] text-white rounded-md text-sm hover:bg-[#106ebe]"><Plus size={16} /> إضافة اسم</button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm hover:bg-[#f3f2f1]"><Upload size={16} /> استيراد من ملف</button>
              <button onClick={() => saveNames([])} className="flex items-center gap-2 px-4 py-2 bg-white border border-red-300 text-red-600 rounded-md text-sm hover:bg-red-50"><Trash2 size={16} /> حذف الكل</button>
              <span className="w-px h-6 bg-[#e5e5e5]" />
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm hover:bg-[#f3f2f1]"><RefreshCw size={16} /> تحديث</button>
            </div>

            <div className="grid md:grid-cols-3 gap-3 border border-[#e5e5e5] rounded-md p-4 bg-white">
              <div className="md:col-span-2 relative">
                <input value={nameSearch} onChange={(e) => setNameSearch(e.target.value)} placeholder="البحث في الأسماء" className="w-full pr-9 pl-3 py-2 border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-[#0078d4]" />
                <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#616161]" />
              </div>
              <div className="flex gap-2">
                <select value={nameStatus} onChange={(e) => setNameStatus(e.target.value)} className="flex-1 px-3 py-2 border border-[#c1c1c1] rounded-md text-sm">
                  <option>الكل</option>
                  <option>نشط</option>
                </select>
                <button onClick={() => { setNameSearch(''); setNameStatus('الكل'); }} className="px-3 py-2 border border-[#c1c1c1] rounded-md hover:bg-[#f3f2f1]"><RotateCcw size={16} /></button>
              </div>
            </div>

            <div className="border border-[#e5e5e5] rounded-md overflow-auto">
              <table className="w-full text-sm text-right">
                <thead className="sticky top-0 z-10 bg-[#f9f9f9] border-b border-[#e5e5e5] text-[#616161]">
                  <tr>
                    <th className="px-4 py-3">#</th><th className="px-4 py-3">الاسم</th><th className="px-4 py-3">الحالة</th><th className="px-4 py-3">تاريخ الإضافة</th><th className="px-4 py-3">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedNames.length ? paginatedNames.map((n, i) => (
                    <tr key={n.id} className="border-b border-[#e5e5e5] hover:bg-[#f3f2f1] group">
                      <td className="px-4 py-3" dir="ltr">{(namePage - 1) * perPage + i + 1}</td>
                      <td className="px-4 py-3 text-[#242424]">{n.name}</td>
                      <td className="px-4 py-3"><span className="px-2 py-0.5 rounded text-xs bg-green-100 text-green-800">{n.status}</span></td>
                      <td className="px-4 py-3 text-[#616161]" dir="ltr">{n.createdAt}</td>
                      <td className="px-4 py-3"><div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity"><button onClick={() => { setEditNameId(n.id); setNameDraft(n.name); setNameModalOpen(true); }} className="p-1.5 text-[#0078d4] hover:bg-blue-50 rounded-md"><Edit size={16} /></button><button onClick={() => saveNames(names.filter((x) => x.id !== n.id))} className="p-1.5 text-red-600 hover:bg-red-50 rounded-md"><Trash2 size={16} /></button></div></td>
                    </tr>
                  )) : (
                    <tr><td colSpan={5} className="p-8 text-center text-[#616161]">لا توجد أسماء. <button onClick={() => setNameModalOpen(true)} className="text-[#0078d4]">إضافة اسم</button></td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <button onClick={() => { setEditMessageId(null); setMessageDraft(''); setMessageModalOpen(true); }} className="flex items-center gap-2 px-4 py-2 bg-[#0078d4] text-white rounded-md text-sm hover:bg-[#106ebe]"><Plus size={16} /> إضافة رسالة</button>
              <button onClick={() => { setBulkDraft(''); setBulkPreview([]); setBulkMessageModalOpen(true); }} className="flex items-center gap-2 px-4 py-2 bg-[#107c10] text-white rounded-md text-sm hover:bg-[#0b5a0b]"><FileText size={16} /> إضافة رسائل متعددة</button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm hover:bg-[#f3f2f1]"><Upload size={16} /> استيراد من ملف</button>
              <button onClick={() => saveMessages([])} className="flex items-center gap-2 px-4 py-2 bg-white border border-red-300 text-red-600 rounded-md text-sm hover:bg-red-50"><Trash2 size={16} /> حذف الكل</button>
            </div>

            <div className="flex gap-2 border border-[#e5e5e5] rounded-md p-4">
              <div className="relative flex-1">
                <input value={messageSearch} onChange={(e) => setMessageSearch(e.target.value)} placeholder="البحث في الرسائل" className="w-full pr-9 pl-3 py-2 border border-[#c1c1c1] rounded-md text-sm" />
                <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#616161]" />
              </div>
              <button onClick={() => setMessageSearch('')} className="px-3 py-2 border border-[#c1c1c1] rounded-md hover:bg-[#f3f2f1]"><RotateCcw size={16} /></button>
            </div>

            <div className="border border-[#e5e5e5] rounded-md overflow-auto">
              <table className="w-full text-sm text-right">
                <thead className="sticky top-0 z-10 bg-[#f9f9f9] border-b border-[#e5e5e5] text-[#616161]">
                  <tr><th className="px-4 py-3">#</th><th className="px-4 py-3">معاينة الرسالة</th><th className="px-4 py-3">عدد الأسطر</th><th className="px-4 py-3">الطول</th><th className="px-4 py-3">الحالة</th><th className="px-4 py-3">الإجراءات</th></tr>
                </thead>
                <tbody>
                  {paginatedMessages.length ? paginatedMessages.map((m, i) => (
                    <tr key={m.id} className="border-b border-[#e5e5e5] hover:bg-[#f3f2f1] group">
                      <td className="px-4 py-3" dir="ltr">{(messagePage - 1) * perPage + i + 1}</td>
                      <td className="px-4 py-3 max-w-[400px] truncate">{m.preview}</td>
                      <td className="px-4 py-3" dir="ltr">{m.lines}</td>
                      <td className="px-4 py-3" dir="ltr">{m.length} حرف</td>
                      <td className="px-4 py-3"><span className="px-2 py-0.5 rounded text-xs bg-green-100 text-green-800">نشط</span></td>
                      <td className="px-4 py-3"><div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity"><button className="p-1.5 text-[#616161] hover:bg-[#e5e5e5] rounded-md" title={m.content}><Eye size={16} /></button><button onClick={() => { setEditMessageId(m.id); setMessageDraft(m.content); setMessageModalOpen(true); }} className="p-1.5 text-[#0078d4] hover:bg-blue-50 rounded-md"><Edit size={16} /></button><button onClick={() => saveMessages(messages.filter((x) => x.id !== m.id))} className="p-1.5 text-red-600 hover:bg-red-50 rounded-md"><Trash2 size={16} /></button></div></td>
                    </tr>
                  )) : <tr><td colSpan={6} className="p-8 text-center text-[#616161]">لا توجد رسائل</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'automation' && (
          <div className="space-y-4">
            <div className="border border-[#e5e5e5] rounded-md p-4 bg-[#f9f9f9]">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-[#242424]">⚙️ إعدادات الأتمتة</h3>
                <button onClick={() => setSettingsModalOpen(true)} className="flex items-center gap-2 px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md hover:bg-[#f3f2f1] text-sm"><Settings size={15} /> تعديل</button>
              </div>
              <div className="grid md:grid-cols-2 gap-3 text-sm text-[#242424]">
                <p>🎯 البوت المستهدف: {settings.targetBot}</p>
                <p>⏱️ التأخير بين الرسائل: <span dir="ltr">{settings.delaySeconds}</span> ثواني</p>
                <p>🔄 عدد الدورات: <span dir="ltr">{settings.cycles}</span></p>
                <p>🎲 الخلط العشوائي: {settings.shuffleMode ? 'مفعل' : 'معطل'}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button disabled={running} onClick={handleStart} className="flex items-center gap-2 px-4 py-2 bg-[#107c10] text-white rounded-md hover:bg-[#0b5a0b] disabled:opacity-60"><Play size={16} /> بدء الأتمتة</button>
              <button onClick={() => { stopRef.current = true; setRunning(false); pushLog('⏹️ تم إيقاف الأتمتة يدوياً.'); }} className="flex items-center gap-2 px-4 py-2 bg-white border border-red-300 text-red-600 rounded-md hover:bg-red-50"><Square size={16} /> إيقاف الأتمتة</button>
              <button onClick={() => setResultsModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-[#0078d4] text-white rounded-md hover:bg-[#106ebe]"><BarChart3 size={16} /> عرض الإحصائيات</button>
            </div>

            <div className="grid md:grid-cols-4 gap-3">
              {[{ t: 'إجمالي', v: runStats.total }, { t: 'ناجحة', v: runStats.success }, { t: 'فاشلة', v: runStats.failed }, { t: 'نسبة النجاح', v: `${totalSuccessRate}%` }].map((x) => (
                <div key={x.t} className="border border-[#e5e5e5] rounded-md bg-white p-3">
                  <div className="text-xs text-[#616161]">{x.t}</div>
                  <div className="text-2xl font-semibold text-[#242424] mt-1" dir="ltr">{x.v}</div>
                </div>
              ))}
            </div>

            <div className="border border-[#2d2d2d] rounded-md bg-[#1e1e1e] p-3 h-[320px] overflow-auto font-mono text-sm text-[#f3f3f3] space-y-1">
              {logs.length ? logs.map((line, idx) => <div key={`${line}-${idx}`}>{line}</div>) : <div className="text-[#bdbdbd]">📋 لا توجد سجلات بعد...</div>}
            </div>
          </div>
        )}

        <div className="mt-4 flex items-center justify-between text-sm text-[#616161]">
          <span>عرض {(activeTab === 'names' ? (namePage - 1) * perPage + 1 : (messagePage - 1) * perPage + 1)} إلى {Math.min((activeTab === 'names' ? namePage : messagePage) * perPage, activeTab === 'names' ? filteredNames.length : filteredMessages.length)} من {activeTab === 'names' ? filteredNames.length : filteredMessages.length}</span>
          <div className="flex items-center gap-2">
            <label>العناصر في الصفحة:</label>
            <select value={perPage} onChange={(e) => setPerPage(Number(e.target.value))} className="px-2 py-1 border border-[#c1c1c1] rounded-md">
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
            <button onClick={() => activeTab === 'names' ? setNamePage((p) => Math.max(1, p - 1)) : setMessagePage((p) => Math.max(1, p - 1))} className="p-1.5 border border-[#c1c1c1] rounded-md hover:bg-[#f3f2f1]"><ChevronRight size={15} /></button>
            <span className="px-2 py-1 border border-[#e5e5e5] rounded-md bg-white" dir="ltr">{activeTab === 'names' ? namePage : messagePage}</span>
            <button onClick={() => activeTab === 'names' ? setNamePage((p) => p + 1) : setMessagePage((p) => p + 1)} className="p-1.5 border border-[#c1c1c1] rounded-md hover:bg-[#f3f2f1]"><ChevronLeft size={15} /></button>
          </div>
        </div>
      </div>

      {nameModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-md bg-white rounded-md border border-[#e5e5e5]">
            <div className="px-4 py-3 border-b border-[#e5e5e5] flex justify-between"><h3 className="font-semibold">{editNameId ? 'تعديل الاسم' : 'إضافة اسم جديد'}</h3><button onClick={() => setNameModalOpen(false)}><X size={18} /></button></div>
            <div className="p-4"><label className="text-sm">الاسم</label><input value={nameDraft} onChange={(e) => setNameDraft(e.target.value)} className="mt-2 w-full px-3 py-2 border border-[#c1c1c1] rounded-md" /></div>
            <div className="px-4 py-3 border-t border-[#e5e5e5] flex justify-end gap-2"><button onClick={() => setNameModalOpen(false)} className="px-4 py-2 border border-[#c1c1c1] rounded-md">إلغاء</button><button onClick={() => { if (!nameDraft.trim()) return; if (editNameId) saveNames(names.map((n) => (n.id === editNameId ? { ...n, name: nameDraft.trim() } : n))); else saveNames([{ id: Date.now(), name: nameDraft.trim(), status: 'نشط', createdAt: today() }, ...names]); setNameModalOpen(false); }} className="px-4 py-2 bg-[#0078d4] text-white rounded-md"><Save size={16} className="inline ml-1" />حفظ</button></div>
          </div>
        </div>
      )}

      {messageModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-2xl bg-white rounded-md border border-[#e5e5e5]">
            <div className="px-4 py-3 border-b border-[#e5e5e5] flex justify-between"><h3 className="font-semibold">{editMessageId ? 'تعديل رسالة' : 'إضافة رسالة جديدة'}</h3><button onClick={() => setMessageModalOpen(false)}><X size={18} /></button></div>
            <div className="p-4"><label className="text-sm">نص الرسالة</label><textarea value={messageDraft} onChange={(e) => setMessageDraft(e.target.value)} rows={7} className="mt-2 w-full px-3 py-2 border border-[#c1c1c1] rounded-md" /><div className="mt-2 text-sm text-[#616161]">عدد الأسطر: {messageDraft.trim() ? messageDraft.trim().split('\n').length : 0} | عدد الأحرف: {messageDraft.length}</div></div>
            <div className="px-4 py-3 border-t border-[#e5e5e5] flex justify-end gap-2"><button onClick={() => setMessageModalOpen(false)} className="px-4 py-2 border border-[#c1c1c1] rounded-md">إلغاء</button><button onClick={() => { if (!messageDraft.trim()) return; if (editMessageId) saveMessages(messages.map((m) => (m.id === editMessageId ? buildMessage(m.id, messageDraft) : m))); else saveMessages([buildMessage(Date.now(), messageDraft), ...messages]); setMessageModalOpen(false); }} className="px-4 py-2 bg-[#0078d4] text-white rounded-md">حفظ</button></div>
          </div>
        </div>
      )}

      {bulkMessageModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-4xl bg-white rounded-md border border-[#e5e5e5]">
            <div className="px-4 py-3 border-b border-[#e5e5e5] flex justify-between"><h3 className="font-semibold">إضافة رسائل متعددة</h3><button onClick={() => setBulkMessageModalOpen(false)}><X size={18} /></button></div>
            <div className="p-4 grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-[#616161] mb-2">اكتب كل رسالة بعد رقم مستقل (1، 2، 3 ...)</p>
                <textarea value={bulkDraft} onChange={(e) => setBulkDraft(e.target.value)} rows={14} className="w-full px-3 py-2 border border-[#c1c1c1] rounded-md" />
                <button onClick={() => setBulkPreview(parseMultiMessages(bulkDraft))} className="mt-2 px-4 py-2 bg-[#107c10] text-white rounded-md hover:bg-[#0b5a0b]">تجزئة وتحليل</button>
              </div>
              <div className="border border-[#e5e5e5] rounded-md p-3 bg-[#f9f9f9] max-h-[360px] overflow-auto space-y-3">
                {bulkPreview.length ? bulkPreview.map((msg, idx) => (
                  <div key={idx} className="bg-white border border-[#e5e5e5] rounded-md p-2">
                    <div className="font-semibold text-sm mb-1">الرسالة {idx + 1}</div>
                    <p className="text-sm whitespace-pre-wrap">{msg}</p>
                  </div>
                )) : <div className="text-sm text-[#616161]">لا توجد معاينة بعد.</div>}
              </div>
            </div>
            <div className="px-4 py-3 border-t border-[#e5e5e5] flex justify-end gap-2"><button onClick={() => setBulkMessageModalOpen(false)} className="px-4 py-2 border border-[#c1c1c1] rounded-md">إلغاء</button><button onClick={() => { if (!bulkPreview.length) return; const base = Date.now(); const newItems = bulkPreview.map((content, idx) => buildMessage(base + idx, content)); saveMessages([...newItems, ...messages]); setBulkMessageModalOpen(false); }} className="px-4 py-2 bg-[#0078d4] text-white rounded-md">حفظ الكل</button></div>
          </div>
        </div>
      )}

      {settingsModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-xl bg-white rounded-md border border-[#e5e5e5]">
            <div className="px-4 py-3 border-b border-[#e5e5e5] flex justify-between"><h3 className="font-semibold">إعدادات الأتمتة</h3><button onClick={() => setSettingsModalOpen(false)}><X size={18} /></button></div>
            <div className="p-4 space-y-3">
              <input value={settings.targetBot} onChange={(e) => setSettings({ ...settings, targetBot: e.target.value })} placeholder="@my_bot" className="w-full px-3 py-2 border border-[#c1c1c1] rounded-md" />
              <input value={settings.delaySeconds} onChange={(e) => setSettings({ ...settings, delaySeconds: Number(e.target.value) || 1 })} type="number" min={1} max={60} dir="ltr" className="w-full px-3 py-2 border border-[#c1c1c1] rounded-md" />
              <input value={settings.cycles} onChange={(e) => setSettings({ ...settings, cycles: Number(e.target.value) || 1 })} type="number" min={1} max={10} dir="ltr" className="w-full px-3 py-2 border border-[#c1c1c1] rounded-md" />
              <label className="flex items-center gap-2"><input type="checkbox" checked={settings.shuffleMode} onChange={(e) => setSettings({ ...settings, shuffleMode: e.target.checked })} />تفعيل الخلط العشوائي</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={settings.autoRestart} onChange={(e) => setSettings({ ...settings, autoRestart: e.target.checked })} />تفعيل إعادة التشغيل التلقائي</label>
            </div>
            <div className="px-4 py-3 border-t border-[#e5e5e5] flex justify-end gap-2"><button onClick={() => setSettingsModalOpen(false)} className="px-4 py-2 border border-[#c1c1c1] rounded-md">إلغاء</button><button onClick={() => { saveSettings(settings); setSettingsModalOpen(false); }} className="px-4 py-2 bg-[#0078d4] text-white rounded-md">حفظ</button></div>
          </div>
        </div>
      )}

      {resultsModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-xl bg-white rounded-md border border-[#e5e5e5]">
            <div className="px-4 py-3 border-b border-[#e5e5e5] flex justify-between"><h3 className="font-semibold">نتائج الحملة</h3><button onClick={() => setResultsModalOpen(false)}><X size={18} /></button></div>
            <div className="p-4 space-y-2 text-sm">
              <p>إجمالي المرسل: <span dir="ltr">{runStats.total}</span> رسالة</p>
              <p>ناجحة: <span dir="ltr">{runStats.success} ({totalSuccessRate}%)</span></p>
              <p>فاشلة: <span dir="ltr">{runStats.failed}</span></p>
              <p>الحسابات المستخدمة: <span dir="ltr">{names.length}</span></p>
            </div>
            <div className="px-4 py-3 border-t border-[#e5e5e5] flex justify-end"><button onClick={() => setResultsModalOpen(false)} className="px-4 py-2 bg-[#0078d4] text-white rounded-md">إغلاق</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
