import React, { useState, useEffect } from 'react';
import { 
  CalendarClock, 
  Plus, 
  Play, 
  Square, 
  Edit, 
  Trash2, 
  History, 
  ArrowRightLeft, 
  MessageSquare, 
  UserPlus, 
  UserMinus, 
  Users, 
  RefreshCw,
  X,
  ChevronRight,
  ChevronLeft,
  Save,
  CheckCircle2,
  AlertCircle,
  Clock,
  Zap,
  BarChart2,
  Timer
} from 'lucide-react';
import SectionHeader from './SectionHeader';

export default function ScheduleManager() {
  const [tasks, setTasks] = useState<any[]>(() => {
    const saved = localStorage.getItem('telegram_scheduled_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('telegram_scheduled_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  // Form State
  const [taskName, setTaskName] = useState('');
  const [taskType, setTaskType] = useState('transfer');
  
  // Step 2: Setup State (Simplified for UI)
  const [sourceAccount, setSourceAccount] = useState('');
  const [targetAccount, setTargetAccount] = useState('');
  
  // Step 3: Schedule State
  const [scheduleType, setScheduleType] = useState('once');
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [repeatCount, setRepeatCount] = useState(0);
  const [endDate, setEndDate] = useState('');
  
  // Step 4: Advanced State
  const [alertBefore, setAlertBefore] = useState(false);
  const [alertMins, setAlertMins] = useState(5);
  const [stopOthers, setStopOthers] = useState(false);
  const [retryOnFail, setRetryOnFail] = useState(false);
  const [retryCount, setRetryCount] = useState(3);
  const [notifyComplete, setNotifyComplete] = useState(true);
  const [notifyFail, setNotifyFail] = useState(true);

  const handleOpenModal = () => {
    setCurrentStep(1);
    setTaskName('');
    setTaskType('transfer');
    setSourceAccount('');
    setTargetAccount('');
    setScheduleType('once');
    setStartDate('');
    setStartTime('');
    setRepeatCount(0);
    setEndDate('');
    setIsModalOpen(true);
  };

  const handleSaveTask = () => {
    if (!taskName) {
      setTaskName(`مهمة ${taskType === 'transfer' ? 'نقل' : taskType === 'messages' ? 'إرسال' : 'جديدة'} ${Math.floor(Math.random() * 1000)}`);
    }

    const newTask = {
      id: Date.now(),
      name: taskName || `مهمة مجدولة ${Math.floor(Math.random() * 1000)}`,
      type: taskType,
      status: 'نشطة',
      frequency: scheduleType === 'once' ? 'مرة واحدة' : scheduleType === 'daily' ? 'يومي' : scheduleType === 'weekly' ? 'أسبوعي' : 'شهري',
      nextRun: `${startDate || new Date().toISOString().split('T')[0]} ${startTime || '12:00'}`,
      count: repeatCount === 0 ? 'مستمر' : repeatCount,
      lastRun: '-',
    };

    setTasks([newTask, ...tasks]);
    setIsModalOpen(false);
  };

  const handleDeleteTask = (id: number) => {
    if (window.confirm('هل أنت متأكد من حذف هذه المهمة؟')) {
      setTasks(tasks.filter(t => t.id !== id));
    }
  };

  const toggleTaskStatus = (id: number) => {
    setTasks(tasks.map(t => {
      if (t.id === id) {
        return { ...t, status: t.status === 'نشطة' ? 'متوقفة' : 'نشطة' };
      }
      return t;
    }));
  };

  const getTaskTypeIcon = (type: string) => {
    switch(type) {
      case 'transfer': return <ArrowRightLeft size={16} />;
      case 'messages': return <MessageSquare size={16} />;
      case 'join': return <UserPlus size={16} />;
      case 'leave': return <UserMinus size={16} />;
      case 'extract': return <Users size={16} />;
      case 'update': return <RefreshCw size={16} />;
      default: return <CalendarClock size={16} />;
    }
  };

  const getTaskTypeName = (type: string) => {
    switch(type) {
      case 'transfer': return 'نقل أعضاء';
      case 'messages': return 'إرسال رسائل';
      case 'join': return 'انضمام لمجموعات';
      case 'leave': return 'مغادرة مجموعات';
      case 'extract': return 'جمع أعضاء';
      case 'update': return 'تحديث الحسابات';
      default: return 'مهمة';
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-[#e5e5e5] overflow-hidden">
      {/* Enhanced Section Header */}
      <SectionHeader
        sectionId="schedule"
        title="الجدولة والتشغيل الآلي"
        description="تشغيل المهام تلقائياً حسب الخطط الزمنية المعقدة - أتمتة كاملة للعمليات"
        icon={<CalendarClock size={24} />}
        badge={{ text: 'Auto Pilot', type: 'premium' }}
        actions={[
          {
            label: 'سجل المهام',
            icon: <History size={16} />,
            onClick: () => alert('عرض سجل المهام...'),
            variant: 'ghost'
          },
          {
            label: 'مهمة جديدة',
            icon: <Plus size={16} />,
            onClick: handleOpenModal,
            variant: 'primary'
          }
        ]}
      />

      {/* Toolbar */}
      <div className="px-5 py-3 bg-white border-b border-[#e5e5e5] flex flex-wrap gap-2 items-center">
        <button 
          onClick={handleOpenModal}
          className="flex items-center gap-2 px-4 py-2 bg-[#107c10] text-white text-sm font-medium rounded-md hover:bg-[#0b5a0b] transition-colors shadow-sm"
        >
          <Plus size={16} />
          مهمة جديدة
        </button>
        <div className="w-px h-6 bg-[#e5e5e5] mx-1"></div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#0078d4] text-[#0078d4] text-sm font-medium rounded-md hover:bg-blue-50 transition-colors disabled:opacity-50">
          <Play size={16} />
          تشغيل
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-red-300 text-red-600 text-sm font-medium rounded-md hover:bg-red-50 transition-colors disabled:opacity-50">
          <Square size={16} />
          إيقاف
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-yellow-400 text-yellow-700 text-sm font-medium rounded-md hover:bg-yellow-50 transition-colors disabled:opacity-50">
          <Edit size={16} />
          تعديل
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-red-300 text-red-600 text-sm font-medium rounded-md hover:bg-red-50 transition-colors disabled:opacity-50">
          <Trash2 size={16} />
          حذف
        </button>
        <div className="w-px h-6 bg-[#e5e5e5] mx-1"></div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
          <History size={16} />
          سجل المهام
        </button>
      </div>

      {/* DataGrid */}
      <div className="flex-1 overflow-auto">
        <table className="w-full text-sm text-right">
          <thead className="bg-[#f9f9f9] text-[#616161] border-b border-[#e5e5e5] sticky top-0 z-10">
            <tr>
              <th className="px-4 py-3 font-medium w-12">
                <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" disabled={tasks.length === 0} />
              </th>
              <th className="px-4 py-3 font-medium">اسم المهمة</th>
              <th className="px-4 py-3 font-medium">النوع</th>
              <th className="px-4 py-3 font-medium">الحالة</th>
              <th className="px-4 py-3 font-medium">التكرار</th>
              <th className="px-4 py-3 font-medium">التشغيل التالي</th>
              <th className="px-4 py-3 font-medium">عدد التكرارات</th>
              <th className="px-4 py-3 font-medium">آخر تشغيل</th>
              <th className="px-4 py-3 font-medium">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e5e5e5]">
            {tasks.length > 0 ? tasks.map((task) => (
              <tr key={task.id} className="hover:bg-[#f3f2f1] transition-colors group/row">
                <td className="px-4 py-3">
                  <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                </td>
                <td className="px-4 py-3 font-medium text-[#242424]">{task.name}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center gap-1 text-[#616161]">
                    {getTaskTypeIcon(task.type)}
                    {getTaskTypeName(task.type)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                    task.status === 'نشطة' ? 'bg-green-100 text-green-800' : 
                    task.status === 'متوقفة' ? 'bg-yellow-100 text-yellow-800' : 
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {task.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-[#616161]">{task.frequency}</td>
                <td className="px-4 py-3 text-[#0078d4] font-medium" dir="ltr">{task.nextRun}</td>
                <td className="px-4 py-3 text-[#616161]">{task.count}</td>
                <td className="px-4 py-3 text-[#616161]" dir="ltr">{task.lastRun}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2 opacity-0 group-hover/row:opacity-100 transition-opacity">
                    <button 
                      onClick={() => toggleTaskStatus(task.id)}
                      className={`p-1.5 rounded-md transition-colors ${task.status === 'نشطة' ? 'text-red-600 hover:bg-red-50' : 'text-[#0078d4] hover:bg-blue-50'}`} 
                      title={task.status === 'نشطة' ? 'إيقاف' : 'تشغيل'}
                    >
                      {task.status === 'نشطة' ? <Square size={16} /> : <Play size={16} />}
                    </button>
                    <button className="p-1.5 text-yellow-600 hover:bg-yellow-50 rounded-md transition-colors" title="تعديل">
                      <Edit size={16} />
                    </button>
                    <button 
                      onClick={() => handleDeleteTask(task.id)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors" title="حذف">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={9} className="px-4 py-16 text-center text-[#616161]">
                  <div className="flex flex-col items-center justify-center">
                    <CalendarClock size={48} className="text-[#c1c1c1] mb-4" />
                    <p className="text-lg font-medium text-[#242424]">لا توجد مهام مجدولة</p>
                    <p className="text-sm mt-1">اضغط على "مهمة جديدة" لإنشاء أول مهمة مجدولة</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-5 py-3 bg-[#f9f9f9] border-t border-[#e5e5e5] flex justify-between items-center text-sm text-[#616161]">
        <span>عرض {tasks.length > 0 ? 1 : 0} إلى {tasks.length} من {tasks.length} مهمة</span>
        {tasks.length > 0 && (
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-[#c1c1c1] rounded bg-white hover:bg-[#f3f2f1] disabled:opacity-50">السابق</button>
            <button className="px-3 py-1 border border-[#c1c1c1] rounded bg-white hover:bg-[#f3f2f1]">التالي</button>
          </div>
        )}
      </div>

      {/* Create Task Modal (Wizard) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-[700px] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-[#e5e5e5] flex justify-between items-center bg-[#f9f9f9]">
              <h2 className="text-lg font-semibold text-[#242424]">إنشاء مهمة مجدولة</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-1.5 hover:bg-[#e5e5e5] rounded-md text-[#616161] transition-colors">
                <X size={20} />
              </button>
            </div>
            
            {/* Wizard Progress */}
            <div className="px-6 py-4 border-b border-[#e5e5e5] bg-white flex justify-between">
              {[
                { step: 1, label: 'نوع المهمة' },
                { step: 2, label: 'إعداد المهمة' },
                { step: 3, label: 'الجدولة' },
                { step: 4, label: 'متقدم' },
                { step: 5, label: 'مراجعة' }
              ].map((s) => (
                <div key={s.step} className="flex flex-col items-center gap-1 relative z-10">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors ${
                    currentStep === s.step ? 'bg-[#0078d4] border-[#0078d4] text-white' : 
                    currentStep > s.step ? 'bg-green-500 border-green-500 text-white' : 
                    'bg-white border-[#c1c1c1] text-[#616161]'
                  }`}>
                    {currentStep > s.step ? <CheckCircle2 size={16} /> : s.step}
                  </div>
                  <span className={`text-xs font-medium ${currentStep === s.step ? 'text-[#0078d4]' : 'text-[#616161]'}`}>{s.label}</span>
                </div>
              ))}
              {/* Progress Line */}
              <div className="absolute top-[85px] left-12 right-12 h-0.5 bg-[#e5e5e5] -z-10">
                <div className="h-full bg-[#0078d4] transition-all duration-300" style={{ width: `${((currentStep - 1) / 4) * 100}%` }}></div>
              </div>
            </div>

            <div className="p-6 flex-1 overflow-y-auto min-h-[350px]">
              
              {/* Step 1: Task Type */}
              {currentStep === 1 && (
                <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                  <h3 className="text-base font-bold text-[#242424] mb-4">اختر نوع المهمة</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                      { id: 'transfer', label: 'نقل أعضاء', icon: ArrowRightLeft },
                      { id: 'messages', label: 'إرسال رسائل', icon: MessageSquare },
                      { id: 'join', label: 'انضمام لمجموعات', icon: UserPlus },
                      { id: 'leave', label: 'مغادرة مجموعات', icon: UserMinus },
                      { id: 'extract', label: 'جمع أعضاء', icon: Users },
                      { id: 'update', label: 'تحديث الحسابات', icon: RefreshCw },
                    ].map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setTaskType(type.id)}
                        className={`flex flex-col items-center justify-center gap-3 p-4 rounded-lg border-2 transition-all ${
                          taskType === type.id ? 'border-[#0078d4] bg-blue-50 text-[#0078d4]' : 'border-[#e5e5e5] bg-white text-[#616161] hover:border-[#c1c1c1] hover:bg-[#f9f9f9]'
                        }`}
                      >
                        <type.icon size={32} />
                        <span className="text-sm font-medium">{type.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Task Setup */}
              {currentStep === 2 && (
                <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                  <h3 className="text-base font-bold text-[#242424] mb-4">إعداد المهمة: {getTaskTypeName(taskType)}</h3>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">اسم المهمة (اختياري)</label>
                    <input 
                      type="text" 
                      value={taskName}
                      onChange={(e) => setTaskName(e.target.value)}
                      placeholder={`مهمة ${getTaskTypeName(taskType)}...`}
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]"
                    />
                  </div>

                  {taskType === 'transfer' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#242424]">الحساب المصدر</label>
                        <select className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                          <option>-- اختر --</option>
                          <option>حساب 1 (+966...)</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#242424]">المجموعة المصدر</label>
                        <select className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                          <option>-- اختر --</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#242424]">الحساب الهدف</label>
                        <select className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                          <option>-- اختر --</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#242424]">المجموعة الهدف</label>
                        <select className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                          <option>-- اختر --</option>
                        </select>
                      </div>
                      <div className="col-span-2 pt-2">
                        <button className="text-sm text-[#0078d4] hover:underline font-medium">تطبيق فلاتر مخصصة...</button>
                      </div>
                    </div>
                  )}

                  {taskType !== 'transfer' && (
                    <div className="p-8 text-center text-[#616161] border border-dashed border-[#c1c1c1] rounded-lg bg-[#f9f9f9]">
                      <Settings2 size={48} className="mx-auto mb-4 text-[#c1c1c1]" />
                      <p>إعدادات {getTaskTypeName(taskType)} ستظهر هنا</p>
                      <p className="text-xs mt-2">(محاكاة للواجهة)</p>
                    </div>
                  )}
                </div>
              )}

              {/* Step 3: Schedule */}
              {currentStep === 3 && (
                <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                  <h3 className="text-base font-bold text-[#242424] mb-4">إعداد الجدولة</h3>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">نوع الجدولة</label>
                    <select 
                      value={scheduleType}
                      onChange={(e) => setScheduleType(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]"
                    >
                      <option value="once">مرة واحدة</option>
                      <option value="daily">يومي</option>
                      <option value="weekly">أسبوعي</option>
                      <option value="monthly">شهري</option>
                      <option value="custom">متكرر (مخصص)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">تاريخ البدء</label>
                      <input 
                        type="date" 
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">وقت البدء</label>
                      <input 
                        type="time" 
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]"
                      />
                    </div>
                  </div>

                  {scheduleType === 'weekly' && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">أيام الأسبوع</label>
                      <div className="flex flex-wrap gap-2">
                        {['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'].map(day => (
                          <label key={day} className="flex items-center gap-1 text-sm bg-[#f9f9f9] px-3 py-1.5 border border-[#e5e5e5] rounded-md cursor-pointer hover:bg-[#f3f2f1]">
                            <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                            {day}
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {scheduleType === 'custom' && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">تكرار كل</label>
                      <div className="flex gap-2">
                        <input type="number" defaultValue={1} className="w-20 px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" />
                        <select className="flex-1 px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]">
                          <option>دقيقة</option>
                          <option>ساعة</option>
                          <option>يوم</option>
                        </select>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#e5e5e5]">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">عدد التكرارات (0 = لا نهائي)</label>
                      <input 
                        type="number" 
                        value={repeatCount}
                        onChange={(e) => setRepeatCount(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#242424]">تاريخ الانتهاء (اختياري)</label>
                      <input 
                        type="date" 
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Advanced */}
              {currentStep === 4 && (
                <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                  <h3 className="text-base font-bold text-[#242424] mb-4">الإعدادات المتقدمة</h3>
                  
                  <div className="space-y-4 bg-[#f9f9f9] p-4 rounded-lg border border-[#e5e5e5]">
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer min-w-[150px]">
                        <input 
                          type="checkbox" 
                          checked={alertBefore}
                          onChange={(e) => setAlertBefore(e.target.checked)}
                          className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" 
                        />
                        تنبيه قبل التشغيل بـ
                      </label>
                      <div className="flex items-center gap-2">
                        <input 
                          type="number" 
                          value={alertMins}
                          onChange={(e) => setAlertMins(Number(e.target.value))}
                          disabled={!alertBefore}
                          className="w-16 px-2 py-1 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] disabled:bg-[#f3f2f1]"
                        />
                        <span className="text-sm text-[#616161]">دقائق</span>
                      </div>
                    </div>

                    <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={stopOthers}
                        onChange={(e) => setStopOthers(e.target.checked)}
                        className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" 
                      />
                      إيقاف المهام الأخرى أثناء التشغيل
                    </label>

                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer min-w-[150px]">
                        <input 
                          type="checkbox" 
                          checked={retryOnFail}
                          onChange={(e) => setRetryOnFail(e.target.checked)}
                          className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" 
                        />
                        إعادة المحاولة عند الفشل
                      </label>
                      <div className="flex items-center gap-2">
                        <input 
                          type="number" 
                          value={retryCount}
                          onChange={(e) => setRetryCount(Number(e.target.value))}
                          disabled={!retryOnFail}
                          className="w-16 px-2 py-1 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] disabled:bg-[#f3f2f1]"
                        />
                        <span className="text-sm text-[#616161]">محاولات</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#e5e5e5] space-y-3">
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={notifyComplete}
                          onChange={(e) => setNotifyComplete(e.target.checked)}
                          className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" 
                        />
                        إرسال إشعار عند الانتهاء
                      </label>
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={notifyFail}
                          onChange={(e) => setNotifyFail(e.target.checked)}
                          className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" 
                        />
                        إرسال إشعار عند الفشل
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 5: Review */}
              {currentStep === 5 && (
                <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                  <h3 className="text-base font-bold text-[#242424] mb-4">مراجعة المهمة</h3>
                  
                  <div className="bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg p-5 space-y-4">
                    <div className="flex items-center gap-3 pb-4 border-b border-[#e5e5e5]">
                      <div className="w-12 h-12 rounded-full bg-blue-100 text-[#0078d4] flex items-center justify-center">
                        {getTaskTypeIcon(taskType)}
                      </div>
                      <div>
                        <h4 className="font-bold text-[#242424] text-lg">{taskName || `مهمة ${getTaskTypeName(taskType)}`}</h4>
                        <p className="text-sm text-[#616161]">{getTaskTypeName(taskType)}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-y-4 text-sm">
                      <div>
                        <span className="text-[#616161] block mb-1">نوع الجدولة</span>
                        <span className="font-medium text-[#242424]">{scheduleType === 'once' ? 'مرة واحدة' : scheduleType === 'daily' ? 'يومي' : scheduleType === 'weekly' ? 'أسبوعي' : 'شهري'}</span>
                      </div>
                      <div>
                        <span className="text-[#616161] block mb-1">التشغيل القادم</span>
                        <span className="font-medium text-[#242424]" dir="ltr">{startDate || 'اليوم'} {startTime || 'الآن'}</span>
                      </div>
                      <div>
                        <span className="text-[#616161] block mb-1">التكرار</span>
                        <span className="font-medium text-[#242424]">{repeatCount === 0 ? 'مستمر (لا نهائي)' : `${repeatCount} مرات`}</span>
                      </div>
                      <div>
                        <span className="text-[#616161] block mb-1">إعادة المحاولة</span>
                        <span className="font-medium text-[#242424]">{retryOnFail ? `نعم (${retryCount} محاولات)` : 'لا'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-md flex items-start gap-2 text-blue-800 text-sm">
                    <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                    <p>تأكد من أن البرنامج يعمل وأن الجهاز متصل بالإنترنت في وقت تشغيل المهمة لضمان تنفيذها بنجاح.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Controls */}
            <div className="px-6 py-4 border-t border-[#e5e5e5] bg-[#f9f9f9] flex justify-between items-center">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors"
              >
                إلغاء
              </button>
              
              <div className="flex gap-2">
                {currentStep > 1 && (
                  <button 
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors flex items-center gap-1"
                  >
                    <ChevronRight size={16} />
                    رجوع
                  </button>
                )}
                
                {currentStep < 5 ? (
                  <button 
                    onClick={() => setCurrentStep(currentStep + 1)}
                    className="px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors shadow-sm flex items-center gap-1"
                  >
                    التالي
                    <ChevronLeft size={16} />
                  </button>
                ) : (
                  <button 
                    onClick={handleSaveTask}
                    className="px-6 py-2 bg-[#107c10] text-white text-sm font-medium rounded-md hover:bg-[#0b5a0b] transition-colors shadow-sm flex items-center gap-2"
                  >
                    <Save size={16} />
                    حفظ المهمة
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
