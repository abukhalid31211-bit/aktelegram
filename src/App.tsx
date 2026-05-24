import React, { useState } from 'react';
import {
  Home,
  Users,
  Download,
  ArrowRightLeft,
  UsersRound,
  Search,
  MessageSquare,
  Filter,
  CalendarClock,
  Network,
  BarChart3,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Headset,
  Menu,
  ChevronDown,
  MoreHorizontal,
  UserPlus,
  Activity,
  Flag,
  MessageCircleHeart,
  Globe,
  Palette
} from 'lucide-react';
import AccountsManager from './components/AccountsManager';
import ExtractMembers from './components/ExtractMembers';
import TransferMembers from './components/TransferMembers';
import GroupsManager from './components/GroupsManager';
import MessagesManager from './components/MessagesManager';
import SmartFilters from './components/SmartFilters';
import ScheduleManager from './components/ScheduleManager';
import ProxiesManager from './components/ProxiesManager';
import ReportsManager from './components/ReportsManager';
import Dashboard from './components/Dashboard';
import SettingsManager from './components/SettingsManager';
import SecurityManager from './components/SecurityManager';

const SIDEBAR_ITEMS = [
  { id: 'home', label: 'الواجهة الرئيسية', icon: Home },
  { id: 'accounts', label: 'إدارة الحسابات', icon: Users },
  { id: 'extract', label: 'إستخراج الأعضاء', icon: Download },
  { id: 'transfer', label: 'نقل الأعضاء', icon: ArrowRightLeft },
  { id: 'groups', label: 'إدارة المجموعات', icon: UsersRound },
  { id: 'search', label: 'البحث عن مجموعات', icon: Search },
  { id: 'messages', label: 'الرسائل والإرسال الجماعي', icon: MessageSquare },
  { id: 'filters', label: 'الفلاتر الذكية', icon: Filter },
  { id: 'schedule', label: 'الجدولة والتشغيل الآلي', icon: CalendarClock },
  { id: 'proxies', label: 'إدارة البروكسيات', icon: Network },
  { id: 'reports', label: 'التقارير والإحصائيات', icon: BarChart3 },
  { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard },
  { id: 'security', label: 'الحماية والأمان', icon: ShieldCheck },
  { id: 'settings', label: 'الإعدادات والتخصيص', icon: Settings },
  { id: 'support', label: 'الدعم الفني', icon: Headset },
  { id: 'generate_contacts', label: 'توليد جهات إتصال', icon: UserPlus },
  { id: 'views_interactions', label: 'المشاهدات والتفاعلات', icon: Activity },
  { id: 'report_content', label: 'الإبلاغ عن محتوى', icon: Flag },
  { id: 'replies_trust', label: 'الردود والثقة', icon: MessageCircleHeart },
];

