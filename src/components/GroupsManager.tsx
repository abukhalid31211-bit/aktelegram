import React, { useState, useEffect } from 'react';
import { 
  UsersRound, 
  Plus, 
  LogOut, 
  RefreshCw, 
  Upload, 
  Download, 
  Search, 
  Filter,
  Eye,
  Settings,
  X,
  Image as ImageIcon,
  Copy,
  ExternalLink,
  ShieldAlert,
  ShieldCheck,
  UserMinus,
  UploadCloud,
  Link as LinkIcon,
  BarChart2,
  Zap,
  Globe
} from 'lucide-react';
import SectionHeader from './SectionHeader';

export default function GroupsManager() {
  const [groups, setGroups] = useState<any[]>(() => {
    const saved = localStorage.getItem('telegram_groups');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('telegram_groups', JSON.stringify(groups));
  }, [groups]);

  const [accounts, setAccounts] = useState<any[]>([]);
  useEffect(() => {
    const savedAccounts = localStorage.getItem('telegram_accounts');
    if (savedAccounts) {
      setAccounts(JSON.parse(savedAccounts));
    }
  }, []);

  // Modals State
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<any>(null);

  // Join Modal State
  const [joinTab, setJoinTab] = useState<'link' | 'import' | 'search'>('link');
  const [joinLink, setJoinLink] = useState('');
  const [joinAccount, setJoinAccount] = useState('');

  // View Modal State
  const [viewTab, setViewTab] = useState<'info' | 'members' | 'settings'>('info');

  const handleJoinGroup = () => {
    if (!joinAccount) return alert('يرجى اختيار الحساب');
    if (joinTab === 'link' && !joinLink) return alert('يرجى إدخال رابط الدعوة');

    const account = accounts.find(a => a.id.toString() === joinAccount);
    
    const newGroup = {
      id: Date.now(),
      name: `مجموعة جديدة ${Math.floor(Math.random() * 1000)}`,
      avatar: '',
      membersCount: Math.floor(Math.random() * 5000) + 100,
      membersMax: 200000,
      type: Math.random() > 0.5 ? 'عامة' : 'خاصة',
      accountId: account?.id,
      accountName: account?.name,
      role: Math.random() > 0.8 ? 'مشرف' : 'عضو',
      joinDate: new Date().toISOString().split('T')[0],
      description: 'وصف المجموعة يظهر هنا...',
      creationDate: '2022-01-01',
      inviteLink: joinLink || 'https://t.me/joinchat/xxxxx'
    };

    setGroups([newGroup, ...groups]);
    setIsJoinModalOpen(false);
    setJoinLink('');
  };

  const handleLeaveGroup = (id: number) => {
    if (window.confirm('هل أنت متأكد من مغادرة هذه المجموعة؟')) {
      setGroups(groups.filter(g => g.id !== id));
    }
  };

  const handleLeaveSelected = () => {
    if (groups.length === 0) return;
    if (window.confirm('هل أنت متأكد من مغادرة جميع المجموعات؟')) {
      setGroups([]);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-[#e5e5e5] overflow-hidden">
      {/* Enhanced Section Header */}
      <SectionHeader
        sectionId="groups"
        title="إدارة المجموعات"
        description="التحكم الكامل في جميع المجموعات المرتبطة بالحسابات - انضمام، مغادرة، تحليل"
        icon={<UsersRound size={24} />}
        badge={{ text: 'Smart Groups', type: 'info' }}
        actions={[
          {
            label: 'تحليل المجموعات',
            icon: <BarChart2 size={16} />,
            onClick: () => alert('جاري تحليل المجموعات...'),
            variant: 'ghost'
          },
          {
            label: 'انضمام سريع',
            icon: <Zap size={16} />,
            onClick: () => setIsJoinModalOpen(true),
            variant: 'primary'
          }
        ]}
      />

      {/* Toolbar */}
      <div className="px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5] flex flex-wrap gap-2 items-center">
        <button 
          onClick={() => setIsJoinModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#107c10] text-white text-sm font-medium rounded-md hover:bg-[#0b5a0b] transition-colors"
        >
          <Plus size={16} />
          انضمام لمجموعة
        </button>
        <button 
          onClick={handleLeaveSelected}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-red-300 text-red-600 text-sm font-medium rounded-md hover:bg-red-50 transition-colors"
        >
          <LogOut size={16} />
          مغادرة
        </button>
        <div className="w-px h-6 bg-[#c1c1c1] mx-2"></div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#0078d4] text-[#0078d4] text-sm font-medium rounded-md hover:bg-blue-50 transition-colors">
          <RefreshCw size={16} />
          تحديث
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
          <Upload size={16} />
          استيراد روابط
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
          <Download size={16} />
          تصدير
        </button>
      </div>

      {/* Search & Filter */}
      <div className="px-5 py-4 border-b border-[#e5e5e5] grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div className="space-y-2">
          <label className="text-sm font-medium text-[#242424]">البحث في المجموعات</label>
          <div className="relative">
            <input 
              type="text" 
              placeholder="ابحث..." 
              className="w-full pl-3 pr-10 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all"
            />
            <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#616161] pointer-events-none" />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-[#242424]">الحساب</label>
          <select className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] transition-all">
            <option>الكل</option>
            {accounts.map(acc => (
              <option key={acc.id} value={acc.id}>{acc.name}</option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-[#242424]">النوع</label>
          <select className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] transition-all">
            <option>الكل</option>
            <option>عامة</option>
            <option>خاصة</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-[#242424]">الصلاحيات</label>
          <select className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] transition-all">
            <option>الكل</option>
            <option>مشرف</option>
            <option>عضو</option>
          </select>
        </div>
      </div>

      {/* DataGrid */}
      <div className="flex-1 overflow-auto">
        <table className="w-full text-sm text-right">
          <thead className="bg-[#f9f9f9] text-[#616161] border-b border-[#e5e5e5] sticky top-0 z-10">
            <tr>
              <th className="px-4 py-3 font-medium w-12">
                <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" disabled={groups.length === 0} />
              </th>
              <th className="px-4 py-3 font-medium">المجموعة</th>
              <th className="px-4 py-3 font-medium">الأعضاء</th>
              <th className="px-4 py-3 font-medium">النوع</th>
              <th className="px-4 py-3 font-medium">الحساب</th>
              <th className="px-4 py-3 font-medium">الصلاحيات</th>
              <th className="px-4 py-3 font-medium">تاريخ الانضمام</th>
              <th className="px-4 py-3 font-medium">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e5e5e5]">
            {groups.length > 0 ? groups.map((group) => (
              <tr key={group.id} className="hover:bg-[#f3f2f1] transition-colors group/row">
                <td className="px-4 py-3">
                  <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#e5e5e5] flex items-center justify-center overflow-hidden flex-shrink-0">
                      {group.avatar ? <img src={group.avatar} alt={group.name} className="w-full h-full object-cover" /> : <UsersRound size={20} className="text-[#616161]" />}
                    </div>
                    <div className="font-medium text-[#242424]">{group.name}</div>
                  </div>
                </td>
                <td className="px-4 py-3 text-[#616161]">{group.membersCount.toLocaleString()} / {group.membersMax.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                    group.type === 'عامة' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {group.type}
                  </span>
                </td>
                <td className="px-4 py-3 text-[#616161]">{group.accountName}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                    group.role === 'مشرف' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {group.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-[#616161]">{group.joinDate}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2 opacity-0 group-hover/row:opacity-100 transition-opacity">
                    <button 
                      onClick={() => { setSelectedGroup(group); setIsViewModalOpen(true); }}
                      className="p-1.5 text-[#0078d4] hover:bg-blue-50 rounded-md transition-colors" title="عرض">
                      <Eye size={16} />
                    </button>
                    <button 
                      onClick={() => { setSelectedGroup(group); setIsViewModalOpen(true); setViewTab('settings'); }}
                      className="p-1.5 text-[#616161] hover:bg-[#e5e5e5] rounded-md transition-colors" title="إعدادات">
                      <Settings size={16} />
                    </button>
                    <button 
                      onClick={() => handleLeaveGroup(group.id)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors" title="مغادرة">
                      <LogOut size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={8} className="px-4 py-12 text-center text-[#616161]">
                  <div className="flex flex-col items-center justify-center">
                    <UsersRound size={48} className="text-[#c1c1c1] mb-4" />
                    <p className="text-lg font-medium text-[#242424]">لا توجد مجموعات</p>
                    <p className="text-sm mt-1">قم بالانضمام إلى مجموعات جديدة أو استيرادها</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-5 py-3 bg-[#f9f9f9] border-t border-[#e5e5e5] flex justify-between items-center text-sm text-[#616161]">
        <span>عرض {groups.length > 0 ? 1 : 0} إلى {groups.length} من {groups.length} مجموعة</span>
        {groups.length > 0 && (
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-[#c1c1c1] rounded bg-white hover:bg-[#f3f2f1] disabled:opacity-50">السابق</button>
            <button className="px-3 py-1 border border-[#c1c1c1] rounded bg-white hover:bg-[#f3f2f1]">التالي</button>
          </div>
        )}
      </div>

      {/* Join Modal */}
      {isJoinModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-[600px] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-[#e5e5e5] flex justify-between items-center bg-[#f9f9f9]">
              <h2 className="text-lg font-semibold text-[#242424]">الانضمام للمجموعات</h2>
              <button onClick={() => setIsJoinModalOpen(false)} className="p-1.5 hover:bg-[#e5e5e5] rounded-md text-[#616161] transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex border-b border-[#e5e5e5]">
              <button 
                onClick={() => setJoinTab('link')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${joinTab === 'link' ? 'border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f9f9f9]'}`}
              >
                <LinkIcon size={16} />
                رابط الدعوة
              </button>
              <button 
                onClick={() => setJoinTab('import')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${joinTab === 'import' ? 'border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f9f9f9]'}`}
              >
                <Upload size={16} />
                استيراد روابط
              </button>
              <button 
                onClick={() => setJoinTab('search')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${joinTab === 'search' ? 'border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f9f9f9]'}`}
              >
                <Search size={16} />
                البحث
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto">
              {joinTab === 'link' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">رابط الدعوة</label>
                    <input 
                      type="text" 
                      value={joinLink}
                      onChange={(e) => setJoinLink(e.target.value)}
                      placeholder="https://t.me/joinchat/..." 
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all"
                      dir="ltr"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">اختر الحساب</label>
                    <select 
                      value={joinAccount}
                      onChange={(e) => setJoinAccount(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] transition-all"
                    >
                      <option value="">-- اختر حساباً --</option>
                      {accounts.map(acc => (
                        <option key={acc.id} value={acc.id}>{acc.name} ({acc.phone})</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {joinTab === 'import' && (
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-[#c1c1c1] rounded-lg p-8 flex flex-col items-center justify-center text-center hover:bg-[#f9f9f9] transition-colors cursor-pointer">
                    <UploadCloud size={48} className="text-[#0078d4] mb-4" />
                    <p className="text-sm font-medium text-[#242424] mb-1">اسحب وأفلت ملف الروابط هنا</p>
                    <p className="text-xs text-[#616161] mb-4">يدعم ملفات TXT و CSV</p>
                    <button className="px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
                      اختيار ملف
                    </button>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">اختر الحساب</label>
                    <select 
                      value={joinAccount}
                      onChange={(e) => setJoinAccount(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] transition-all"
                    >
                      <option value="">-- اختر حساباً --</option>
                      {accounts.map(acc => (
                        <option key={acc.id} value={acc.id}>{acc.name} ({acc.phone})</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {joinTab === 'search' && (
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="كلمة البحث..." 
                      className="flex-1 px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all"
                    />
                    <button className="px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors">
                      بحث
                    </button>
                  </div>
                  <div className="p-8 text-center text-[#616161] border border-[#e5e5e5] rounded-md bg-[#f9f9f9]">
                    أدخل كلمة للبحث عن المجموعات العامة
                  </div>
                </div>
              )}

              {/* Join Settings */}
              <div className="mt-6 pt-4 border-t border-[#e5e5e5] space-y-4">
                <h3 className="text-sm font-semibold text-[#242424]">إعدادات الانضمام</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-[#616161]">الفاصل الزمني (ثواني)</label>
                    <input type="number" defaultValue={15} className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-[#616161]">الحد الأقصى للمجموعات</label>
                    <input type="number" defaultValue={50} className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    تجنب المجموعات المشبوهة
                  </label>
                  <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                    تخطي المجموعات الممتلئة
                  </label>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#e5e5e5] bg-[#f9f9f9] flex justify-end gap-3">
              <button 
                onClick={() => setIsJoinModalOpen(false)}
                className="px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors"
              >
                إلغاء
              </button>
              <button 
                onClick={handleJoinGroup}
                className="px-4 py-2 bg-[#107c10] text-white text-sm font-medium rounded-md hover:bg-[#0b5a0b] transition-colors shadow-sm"
              >
                {joinTab === 'import' ? 'الانضمام للكل' : 'الانضمام'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Group Modal */}
      {isViewModalOpen && selectedGroup && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-[700px] max-h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-[#e5e5e5] flex justify-between items-center bg-[#f9f9f9]">
              <h2 className="text-lg font-semibold text-[#242424]">تفاصيل المجموعة</h2>
              <button onClick={() => setIsViewModalOpen(false)} className="p-1.5 hover:bg-[#e5e5e5] rounded-md text-[#616161] transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex border-b border-[#e5e5e5]">
              <button 
                onClick={() => setViewTab('info')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${viewTab === 'info' ? 'border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f9f9f9]'}`}
              >
                المعلومات الأساسية
              </button>
              <button 
                onClick={() => setViewTab('members')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${viewTab === 'members' ? 'border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f9f9f9]'}`}
              >
                الأعضاء
              </button>
              <button 
                onClick={() => setViewTab('settings')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${viewTab === 'settings' ? 'border-[#0078d4] text-[#0078d4]' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f9f9f9]'}`}
              >
                الإعدادات
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto">
              {viewTab === 'info' && (
                <div className="space-y-6">
                  <div className="flex items-start gap-6">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-[100px] h-[100px] rounded-full bg-[#e5e5e5] flex items-center justify-center overflow-hidden flex-shrink-0 border-4 border-white shadow-sm">
                        {selectedGroup.avatar ? <img src={selectedGroup.avatar} alt={selectedGroup.name} className="w-full h-full object-cover" /> : <UsersRound size={48} className="text-[#c1c1c1]" />}
                      </div>
                      <button className="text-xs font-medium text-[#0078d4] hover:underline">تغيير الصورة</button>
                    </div>
                    <div className="flex-1 space-y-4">
                      <div className="space-y-1">
                        <label className="text-xs text-[#616161]">الاسم</label>
                        <input type="text" defaultValue={selectedGroup.name} className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm font-medium text-[#242424] focus:outline-none focus:border-[#0078d4]" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs text-[#616161]">الوصف</label>
                        <textarea rows={3} defaultValue={selectedGroup.description} className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm text-[#242424] focus:outline-none focus:border-[#0078d4]"></textarea>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-[#f9f9f9] rounded-md border border-[#e5e5e5]">
                      <p className="text-xs text-[#616161] mb-1">عدد الأعضاء</p>
                      <p className="text-sm font-medium text-[#242424]">{selectedGroup.membersCount.toLocaleString()} <span className="text-xs text-[#616161] font-normal">({Math.round((selectedGroup.membersCount/selectedGroup.membersMax)*100)}% اكتمال)</span></p>
                    </div>
                    <div className="p-3 bg-[#f9f9f9] rounded-md border border-[#e5e5e5]">
                      <p className="text-xs text-[#616161] mb-1">عدد المشرفين</p>
                      <p className="text-sm font-medium text-[#242424]">5</p>
                    </div>
                    <div className="p-3 bg-[#f9f9f9] rounded-md border border-[#e5e5e5]">
                      <p className="text-xs text-[#616161] mb-1">تاريخ الإنشاء / الانضمام</p>
                      <p className="text-sm font-medium text-[#242424]">{selectedGroup.creationDate} / {selectedGroup.joinDate}</p>
                    </div>
                    <div className="p-3 bg-[#f9f9f9] rounded-md border border-[#e5e5e5]">
                      <p className="text-xs text-[#616161] mb-1">نوع المجموعة</p>
                      <p className="text-sm font-medium text-[#242424]">{selectedGroup.type}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">رابط الدعوة</label>
                    <div className="flex gap-2">
                      <input type="text" readOnly value={selectedGroup.inviteLink} className="flex-1 px-3 py-2 bg-[#f9f9f9] border border-[#c1c1c1] rounded-md text-sm text-[#616161]" dir="ltr" />
                      <button className="px-3 py-2 bg-white border border-[#c1c1c1] text-[#242424] rounded-md hover:bg-[#f3f2f1] transition-colors" title="نسخ">
                        <Copy size={16} />
                      </button>
                      <button className="px-3 py-2 bg-[#0078d4] text-white rounded-md hover:bg-[#106ebe] transition-colors flex items-center gap-2">
                        <ExternalLink size={16} />
                        فتح في تيليجرام
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {viewTab === 'members' && (
                <div className="space-y-4 h-full flex flex-col">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input type="text" placeholder="البحث في الأعضاء..." className="w-full pl-3 pr-10 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                      <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#616161]" />
                    </div>
                    <select className="px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                      <option>الكل</option>
                      <option>المشرفين</option>
                      <option>الأعضاء</option>
                    </select>
                  </div>
                  
                  <div className="flex-1 border border-[#e5e5e5] rounded-md overflow-hidden flex flex-col">
                    <div className="overflow-y-auto flex-1 p-8 text-center text-[#616161] bg-[#f9f9f9]">
                      <p>لا توجد بيانات للعرض حالياً</p>
                      <p className="text-xs mt-1">يجب جلب قائمة الأعضاء أولاً</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <button className="px-3 py-1.5 bg-white border border-red-300 text-red-600 text-xs font-medium rounded-md hover:bg-red-50 flex items-center gap-1 disabled:opacity-50" disabled>
                      <ShieldAlert size={14} /> حظر عضو
                    </button>
                    <button className="px-3 py-1.5 bg-white border border-blue-300 text-blue-600 text-xs font-medium rounded-md hover:bg-blue-50 flex items-center gap-1 disabled:opacity-50" disabled>
                      <ShieldCheck size={14} /> ترقية لمشرف
                    </button>
                    <button className="px-3 py-1.5 bg-white border border-[#c1c1c1] text-[#242424] text-xs font-medium rounded-md hover:bg-[#f3f2f1] flex items-center gap-1 disabled:opacity-50" disabled>
                      <UserMinus size={14} /> إزالة
                    </button>
                  </div>
                </div>
              )}

              {viewTab === 'settings' && (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-[#0078d4] border-b border-[#e5e5e5] pb-1">إعدادات الدردشة</h3>
                    <select className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                      <option>مسموح للجميع بإرسال رسائل</option>
                      <option>المشرفين فقط</option>
                      <option>وضع بطيء (Slow Mode)</option>
                    </select>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-[#0078d4] border-b border-[#e5e5e5] pb-1">إعدادات الوسائط للأعضاء</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        إرسال الصور
                      </label>
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        إرسال الفيديو
                      </label>
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        إرسال الملفات
                      </label>
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        إرسال الروابط
                      </label>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-[#0078d4] border-b border-[#e5e5e5] pb-1">إعدادات الأعضاء</h3>
                    <div className="grid grid-cols-1 gap-3">
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        السماح للأعضاء بإضافة مستخدمين
                      </label>
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        السماح للأعضاء بتثبيت الرسائل
                      </label>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#e5e5e5]">
                    <button className="w-full py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors shadow-sm">
                      حفظ جميع التغييرات
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
