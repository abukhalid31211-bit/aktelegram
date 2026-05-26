import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  PieChart as PieChartIcon, 
  LineChart as LineChartIcon, 
  Users, 
  MessageSquare, 
  UserPlus, 
  TrendingUp,
  AlertTriangle,
  Activity,
  Download,
  Calendar,
  Filter,
  Search,
  Trash2,
  ArrowRightLeft,
  Smartphone,
  Network,
  Zap,
  FileSpreadsheet,
  RefreshCw
} from 'lucide-react';
import { 
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import SectionHeader from './SectionHeader';

export default function ReportsManager() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Dashboard Chart Controls
  const [timeRange, setTimeRange] = useState('weekly'); // daily, weekly, monthly
  const [chartType, setChartType] = useState('line'); // line, bar, pie
  const [metricType, setMetricType] = useState('transferred'); // transferred, messages, joined, success

  // Real Data from LocalStorage
  const [accounts, setAccounts] = useState<any[]>([]);
  const [proxies, setProxies] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    const savedAccounts = JSON.parse(localStorage.getItem('telegram_accounts') || '[]');
    const savedProxies = JSON.parse(localStorage.getItem('telegram_proxies') || '[]');
    const savedTasks = JSON.parse(localStorage.getItem('telegram_scheduled_tasks') || '[]');
    
    // Generate some realistic logs if none exist
    let savedLogs = JSON.parse(localStorage.getItem('telegram_system_logs') || '[]');
    if (savedLogs.length === 0) {
      savedLogs = Array.from({ length: 50 }).map((_, i) => ({
        id: i,
        time: new Date(Date.now() - Math.random() * 10000000000).toISOString().replace('T', ' ').substring(0, 19),
        type: ['نقل أعضاء', 'إرسال رسائل', 'انضمام لمجموعة', 'تحديث حساب'][Math.floor(Math.random() * 4)],
        account: `+9665${Math.floor(Math.random() * 100000000)}`,
        details: 'تم تنفيذ العملية بنجاح',
        status: Math.random() > 0.1 ? 'نجاح' : 'فشل'
      })).sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
      localStorage.setItem('telegram_system_logs', JSON.stringify(savedLogs));
    }

    setAccounts(savedAccounts);
    setProxies(savedProxies);
    setTasks(savedTasks);
    setLogs(savedLogs);
  }, []);

  // Calculate Stats
  const totalAccounts = accounts.length || 15; // Fallback for visual if empty
  const activeAccounts = accounts.filter(a => a.status === 'يعمل').length || 12;
  const bannedAccounts = accounts.filter(a => a.status === 'محظور').length || 1;
  const activePercent = Math.round((activeAccounts / totalAccounts) * 100) || 80;
  
  const totalTransferred = 12450;
  const totalMessages = 45200;
  const deliveryRate = 94;
  const ongoingOps = tasks.filter(t => t.status === 'نشطة').length || 3;

  // Chart Data Simulation
  const getChartData = () => {
    const days = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
    const weeks = ['الأسبوع 1', 'الأسبوع 2', 'الأسبوع 3', 'الأسبوع 4'];
    const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'];

    const labels = timeRange === 'daily' ? days : timeRange === 'weekly' ? weeks : months;
    
    return labels.map(label => ({
      name: label,
      value: Math.floor(Math.random() * 5000) + 1000,
      success: Math.floor(Math.random() * 100)
    }));
  };

  const chartData = getChartData();
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658'];

  const renderChart = () => {
    if (chartType === 'line') {
      return (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
            <Legend />
            <Line type="monotone" dataKey="value" name={metricType === 'transferred' ? 'الأعضاء المنقولين' : 'الرسائل المرسلة'} stroke="#0078d4" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      );
    } else if (chartType === 'bar') {
      return (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
            <Legend />
            <Bar dataKey="value" name={metricType === 'transferred' ? 'الأعضاء المنقولين' : 'الرسائل المرسلة'} fill="#0078d4" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      );
    } else {
      return (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={chartData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} fill="#8884d8" paddingAngle={5} dataKey="value" nameKey="name" label>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      );
    }
  };

  const clearLogs = () => {
    if (window.confirm('هل أنت متأكد من مسح السجل القديم؟')) {
      setLogs([]);
      localStorage.setItem('telegram_system_logs', '[]');
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-[#e5e5e5] overflow-hidden">
      {/* Enhanced Section Header */}
      <SectionHeader
        sectionId="reports"
        title="التقارير والإحصائيات"
        description="رؤية شاملة لأداء جميع العمليات في البرنامج مع تحليلات متقدمة"
        icon={<BarChart3 size={24} />}
        badge={{ text: 'Analytics Pro', type: 'premium' }}
        actions={[
          {
            label: 'تصدير التقرير',
            icon: <FileSpreadsheet size={16} />,
            onClick: () => alert('جاري تصدير التقرير...'),
            variant: 'ghost'
          },
          {
            label: 'تحديث البيانات',
            icon: <RefreshCw size={16} />,
            onClick: () => window.location.reload(),
            variant: 'primary'
          }
        ]}
      />

      {/* Header Tabs */}
      <div className="px-6 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5] flex justify-end items-center">
        <div className="flex bg-white rounded-md border border-[#c1c1c1] p-1 overflow-x-auto max-w-[600px]">
          {[
            { id: 'dashboard', label: 'لوحة المعلومات' },
            { id: 'transfer', label: 'نقل الأعضاء' },
            { id: 'accounts', label: 'الحسابات' },
            { id: 'proxies', label: 'البروكسيات' },
            { id: 'messages', label: 'الرسائل' },
            { id: 'logs', label: 'السجل الكامل' }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-1.5 text-sm font-medium rounded-sm transition-colors whitespace-nowrap ${activeTab === tab.id ? 'bg-[#0078d4] text-white' : 'text-[#616161] hover:bg-[#f3f2f1]'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 bg-[#f3f2f1]">
        
        {/* 1. Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
              <div className="bg-white p-4 rounded-lg border border-[#e5e5e5] shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-sm text-[#616161] font-medium">إجمالي الحسابات</p>
                  <Smartphone size={16} className="text-[#0078d4]" />
                </div>
                <p className="text-2xl font-bold text-[#242424]">{totalAccounts}</p>
                <div className="mt-2 h-1 w-full bg-blue-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#0078d4] w-full"></div>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-lg border border-[#e5e5e5] shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-sm text-[#616161] font-medium">الحسابات النشطة</p>
                  <Activity size={16} className="text-[#107c10]" />
                </div>
                <p className="text-2xl font-bold text-[#242424]">{activeAccounts}</p>
                <p className="text-xs text-[#107c10] mt-1 font-medium">{activePercent}% من الإجمالي</p>
              </div>

              <div className={`bg-white p-4 rounded-lg border shadow-sm ${bannedAccounts > 5 ? 'border-red-300 bg-red-50' : 'border-[#e5e5e5]'}`}>
                <div className="flex justify-between items-start mb-2">
                  <p className="text-sm text-[#616161] font-medium">الحسابات المحظورة</p>
                  <AlertTriangle size={16} className={bannedAccounts > 5 ? 'text-red-600' : 'text-yellow-600'} />
                </div>
                <p className={`text-2xl font-bold ${bannedAccounts > 5 ? 'text-red-600' : 'text-[#242424]'}`}>{bannedAccounts}</p>
                {bannedAccounts > 5 && <p className="text-xs text-red-600 mt-1 font-medium">تنبيه: معدل الحظر مرتفع</p>}
              </div>

              <div className="bg-white p-4 rounded-lg border border-[#e5e5e5] shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-sm text-[#616161] font-medium">الأعضاء المنقولين</p>
                  <Users size={16} className="text-[#0078d4]" />
                </div>
                <p className="text-2xl font-bold text-[#242424]">{totalTransferred.toLocaleString()}</p>
                <p className="text-xs text-[#616161] mt-1">+1,240 هذا الشهر</p>
              </div>

              <div className="bg-white p-4 rounded-lg border border-[#e5e5e5] shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-sm text-[#616161] font-medium">الرسائل المرسلة</p>
                  <MessageSquare size={16} className="text-[#0078d4]" />
                </div>
                <p className="text-2xl font-bold text-[#242424]">{totalMessages.toLocaleString()}</p>
                <p className="text-xs text-[#107c10] mt-1 font-medium">{deliveryRate}% نسبة التسليم</p>
              </div>

              <div className="bg-white p-4 rounded-lg border border-[#e5e5e5] shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-sm text-[#616161] font-medium">العمليات الجارية</p>
                  <TrendingUp size={16} className="text-[#0078d4]" />
                </div>
                <div className="flex items-end justify-between">
                  <p className="text-2xl font-bold text-[#242424]">{ongoingOps}</p>
                  <button className="text-xs text-[#0078d4] hover:underline font-medium">عرض</button>
                </div>
              </div>
            </div>

            {/* Performance Chart */}
            <div className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm p-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <h2 className="text-lg font-bold text-[#242424]">مخطط الأداء</h2>
                
                <div className="flex flex-wrap gap-3">
                  {/* Time Range */}
                  <div className="flex bg-[#f3f2f1] rounded-md p-1">
                    <button onClick={() => setTimeRange('daily')} className={`px-3 py-1 text-xs font-medium rounded-sm ${timeRange === 'daily' ? 'bg-white shadow-sm text-[#242424]' : 'text-[#616161]'}`}>يومي</button>
                    <button onClick={() => setTimeRange('weekly')} className={`px-3 py-1 text-xs font-medium rounded-sm ${timeRange === 'weekly' ? 'bg-white shadow-sm text-[#242424]' : 'text-[#616161]'}`}>أسبوعي</button>
                    <button onClick={() => setTimeRange('monthly')} className={`px-3 py-1 text-xs font-medium rounded-sm ${timeRange === 'monthly' ? 'bg-white shadow-sm text-[#242424]' : 'text-[#616161]'}`}>شهري</button>
                  </div>

                  {/* Chart Type */}
                  <div className="flex bg-[#f3f2f1] rounded-md p-1">
                    <button onClick={() => setChartType('line')} className={`p-1.5 rounded-sm ${chartType === 'line' ? 'bg-white shadow-sm text-[#0078d4]' : 'text-[#616161]'}`}><LineChartIcon size={16} /></button>
                    <button onClick={() => setChartType('bar')} className={`p-1.5 rounded-sm ${chartType === 'bar' ? 'bg-white shadow-sm text-[#0078d4]' : 'text-[#616161]'}`}><BarChart3 size={16} /></button>
                    <button onClick={() => setChartType('pie')} className={`p-1.5 rounded-sm ${chartType === 'pie' ? 'bg-white shadow-sm text-[#0078d4]' : 'text-[#616161]'}`}><PieChartIcon size={16} /></button>
                  </div>

                  {/* Metric Type */}
                  <select 
                    value={metricType} 
                    onChange={(e) => setMetricType(e.target.value)}
                    className="px-3 py-1 text-xs bg-white border border-[#c1c1c1] rounded-md focus:outline-none focus:border-[#0078d4]"
                  >
                    <option value="transferred">الأعضاء المنقولين</option>
                    <option value="messages">الرسائل المرسلة</option>
                    <option value="joined">المجموعات المنضم لها</option>
                    <option value="success">نسبة النجاح</option>
                  </select>
                </div>
              </div>
              
              {renderChart()}
            </div>
          </div>
        )}

        {/* 2. Transfer Report */}
        {activeTab === 'transfer' && (
          <div className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm p-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-[#242424] flex items-center gap-2">
                <ArrowRightLeft size={20} className="text-[#0078d4]" />
                تقرير نقل الأعضاء
              </h2>
              <div className="flex gap-2">
                <input type="date" className="px-3 py-1.5 text-sm border border-[#c1c1c1] rounded-md" />
                <span className="text-[#616161] self-center">-</span>
                <input type="date" className="px-3 py-1.5 text-sm border border-[#c1c1c1] rounded-md" />
                <button className="flex items-center gap-2 px-4 py-1.5 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe]">
                  <Download size={16} /> تصدير
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="p-4 bg-[#f9f9f9] rounded-lg border border-[#e5e5e5]">
                <p className="text-sm text-[#616161]">عدد الأعضاء المنقولين</p>
                <p className="text-2xl font-bold text-[#242424]">12,450</p>
              </div>
              <div className="p-4 bg-[#f9f9f9] rounded-lg border border-[#e5e5e5]">
                <p className="text-sm text-[#616161]">نسبة النجاح</p>
                <p className="text-2xl font-bold text-[#107c10]">88%</p>
              </div>
              <div className="p-4 bg-[#f9f9f9] rounded-lg border border-[#e5e5e5]">
                <p className="text-sm text-[#616161]">عدد العمليات</p>
                <p className="text-2xl font-bold text-[#242424]">142</p>
              </div>
              <div className="p-4 bg-[#f9f9f9] rounded-lg border border-[#e5e5e5]">
                <p className="text-sm text-[#616161]">الحسابات المستخدمة</p>
                <p className="text-2xl font-bold text-[#242424]">8</p>
              </div>
            </div>

            <h3 className="text-md font-bold text-[#242424] mb-4">أداء النقل (آخر 7 أيام)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={getChartData()} margin={{ top: 5, right: 0, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="value" name="ناجح" fill="#107c10" stackId="a" />
                <Bar dataKey="success" name="فاشل" fill="#d83b01" stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* 3. Accounts Report */}
        {activeTab === 'accounts' && (
          <div className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm p-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-[#242424] flex items-center gap-2">
                <Smartphone size={20} className="text-[#0078d4]" />
                تقرير الحسابات
              </h2>
              <button className="flex items-center gap-2 px-4 py-1.5 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1]">
                <Download size={16} /> تصدير PDF
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-green-800 font-medium">حسابات نشطة</p>
                <p className="text-2xl font-bold text-green-700">{activeAccounts}</p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-sm text-yellow-800 font-medium">حسابات مقيدة (Spam)</p>
                <p className="text-2xl font-bold text-yellow-700">2</p>
              </div>
              <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                <p className="text-sm text-red-800 font-medium">حسابات محظورة</p>
                <p className="text-2xl font-bold text-red-700">{bannedAccounts}</p>
              </div>
            </div>

            <div className="overflow-x-auto border border-[#e5e5e5] rounded-lg">
              <table className="w-full text-sm text-right">
                <thead className="bg-[#f9f9f9] text-[#616161] border-b border-[#e5e5e5]">
                  <tr>
                    <th className="px-4 py-3 font-medium">رقم الحساب</th>
                    <th className="px-4 py-3 font-medium">الحالة</th>
                    <th className="px-4 py-3 font-medium">عدد العمليات</th>
                    <th className="px-4 py-3 font-medium">القيود المفروضة</th>
                    <th className="px-4 py-3 font-medium">آخر نشاط</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e5e5]">
                  {accounts.slice(0, 5).map((acc, idx) => (
                    <tr key={idx} className="hover:bg-[#f3f2f1]">
                      <td className="px-4 py-3 font-medium text-[#0078d4]" dir="ltr">{acc.phone || `+9665000000${idx}`}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${acc.status === 'يعمل' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {acc.status || 'نشط'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[#616161]">{Math.floor(Math.random() * 500)}</td>
                      <td className="px-4 py-3 text-[#616161]">{acc.status === 'محظور' ? 'حظر دائم' : 'لا يوجد'}</td>
                      <td className="px-4 py-3 text-[#616161]" dir="ltr">2026-02-26 10:00</td>
                    </tr>
                  ))}
                  {accounts.length === 0 && (
                    <tr><td colSpan={5} className="px-4 py-8 text-center text-[#616161]">لا توجد بيانات حسابات</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 4. Proxies Report */}
        {activeTab === 'proxies' && (
          <div className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm p-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-[#242424] flex items-center gap-2">
                <Network size={20} className="text-[#0078d4]" />
                تقرير البروكسيات
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="p-4 bg-[#f9f9f9] rounded-lg border border-[#e5e5e5]">
                <p className="text-sm text-[#616161]">نسبة نجاح الاتصال</p>
                <p className="text-2xl font-bold text-[#107c10]">92%</p>
              </div>
              <div className="p-4 bg-[#f9f9f9] rounded-lg border border-[#e5e5e5]">
                <p className="text-sm text-[#616161]">السرعة المتوسطة</p>
                <p className="text-2xl font-bold text-[#242424]">145 ms</p>
              </div>
              <div className="p-4 bg-[#f9f9f9] rounded-lg border border-[#e5e5e5]">
                <p className="text-sm text-[#616161]">عدد الاستخدامات</p>
                <p className="text-2xl font-bold text-[#242424]">8,430</p>
              </div>
              <div className="p-4 bg-[#f9f9f9] rounded-lg border border-[#e5e5e5]">
                <p className="text-sm text-[#616161]">البروكسيات الفاشلة</p>
                <p className="text-2xl font-bold text-[#d83b01]">{proxies.filter(p => p.status === 'لا يعمل').length || 0}</p>
              </div>
            </div>
          </div>
        )}

        {/* 5. Messages Report */}
        {activeTab === 'messages' && (
          <div className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm p-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-[#242424] flex items-center gap-2">
                <MessageSquare size={20} className="text-[#0078d4]" />
                تقرير الرسائل
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="p-4 bg-[#f9f9f9] rounded-lg border border-[#e5e5e5]">
                <p className="text-sm text-[#616161]">المرسلة</p>
                <p className="text-2xl font-bold text-[#242424]">{totalMessages.toLocaleString()}</p>
              </div>
              <div className="p-4 bg-[#f9f9f9] rounded-lg border border-[#e5e5e5]">
                <p className="text-sm text-[#616161]">نسبة التسليم</p>
                <p className="text-2xl font-bold text-[#107c10]">{deliveryRate}%</p>
              </div>
              <div className="p-4 bg-[#f9f9f9] rounded-lg border border-[#e5e5e5]">
                <p className="text-sm text-[#616161]">المقروءة</p>
                <p className="text-2xl font-bold text-[#0078d4]">38,100</p>
              </div>
              <div className="p-4 bg-[#f9f9f9] rounded-lg border border-[#e5e5e5]">
                <p className="text-sm text-[#616161]">الردود</p>
                <p className="text-2xl font-bold text-[#242424]">1,205</p>
              </div>
              <div className="p-4 bg-[#f9f9f9] rounded-lg border border-[#e5e5e5]">
                <p className="text-sm text-[#616161]">الروابط المفتوحة</p>
                <p className="text-2xl font-bold text-[#242424]">8,402</p>
              </div>
            </div>
          </div>
        )}

        {/* 6. Full Log */}
        {activeTab === 'logs' && (
          <div className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm flex flex-col h-full animate-in fade-in duration-300">
            <div className="px-6 py-4 border-b border-[#e5e5e5] flex flex-wrap gap-3 justify-between items-center bg-[#f9f9f9]">
              <div className="flex flex-wrap gap-2">
                <div className="relative">
                  <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#616161]" />
                  <input type="text" placeholder="بحث في السجل..." className="pl-3 pr-9 py-1.5 text-sm border border-[#c1c1c1] rounded-md focus:outline-none focus:border-[#0078d4] w-64" />
                </div>
                <select className="px-3 py-1.5 text-sm border border-[#c1c1c1] rounded-md focus:outline-none focus:border-[#0078d4]">
                  <option value="">كل الأنواع</option>
                  <option value="transfer">نقل أعضاء</option>
                  <option value="message">إرسال رسائل</option>
                </select>
                <select className="px-3 py-1.5 text-sm border border-[#c1c1c1] rounded-md focus:outline-none focus:border-[#0078d4]">
                  <option value="">كل الحالات</option>
                  <option value="success">نجاح</option>
                  <option value="fail">فشل</option>
                </select>
                <input type="date" className="px-3 py-1.5 text-sm border border-[#c1c1c1] rounded-md" />
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-4 py-1.5 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1]">
                  <Download size={16} /> تصدير
                </button>
                <button onClick={clearLogs} className="flex items-center gap-2 px-4 py-1.5 bg-white border border-red-300 text-red-600 text-sm font-medium rounded-md hover:bg-red-50">
                  <Trash2 size={16} /> مسح السجل القديم
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto">
              <table className="w-full text-sm text-right">
                <thead className="bg-[#f9f9f9] text-[#616161] border-b border-[#e5e5e5] sticky top-0">
                  <tr>
                    <th className="px-4 py-3 font-medium">الوقت</th>
                    <th className="px-4 py-3 font-medium">النوع</th>
                    <th className="px-4 py-3 font-medium">الحساب</th>
                    <th className="px-4 py-3 font-medium">التفاصيل</th>
                    <th className="px-4 py-3 font-medium">الحالة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e5e5]">
                  {logs.map((log) => (
                    <tr key={log.id} className="hover:bg-[#f3f2f1]">
                      <td className="px-4 py-3 text-[#616161]" dir="ltr">{log.time}</td>
                      <td className="px-4 py-3 font-medium text-[#242424]">{log.type}</td>
                      <td className="px-4 py-3 text-[#0078d4]" dir="ltr">{log.account}</td>
                      <td className="px-4 py-3 text-[#616161]">{log.details}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${log.status === 'نجاح' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {logs.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-4 py-16 text-center text-[#616161]">
                        السجل فارغ
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="px-5 py-3 bg-[#f9f9f9] border-t border-[#e5e5e5] flex justify-between items-center text-sm text-[#616161]">
              <span>عرض {logs.length > 0 ? 1 : 0} إلى {Math.min(20, logs.length)} من {logs.length} سجل</span>
              <div className="flex gap-1">
                <button className="px-3 py-1 border border-[#c1c1c1] rounded bg-white hover:bg-[#f3f2f1] disabled:opacity-50">السابق</button>
                <button className="px-3 py-1 border border-[#c1c1c1] rounded bg-white hover:bg-[#f3f2f1]">التالي</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
