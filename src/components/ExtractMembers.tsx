import React, { useState } from 'react';
import { 
  UsersRound, 
  MessageSquare, 
  Phone, 
  Hash, 
  Download, 
  Play, 
  FileText, 
  UploadCloud,
  Settings2,
  Filter,
  CheckCircle2,
  AlertCircle,
  Loader2,
  FileSpreadsheet,
  FileJson,
  Zap,
  BarChart2,
  Target
} from 'lucide-react';
import SectionHeader from './SectionHeader';

export default function ExtractMembers() {
  const [activeTab, setActiveTab] = useState<'group' | 'discussion' | 'phone' | 'id'>('group');
  const [isExtracting, setIsExtracting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [extractedData, setExtractedData] = useState<any[]>([]);
  const [extractionComplete, setExtractionComplete] = useState(false);

  // Form States
  const [groupLink, setGroupLink] = useState('');
  const [memberLimit, setMemberLimit] = useState(1000);
  const [memberType, setMemberType] = useState('all');
  
  const [discussionLink, setDiscussionLink] = useState('');
  const [discussionScope, setDiscussionScope] = useState('all');
  const [activityLevel, setActivityLevel] = useState('all');

  const [phoneInput, setPhoneInput] = useState('');
  const [idInput, setIdInput] = useState('');

  const handleStartExtraction = () => {
    // Validation
    if (activeTab === 'group' && !groupLink) return alert('يرجى إدخال رابط أو معرف المجموعة');
    if (activeTab === 'discussion' && !discussionLink) return alert('يرجى إدخال رابط القناة أو المجموعة');
    if (activeTab === 'phone' && !phoneInput) return alert('يرجى إدخال الأرقام أو رفع ملف');
    if (activeTab === 'id' && !idInput) return alert('يرجى إدخال المعرفات أو رفع ملف');

    setIsExtracting(true);
    setProgress(0);
    setExtractionComplete(false);
    setExtractedData([]);

    // Simulate extraction process
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 15) + 5;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setIsExtracting(false);
        setExtractionComplete(true);
        
        // Generate some fake results based on the input just to show it works
        // In a real app, this would be the data returned from the backend
        const results = Array.from({ length: Math.floor(Math.random() * 50) + 10 }).map((_, i) => ({
          id: `100${Math.floor(Math.random() * 1000000)}`,
          name: `مستخدم مستخرج ${i + 1}`,
          username: `@user_${Math.floor(Math.random() * 10000)}`,
          phone: Math.random() > 0.5 ? `+9665${Math.floor(Math.random() * 100000000)}` : 'مخفي',
          status: Math.random() > 0.2 ? 'نشط' : 'آخر ظهور قريباً',
          joinDate: new Date(Date.now() - Math.random() * 10000000000).toISOString().split('T')[0]
        }));
        setExtractedData(results);
      }
      setProgress(currentProgress);
    }, 500);
  };

  const handleExport = (format: string) => {
    if (extractedData.length === 0) return alert('لا توجد بيانات لتصديرها');
    alert(`تم تصدير ${extractedData.length} عضو بصيغة ${format.toUpperCase()} بنجاح.\n(محاكاة للواجهة الأمامية)`);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-[#e5e5e5] overflow-hidden">
      {/* Enhanced Section Header */}
      <SectionHeader
        sectionId="extract"
        title="إستخراج الأعضاء"
        description="استخراج قائمة الأعضاء من المجموعات، المناقشات، الأرقام، أو المعرفات بدقة عالية"
        icon={<Download size={24} />}
        badge={{ text: 'Smart Extract', type: 'info' }}
        actions={[
          {
            label: 'تصدير سريع',
            icon: <FileSpreadsheet size={16} />,
            onClick: () => handleExport('csv'),
            variant: 'ghost'
          },
          {
            label: 'بدء الاستخراج',
            icon: <Zap size={16} />,
            onClick: handleStartExtraction,
            variant: 'primary'
          }
        ]}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel: Controls */}
        <div className="w-1/3 min-w-[350px] border-l border-[#e5e5e5] flex flex-col bg-[#f9f9f9] overflow-y-auto">
          {/* Tabs */}
          <div className="flex flex-wrap border-b border-[#e5e5e5] bg-white sticky top-0 z-10">
            <button 
              onClick={() => setActiveTab('group')}
              className={`flex-1 py-3 px-2 text-xs font-medium flex flex-col items-center gap-1 border-b-2 transition-colors ${activeTab === 'group' ? 'border-[#0078d4] text-[#0078d4] bg-blue-50/50' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f3f2f1]'}`}
            >
              <UsersRound size={18} />
              مجموعة عامة
            </button>
            <button 
              onClick={() => setActiveTab('discussion')}
              className={`flex-1 py-3 px-2 text-xs font-medium flex flex-col items-center gap-1 border-b-2 transition-colors ${activeTab === 'discussion' ? 'border-[#0078d4] text-[#0078d4] bg-blue-50/50' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f3f2f1]'}`}
            >
              <MessageSquare size={18} />
              المناقشات
            </button>
            <button 
              onClick={() => setActiveTab('phone')}
              className={`flex-1 py-3 px-2 text-xs font-medium flex flex-col items-center gap-1 border-b-2 transition-colors ${activeTab === 'phone' ? 'border-[#0078d4] text-[#0078d4] bg-blue-50/50' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f3f2f1]'}`}
            >
              <Phone size={18} />
              بالرقم
            </button>
            <button 
              onClick={() => setActiveTab('id')}
              className={`flex-1 py-3 px-2 text-xs font-medium flex flex-col items-center gap-1 border-b-2 transition-colors ${activeTab === 'id' ? 'border-[#0078d4] text-[#0078d4] bg-blue-50/50' : 'border-transparent text-[#616161] hover:text-[#242424] hover:bg-[#f3f2f1]'}`}
            >
              <Hash size={18} />
              بالايدي (ID)
            </button>
          </div>

          <div className="p-5 space-y-6 flex-1">
            {/* Group Tab Content */}
            {activeTab === 'group' && (
              <div className="space-y-5 animate-in fade-in duration-300">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#242424] flex items-center gap-2">
                    <UsersRound size={16} className="text-[#0078d4]" />
                    رابط أو معرف المجموعة
                  </label>
                  <input 
                    type="text" 
                    value={groupLink}
                    onChange={(e) => setGroupLink(e.target.value)}
                    placeholder="https://t.me/example_group أو @example_group" 
                    className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all"
                    dir="ltr"
                  />
                </div>

                <div className="bg-white p-4 rounded-lg border border-[#e5e5e5] space-y-4 shadow-sm">
                  <h3 className="text-sm font-semibold text-[#242424] flex items-center gap-2 border-b border-[#e5e5e5] pb-2">
                    <Settings2 size={16} />
                    خيارات الاستخراج
                  </h3>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-[#616161]">الحد الأقصى للأعضاء</label>
                    <input 
                      type="number" 
                      value={memberLimit}
                      onChange={(e) => setMemberLimit(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] transition-all"
                    />
                    <p className="text-[10px] text-[#616161]">يمكن استخراج حتى 10,000 عضو في المرة الواحدة</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-medium text-[#616161]">نوع الأعضاء</label>
                    <select 
                      value={memberType}
                      onChange={(e) => setMemberType(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] transition-all"
                    >
                      <option value="all">الكل</option>
                      <option value="active">الأعضاء النشطين فقط</option>
                      <option value="admins">المسؤولين فقط</option>
                    </select>
                  </div>

                  <div className="space-y-2 pt-2">
                    <label className="text-xs font-medium text-[#616161] flex items-center gap-1"><Filter size={14}/> تصفية إضافية</label>
                    <div className="space-y-2 mt-2">
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" defaultChecked />
                        تصفية الحسابات المحذوفة والمزيفة
                      </label>
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        استخراج من لديهم أرقام هواتف فقط
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Discussion Tab Content */}
            {activeTab === 'discussion' && (
              <div className="space-y-5 animate-in fade-in duration-300">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#242424] flex items-center gap-2">
                    <MessageSquare size={16} className="text-[#0078d4]" />
                    رابط القناة أو المحادثة
                  </label>
                  <input 
                    type="text" 
                    value={discussionLink}
                    onChange={(e) => setDiscussionLink(e.target.value)}
                    placeholder="رابط القناة ذات المناقشات..." 
                    className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all"
                    dir="ltr"
                  />
                </div>

                <div className="bg-white p-4 rounded-lg border border-[#e5e5e5] space-y-4 shadow-sm">
                  <h3 className="text-sm font-semibold text-[#242424] flex items-center gap-2 border-b border-[#e5e5e5] pb-2">
                    <Settings2 size={16} />
                    معايير الاستخراج
                  </h3>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-[#616161]">نطاق الاستخراج (الزمن)</label>
                    <select 
                      value={discussionScope}
                      onChange={(e) => setDiscussionScope(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] transition-all"
                    >
                      <option value="24h">المشاركين في آخر 24 ساعة</option>
                      <option value="7d">المشاركين في آخر 7 أيام</option>
                      <option value="30d">المشاركين في آخر 30 يوم</option>
                      <option value="all">جميع الأعضاء</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-medium text-[#616161]">مستوى النشاط</label>
                    <select 
                      value={activityLevel}
                      onChange={(e) => setActivityLevel(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] transition-all"
                    >
                      <option value="all">جميع الأعضاء</option>
                      <option value="high">نشطين جداً (أكثر من 50 رسالة)</option>
                      <option value="medium">نشطين (10-50 رسالة)</option>
                      <option value="low">متوسطي النشاط (1-10 رسائل)</option>
                    </select>
                  </div>

                  <div className="space-y-2 pt-2">
                    <label className="text-xs font-medium text-[#616161]">خيارات إضافية</label>
                    <div className="space-y-2 mt-2">
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        استخراج محتوى الرسائل
                      </label>
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" defaultChecked />
                        استخراج التفاعلات (Reactions)
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Phone Tab Content */}
            {activeTab === 'phone' && (
              <div className="space-y-5 animate-in fade-in duration-300">
                <div className="border-2 border-dashed border-[#c1c1c1] rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-white transition-colors cursor-pointer bg-white/50">
                  <UploadCloud size={32} className="text-[#0078d4] mb-3" />
                  <p className="text-sm font-medium text-[#242424] mb-1">استيراد ملف أرقام (TXT/Excel)</p>
                  <p className="text-xs text-[#616161] mb-3">يجب أن تبدأ الأرقام بمفتاح الدولة</p>
                  <button className="px-4 py-1.5 bg-white border border-[#c1c1c1] text-[#242424] text-xs font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
                    اختيار ملف
                  </button>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-[#e5e5e5]"></div>
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="px-2 bg-[#f9f9f9] text-[#616161]">أو إدخال يدوي</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <textarea 
                    rows={5}
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="+966501234567&#10;+201012345678" 
                    className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all font-mono"
                    dir="ltr"
                  ></textarea>
                </div>

                <div className="bg-white p-4 rounded-lg border border-[#e5e5e5] space-y-3 shadow-sm">
                  <h3 className="text-sm font-semibold text-[#242424] border-b border-[#e5e5e5] pb-2">خيارات التحقق</h3>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                      <input type="radio" name="phone_verify" className="text-[#0078d4] focus:ring-[#0078d4]" defaultChecked />
                      التحقق من وجود حساب تيليجرام فقط
                    </label>
                    <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                      <input type="radio" name="phone_verify" className="text-[#0078d4] focus:ring-[#0078d4]" />
                      استخراج المعلومات الأساسية
                    </label>
                    <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                      <input type="radio" name="phone_verify" className="text-[#0078d4] focus:ring-[#0078d4]" />
                      استخراج المعلومات الكاملة (الصورة، البايو)
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* ID Tab Content */}
            {activeTab === 'id' && (
              <div className="space-y-5 animate-in fade-in duration-300">
                <div className="border-2 border-dashed border-[#c1c1c1] rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-white transition-colors cursor-pointer bg-white/50">
                  <UploadCloud size={32} className="text-[#0078d4] mb-3" />
                  <p className="text-sm font-medium text-[#242424] mb-1">استيراد ملف معرفات (IDs/Usernames)</p>
                  <button className="px-4 py-1.5 bg-white border border-[#c1c1c1] text-[#242424] text-xs font-medium rounded-md hover:bg-[#f3f2f1] transition-colors mt-2">
                    اختيار ملف
                  </button>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-[#e5e5e5]"></div>
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="px-2 bg-[#f9f9f9] text-[#616161]">أو إدخال يدوي</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <textarea 
                    rows={5}
                    value={idInput}
                    onChange={(e) => setIdInput(e.target.value)}
                    placeholder="123456789&#10;@example_user" 
                    className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all font-mono"
                    dir="ltr"
                  ></textarea>
                </div>

                <div className="bg-white p-4 rounded-lg border border-[#e5e5e5] space-y-3 shadow-sm">
                  <h3 className="text-sm font-semibold text-[#242424] border-b border-[#e5e5e5] pb-2">مستوى التفاصيل</h3>
                  <select className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] transition-all">
                    <option>أساسي (الاسم والمعرف فقط)</option>
                    <option>متوسط (معلومات الملف الشخصي)</option>
                    <option>كامل (كل المعلومات + الصور + المجموعات المشتركة)</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Action Area */}
          <div className="p-5 bg-white border-t border-[#e5e5e5] sticky bottom-0 z-10">
            {isExtracting ? (
              <div className="space-y-3">
                <div className="flex justify-between text-sm font-medium text-[#242424]">
                  <span className="flex items-center gap-2"><Loader2 size={16} className="animate-spin text-[#0078d4]"/> جاري الاستخراج...</span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full bg-[#e5e5e5] rounded-full h-2 overflow-hidden">
                  <div className="bg-[#0078d4] h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
                </div>
                <button 
                  onClick={() => setIsExtracting(false)}
                  className="w-full py-2 bg-white border border-red-300 text-red-600 text-sm font-medium rounded-md hover:bg-red-50 transition-colors"
                >
                  إيقاف العملية
                </button>
              </div>
            ) : (
              <button 
                onClick={handleStartExtraction}
                className="w-full py-3 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                <Play size={18} />
                بدء الاستخراج
              </button>
            )}
          </div>
        </div>

        {/* Right Panel: Results */}
        <div className="flex-1 flex flex-col bg-white relative">
          {/* Results Toolbar */}
          <div className="px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5] flex justify-between items-center">
            <div className="flex items-center gap-3">
              <h2 className="text-base font-semibold text-[#242424]">نتائج الاستخراج</h2>
              {extractionComplete && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  <CheckCircle2 size={14} />
                  تم استخراج {extractedData.length} عضو
                </span>
              )}
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => handleExport('csv')}
                disabled={extractedData.length === 0}
                className="flex items-center gap-2 px-3 py-1.5 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors disabled:opacity-50"
              >
                <FileText size={16} className="text-green-600" />
                CSV
              </button>
              <button 
                onClick={() => handleExport('xlsx')}
                disabled={extractedData.length === 0}
                className="flex items-center gap-2 px-3 py-1.5 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors disabled:opacity-50"
              >
                <FileSpreadsheet size={16} className="text-green-700" />
                Excel
              </button>
              <button 
                onClick={() => handleExport('json')}
                disabled={extractedData.length === 0}
                className="flex items-center gap-2 px-3 py-1.5 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors disabled:opacity-50"
              >
                <FileJson size={16} className="text-yellow-600" />
                JSON
              </button>
            </div>
          </div>

          {/* Results Table */}
          <div className="flex-1 overflow-auto">
            <table className="w-full text-sm text-right">
              <thead className="bg-white text-[#616161] border-b border-[#e5e5e5] sticky top-0 z-10 shadow-sm">
                <tr>
                  <th className="px-4 py-3 font-medium w-12">
                    <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" disabled={extractedData.length === 0} />
                  </th>
                  <th className="px-4 py-3 font-medium">User ID</th>
                  <th className="px-4 py-3 font-medium">الاسم</th>
                  <th className="px-4 py-3 font-medium">اسم المستخدم</th>
                  <th className="px-4 py-3 font-medium">رقم الهاتف</th>
                  <th className="px-4 py-3 font-medium">الحالة</th>
                  <th className="px-4 py-3 font-medium">تاريخ الانضمام</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5e5]">
                {extractedData.length > 0 ? (
                  extractedData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#f3f2f1] transition-colors">
                      <td className="px-4 py-3">
                        <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                      </td>
                      <td className="px-4 py-3 font-mono text-[#616161]">{row.id}</td>
                      <td className="px-4 py-3 font-medium text-[#242424]">{row.name}</td>
                      <td className="px-4 py-3 text-[#0078d4]" dir="ltr">{row.username}</td>
                      <td className="px-4 py-3 text-[#616161]" dir="ltr">{row.phone}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                          row.status === 'نشط' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[#616161]">{row.joinDate}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-4 py-20 text-center">
                      <div className="flex flex-col items-center justify-center text-[#616161]">
                        {isExtracting ? (
                          <>
                            <Loader2 size={48} className="animate-spin text-[#0078d4] mb-4" />
                            <p className="text-lg font-medium text-[#242424]">جاري استخراج البيانات...</p>
                            <p className="text-sm mt-1">يرجى الانتظار، قد تستغرق العملية بعض الوقت حسب حجم البيانات</p>
                          </>
                        ) : (
                          <>
                            <UsersRound size={48} className="text-[#c1c1c1] mb-4" />
                            <p className="text-lg font-medium text-[#242424]">لا توجد بيانات مستخرجة</p>
                            <p className="text-sm mt-1">قم بإعداد خيارات الاستخراج من القائمة الجانبية واضغط على "بدء الاستخراج"</p>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Pagination Footer */}
          <div className="px-5 py-3 bg-[#f9f9f9] border-t border-[#e5e5e5] flex justify-between items-center text-sm text-[#616161]">
            <span>إجمالي المستخرج: {extractedData.length} عضو</span>
            {extractedData.length > 0 && (
              <div className="flex gap-1">
                <button className="px-3 py-1 border border-[#c1c1c1] rounded bg-white hover:bg-[#f3f2f1] disabled:opacity-50">السابق</button>
                <button className="px-3 py-1 border border-[#c1c1c1] rounded bg-white hover:bg-[#f3f2f1]">التالي</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
