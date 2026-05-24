import React, { useState } from 'react';
import { Search, Filter, Grid, List, Users, Globe, Link, Copy, Plus, ChevronDown, ChevronUp, X, ExternalLink } from 'lucide-react';

interface Group {
  id: number; name: string; username: string; members: number; type: string;
  country: string; category: string; activity: string; description: string;
  verified: boolean; lastActive: string;
}

const MOCK_GROUPS: Group[] = [
  { id: 1, name: 'مجموعة التسويق الرقمي', username: '@digital_mkt_ar', members: 45200, type: 'عامة', country: 'السعودية', category: 'أعمال', activity: 'عالي', description: 'مجتمع متخصص في التسويق الرقمي، الإعلانات، والتجارة الإلكترونية. نقاشات يومية حول آخر الأدوات والاستراتيجيات.', verified: true, lastActive: 'منذ ساعة' },
  { id: 2, name: 'تقنية وبرمجة', username: '@tech_dev_arab', members: 32100, type: 'عامة', country: 'مصر', category: 'تقنية', activity: 'عالي', description: 'مجموعة المطورين العرب — مشاركة الكود، المشاريع، والفرص الوظيفية في مجال البرمجة.', verified: false, lastActive: 'منذ 3 ساعات' },
  { id: 3, name: 'فرص العمل عن بُعد', username: '@remote_jobs_ar', members: 89400, type: 'عامة', country: 'الإمارات', category: 'أعمال', activity: 'عالي جداً', description: 'أكبر مجموعة عربية للعمل عن بُعد. وظائف يومية في مختلف التخصصات.', verified: true, lastActive: 'منذ دقيقتين' },
  { id: 4, name: 'تعلم الإنجليزية', username: '@learn_english_ar', members: 12800, type: 'عامة', country: 'الأردن', category: 'تعليم', activity: 'متوسط', description: 'مجموعة تعليمية لتعلم اللغة الإنجليزية من الصفر حتى الاحتراف.', verified: false, lastActive: 'منذ يوم' },
  { id: 5, name: 'الكريبتو والاستثمار', username: '@crypto_invest_ar', members: 67300, type: 'عامة', country: 'الكويت', category: 'أعمال', activity: 'عالي جداً', description: 'تحليلات العملات الرقمية والأسواق المالية. نقاشات متخصصة وتنبيهات السوق.', verified: true, lastActive: 'الآن' },
  { id: 6, name: 'نكت وترفيه عربي', username: '@arab_fun', members: 155000, type: 'عامة', country: 'السعودية', category: 'ترفيه', activity: 'عالي جداً', description: 'أكبر مجموعة ترفيه عربية. نكت، فيديوهات، ومحتوى طريف يومياً.', verified: false, lastActive: 'منذ 30 دقيقة' },
];

const CATEGORIES = ['الكل', 'تقنية', 'أعمال', 'تعليم', 'ترفيه', 'رياضة', 'دين', 'أخبار', 'أخرى'];

