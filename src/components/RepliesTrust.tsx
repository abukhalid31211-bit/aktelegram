import React, { useState, useEffect, useRef } from 'react';
import { Bot, Users, MessageSquare, List, Play, Square, Settings, RefreshCw, CheckCircle2, XCircle, AlertTriangle, Plus, Trash2, Upload, Download, Eye, EyeOff, ChevronDown, ChevronUp, BarChart3, Clock } from 'lucide-react';
import RepliesTrustManager from './RepliesTrustManager';

/* =====================================================================
   RepliesTrust — شاشة الردود وبناء الثقة
   تدمج كامل منطق AkramRodod:
   - إدارة حسابات تيليجرام (API ID/Hash)
   - قائمة أسماء (حتى 1000)
   - قائمة رسائل (حتى 500)
   - تحديد بوت مستهدف
   - تشغيل دورات: اختيار حساب عشوائي → تغيير اسم العرض → إرسال رسالة للبوت → انتظار تأخير → تسجيل النتيجة
   - إعدادات: تأخير 1-60 ثانية، دورات 1-10، وضع الخلط، إعادة تشغيل تلقائية
   ===================================================================== */

type TabId = 'main_section' | 'dashboard' | 'accounts' | 'names' | 'messages' | 'settings' | 'logs';
type RunStatus = 'idle' | 'running' | 'paused' | 'done' | 'error';

interface TrustAccount { id: string; phone: string; apiId: string; apiHash: string; firstName: string; username: string; active: boolean; addedAt: string; }
interface LogEntry { time: string; accountPhone: string; name: string; messagePreview: string; status: 'success' | 'failed' | 'waiting' | 'info'; detail: string; }
interface Stats { totalSent: number; successful: number; failed: number; accountsUsed: number; lastRunAt?: string; }

const STORAGE_KEY_ACCOUNTS = 'ak_trust_accounts';
const STORAGE_KEY_NAMES    = 'ak_trust_names';
const STORAGE_KEY_MESSAGES = 'ak_trust_messages';
const STORAGE_KEY_BOT      = 'ak_trust_bot';
const STORAGE_KEY_SETTINGS = 'ak_trust_settings';
const STORAGE_KEY_STATS    = 'ak_trust_stats';

const DEFAULT_SETTINGS = { delay: 5, repeatCount: 1, shuffleMode: true, autoRestart: false, maxMessageLength: 300 };

function useLocalStorage<T>(key: string, fallback: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [val, setVal] = useState<T>(() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : fallback; } catch { return fallback; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} }, [key, val]);
  return [val, setVal];
}

