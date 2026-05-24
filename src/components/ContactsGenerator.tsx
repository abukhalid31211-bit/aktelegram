import React, { useState } from 'react';
import { Users, Download, Trash2, Plus, Filter, Upload, Copy, RefreshCw, CheckCircle2, X, Phone } from 'lucide-react';

interface Contact { id: number; name: string; phone: string; username: string; bio: string; source: string; addedAt: string; selected: boolean; }

const SOURCES = ['من مجموعات', 'بحث اسم', 'بحث مستخدم', 'استيراد'];
const COUNTRIES = ['+966 السعودية', '+971 الإمارات', '+965 الكويت', '+968 عمان', '+974 قطر', '+973 البحرين', '+962 الأردن', '+20 مصر', '+213 الجزائر', '+212 المغرب', '+216 تونس', '+218 ليبيا', '+963 سوريا', '+964 العراق', '+967 اليمن', '+961 لبنان'];

const MOCK_CONTACTS: Contact[] = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: ['أحمد محمد', 'سارة خالد', 'عمر عبدالله', 'فاطمة علي', 'خالد العمري', 'ريم الحسن', 'محمد الصالح', 'نور الدين', 'يوسف إبراهيم', 'هند سعد', 'عبدالرحمن', 'لمياء كريم', 'طارق منصور', 'رنا فهد', 'بلال أحمد', 'أسماء حسين', 'سامي البدر', 'دانة ناصر', 'حمزة رامي', 'زينب جاسم'][i],
  phone: `+9665${String(10000000 + i * 3741).padStart(8, '0')}`,
  username: i % 3 === 0 ? '' : `@user${String(1000 + i * 17)}`,
  bio: i % 4 === 0 ? '' : ['مسوق رقمي', 'مطور برمجيات', 'صاحب أعمال', 'مستشار تقني', 'محاسب'][i % 5],
  source: SOURCES[i % 4],
  addedAt: new Date(Date.now() - i * 86400000 * 2).toLocaleDateString('ar'),
  selected: false,
}));