const MOCK_DATA: any[] = [];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex flex-col h-screen w-full bg-[#f3f3f3] text-[#242424] font-sans overflow-x-auto overflow-y-hidden select-none">
      {/* Top Bar for Language and Theme */}
      <div className="h-12 bg-white border-b border-[#e5e5e5] flex items-center justify-end px-4 shadow-sm min-w-[1200px]">
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 text-sm font-medium text-[#616161] hover:text-[#0078d4] transition-colors">
            <Globe size={16} />
            <span>العربية</span>
          </button>
          <div className="w-px h-4 bg-[#e5e5e5]"></div>
          <button className="flex items-center gap-2 text-sm font-medium text-[#616161] hover:text-[#0078d4] transition-colors">
            <Palette size={16} />
            <span>المظهر</span>
          </button>
        </div>
      </div>
      <div className="flex flex-1 overflow-hidden min-w-[1200px]">
        {/* Sidebar */}
        <div 
          className={`bg-[#f3f3f3] border-l border-[#e5e5e5] flex flex-col transition-all duration-300 ease-in-out ${
            isSidebarOpen ? 'w-64' : 'w-12'
          }`}
        >
          <div className="p-2 flex items-center justify-between">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-[#e5e5e5] rounded-md transition-colors text-[#242424]"
            >
              <Menu size={18} />
            </button>
            {isSidebarOpen && (
              <span className="text-sm font-bold text-[#0078d4] px-2 whitespace-nowrap">
                Ak-TeleMatrix System
              </span>
            )}
          </div>
          <div className="flex-1 overflow-y-auto py-2 px-2 space-y-1">
            {SIDEBAR_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200 ${
                  activeTab === item.id 
                    ? 'bg-white border-r-4 border-[#0078d4] shadow-sm font-medium' 
                    : 'hover:bg-[#e5e5e5] text-[#616161] hover:text-[#242424]'
                }`}
                title={!isSidebarOpen ? item.label : ''}
              >
                <item.icon size={18} className={activeTab === item.id ? 'text-[#0078d4]' : ''} />
                {isSidebarOpen && <span className="text-sm whitespace-nowrap">{item.label}</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col bg-white m-2 rounded-lg shadow-sm border border-[#e5e5e5] overflow-hidden">
          {activeTab === 'home' ? (
            <Dashboard />
          ) : activeTab === 'accounts' ? (
            <AccountsManager />
          ) : activeTab === 'extract' ? (
            <ExtractMembers />
          ) : activeTab === 'transfer' ? (
            <TransferMembers />
          ) : activeTab === 'groups' ? (
            <GroupsManager />
          ) : activeTab === 'messages' ? (
            <MessagesManager />
          ) : activeTab === 'filters' ? (
            <SmartFilters />
          ) : activeTab === 'schedule' ? (
            <ScheduleManager />
          ) : activeTab === 'proxies' ? (
            <ProxiesManager />
          ) : activeTab === 'reports' ? (
            <ReportsManager />
          ) : activeTab === 'security' ? (
            <SecurityManager />
          ) : activeTab === 'settings' ? (
            <SettingsManager />
          ) : (
            <>
              {/* Header */}
              <div className="px-6 py-4 border-b border-[#e5e5e5]">
                <h1 className="text-2xl font-semibold text-[#242424]">
                  {SIDEBAR_ITEMS.find(i => i.id === activeTab)?.label}
                </h1>
                <p className="text-sm text-[#616161] mt-1">إدارة وتحكم شامل في النظام بأسلوب حديث</p>
              </div>

              {/* Content Scrollable Area */}
              <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-6xl mx-auto space-y-6">
                  
                  {/* Stats Cards Row */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                      { title: 'إجمالي الحسابات', value: '0', trend: '0%' },
                      { title: 'المجموعات النشطة', value: '0', trend: '0%' },
                      { title: 'الرسائل المرسلة', value: '0', trend: '0%' },
                      { title: 'البروكسيات المتاحة', value: '0', trend: 'مستقر' },
                    ].map((stat, i) => (
                      <div key={i} className="bg-white p-4 rounded-lg border border-[#e5e5e5] shadow-sm hover:shadow-md transition-shadow">
                        <h3 className="text-sm text-[#616161] font-medium">{stat.title}</h3>
                        <div className="mt-2 flex items-baseline gap-2">
                          <span className="text-2xl font-semibold text-[#242424]">{stat.value}</span>
                          <span className={`text-xs font-medium ${stat.trend.includes('+') ? 'text-green-600' : 'text-[#616161]'}`}>
                            {stat.trend}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Controls Panel */}
                  <div className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm overflow-hidden">
                    <div className="px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                      <h2 className="text-base font-semibold text-[#242424]">أدوات التحكم والبحث</h2>
                    </div>
                    <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Modern TextBox */}
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#242424]">كلمة البحث</label>
                        <input 
                          type="text" 
                          placeholder="ابحث هنا..." 
                          className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all"
                        />
                      </div>

                      {/* Modern ComboBox */}
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#242424]">تصنيف المجموعة</label>
                        <div className="relative">
                          <select className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm appearance-none focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all">
                            <option>الكل</option>
                            <option>التسويق</option>
                            <option>المبيعات</option>
                            <option>الدعم الفني</option>
                          </select>
                          <ChevronDown size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#616161] pointer-events-none" />
                        </div>
                      </div>

                      {/* Toggle Switch */}
                      <div className="space-y-2 flex flex-col justify-center">
                        <label className="text-sm font-medium text-[#242424] mb-2">تفعيل الفلتر الذكي</label>
                        <div className="flex items-center gap-3">
                          <div className="relative inline-block w-10 mr-2 align-middle select-none">
                            <input type="checkbox" name="toggle" id="toggle" className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer"/>
                            <label htmlFor="toggle" className="toggle-label block overflow-hidden h-5 rounded-full bg-gray-300 cursor-pointer"></label>
                            <div className="toggle-circle"></div>
                          </div>
                          <span className="text-sm text-[#616161]">مفعل</span>
                        </div>
                      </div>
                    </div>
                    <div className="px-5 py-3 bg-[#f9f9f9] border-t border-[#e5e5e5] flex justify-end gap-3">
                      <button className="px-4 py-1.5 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
                        إلغاء
                      </button>
                      <button className="px-4 py-1.5 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] shadow-sm transition-colors">
                        تطبيق الفرز
                      </button>
                    </div>
                  </div>

                  {/* Modern DataGrid */}
                  <div className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm overflow-hidden">
                    <div className="px-5 py-3 border-b border-[#e5e5e5] flex justify-between items-center">
                      <h2 className="text-base font-semibold text-[#242424]">سجل الأعضاء</h2>
                      <button className="p-1.5 hover:bg-[#f3f2f1] rounded-md transition-colors text-[#616161]">
                        <MoreHorizontal size={18} />
                      </button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm text-right">
                        <thead className="bg-[#f9f9f9] text-[#616161] border-b border-[#e5e5e5]">
                          <tr>
                            <th className="px-5 py-3 font-medium w-12">
                              <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                            </th>
                            <th className="px-5 py-3 font-medium">الاسم</th>
                            <th className="px-5 py-3 font-medium">المجموعة</th>
                            <th className="px-5 py-3 font-medium">الحالة</th>
                            <th className="px-5 py-3 font-medium">تاريخ الإضافة</th>
                            <th className="px-5 py-3 font-medium">إجراءات</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#e5e5e5]">
                          {MOCK_DATA.length > 0 ? MOCK_DATA.map((row) => (
                            <tr key={row.id} className="hover:bg-[#f3f2f1] transition-colors group">
                              <td className="px-5 py-3">
                                <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                              </td>
                              <td className="px-5 py-3 font-medium text-[#242424]">{row.name}</td>
                              <td className="px-5 py-3 text-[#616161]">{row.group}</td>
                              <td className="px-5 py-3">
                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                                  row.status === 'نشط' ? 'bg-green-100 text-green-800' :
                                  row.status === 'غير نشط' ? 'bg-gray-100 text-gray-800' :
                                  'bg-red-100 text-red-800'
                                }`}>
                                  {row.status}
                                </span>
                              </td>
                              <td className="px-5 py-3 text-[#616161]">{row.date}</td>
                              <td className="px-5 py-3">
                                <button className="text-[#0078d4] hover:text-[#106ebe] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                  تعديل
                                </button>
                              </td>
                            </tr>
                          )) : (
                            <tr>
                              <td colSpan={6} className="px-5 py-8 text-center text-[#616161]">
                                لا توجد بيانات للعرض
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                    <div className="px-5 py-3 bg-[#f9f9f9] border-t border-[#e5e5e5] flex justify-between items-center text-sm text-[#616161]">
                      <span>عرض 0 من 0 عنصر</span>
                      <div className="flex gap-1">
                        <button className="px-3 py-1 border border-[#c1c1c1] rounded bg-white hover:bg-[#f3f2f1] disabled:opacity-50">السابق</button>
                        <button className="px-3 py-1 border border-[#c1c1c1] rounded bg-white hover:bg-[#f3f2f1]">التالي</button>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