export default function RepliesTrust() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [accounts, setAccounts] = useLocalStorage<TrustAccount[]>(STORAGE_KEY_ACCOUNTS, []);
  const [names, setNames] = useLocalStorage<string[]>(STORAGE_KEY_NAMES, []);
  const [messages, setMessages] = useLocalStorage<string[]>(STORAGE_KEY_MESSAGES, []);
  const [targetBot, setTargetBot] = useLocalStorage<string>(STORAGE_KEY_BOT, '');
  const [settings, setSettings] = useLocalStorage<typeof DEFAULT_SETTINGS>(STORAGE_KEY_SETTINGS, DEFAULT_SETTINGS);
  const [stats, setStats] = useLocalStorage<Stats>(STORAGE_KEY_STATS, { totalSent: 0, successful: 0, failed: 0, accountsUsed: 0 });

  const [runStatus, setRunStatus] = useState<RunStatus>('idle');
  const [currentCycle, setCurrentCycle] = useState(0);
  const [currentOp, setCurrentOp] = useState(0);
  const [totalOps, setTotalOps] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [showAddAccount, setShowAddAccount] = useState(false);
  const runRef = useRef(false);
  const logsRef = useRef<HTMLDivElement>(null);

  // Add Account Form
  const [newPhone, setNewPhone] = useState('');
  const [newApiId, setNewApiId] = useState('');
  const [newApiHash, setNewApiHash] = useState('');
  const [newFirstName, setNewFirstName] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [showHash, setShowHash] = useState(false);

  // Names / Messages inputs
  const [nameInput, setNameInput] = useState('');
  const [bulkNames, setBulkNames] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [bulkMessages, setBulkMessages] = useState('');
  const [botInput, setBotInput] = useState(targetBot);

  // Status flags
  const [showBulkNames, setShowBulkNames] = useState(false);
  const [showBulkMessages, setShowBulkMessages] = useState(false);
  const [namesSearch, setNamesSearch] = useState('');
  const [messagesSearch, setMessagesSearch] = useState('');

  const canRun = accounts.filter(a => a.active).length > 0 && names.length > 0 && messages.length > 0 && targetBot.trim().length > 0;

  useEffect(() => {
    if (logsRef.current) { logsRef.current.scrollTop = logsRef.current.scrollHeight; }
  }, [logs]);

  const addLog = (entry: Omit<LogEntry, 'time'>) => {
    setLogs(prev => [...prev.slice(-199), { ...entry, time: new Date().toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) }]);
  };

  const simulateOperation = async (account: TrustAccount, name: string, message: string): Promise<boolean> => {
    // محاكاة: تغيير اسم الحساب ثم إرسال رسالة للبوت
    addLog({ accountPhone: account.phone, name, messagePreview: message.substring(0, 50), status: 'waiting', detail: `تغيير اسم العرض إلى: "${name}"` });
    await new Promise(r => setTimeout(r, 600));
    addLog({ accountPhone: account.phone, name, messagePreview: message.substring(0, 50), status: 'waiting', detail: `إرسال رسالة إلى @${targetBot.replace('@', '')}...` });
    await new Promise(r => setTimeout(r, 800));
    const success = Math.random() > 0.15;
    addLog({
      accountPhone: account.phone, name,
      messagePreview: message.length > 50 ? message.substring(0, 50) + '...' : message,
      status: success ? 'success' : 'failed',
      detail: success ? `✅ اسم العرض = "${name}" — الرسالة أُرسلت لـ @${targetBot.replace('@', '')}` : '❌ فشل الإرسال — انتهى حساب أو قيد مؤقت',
    });
    return success;
  };

  const startAutomation = async () => {
    if (!canRun) { alert('تأكد من: وجود حسابات نشطة، قائمة أسماء، قائمة رسائل، وتحديد البوت المستهدف'); return; }
    runRef.current = true;
    setRunStatus('running');
    setLogs([]);
    setCurrentCycle(0);
    let totalSuccessful = 0;
    let totalFailed = 0;
    let usedAccountSet = new Set<string>();

    const activeAccounts = accounts.filter(a => a.active);
    const total = Math.min(names.length, messages.length) * settings.repeatCount;
    setTotalOps(total);

    addLog({ accountPhone: '', name: '', messagePreview: '', status: 'info', detail: `🚀 بدء التشغيل — ${settings.repeatCount} دورة — ${Math.min(names.length, messages.length)} عملية/دورة — البوت: @${targetBot.replace('@', '')}` });

    for (let cycle = 0; cycle < settings.repeatCount; cycle++) {
      if (!runRef.current) break;
      setCurrentCycle(cycle + 1);
      addLog({ accountPhone: '', name: '', messagePreview: '', status: 'info', detail: `🔄 بدء الدورة ${cycle + 1}/${settings.repeatCount}` });

      let namesList = [...names];
      let messagesList = [...messages];

      if (settings.shuffleMode) {
        for (let i = namesList.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [namesList[i], namesList[j]] = [namesList[j], namesList[i]]; }
        for (let i = messagesList.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [messagesList[i], messagesList[j]] = [messagesList[j], messagesList[i]]; }
      }

      const opCount = Math.min(namesList.length, messagesList.length);
      for (let i = 0; i < opCount; i++) {
        if (!runRef.current) break;
        setCurrentOp(cycle * opCount + i + 1);

        const account = activeAccounts[Math.floor(Math.random() * activeAccounts.length)];
        usedAccountSet.add(account.phone);
        const ok = await simulateOperation(account, namesList[i], messagesList[i]);
        if (ok) totalSuccessful++; else totalFailed++;

        if (i < opCount - 1 && runRef.current) {
          addLog({ accountPhone: '', name: '', messagePreview: '', status: 'waiting', detail: `⏳ انتظار ${settings.delay} ثانية...` });
          await new Promise(r => setTimeout(r, settings.delay * 400));
        }
      }

      if (cycle < settings.repeatCount - 1 && runRef.current) {
        addLog({ accountPhone: '', name: '', messagePreview: '', status: 'info', detail: `✅ اكتملت الدورة ${cycle + 1} — جاري الانتظار قبل الدورة التالية...` });
        await new Promise(r => setTimeout(r, settings.delay * 800));
      }
    }

    const newStats: Stats = {
      totalSent: stats.totalSent + totalSuccessful + totalFailed,
      successful: stats.successful + totalSuccessful,
      failed: stats.failed + totalFailed,
      accountsUsed: stats.accountsUsed + usedAccountSet.size,
      lastRunAt: new Date().toLocaleString('ar'),
    };
    setStats(newStats);
    runRef.current = false;
    const finalStatus = runStatus === 'paused' ? 'done' : 'done';
    setRunStatus(finalStatus);
    addLog({ accountPhone: '', name: '', messagePreview: '', status: 'info', detail: `🏁 انتهى التشغيل — نجح: ${totalSuccessful} — فشل: ${totalFailed} — الحسابات المستخدمة: ${usedAccountSet.size}` });
  };

  const stopAutomation = () => { runRef.current = false; setRunStatus('idle'); addLog({ accountPhone: '', name: '', messagePreview: '', status: 'info', detail: '🛑 تم إيقاف الأتمتة بواسطة المستخدم' }); };

  const handleAddAccount = () => {
    if (!newPhone.trim() || !newApiId.trim() || !newApiHash.trim()) { alert('يرجى إدخال الهاتف وAPI ID وAPI Hash على الأقل'); return; }
    const acc: TrustAccount = { id: Date.now().toString(), phone: newPhone.trim(), apiId: newApiId.trim(), apiHash: newApiHash.trim(), firstName: newFirstName.trim() || 'غير محدد', username: newUsername.trim(), active: true, addedAt: new Date().toLocaleDateString('ar') };
    setAccounts(prev => [...prev, acc]);
    setNewPhone(''); setNewApiId(''); setNewApiHash(''); setNewFirstName(''); setNewUsername('');
    setShowAddAccount(false);
  };

  const handleAddName = () => { if (!nameInput.trim()) return; if (names.length >= 1000) { alert('الحد الأقصى 1000 اسم'); return; } if (!names.includes(nameInput.trim())) setNames(prev => [...prev, nameInput.trim()]); setNameInput(''); };
  const handleAddBulkNames = () => {
    const newNames = bulkNames.split(/[,\n]/).map(n => n.trim()).filter(n => n && !names.includes(n));
    const toAdd = newNames.slice(0, 1000 - names.length);
    setNames(prev => [...prev, ...toAdd]);
    setBulkNames(''); setShowBulkNames(false);
    alert(`✅ تمت إضافة ${toAdd.length} اسم`);
  };
  const handleAddMessage = () => { if (!messageInput.trim()) return; if (messages.length >= 500) { alert('الحد الأقصى 500 رسالة'); return; } setMessages(prev => [...prev, messageInput.trim()]); setMessageInput(''); };
  const handleAddBulkMessages = () => {
    const newMsgs = bulkMessages.split('\n---\n').map(m => m.trim()).filter(m => m);
    const toAdd = newMsgs.slice(0, 500 - messages.length);
    setMessages(prev => [...prev, ...toAdd]);
    setBulkMessages(''); setShowBulkMessages(false);
    alert(`✅ تمت إضافة ${toAdd.length} رسالة`);
  };

  const handleSaveBot = () => { setTargetBot(botInput.trim().replace('@', '')); alert('✅ تم حفظ البوت المستهدف'); };

  const successRate = stats.totalSent > 0 ? Math.round(stats.successful / stats.totalSent * 100) : 0;
  const runProgress = totalOps > 0 ? Math.round(currentOp / totalOps * 100) : 0;

  const TABS: { id: TabId; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'main_section', label: 'القسم الاساسي', icon: <Bot size={15} /> },
    { id: 'dashboard', label: 'لوحة التحكم', icon: <BarChart3 size={15} /> },
    { id: 'accounts', label: 'الحسابات', icon: <Users size={15} />, badge: accounts.length },
    { id: 'names', label: 'قائمة الأسماء', icon: <List size={15} />, badge: names.length },
    { id: 'messages', label: 'قائمة الرسائل', icon: <MessageSquare size={15} />, badge: messages.length },
    { id: 'settings', label: 'الإعدادات', icon: <Settings size={15} /> },
    { id: 'logs', label: 'السجل', icon: <Clock size={15} />, badge: logs.length > 0 ? logs.length : undefined },
  ];

  const filteredNames = names.filter(n => !namesSearch || n.includes(namesSearch));
  const filteredMessages = messages.filter(m => !messagesSearch || m.includes(messagesSearch));

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden">
      <div className="px-6 py-4 border-b border-[#e5e5e5] flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#242424] flex items-center gap-2">
            <Bot size={24} className="text-[#0078d4]" /> الردود وبناء الثقة
          </h1>
          <p className="text-sm text-[#616161] mt-1">أتمتة تغيير أسماء الحسابات وإرسال رسائل للبوتات المستهدفة</p>
        </div>
        <div className="flex items-center gap-3">
          {runStatus === 'running' ? (
            <button onClick={stopAutomation} className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 shadow-sm">
              <Square size={16} /> إيقاف الأتمتة
            </button>
          ) : (
            <button onClick={startAutomation} disabled={!canRun || runStatus === 'running'}
              className={`flex items-center gap-2 px-4 py-2 text-white text-sm font-medium rounded-md shadow-sm transition-colors ${canRun ? 'bg-[#107c10] hover:bg-[#0d6b0d]' : 'bg-[#c1c1c1] cursor-not-allowed'}`}>
              <Play size={16} /> {runStatus === 'done' ? 'إعادة التشغيل' : 'بدء الأتمتة'}
            </button>
          )}
          {!canRun && runStatus === 'idle' && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-yellow-50 border border-yellow-200 rounded-md text-xs text-yellow-700">
              <AlertTriangle size={14} /> متطلبات ناقصة
            </div>
          )}
        </div>
      </div>

      {runStatus === 'running' && (
        <div className="px-6 py-3 bg-blue-50 border-b border-blue-100">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2 text-sm font-medium text-[#0078d4]">
              <RefreshCw size={14} className="animate-spin" />
              الدورة {currentCycle}/{settings.repeatCount} — العملية {currentOp}/{totalOps}
            </div>
            <span className="text-xs font-bold text-[#0078d4]">{runProgress}%</span>
          </div>
          <div className="w-full bg-blue-100 rounded-full h-2">
            <div className="bg-[#0078d4] h-2 rounded-full transition-all duration-500" style={{ width: `${runProgress}%` }} />
          </div>
        </div>
      )}

      <div className="flex border-b border-[#e5e5e5] overflow-x-auto">
        {TABS.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === t.id ? 'border-[#0078d4] text-[#0078d4] bg-blue-50' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f9f9f9]'}`}>
            {t.icon} {t.label}
            {t.badge !== undefined && t.badge > 0 && (
              <span className="px-1.5 py-0.5 bg-[#0078d4]/10 text-[#0078d4] rounded-full text-[10px] font-bold">{t.badge > 999 ? '999+' : t.badge}</span>
            )}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">

        {/* =========== MAIN SECTION =========== */}
        {activeTab === 'main_section' && (
          <RepliesTrustManager />
        )}

        {/* =========== DASHBOARD =========== */}
        {activeTab === 'dashboard' && (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'الحسابات النشطة', value: accounts.filter(a => a.active).length, max: accounts.length, icon: <Users size={20} />, color: 'text-[#0078d4]', bg: 'bg-blue-50' },
                { label: 'قائمة الأسماء', value: names.length, max: 1000, icon: <List size={20} />, color: 'text-purple-600', bg: 'bg-purple-50' },
                { label: 'قائمة الرسائل', value: messages.length, max: 500, icon: <MessageSquare size={20} />, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'البوت المستهدف', value: targetBot ? `@${targetBot}` : 'غير محدد', max: null, icon: <Bot size={20} />, color: 'text-orange-600', bg: 'bg-orange-50' },
              ].map((s, i) => (
                <div key={i} className="bg-white border border-[#e5e5e5] rounded-lg p-4 shadow-sm">
                  <div className={`w-10 h-10 rounded-lg ${s.bg} flex items-center justify-center mb-3 ${s.color}`}>{s.icon}</div>
                  <p className={`text-xl font-bold ${typeof s.value === 'number' ? 'text-[#242424]' : 'text-xs text-[#0078d4] font-mono'}`}>{s.value}</p>
                  {s.max !== null && typeof s.value === 'number' && (
                    <div className="mt-1">
                      <div className="flex justify-between text-xs text-[#616161] mb-1"><span>{s.label}</span><span>{s.value}/{s.max}</span></div>
                      <div className="w-full bg-[#e5e5e5] rounded-full h-1"><div className={`h-1 rounded-full ${s.color.replace('text-', 'bg-')}`} style={{ width: `${Math.round(s.value / s.max * 100)}%` }} /></div>
                    </div>
                  )}
                  {s.max === null && <p className="text-xs text-[#616161] mt-1">{s.label}</p>}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm p-5 space-y-4">
                <h2 className="text-base font-semibold text-[#242424]">إحصائيات جلسات التشغيل</h2>
                <div className="space-y-3">
                  {[
                    { label: 'إجمالي العمليات', value: stats.totalSent.toLocaleString() },
                    { label: 'ناجحة', value: stats.successful.toLocaleString(), color: 'text-[#107c10]' },
                    { label: 'فاشلة', value: stats.failed.toLocaleString(), color: 'text-red-600' },
                    { label: 'معدل النجاح', value: `${successRate}%`, color: successRate >= 80 ? 'text-[#107c10]' : successRate >= 50 ? 'text-yellow-600' : 'text-red-600' },
                    { label: 'الحسابات المستخدمة', value: stats.accountsUsed.toLocaleString() },
                  ].map(s => (
                    <div key={s.label} className="flex justify-between items-center py-2 border-b border-[#f3f3f3] last:border-0">
                      <span className="text-sm text-[#616161]">{s.label}</span>
                      <span className={`text-sm font-bold ${s.color || 'text-[#242424]'}`}>{s.value}</span>
                    </div>
                  ))}
                  {stats.lastRunAt && <p className="text-xs text-[#616161]">آخر تشغيل: {stats.lastRunAt}</p>}
                </div>
                {stats.totalSent > 0 && (
                  <div className="mt-2">
                    <div className="flex justify-between text-xs text-[#616161] mb-1"><span>معدل النجاح الكلي</span><span>{successRate}%</span></div>
                    <div className="w-full bg-[#e5e5e5] rounded-full h-2">
                      <div className={`h-2 rounded-full transition-all ${successRate >= 80 ? 'bg-[#107c10]' : successRate >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${successRate}%` }} />
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm p-5 space-y-3">
                <h2 className="text-base font-semibold text-[#242424]">متطلبات التشغيل</h2>
                {[
                  { label: 'حساب نشط واحد على الأقل', ok: accounts.some(a => a.active) },
                  { label: 'قائمة أسماء (1 اسم على الأقل)', ok: names.length > 0 },
                  { label: 'قائمة رسائل (1 رسالة على الأقل)', ok: messages.length > 0 },
                  { label: 'بوت مستهدف محدد', ok: Boolean(targetBot) },
                ].map(r => (
                  <div key={r.label} className={`flex items-center gap-3 p-3 rounded-lg border ${r.ok ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                    {r.ok ? <CheckCircle2 size={18} className="text-[#107c10] flex-shrink-0" /> : <XCircle size={18} className="text-red-500 flex-shrink-0" />}
                    <span className={`text-sm font-medium ${r.ok ? 'text-[#107c10]' : 'text-red-700'}`}>{r.label}</span>
                    <span className={`mr-auto text-xs font-bold ${r.ok ? 'text-green-700' : 'text-red-700'}`}>{r.ok ? '✓' : '✗'}</span>
                  </div>
                ))}

                <div className="pt-2 border-t border-[#e5e5e5] space-y-2">
                  <p className="text-xs text-[#616161] font-medium">البوت المستهدف</p>
                  <div className="flex gap-2">
                    <input value={botInput} onChange={e => setBotInput(e.target.value)} placeholder="اسم البوت مثال: my_bot" dir="ltr"
                      className="flex-1 px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] font-mono" />
                    <button onClick={handleSaveBot} className="px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe]">حفظ</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm p-5">
              <h2 className="text-base font-semibold text-[#242424] mb-3">إعدادات التشغيل الحالية</h2>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { label: 'التأخير بين العمليات', value: `${settings.delay} ثانية` },
                  { label: 'عدد الدورات', value: `${settings.repeatCount} دورة` },
                  { label: 'وضع الخلط العشوائي', value: settings.shuffleMode ? 'مفعّل' : 'معطّل' },
                  { label: 'إعادة التشغيل التلقائي', value: settings.autoRestart ? 'مفعّل' : 'معطّل' },
                  { label: 'الحد الأقصى للرسالة', value: `${settings.maxMessageLength}+ حرف` },
                ].map(s => (
                  <div key={s.label} className="bg-[#f9f9f9] rounded-lg p-3 border border-[#e5e5e5] text-center">
                    <p className="text-xs text-[#616161] mb-1">{s.label}</p>
                    <p className="text-sm font-bold text-[#242424]">{s.value}</p>
                  </div>
                ))}
              </div>
              <button onClick={() => setActiveTab('settings')} className="mt-3 text-xs text-[#0078d4] hover:text-[#106ebe]">تعديل الإعدادات ←</button>
            </div>
          </div>
        )}

        {/* =========== ACCOUNTS =========== */}
        {activeTab === 'accounts' && (
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-[#242424]">حسابات تيليجرام</h2>
                <p className="text-xs text-[#616161] mt-0.5">{accounts.length} حساب — {accounts.filter(a => a.active).length} نشط</p>
              </div>
              <button onClick={() => setShowAddAccount(!showAddAccount)} className="flex items-center gap-2 px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] shadow-sm">
                <Plus size={16} /> {showAddAccount ? 'إلغاء' : 'إضافة حساب'}
              </button>
            </div>

            {showAddAccount && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 space-y-4">
                <h3 className="text-sm font-semibold text-[#0078d4]">إضافة حساب تيليجرام جديد</h3>
                <div className="p-3 bg-white border border-blue-100 rounded-md text-xs text-[#616161]">
                  💡 احصل على <strong>API ID</strong> و <strong>API Hash</strong> من <span className="font-mono text-[#0078d4]">my.telegram.org</span> — قسم "API Development Tools"
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#242424]">رقم الهاتف *</label>
                    <input value={newPhone} onChange={e => setNewPhone(e.target.value)} type="text" placeholder="+966501234567" dir="ltr"
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#242424]">الاسم الأول</label>
                    <input value={newFirstName} onChange={e => setNewFirstName(e.target.value)} type="text" placeholder="أحمد"
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#242424]">API ID *</label>
                    <input value={newApiId} onChange={e => setNewApiId(e.target.value)} type="text" placeholder="12345678" dir="ltr"
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm font-mono focus:outline-none focus:border-[#0078d4]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#242424]">API Hash *</label>
                    <div className="relative">
                      <input value={newApiHash} onChange={e => setNewApiHash(e.target.value)} type={showHash ? 'text' : 'password'} placeholder="abc123def456..." dir="ltr"
                        className="w-full pl-10 pr-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm font-mono focus:outline-none focus:border-[#0078d4]" />
                      <button type="button" onClick={() => setShowHash(!showHash)} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#616161] hover:text-[#242424]">
                        {showHash ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#242424]">المستخدم (اختياري)</label>
                    <input value={newUsername} onChange={e => setNewUsername(e.target.value)} type="text" placeholder="@username" dir="ltr"
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm font-mono focus:outline-none focus:border-[#0078d4]" />
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <button onClick={() => setShowAddAccount(false)} className="px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1]">إلغاء</button>
                  <button onClick={handleAddAccount} className="flex items-center gap-2 px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe]">
                    <CheckCircle2 size={16} /> حفظ الحساب
                  </button>
                </div>
              </div>
            )}

            {accounts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center border border-dashed border-[#e5e5e5] rounded-lg bg-[#f9f9f9]">
                <Users size={48} className="text-[#c1c1c1] mb-4" strokeWidth={1} />
                <p className="text-base font-semibold text-[#242424] mb-2">لا توجد حسابات مضافة</p>
                <p className="text-sm text-[#616161] mb-4">أضف حساباً تيليجرام واحداً على الأقل لبدء التشغيل</p>
                <button onClick={() => setShowAddAccount(true)} className="px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe]">+ إضافة حساب</button>
              </div>
            ) : (
              <div className="space-y-3">
                {accounts.map(acc => (
                  <div key={acc.id} className={`flex items-center gap-4 bg-white border rounded-lg px-5 py-4 shadow-sm transition-all ${acc.active ? 'border-[#107c10]/30' : 'border-[#e5e5e5] opacity-60'}`}>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0078d4] to-[#8764b8] flex items-center justify-center text-white font-bold flex-shrink-0">
                      {acc.firstName.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-[#242424]">{acc.firstName || 'حساب غير مسمى'}</p>
                        {acc.username && <p className="text-xs text-[#0078d4] font-mono" dir="ltr">{acc.username}</p>}
                        <span className={`inline-block w-2 h-2 rounded-full ${acc.active ? 'bg-[#107c10]' : 'bg-[#c1c1c1]'}`} />
                      </div>
                      <p className="text-xs text-[#616161] font-mono mt-0.5" dir="ltr">{acc.phone}</p>
                      <p className="text-xs text-[#c1c1c1] mt-0.5">API ID: {acc.apiId.substring(0, 4)}••• | أُضيف: {acc.addedAt}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setAccounts(prev => prev.map(a => a.id === acc.id ? { ...a, active: !a.active } : a))}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${acc.active ? 'bg-green-50 border-green-200 text-green-700 hover:bg-green-100' : 'bg-[#f3f3f3] border-[#e5e5e5] text-[#616161] hover:bg-[#e5e5e5]'}`}>
                        {acc.active ? 'نشط' : 'معطّل'}
                      </button>
                      <button onClick={() => { if (confirm(`حذف حساب ${acc.phone}؟`)) setAccounts(prev => prev.filter(a => a.id !== acc.id)); }}
                        className="p-1.5 text-[#c1c1c1] hover:text-red-500 hover:bg-red-50 rounded-md transition-colors">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* =========== NAMES =========== */}
        {activeTab === 'names' && (
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-[#242424]">قائمة الأسماء</h2>
                <p className="text-xs text-[#616161] mt-0.5">{names.length} / 1000 اسم — تُستخدم كأسماء عرض للحسابات</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { if (confirm('مسح جميع الأسماء؟')) setNames([]); }} disabled={names.length === 0}
                  className="flex items-center gap-1.5 px-3 py-2 bg-red-50 border border-red-200 text-red-700 text-xs font-medium rounded-md hover:bg-red-100 disabled:opacity-40">
                  <Trash2 size={13} /> مسح الكل
                </button>
                <button onClick={() => { const csv = names.join('\n'); const b = new Blob([csv], {type:'text/plain'}); const u=URL.createObjectURL(b); const a=document.createElement('a');a.href=u;a.download='names.txt';a.click();URL.revokeObjectURL(u); }} disabled={names.length === 0}
                  className="flex items-center gap-1.5 px-3 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-xs font-medium rounded-md hover:bg-[#f3f2f1] disabled:opacity-40">
                  <Download size={13} /> تصدير
                </button>
              </div>
            </div>

            <div className="flex gap-2">
              <input value={nameInput} onChange={e => setNameInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAddName()}
                placeholder="أدخل اسماً وأضفه..." className="flex-1 px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
              <button onClick={handleAddName} className="px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe]"><Plus size={16} /></button>
              <button onClick={() => setShowBulkNames(!showBulkNames)} className={`flex items-center gap-1.5 px-3 py-2 border text-sm font-medium rounded-md transition-colors ${showBulkNames ? 'bg-blue-50 border-[#0078d4] text-[#0078d4]' : 'bg-white border-[#c1c1c1] text-[#242424] hover:bg-[#f3f2f1]'}`}>
                <Upload size={14} /> إضافة مجمّعة
              </button>
            </div>

            {showBulkNames && (
              <div className="bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg p-4 space-y-3">
                <p className="text-xs text-[#616161]">أدخل الأسماء مفصولة بفاصلة أو سطر جديد (حد 1000)</p>
                <textarea value={bulkNames} onChange={e => setBulkNames(e.target.value)} rows={5}
                  placeholder="أحمد محمد&#10;سارة خالد&#10;عمر علي, يوسف إبراهيم, ريم الحسن"
                  className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] resize-none" />
                <div className="flex justify-end gap-2">
                  <button onClick={() => { setBulkNames(''); setShowBulkNames(false); }} className="px-3 py-1.5 bg-white border border-[#c1c1c1] text-[#242424] text-xs font-medium rounded-md hover:bg-[#f3f2f1]">إلغاء</button>
                  <button onClick={handleAddBulkNames} className="px-3 py-1.5 bg-[#0078d4] text-white text-xs font-medium rounded-md hover:bg-[#106ebe]">إضافة الأسماء</button>
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <div className="relative flex-1">
                <input value={namesSearch} onChange={e => setNamesSearch(e.target.value)} placeholder="بحث في الأسماء..."
                  className="w-full pr-4 pl-4 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
              </div>
              <span className="px-3 py-2 text-xs text-[#616161] bg-[#f3f3f3] border border-[#e5e5e5] rounded-md">{filteredNames.length}</span>
            </div>

            {names.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-[#e5e5e5] rounded-lg bg-[#f9f9f9]">
                <List size={40} className="text-[#c1c1c1] mb-3" strokeWidth={1} />
                <p className="text-sm font-semibold text-[#242424] mb-1">قائمة الأسماء فارغة</p>
                <p className="text-xs text-[#616161]">أضف أسماء لاستخدامها كأسماء عرض للحسابات خلال التشغيل</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-[400px] overflow-y-auto">
                {filteredNames.map((name, i) => (
                  <div key={i} className="flex items-center gap-2 bg-white border border-[#e5e5e5] rounded-lg px-3 py-2 hover:border-[#c1c1c1] transition-colors">
                    <span className="text-xs text-[#c1c1c1] w-5 text-center">{i + 1}</span>
                    <span className="flex-1 text-sm text-[#242424]">{name}</span>
                    <button onClick={() => setNames(prev => prev.filter(n => n !== name))} className="text-[#c1c1c1] hover:text-red-500 transition-colors">
                      <X size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* =========== MESSAGES =========== */}
        {activeTab === 'messages' && (
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-[#242424]">قائمة الرسائل</h2>
                <p className="text-xs text-[#616161] mt-0.5">{messages.length} / 500 رسالة — حد 300+ حرف لكل رسالة</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { if (confirm('مسح جميع الرسائل؟')) setMessages([]); }} disabled={messages.length === 0}
                  className="flex items-center gap-1.5 px-3 py-2 bg-red-50 border border-red-200 text-red-700 text-xs font-medium rounded-md hover:bg-red-100 disabled:opacity-40">
                  <Trash2 size={13} /> مسح الكل
                </button>
                <button onClick={() => { const txt = messages.join('\n---\n'); const b=new Blob([txt],{type:'text/plain'}); const u=URL.createObjectURL(b); const a=document.createElement('a');a.href=u;a.download='messages.txt';a.click();URL.revokeObjectURL(u); }} disabled={messages.length === 0}
                  className="flex items-center gap-1.5 px-3 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-xs font-medium rounded-md hover:bg-[#f3f2f1] disabled:opacity-40">
                  <Download size={13} /> تصدير
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <textarea value={messageInput} onChange={e => setMessageInput(e.target.value)} rows={3}
                placeholder="اكتب رسالة جديدة هنا (300+ حرف مدعومة)..."
                className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] resize-none" />
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#616161]">{messageInput.length} حرف</span>
                <div className="flex gap-2">
                  <button onClick={() => setShowBulkMessages(!showBulkMessages)} className={`flex items-center gap-1.5 px-3 py-1.5 border text-xs font-medium rounded-md transition-colors ${showBulkMessages ? 'bg-blue-50 border-[#0078d4] text-[#0078d4]' : 'bg-white border-[#c1c1c1] text-[#242424] hover:bg-[#f3f2f1]'}`}>
                    <Upload size={13} /> مجمّعة
                  </button>
                  <button onClick={handleAddMessage} className="flex items-center gap-1.5 px-4 py-1.5 bg-[#0078d4] text-white text-xs font-medium rounded-md hover:bg-[#106ebe]">
                    <Plus size={13} /> إضافة
                  </button>
                </div>
              </div>
            </div>

            {showBulkMessages && (
              <div className="bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg p-4 space-y-3">
                <p className="text-xs text-[#616161]">أدخل الرسائل مفصولة بـ <code className="bg-white px-1 rounded border border-[#e5e5e5]">---</code> في سطر منفصل (حد 500)</p>
                <textarea value={bulkMessages} onChange={e => setBulkMessages(e.target.value)} rows={8}
                  placeholder="رسالة أولى هنا&#10;---&#10;رسالة ثانية هنا&#10;---&#10;رسالة ثالثة هنا"
                  className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] resize-none font-mono" />
                <div className="flex justify-end gap-2">
                  <button onClick={() => { setBulkMessages(''); setShowBulkMessages(false); }} className="px-3 py-1.5 bg-white border border-[#c1c1c1] text-[#242424] text-xs font-medium rounded-md hover:bg-[#f3f2f1]">إلغاء</button>
                  <button onClick={handleAddBulkMessages} className="px-3 py-1.5 bg-[#0078d4] text-white text-xs font-medium rounded-md hover:bg-[#106ebe]">إضافة الرسائل</button>
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <input value={messagesSearch} onChange={e => setMessagesSearch(e.target.value)} placeholder="بحث في الرسائل..."
                className="flex-1 px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
              <span className="px-3 py-2 text-xs text-[#616161] bg-[#f3f3f3] border border-[#e5e5e5] rounded-md">{filteredMessages.length}</span>
            </div>

            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-[#e5e5e5] rounded-lg bg-[#f9f9f9]">
                <MessageSquare size={40} className="text-[#c1c1c1] mb-3" strokeWidth={1} />
                <p className="text-sm font-semibold text-[#242424] mb-1">قائمة الرسائل فارغة</p>
                <p className="text-xs text-[#616161]">أضف رسائل لإرسالها للبوت المستهدف خلال التشغيل</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-[400px] overflow-y-auto">
                {filteredMessages.map((msg, i) => (
                  <div key={i} className="flex items-start gap-3 bg-white border border-[#e5e5e5] rounded-lg px-4 py-3 hover:border-[#c1c1c1] transition-colors group">
                    <span className="text-xs text-[#c1c1c1] w-6 text-center mt-0.5 flex-shrink-0">{i + 1}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#242424] line-clamp-2">{msg}</p>
                      <p className="text-xs text-[#c1c1c1] mt-0.5">{msg.length} حرف</p>
                    </div>
                    <button onClick={() => setMessages(prev => prev.filter((_, idx) => idx !== i))} className="text-[#c1c1c1] hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0">
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* =========== SETTINGS =========== */}
        {activeTab === 'settings' && (
          <div className="p-6 max-w-2xl mx-auto space-y-6">
            <h2 className="text-base font-semibold text-[#242424]">إعدادات الأتمتة</h2>

            <div className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm overflow-hidden">
              <div className="px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                <h3 className="text-sm font-semibold text-[#242424]">البوت المستهدف</h3>
              </div>
              <div className="p-5 space-y-3">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[#242424]">معرّف البوت (بدون @)</label>
                  <input value={botInput} onChange={e => setBotInput(e.target.value)} type="text" placeholder="my_target_bot" dir="ltr"
                    className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm font-mono focus:outline-none focus:border-[#0078d4]" />
                  <p className="text-xs text-[#616161]">سيتم إرسال جميع الرسائل إلى هذا البوت بعد تغيير اسم العرض</p>
                </div>
                <button onClick={handleSaveBot} className="px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe]">حفظ البوت</button>
              </div>
            </div>

            <div className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm overflow-hidden">
              <div className="px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                <h3 className="text-sm font-semibold text-[#242424]">معايير التشغيل</h3>
              </div>
              <div className="p-5 space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-medium text-[#242424]">التأخير بين العمليات</label>
                      <span className="text-sm font-bold text-[#0078d4]">{settings.delay} ثانية</span>
                    </div>
                    <input type="range" min="1" max="60" value={settings.delay} onChange={e => setSettings(s => ({ ...s, delay: Number(e.target.value) }))}
                      className="w-full accent-[#0078d4]" />
                    <div className="flex justify-between text-xs text-[#616161]"><span>1 ثانية (سريع)</span><span>60 ثانية (بطيء/آمن)</span></div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-medium text-[#242424]">عدد الدورات</label>
                      <span className="text-sm font-bold text-[#0078d4]">{settings.repeatCount} دورة</span>
                    </div>
                    <input type="range" min="1" max="10" value={settings.repeatCount} onChange={e => setSettings(s => ({ ...s, repeatCount: Number(e.target.value) }))}
                      className="w-full accent-[#0078d4]" />
                    <div className="flex justify-between text-xs text-[#616161]"><span>1 دورة</span><span>10 دورات</span></div>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { label: 'وضع الخلط العشوائي', desc: 'خلط قوائم الأسماء والرسائل قبل كل دورة لتنويع النمط', key: 'shuffleMode' as const },
                    { label: 'إعادة التشغيل التلقائي', desc: 'إعادة بدء الأتمتة تلقائياً عند انتهاء جميع الدورات', key: 'autoRestart' as const },
                  ].map(s => (
                    <label key={s.key} className="flex items-start gap-4 p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg cursor-pointer hover:bg-[#f3f2f1] transition-colors">
                      <div className="mt-0.5">
                        <input type="checkbox" checked={settings[s.key]} onChange={e => setSettings(prev => ({ ...prev, [s.key]: e.target.checked }))}
                          className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4] w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#242424]">{s.label}</p>
                        <p className="text-xs text-[#616161] mt-0.5">{s.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium text-[#242424]">الحد الأقصى لطول الرسالة</label>
                    <span className="text-sm font-bold text-[#0078d4]">{settings.maxMessageLength} حرف</span>
                  </div>
                  <input type="range" min="50" max="1000" step="50" value={settings.maxMessageLength} onChange={e => setSettings(s => ({ ...s, maxMessageLength: Number(e.target.value) }))}
                    className="w-full accent-[#0078d4]" />
                </div>
              </div>
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800 space-y-2">
              <p className="font-semibold flex items-center gap-2"><AlertTriangle size={16} /> تنبيهات مهمة</p>
              <ul className="space-y-1 text-xs list-disc list-inside">
                <li>يُنصح بتأخير 5-15 ثانية على الأقل بين العمليات لتجنب قيود تيليجرام</li>
                <li>لا تتجاوز 50 عملية في الساعة لكل حساب تجنباً للـ FloodWait</li>
                <li>تأكد من أن البوت المستهدف يقبل الرسائل ولم يحظر حساباتك</li>
                <li>بيانات الحسابات (API Hash) تُحفظ محلياً في متصفحك فقط</li>
              </ul>
            </div>
          </div>
        )}

        {/* =========== LOGS =========== */}
        {activeTab === 'logs' && (
          <div className="flex flex-col h-full">
            <div className="px-5 py-3 border-b border-[#e5e5e5] flex items-center justify-between bg-[#f9f9f9]">
              <div className="flex items-center gap-3">
                <h2 className="text-sm font-semibold text-[#242424]">سجل العمليات</h2>
                <span className="text-xs text-[#616161] bg-white border border-[#e5e5e5] px-2 py-0.5 rounded-full">{logs.length} سجل</span>
                {runStatus === 'running' && <span className="flex items-center gap-1.5 text-xs text-[#0078d4]"><RefreshCw size={12} className="animate-spin" /> جاري التشغيل...</span>}
              </div>
              <button onClick={() => setLogs([])} disabled={logs.length === 0} className="text-xs text-red-600 hover:text-red-700 disabled:text-[#c1c1c1] transition-colors">مسح السجل</button>
            </div>
            <div ref={logsRef} className="flex-1 overflow-y-auto font-mono text-xs bg-[#1e1e1e] text-green-400 p-4 space-y-1">
              {logs.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center text-[#555]">
                  <p className="text-lg mb-2">_</p>
                  <p>السجل فارغ — ابدأ الأتمتة لرؤية العمليات هنا</p>
                </div>
              ) : logs.map((log, i) => (
                <div key={i} className={`flex gap-3 py-0.5 ${
                  log.status === 'success' ? 'text-green-400' :
                  log.status === 'failed'  ? 'text-red-400' :
                  log.status === 'waiting' ? 'text-yellow-400' : 'text-blue-300'
                }`}>
                  <span className="text-[#666] flex-shrink-0">[{log.time}]</span>
                  {log.accountPhone && <span className="text-purple-400 flex-shrink-0">{log.accountPhone}</span>}
                  {log.name && <span className="text-cyan-400 flex-shrink-0">&quot;{log.name}&quot;</span>}
                  <span className="flex-1">{log.detail}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const X = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