export default function GroupSearch() {
  const [query, setQuery] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [category, setCategory] = useState('الكل');
  const [minMembers, setMinMembers] = useState('');
  const [maxMembers, setMaxMembers] = useState('');
  const [country, setCountry] = useState('الكل');
  const [activity, setActivity] = useState('الكل');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [joinAccount, setJoinAccount] = useState('');

  const accounts = JSON.parse(localStorage.getItem('telegram_accounts') || '[]');

  const filtered = MOCK_GROUPS.filter(g => {
    if (query && !g.name.includes(query) && !g.username.includes(query) && !g.description.includes(query)) return false;
    if (category !== 'الكل' && g.category !== category) return false;
    if (country !== 'الكل' && g.country !== country) return false;
    if (activity !== 'الكل' && g.activity !== activity) return false;
    if (verifiedOnly && !g.verified) return false;
    if (minMembers && g.members < Number(minMembers)) return false;
    if (maxMembers && g.members > Number(maxMembers)) return false;
    return true;
  });

  const handleJoin = (g: Group) => {
    if (!joinAccount) { alert('يرجى اختيار الحساب'); return; }
    alert(`✅ تم الانضمام إلى "${g.name}" بنجاح!\n(محاكاة — لا يوجد اتصال حقيقي)`);
    setSelectedGroup(null);
  };

  const handleAddToList = (g: Group) => {
    const groups = JSON.parse(localStorage.getItem('telegram_groups') || '[]');
    const exists = groups.find((gr: any) => gr.id === g.id);
    if (exists) { alert('المجموعة موجودة بالفعل في القائمة'); return; }
    groups.unshift({ id: g.id, name: g.name, avatar: '', membersCount: g.members, membersMax: 200000, type: g.type, accountId: null, accountName: 'غير محدد', role: 'عضو', joinDate: new Date().toISOString().split('T')[0], description: g.description, creationDate: '2020-01-01', inviteLink: `https://t.me/${g.username.replace('@', '')}` });
    localStorage.setItem('telegram_groups', JSON.stringify(groups));
    alert(`✅ تمت إضافة "${g.name}" إلى قائمة مجموعاتك`);
  };

  const activityBadge = (a: string) => {
    if (a === 'عالي جداً') return 'bg-green-100 text-green-800';
    if (a === 'عالي') return 'bg-blue-100 text-blue-800';
    return 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden">
      <div className="px-6 py-4 border-b border-[#e5e5e5]">
        <h1 className="text-2xl font-semibold text-[#242424]">البحث عن مجموعات</h1>
        <p className="text-sm text-[#616161] mt-1">اكتشف وانضم إلى مجموعات تيليجرام العامة</p>
      </div>

      <div className="px-5 py-4 border-b border-[#e5e5e5] space-y-3">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <input
              type="text" value={query} onChange={e => setQuery(e.target.value)}
              placeholder="ابحث باسم المجموعة أو الكلمة المفتاحية..."
              className="w-full pr-10 pl-4 py-2.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all"
            />
            <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#616161]" />
          </div>
          <button onClick={() => setFiltersOpen(!filtersOpen)}
            className={`flex items-center gap-2 px-4 py-2.5 border rounded-md text-sm font-medium transition-colors ${filtersOpen ? 'bg-blue-50 border-[#0078d4] text-[#0078d4]' : 'bg-white border-[#c1c1c1] text-[#242424] hover:bg-[#f3f2f1]'}`}>
            <Filter size={16} /> فلاتر {filtersOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
          <div className="flex border border-[#c1c1c1] rounded-md overflow-hidden">
            <button onClick={() => setViewMode('grid')} className={`px-3 py-2 transition-colors ${viewMode === 'grid' ? 'bg-[#0078d4] text-white' : 'bg-white text-[#616161] hover:bg-[#f3f2f1]'}`}><Grid size={16} /></button>
            <button onClick={() => setViewMode('list')} className={`px-3 py-2 transition-colors ${viewMode === 'list' ? 'bg-[#0078d4] text-white' : 'bg-white text-[#616161] hover:bg-[#f3f2f1]'}`}><List size={16} /></button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCategory(c)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${category === c ? 'bg-[#0078d4] text-white' : 'bg-[#f3f3f3] text-[#616161] hover:bg-[#e5e5e5]'}`}>
              {c}
            </button>
          ))}
        </div>

        {filtersOpen && (
          <div className="p-4 bg-[#f9f9f9] rounded-lg border border-[#e5e5e5] grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[#616161]">البلد</label>
              <select value={country} onChange={e => setCountry(e.target.value)} className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                <option>الكل</option><option>السعودية</option><option>مصر</option><option>الإمارات</option><option>الكويت</option><option>الأردن</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[#616161]">مستوى النشاط</label>
              <select value={activity} onChange={e => setActivity(e.target.value)} className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                <option>الكل</option><option>عالي جداً</option><option>عالي</option><option>متوسط</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[#616161]">عدد الأعضاء (من)</label>
              <input type="number" value={minMembers} onChange={e => setMinMembers(e.target.value)} placeholder="0" className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[#616161]">عدد الأعضاء (إلى)</label>
              <input type="number" value={maxMembers} onChange={e => setMaxMembers(e.target.value)} placeholder="غير محدود" className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
            </div>
            <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer col-span-2 md:col-span-4">
              <input type="checkbox" checked={verifiedOnly} onChange={e => setVerifiedOnly(e.target.checked)} className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
              المجموعات الموثقة فقط ✓
            </label>
          </div>
        )}
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 overflow-y-auto p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-[#616161]">تم العثور على <span className="font-semibold text-[#242424]">{filtered.length}</span> مجموعة</p>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <Search size={56} className="text-[#c1c1c1] mb-4" strokeWidth={1} />
              <h3 className="text-lg font-semibold text-[#242424] mb-2">لا توجد نتائج مطابقة</h3>
              <p className="text-sm text-[#616161] mb-4">جرب كلمات بحث مختلفة أو غيّر إعدادات الفلاتر</p>
              <button onClick={() => { setQuery(''); setCategory('الكل'); setCountry('الكل'); setActivity('الكل'); setVerifiedOnly(false); setMinMembers(''); setMaxMembers(''); }}
                className="px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe]">
                إعادة تعيين الفلاتر
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map(g => (
                <div key={g.id} onClick={() => setSelectedGroup(g)} className="bg-white border border-[#e5e5e5] rounded-lg p-4 shadow-sm hover:shadow-md hover:border-[#0078d4]/30 transition-all cursor-pointer">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0078d4] to-[#8764b8] flex items-center justify-center flex-shrink-0">
                      <Users size={22} className="text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-sm font-semibold text-[#242424] truncate">{g.name}</h3>
                        {g.verified && <span className="text-xs text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded font-medium">✓ موثقة</span>}
                      </div>
                      <p className="text-xs text-[#616161] mt-0.5" dir="ltr">{g.username}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3 text-xs">
                    <span className="flex items-center gap-1 text-[#616161]"><Users size={12} /> {g.members.toLocaleString()} عضو</span>
                    <span className="flex items-center gap-1 text-[#616161]"><Globe size={12} /> {g.country}</span>
                    <span className={`px-1.5 py-0.5 rounded font-medium ${activityBadge(g.activity)}`}>{g.activity}</span>
                  </div>
                  <p className="text-xs text-[#616161] line-clamp-2 mb-3">{g.description}</p>
                  <div className="flex gap-2 pt-2 border-t border-[#e5e5e5]">
                    <button onClick={e => { e.stopPropagation(); setSelectedGroup(g); }} className="flex-1 py-1.5 bg-[#0078d4] text-white text-xs font-medium rounded-md hover:bg-[#106ebe]">انضمام</button>
                    <button onClick={e => { e.stopPropagation(); handleAddToList(g); }} className="flex-1 py-1.5 bg-white border border-[#c1c1c1] text-[#242424] text-xs font-medium rounded-md hover:bg-[#f3f2f1]">إضافة للقائمة</button>
                    <button onClick={e => { e.stopPropagation(); navigator.clipboard?.writeText(`https://t.me/${g.username.replace('@', '')}`); }} className="p-1.5 bg-white border border-[#c1c1c1] text-[#616161] rounded-md hover:bg-[#f3f2f1]" title="نسخ الرابط"><Copy size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {filtered.map(g => (
                <div key={g.id} onClick={() => setSelectedGroup(g)} className="flex items-center gap-4 bg-white border border-[#e5e5e5] rounded-lg px-4 py-3 shadow-sm hover:shadow-md hover:border-[#0078d4]/30 transition-all cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0078d4] to-[#8764b8] flex items-center justify-center flex-shrink-0">
                    <Users size={18} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-[#242424]">{g.name}</h3>
                      {g.verified && <span className="text-xs text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">✓</span>}
                    </div>
                    <p className="text-xs text-[#616161]" dir="ltr">{g.username}</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-[#616161]">
                    <span>{g.members.toLocaleString()} عضو</span>
                    <span>{g.country}</span>
                    <span className={`px-2 py-0.5 rounded font-medium ${activityBadge(g.activity)}`}>{g.activity}</span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={e => { e.stopPropagation(); handleAddToList(g); }} className="p-1.5 text-[#0078d4] hover:bg-blue-50 rounded-md"><Plus size={16} /></button>
                    <button onClick={e => { e.stopPropagation(); navigator.clipboard?.writeText(`https://t.me/${g.username.replace('@', '')}`); }} className="p-1.5 text-[#616161] hover:bg-[#f3f2f1] rounded-md"><Copy size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {selectedGroup && (
          <div className="w-96 border-r border-[#e5e5e5] flex flex-col bg-white overflow-y-auto flex-shrink-0">
            <div className="px-5 py-4 border-b border-[#e5e5e5] flex justify-between items-center bg-[#f9f9f9]">
              <h2 className="text-sm font-semibold text-[#242424]">تفاصيل المجموعة</h2>
              <button onClick={() => setSelectedGroup(null)} className="p-1.5 hover:bg-[#e5e5e5] rounded-md text-[#616161]"><X size={18} /></button>
            </div>
            <div className="p-5 space-y-5">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#0078d4] to-[#8764b8] flex items-center justify-center mx-auto mb-3">
                  <Users size={36} className="text-white" />
                </div>
                <h3 className="text-base font-bold text-[#242424]">{selectedGroup.name}</h3>
                <p className="text-sm text-[#0078d4] font-mono mt-0.5" dir="ltr">{selectedGroup.username}</p>
                {selectedGroup.verified && <span className="inline-block mt-1 text-xs text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full">✓ مجموعة موثقة</span>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'الأعضاء', value: selectedGroup.members.toLocaleString() },
                  { label: 'البلد', value: selectedGroup.country },
                  { label: 'النوع', value: selectedGroup.type },
                  { label: 'النشاط', value: selectedGroup.activity },
                  { label: 'آخر نشاط', value: selectedGroup.lastActive },
                  { label: 'التصنيف', value: selectedGroup.category },
                ].map(item => (
                  <div key={item.label} className="bg-[#f9f9f9] rounded-lg p-3 border border-[#e5e5e5]">
                    <p className="text-xs text-[#616161]">{item.label}</p>
                    <p className="text-sm font-semibold text-[#242424] mt-0.5">{item.value}</p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="text-sm font-medium text-[#242424] mb-2">الوصف</h4>
                <p className="text-xs text-[#616161] leading-relaxed bg-[#f9f9f9] rounded-lg p-3 border border-[#e5e5e5]">{selectedGroup.description}</p>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-medium text-[#242424]">اختر الحساب للانضمام</h4>
                <select value={joinAccount} onChange={e => setJoinAccount(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                  <option value="">-- اختر حساباً --</option>
                  {accounts.map((a: any) => <option key={a.id} value={a.id}>{a.name} ({a.phone})</option>)}
                  {accounts.length === 0 && <option disabled>لا توجد حسابات مضافة</option>}
                </select>
              </div>

              <div className="space-y-2">
                <button onClick={() => handleJoin(selectedGroup)} className="w-full py-2.5 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors">
                  انضمام للمجموعة
                </button>
                <button onClick={() => handleAddToList(selectedGroup)} className="w-full py-2.5 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] flex items-center justify-center gap-2">
                  <Plus size={16} /> إضافة إلى قائمة المجموعات
                </button>
                <button onClick={() => navigator.clipboard?.writeText(`https://t.me/${selectedGroup.username.replace('@', '')}`)} className="w-full py-2.5 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] flex items-center justify-center gap-2">
                  <Copy size={16} /> نسخ رابط المجموعة
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