export default function ContactsGenerator() {
  const [contacts, setContacts] = useState<Contact[]>(MOCK_CONTACTS);
  const [tab, setTab] = useState<'list' | 'generate' | 'import'>('list');
  const [searchQ, setSearchQ] = useState('');
  const [selectedSource, setSelectedSource] = useState('الكل');
  const [generatingMode, setGeneratingMode] = useState<'groups' | 'search' | 'phone'>('groups');
  const [groupLink, setGroupLink] = useState('');
  const [searchName, setSearchName] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [limit, setLimit] = useState('50');
  const [withUsername, setWithUsername] = useState(false);
  const [withBio, setWithBio] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [importText, setImportText] = useState('');

  const toggleSelect = (id: number) => setContacts(prev => prev.map(c => c.id === id ? { ...c, selected: !c.selected } : c));
  const toggleAll = () => { const allSel = contacts.every(c => c.selected); setContacts(prev => prev.map(c => ({ ...c, selected: !allSel }))); };
  const deleteSelected = () => setContacts(prev => prev.filter(c => !c.selected));

  const filtered = contacts.filter(c => {
    if (selectedSource !== 'الكل' && c.source !== selectedSource) return false;
    if (searchQ && !c.name.includes(searchQ) && !c.phone.includes(searchQ) && !c.username.includes(searchQ)) return false;
    return true;
  });
  const selected = contacts.filter(c => c.selected);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      const newContacts: Contact[] = Array.from({ length: Math.min(Number(limit), 30) }, (_, i) => ({
        id: contacts.length + i + 1,
        name: `جهة اتصال ${contacts.length + i + 1}`,
        phone: `+9665${String(Math.floor(Math.random() * 99999999)).padStart(8, '0')}`,
        username: Math.random() > 0.4 ? `@gen_${Math.floor(Math.random() * 9999)}` : '',
        bio: Math.random() > 0.5 ? ['مسوق', 'مطور', 'مستشار'][Math.floor(Math.random() * 3)] : '',
        source: generatingMode === 'groups' ? 'من مجموعات' : generatingMode === 'search' ? 'بحث اسم' : 'بحث مستخدم',
        addedAt: new Date().toLocaleDateString('ar'),
        selected: false,
      }));
      setContacts(prev => [...newContacts, ...prev]);
      setGenerating(false);
      setTab('list');
    }, 2500);
  };

  const handleImport = () => {
    const lines = importText.split('\n').map(l => l.trim()).filter(Boolean);
    const newContacts: Contact[] = lines.slice(0, 200).map((line, i) => {
      const parts = line.split(',');
      return {
        id: contacts.length + i + 1,
        name: parts[0]?.trim() || `جهة اتصال ${i + 1}`,
        phone: parts[1]?.trim() || '',
        username: parts[2]?.trim() || '',
        bio: '',
        source: 'استيراد',
        addedAt: new Date().toLocaleDateString('ar'),
        selected: false,
      };
    });
    setContacts(prev => [...newContacts, ...prev]);
    setImportText('');
    setTab('list');
    alert(`✅ تم استيراد ${newContacts.length} جهة اتصال`);
  };

  const exportCSV = () => {
    const list = selected.length ? selected : filtered;
    const csv = ['الاسم,الهاتف,المستخدم,المصدر,تاريخ الإضافة', ...list.map(c => `${c.name},${c.phone},${c.username},${c.source},${c.addedAt}`)].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'contacts.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden">
      <div className="px-6 py-4 border-b border-[#e5e5e5]">
        <h1 className="text-2xl font-semibold text-[#242424]">مولّد جهات الاتصال</h1>
        <p className="text-sm text-[#616161] mt-1">استخراج وإدارة قوائم جهات الاتصال من تيليجرام</p>
      </div>

      <div className="flex border-b border-[#e5e5e5]">
        {([['list', 'القائمة', Users], ['generate', 'توليد جديد', Plus], ['import', 'استيراد', Upload]] as const).map(([id, label, Icon]) => (
          <button key={id} onClick={() => setTab(id)} className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors ${tab === id ? 'border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:text-[#242424]'}`}>
            <Icon size={16} /> {label}
            {id === 'list' && <span className="ml-1 px-1.5 py-0.5 bg-[#f3f3f3] text-[#616161] text-xs rounded-full">{contacts.length}</span>}
          </button>
        ))}
      </div>

      {tab === 'list' && (
        <div className="flex flex-col flex-1 overflow-hidden">
          <div className="px-5 py-3 border-b border-[#e5e5e5] flex items-center gap-3 flex-wrap bg-[#f9f9f9]">
            <div className="flex-1 relative min-w-[200px]">
              <input value={searchQ} onChange={e => setSearchQ(e.target.value)} placeholder="بحث بالاسم، الهاتف، أو المستخدم..." className="w-full pr-4 pl-4 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
            </div>
            <select value={selectedSource} onChange={e => setSelectedSource(e.target.value)} className="px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
              <option>الكل</option>{SOURCES.map(s => <option key={s}>{s}</option>)}
            </select>
            <div className="flex gap-2">
              {selected.length > 0 && (
                <button onClick={deleteSelected} className="flex items-center gap-1.5 px-3 py-2 bg-red-50 border border-red-200 text-red-700 text-sm font-medium rounded-md hover:bg-red-100">
                  <Trash2 size={14} /> حذف ({selected.length})
                </button>
              )}
              <button onClick={exportCSV} className="flex items-center gap-1.5 px-3 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1]">
                <Download size={14} /> تصدير {selected.length > 0 ? `(${selected.length})` : 'الكل'}
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-20">
                <Users size={56} className="text-[#c1c1c1] mb-4" strokeWidth={1} />
                <p className="text-base font-semibold text-[#242424] mb-2">لا توجد جهات اتصال</p>
                <p className="text-sm text-[#616161] mb-4">استخدم "توليد جديد" لجلب جهات الاتصال</p>
                <button onClick={() => setTab('generate')} className="px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe]">توليد جديد</button>
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-[#f9f9f9] border-b border-[#e5e5e5] sticky top-0">
                  <tr>
                    <th className="px-4 py-3 text-right font-medium text-[#616161] w-10">
                      <input type="checkbox" checked={contacts.every(c => c.selected)} onChange={toggleAll} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-[#616161]">الاسم</th>
                    <th className="px-4 py-3 text-right font-medium text-[#616161]">الهاتف</th>
                    <th className="px-4 py-3 text-right font-medium text-[#616161]">المستخدم</th>
                    <th className="px-4 py-3 text-right font-medium text-[#616161]">المصدر</th>
                    <th className="px-4 py-3 text-right font-medium text-[#616161]">تاريخ الإضافة</th>
                    <th className="px-4 py-3 text-right font-medium text-[#616161] w-16"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e5e5]">
                  {filtered.map(c => (
                    <tr key={c.id} className={`hover:bg-[#f9f9f9] transition-colors ${c.selected ? 'bg-blue-50' : ''}`}>
                      <td className="px-4 py-3">
                        <input type="checkbox" checked={c.selected} onChange={() => toggleSelect(c.id)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                      </td>
                      <td className="px-4 py-3 font-medium text-[#242424]">{c.name}</td>
                      <td className="px-4 py-3 text-[#616161] font-mono text-xs" dir="ltr">{c.phone}</td>
                      <td className="px-4 py-3 text-[#0078d4] text-xs" dir="ltr">{c.username || '—'}</td>
                      <td className="px-4 py-3">
                        <span className="inline-block px-2 py-0.5 bg-[#f3f3f3] text-[#616161] text-xs rounded-full">{c.source}</span>
                      </td>
                      <td className="px-4 py-3 text-[#616161] text-xs">{c.addedAt}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          <button onClick={() => navigator.clipboard?.writeText(c.phone)} className="p-1 hover:bg-[#e5e5e5] rounded text-[#616161]" title="نسخ الهاتف"><Copy size={14} /></button>
                          <button onClick={() => setContacts(prev => prev.filter(x => x.id !== c.id))} className="p-1 hover:bg-red-50 rounded text-[#c1c1c1] hover:text-red-500"><X size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          <div className="px-5 py-2 border-t border-[#e5e5e5] bg-[#f9f9f9] flex justify-between items-center text-xs text-[#616161]">
            <span>إجمالي: <strong className="text-[#242424]">{contacts.length}</strong> جهة اتصال</span>
            <span>المُحدَّد: <strong className="text-[#0078d4]">{selected.length}</strong></span>
          </div>
        </div>
      )}

      {tab === 'generate' && (
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-[#242424]">طريقة التوليد</h3>
              <div className="grid grid-cols-3 gap-3">
                {([['groups', Users, 'من مجموعات', 'استخراج أعضاء مجموعة تيليجرام'], ['search', Filter, 'بحث بالاسم', 'البحث عن مستخدمين بالاسم'], ['phone', Phone, 'بالهاتف', 'إدخال أرقام هواتف مباشرة']] as const).map(([id, Icon, label, desc]) => (
                  <button key={id} onClick={() => setGeneratingMode(id)} className={`flex flex-col items-center gap-2 p-4 border-2 rounded-lg text-center transition-all ${generatingMode === id ? 'border-[#0078d4] bg-blue-50' : 'border-[#e5e5e5] hover:border-[#c1c1c1]'}`}>
                    <Icon size={24} className={generatingMode === id ? 'text-[#0078d4]' : 'text-[#616161]'} />
                    <p className={`text-sm font-medium ${generatingMode === id ? 'text-[#0078d4]' : 'text-[#242424]'}`}>{label}</p>
                    <p className="text-xs text-[#616161]">{desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {generatingMode === 'groups' && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[#242424]">رابط المجموعة</label>
                  <input value={groupLink} onChange={e => setGroupLink(e.target.value)} placeholder="https://t.me/group_name" dir="ltr"
                    className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-[#242424]">الحد الأقصى</label>
                    <input value={limit} onChange={e => setLimit(e.target.value)} type="number" min="1" max="1000"
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  </div>
                </div>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" checked={withUsername} onChange={e => setWithUsername(e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" /> لديه مستخدم فقط
                  </label>
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" checked={withBio} onChange={e => setWithBio(e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" /> لديه نبذة فقط
                  </label>
                </div>
              </div>
            )}

            {generatingMode === 'search' && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[#242424]">البحث بالاسم أو المستخدم</label>
                  <input value={searchName} onChange={e => setSearchName(e.target.value)} placeholder="مثال: محمد، أو @user123"
                    className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[#242424]">الحد الأقصى</label>
                  <input value={limit} onChange={e => setLimit(e.target.value)} type="number" min="1" max="200"
                    className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                </div>
              </div>
            )}

            {generatingMode === 'phone' && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[#242424]">الدولة ومقدمة الرقم</label>
                  <select value={country} onChange={e => setCountry(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                    {COUNTRIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[#242424]">الرقم الابتدائي</label>
                  <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="5XXXXXXXX" dir="ltr"
                    className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[#242424]">عدد الأرقام للتوليد</label>
                  <input value={limit} onChange={e => setLimit(e.target.value)} type="number" min="1" max="500"
                    className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                </div>
              </div>
            )}

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
              ⚠️ يعمل التوليد بشكل محاكاة في هذا الإصدار. في الإصدار الكامل سيتصل بحسابات تيليجرام النشطة لجلب البيانات الحقيقية.
            </div>

            <button onClick={handleGenerate} disabled={generating}
              className="w-full py-3 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] flex items-center justify-center gap-2 shadow-sm disabled:opacity-70">
              {generating ? <><RefreshCw size={16} className="animate-spin" /> جاري التوليد...</> : <><Plus size={16} /> بدء التوليد ({limit} جهة اتصال)</>}
            </button>
          </div>
        </div>
      )}

      {tab === 'import' && (
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg text-sm text-[#0078d4]">
              💡 <strong>صيغة الاستيراد:</strong> كل سطر يحتوي على: الاسم, رقم_الهاتف, @المستخدم (اختياري)
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-[#242424]">البيانات (CSV أو نص مفصول)</label>
              <textarea value={importText} onChange={e => setImportText(e.target.value)} rows={10} dir="ltr"
                placeholder="أحمد محمد, +966501234567, @ahmed&#10;سارة خالد, +971501234567&#10;عمر علي, +96551234567, @omar_ali"
                className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm font-mono focus:outline-none focus:border-[#0078d4] resize-none" />
              <p className="text-xs text-[#616161]">{importText.split('\n').filter(Boolean).length} سطر / الحد الأقصى 200</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setImportText('')} className="px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1]">مسح</button>
              <button onClick={handleImport} disabled={!importText.trim()}
                className="flex-1 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] flex items-center justify-center gap-2 disabled:opacity-50">
                <Upload size={16} /> استيراد البيانات
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
