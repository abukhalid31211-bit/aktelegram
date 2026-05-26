import React, { useState, useEffect } from 'react';
import { 
  Send, 
  CalendarClock, 
  Save, 
  Eye, 
  Image as ImageIcon, 
  Paperclip, 
  Video, 
  Music, 
  Sticker, 
  BarChart2, 
  Bold, 
  Italic, 
  Underline, 
  List as ListIcon, 
  Smile, 
  Hash, 
  AtSign, 
  X, 
  Plus, 
  Edit, 
  Trash2, 
  Upload, 
  Download,
  MessageSquare,
  FileText,
  Users,
  Settings,
  Zap,
  Sparkles
} from 'lucide-react';
import SectionHeader from './SectionHeader';

export default function MessagesManager() {
  const [activeTab, setActiveTab] = useState<'send' | 'templates'>('send');

  // --- Send Messages State ---
  const [senderAccount, setSenderAccount] = useState('');
  const [recipientSource, setRecipientSource] = useState('saved_list');
  const [recipientsCount, setRecipientsCount] = useState(0);
  
  const [messageContent, setMessageContent] = useState('');
  const [attachments, setAttachments] = useState<any[]>([]);
  
  const [intervalSeconds, setIntervalSeconds] = useState(15);
  const [batchSize, setBatchSize] = useState(10);
  const [switchAccountAfter, setSwitchAccountAfter] = useState('');
  const [avoidDuplicates, setAvoidDuplicates] = useState(true);
  const [stopOnBlock, setStopOnBlock] = useState(true);

  // --- Templates State ---
  const [templates, setTemplates] = useState<any[]>(() => {
    const saved = localStorage.getItem('telegram_msg_templates');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('telegram_msg_templates', JSON.stringify(templates));
  }, [templates]);

  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [templateName, setTemplateName] = useState('');
  const [templateCategory, setTemplateCategory] = useState('عام');
  const [templateContent, setTemplateContent] = useState('');

  // Accounts from localStorage
  const [accounts, setAccounts] = useState<any[]>([]);
  useEffect(() => {
    const savedAccounts = localStorage.getItem('telegram_accounts');
    if (savedAccounts) {
      setAccounts(JSON.parse(savedAccounts));
    }
  }, []);

  const handleAddAttachment = (type: string) => {
    const newAttachment = {
      id: Date.now(),
      type,
      name: `ملف_مرفق_${Math.floor(Math.random() * 1000)}.${type === 'image' ? 'jpg' : type === 'video' ? 'mp4' : type === 'audio' ? 'mp3' : 'pdf'}`
    };
    setAttachments([...attachments, newAttachment]);
  };

  const handleRemoveAttachment = (id: number) => {
    setAttachments(attachments.filter(a => a.id !== id));
  };

  const insertVariable = (variable: string) => {
    setMessageContent(prev => prev + variable);
  };

  const handleSaveTemplate = () => {
    if (!templateName || !templateContent) return alert('يرجى إدخال اسم القالب ومحتوى الرسالة');
    
    const newTemplate = {
      id: Date.now(),
      name: templateName,
      category: templateCategory,
      preview: templateContent.substring(0, 50) + (templateContent.length > 50 ? '...' : ''),
      content: templateContent,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setTemplates([newTemplate, ...templates]);
    setIsTemplateModalOpen(false);
    setTemplateName('');
    setTemplateContent('');
  };

  const handleDeleteTemplate = (id: number) => {
    if (window.confirm('هل أنت متأكد من حذف هذا القالب؟')) {
      setTemplates(templates.filter(t => t.id !== id));
    }
  };

  const handleSendNow = () => {
    if (!senderAccount) return alert('يرجى اختيار الحساب المرسل');
    if (recipientsCount === 0 && recipientSource !== 'contacts') return alert('يرجى تحديد المستلمين');
    if (!messageContent && attachments.length === 0) return alert('يرجى إدخال محتوى الرسالة أو إضافة مرفقات');
    
    alert('تم بدء عملية الإرسال الجماعي بنجاح.\n\n(ملاحظة: هذه واجهة أمامية، الإرسال الفعلي يتطلب ربط مع Telegram API)');
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-[#e5e5e5] overflow-hidden">
      {/* Enhanced Section Header */}
      <SectionHeader
        sectionId="messages"
        title="الرسائل والإرسال الجماعي"
        description="إرسال رسائل بشكل فردي أو جماعي مع دعم المرفقات والتخصيص الذكي"
        icon={<MessageSquare size={24} />}
        badge={{ text: 'AI Powered', type: 'premium' }}
        actions={[
          {
            label: 'قوالب ذكية',
            icon: <Sparkles size={16} />,
            onClick: () => setActiveTab('templates'),
            variant: 'ghost'
          },
          {
            label: 'إرسال سريع',
            icon: <Zap size={16} />,
            onClick: handleSendNow,
            variant: 'primary'
          }
        ]}
      />

      {/* Header Tabs */}
      <div className="px-6 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5] flex justify-end items-center">
        <div className="flex bg-white rounded-md border border-[#c1c1c1] p-1">
          <button 
            onClick={() => setActiveTab('send')}
            className={`px-4 py-1.5 text-sm font-medium rounded-sm transition-colors ${activeTab === 'send' ? 'bg-[#0078d4] text-white' : 'text-[#616161] hover:bg-[#f3f2f1]'}`}
          >
            إرسال رسائل
          </button>
          <button 
            onClick={() => setActiveTab('templates')}
            className={`px-4 py-1.5 text-sm font-medium rounded-sm transition-colors ${activeTab === 'templates' ? 'bg-[#0078d4] text-white' : 'text-[#616161] hover:bg-[#f3f2f1]'}`}
          >
            قوالب الرسائل
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'send' ? (
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column (Recipients & Settings) */}
            <div className="space-y-6">
              {/* Section 1: Recipients */}
              <div className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm overflow-hidden">
                <div className="px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                  <h2 className="text-base font-bold text-[#242424] flex items-center gap-2">
                    <Users size={18} className="text-[#0078d4]" />
                    المستلمون
                  </h2>
                </div>
                <div className="p-5 space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">الحساب المرسل</label>
                    <select 
                      value={senderAccount}
                      onChange={(e) => setSenderAccount(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]"
                    >
                      <option value="">-- اختر حساباً --</option>
                      {accounts.map(acc => (
                        <option key={acc.id} value={acc.id}>{acc.name} ({acc.phone})</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#242424]">خيارات المستلمين</label>
                    <select 
                      value={recipientSource}
                      onChange={(e) => {
                        setRecipientSource(e.target.value);
                        setRecipientsCount(e.target.value === 'contacts' ? 0 : 0); // Reset count, user needs to select
                      }}
                      className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]"
                    >
                      <option value="saved_list">قائمة محفوظة</option>
                      <option value="import">استيراد من ملف</option>
                      <option value="group">من مجموعة</option>
                      <option value="contacts">جهات الاتصال</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-100 rounded-md">
                    <span className="text-sm font-medium text-[#242424]">عدد المستلمين:</span>
                    <span className="text-lg font-bold text-[#0078d4]">{recipientsCount}</span>
                  </div>

                  <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
                    <Eye size={16} />
                    معاينة المستلمين
                  </button>
                </div>
              </div>

              {/* Section 5: Settings */}
              <div className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm overflow-hidden">
                <div className="px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                  <h2 className="text-base font-bold text-[#242424] flex items-center gap-2">
                    <Settings size={18} className="text-[#0078d4]" />
                    الإعدادات
                  </h2>
                </div>
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-[#616161]">الفاصل الزمني (ثواني)</label>
                      <input 
                        type="number" 
                        value={intervalSeconds}
                        onChange={(e) => setIntervalSeconds(Number(e.target.value))}
                        className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-[#616161]">عدد الرسائل في الدفعة</label>
                      <input 
                        type="number" 
                        value={batchSize}
                        onChange={(e) => setBatchSize(Number(e.target.value))}
                        className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" 
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-[#616161]">تبديل الحساب بعد (عملية)</label>
                    <input 
                      type="number" 
                      value={switchAccountAfter}
                      onChange={(e) => setSwitchAccountAfter(e.target.value)}
                      placeholder="بدون تبديل" 
                      className="w-full px-3 py-1.5 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4]" 
                    />
                  </div>

                  <div className="space-y-2 pt-2 border-t border-[#e5e5e5]">
                    <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={avoidDuplicates}
                        onChange={(e) => setAvoidDuplicates(e.target.checked)}
                        className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" 
                      />
                      تجنب الإرسال للمكررين
                    </label>
                    <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={stopOnBlock}
                        onChange={(e) => setStopOnBlock(e.target.checked)}
                        className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" 
                      />
                      إيقاف عند حظر الحساب
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Middle & Right Column (Message Content, Attachments, Customization) */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Section 2: Message Content */}
              <div className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm overflow-hidden flex flex-col">
                <div className="px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5] flex justify-between items-center">
                  <h2 className="text-base font-bold text-[#242424] flex items-center gap-2">
                    <MessageSquare size={18} className="text-[#0078d4]" />
                    محتوى الرسالة
                  </h2>
                  <span className={`text-xs font-medium ${messageContent.length > 4096 ? 'text-red-500' : 'text-[#616161]'}`}>
                    {messageContent.length}/4096
                  </span>
                </div>
                
                {/* Rich Text Toolbar */}
                <div className="px-3 py-2 border-b border-[#e5e5e5] flex flex-wrap gap-1 bg-white">
                  <button className="p-1.5 text-[#616161] hover:bg-[#f3f2f1] rounded transition-colors" title="عريض"><Bold size={16} /></button>
                  <button className="p-1.5 text-[#616161] hover:bg-[#f3f2f1] rounded transition-colors" title="مائل"><Italic size={16} /></button>
                  <button className="p-1.5 text-[#616161] hover:bg-[#f3f2f1] rounded transition-colors" title="تحت خط"><Underline size={16} /></button>
                  <div className="w-px h-6 bg-[#e5e5e5] mx-1"></div>
                  <button className="p-1.5 text-[#616161] hover:bg-[#f3f2f1] rounded transition-colors" title="قائمة"><ListIcon size={16} /></button>
                  <div className="w-px h-6 bg-[#e5e5e5] mx-1"></div>
                  <button className="p-1.5 text-[#616161] hover:bg-[#f3f2f1] rounded transition-colors" title="إيموجي"><Smile size={16} /></button>
                  <button className="p-1.5 text-[#616161] hover:bg-[#f3f2f1] rounded transition-colors" title="وسم"><Hash size={16} /></button>
                  <button className="p-1.5 text-[#616161] hover:bg-[#f3f2f1] rounded transition-colors" title="منشن"><AtSign size={16} /></button>
                </div>

                {/* Editor Area */}
                <div className="flex-1 min-h-[200px] relative">
                  <textarea 
                    value={messageContent}
                    onChange={(e) => setMessageContent(e.target.value)}
                    placeholder="اكتب رسالتك هنا..."
                    className="w-full h-full min-h-[200px] p-4 resize-none focus:outline-none text-sm text-[#242424]"
                  ></textarea>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Section 3: Attachments */}
                <div className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm overflow-hidden">
                  <div className="px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                    <h2 className="text-base font-bold text-[#242424] flex items-center gap-2">
                      <Paperclip size={18} className="text-[#0078d4]" />
                      المرفقات
                    </h2>
                  </div>
                  <div className="p-4 space-y-4">
                    <div className="grid grid-cols-3 gap-2">
                      <button onClick={() => handleAddAttachment('image')} className="flex flex-col items-center justify-center gap-1 p-2 border border-[#c1c1c1] rounded-md hover:bg-[#f3f2f1] transition-colors text-[#616161] hover:text-[#0078d4]">
                        <ImageIcon size={20} />
                        <span className="text-xs">صورة</span>
                      </button>
                      <button onClick={() => handleAddAttachment('file')} className="flex flex-col items-center justify-center gap-1 p-2 border border-[#c1c1c1] rounded-md hover:bg-[#f3f2f1] transition-colors text-[#616161] hover:text-[#0078d4]">
                        <FileText size={20} />
                        <span className="text-xs">ملف</span>
                      </button>
                      <button onClick={() => handleAddAttachment('video')} className="flex flex-col items-center justify-center gap-1 p-2 border border-[#c1c1c1] rounded-md hover:bg-[#f3f2f1] transition-colors text-[#616161] hover:text-[#0078d4]">
                        <Video size={20} />
                        <span className="text-xs">فيديو</span>
                      </button>
                      <button onClick={() => handleAddAttachment('audio')} className="flex flex-col items-center justify-center gap-1 p-2 border border-[#c1c1c1] rounded-md hover:bg-[#f3f2f1] transition-colors text-[#616161] hover:text-[#0078d4]">
                        <Music size={20} />
                        <span className="text-xs">صوت</span>
                      </button>
                      <button onClick={() => handleAddAttachment('sticker')} className="flex flex-col items-center justify-center gap-1 p-2 border border-[#c1c1c1] rounded-md hover:bg-[#f3f2f1] transition-colors text-[#616161] hover:text-[#0078d4]">
                        <Sticker size={20} />
                        <span className="text-xs">ملصق</span>
                      </button>
                      <button onClick={() => handleAddAttachment('poll')} className="flex flex-col items-center justify-center gap-1 p-2 border border-[#c1c1c1] rounded-md hover:bg-[#f3f2f1] transition-colors text-[#616161] hover:text-[#0078d4]">
                        <BarChart2 size={20} />
                        <span className="text-xs">استطلاع</span>
                      </button>
                    </div>

                    {attachments.length > 0 && (
                      <div className="mt-4 space-y-2">
                        <h3 className="text-xs font-medium text-[#616161]">المرفقات المضافة:</h3>
                        <div className="space-y-2 max-h-[120px] overflow-y-auto pr-1">
                          {attachments.map(att => (
                            <div key={att.id} className="flex items-center justify-between p-2 bg-[#f9f9f9] border border-[#e5e5e5] rounded-md">
                              <div className="flex items-center gap-2 overflow-hidden">
                                {att.type === 'image' && <ImageIcon size={14} className="text-[#0078d4] flex-shrink-0" />}
                                {att.type === 'file' && <FileText size={14} className="text-[#0078d4] flex-shrink-0" />}
                                {att.type === 'video' && <Video size={14} className="text-[#0078d4] flex-shrink-0" />}
                                {att.type === 'audio' && <Music size={14} className="text-[#0078d4] flex-shrink-0" />}
                                {att.type === 'sticker' && <Sticker size={14} className="text-[#0078d4] flex-shrink-0" />}
                                {att.type === 'poll' && <BarChart2 size={14} className="text-[#0078d4] flex-shrink-0" />}
                                <span className="text-xs text-[#242424] truncate" dir="ltr">{att.name}</span>
                              </div>
                              <button onClick={() => handleRemoveAttachment(att.id)} className="text-red-500 hover:text-red-700 p-1">
                                <X size={14} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Section 4: Customization */}
                <div className="bg-white border border-[#e5e5e5] rounded-lg shadow-sm overflow-hidden">
                  <div className="px-5 py-3 bg-[#f9f9f9] border-b border-[#e5e5e5]">
                    <h2 className="text-base font-bold text-[#242424] flex items-center gap-2">
                      <Edit size={18} className="text-[#0078d4]" />
                      التخصيص
                    </h2>
                  </div>
                  <div className="p-4 space-y-4">
                    <div>
                      <h3 className="text-xs font-medium text-[#616161] mb-2">استخدام المتغيرات</h3>
                      <div className="flex flex-wrap gap-2">
                        <button onClick={() => insertVariable('{name}')} className="px-2 py-1 bg-blue-50 text-[#0078d4] border border-blue-200 rounded text-xs hover:bg-blue-100 transition-colors">اسم المستلم {'{name}'}</button>
                        <button onClick={() => insertVariable('{username}')} className="px-2 py-1 bg-blue-50 text-[#0078d4] border border-blue-200 rounded text-xs hover:bg-blue-100 transition-colors">يوزرنيم المستلم {'{username}'}</button>
                        <button onClick={() => insertVariable('{date}')} className="px-2 py-1 bg-blue-50 text-[#0078d4] border border-blue-200 rounded text-xs hover:bg-blue-100 transition-colors">التاريخ الحالي {'{date}'}</button>
                        <button onClick={() => insertVariable('{time}')} className="px-2 py-1 bg-blue-50 text-[#0078d4] border border-blue-200 rounded text-xs hover:bg-blue-100 transition-colors">الوقت الحالي {'{time}'}</button>
                      </div>
                    </div>
                    
                    <div className="pt-2 border-t border-[#e5e5e5] space-y-3">
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        رسائل متعددة (إضافة عدة رسائل للتناوب)
                      </label>
                      <label className="flex items-center gap-2 text-sm text-[#242424] cursor-pointer">
                        <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        إرفاق عشوائي من مجلد
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Control Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <button 
                  onClick={handleSendNow}
                  className="flex-1 min-w-[150px] flex items-center justify-center gap-2 px-6 py-3 bg-[#107c10] text-white text-base font-medium rounded-md hover:bg-[#0b5a0b] transition-colors shadow-sm"
                >
                  <Send size={20} />
                  إرسال الآن
                </button>
                <button className="flex-1 min-w-[120px] flex items-center justify-center gap-2 px-4 py-3 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors shadow-sm">
                  <CalendarClock size={18} />
                  جدولة
                </button>
                <button className="flex-1 min-w-[120px] flex items-center justify-center gap-2 px-4 py-3 bg-[#616161] text-white text-sm font-medium rounded-md hover:bg-[#424242] transition-colors shadow-sm">
                  <Save size={18} />
                  حفظ كمسودة
                </button>
                <button className="flex-1 min-w-[120px] flex items-center justify-center gap-2 px-4 py-3 bg-blue-50 border border-blue-200 text-[#0078d4] text-sm font-medium rounded-md hover:bg-blue-100 transition-colors">
                  <Eye size={18} />
                  معاينة
                </button>
              </div>

            </div>
          </div>
        ) : (
          /* Templates Screen */
          <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-300">
            {/* Toolbar */}
            <div className="px-5 py-3 bg-white rounded-lg border border-[#e5e5e5] shadow-sm flex flex-wrap gap-2 items-center">
              <button 
                onClick={() => setIsTemplateModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors"
              >
                <Plus size={16} />
                قالب جديد
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors disabled:opacity-50" disabled>
                <Edit size={16} />
                تعديل
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-red-300 text-red-600 text-sm font-medium rounded-md hover:bg-red-50 transition-colors disabled:opacity-50" disabled>
                <Trash2 size={16} />
                حذف
              </button>
              <div className="w-px h-6 bg-[#c1c1c1] mx-2"></div>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
                <Upload size={16} />
                استيراد
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors">
                <Download size={16} />
                تصدير
              </button>
            </div>

            {/* Templates DataGrid */}
            <div className="bg-white rounded-lg border border-[#e5e5e5] shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-right">
                  <thead className="bg-[#f9f9f9] text-[#616161] border-b border-[#e5e5e5]">
                    <tr>
                      <th className="px-5 py-3 font-medium w-12">
                        <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                      </th>
                      <th className="px-5 py-3 font-medium">اسم القالب</th>
                      <th className="px-5 py-3 font-medium">التصنيف</th>
                      <th className="px-5 py-3 font-medium">معاينة مختصرة</th>
                      <th className="px-5 py-3 font-medium">تاريخ الإنشاء</th>
                      <th className="px-5 py-3 font-medium">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e5e5]">
                    {templates.length > 0 ? templates.map((template) => (
                      <tr key={template.id} className="hover:bg-[#f3f2f1] transition-colors group">
                        <td className="px-5 py-3">
                          <input type="checkbox" className="rounded border-[#c1c1c1] text-[#0078d4] focus:ring-[#0078d4]" />
                        </td>
                        <td className="px-5 py-3 font-medium text-[#242424]">{template.name}</td>
                        <td className="px-5 py-3">
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                            {template.category}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-[#616161] max-w-[300px] truncate">{template.preview}</td>
                        <td className="px-5 py-3 text-[#616161]">{template.createdAt}</td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-1.5 text-[#0078d4] hover:bg-blue-50 rounded-md transition-colors" title="استخدام القالب">
                              <Send size={16} />
                            </button>
                            <button className="p-1.5 text-[#616161] hover:bg-[#e5e5e5] rounded-md transition-colors" title="تعديل">
                              <Edit size={16} />
                            </button>
                            <button 
                              onClick={() => handleDeleteTemplate(template.id)}
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors" title="حذف">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={6} className="px-5 py-12 text-center text-[#616161]">
                          <div className="flex flex-col items-center justify-center">
                            <FileText size={48} className="text-[#c1c1c1] mb-4" />
                            <p className="text-lg font-medium text-[#242424]">لا توجد قوالب محفوظة</p>
                            <p className="text-sm mt-1">قم بإنشاء قالب جديد لتسهيل إرسال الرسائل المتكررة</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Create Template Modal */}
      {isTemplateModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-[600px] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-[#e5e5e5] flex justify-between items-center bg-[#f9f9f9]">
              <h2 className="text-lg font-semibold text-[#242424]">إنشاء قالب جديد</h2>
              <button onClick={() => setIsTemplateModalOpen(false)} className="p-1.5 hover:bg-[#e5e5e5] rounded-md text-[#616161] transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#242424]">اسم القالب</label>
                  <input 
                    type="text" 
                    value={templateName}
                    onChange={(e) => setTemplateName(e.target.value)}
                    placeholder="مثال: رسالة ترحيبية" 
                    className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#242424]">التصنيف</label>
                  <select 
                    value={templateCategory}
                    onChange={(e) => setTemplateCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#c1c1c1] rounded-md text-sm focus:outline-none focus:border-[#0078d4] transition-all"
                  >
                    <option value="عام">عام</option>
                    <option value="تسويق">تسويق</option>
                    <option value="دعم فني">دعم فني</option>
                    <option value="تنبيهات">تنبيهات</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#242424]">محتوى الرسالة</label>
                <div className="border border-[#c1c1c1] rounded-md overflow-hidden">
                  <div className="px-3 py-2 border-b border-[#e5e5e5] flex flex-wrap gap-1 bg-[#f9f9f9]">
                    <button className="p-1.5 text-[#616161] hover:bg-[#e5e5e5] rounded transition-colors" title="عريض"><Bold size={14} /></button>
                    <button className="p-1.5 text-[#616161] hover:bg-[#e5e5e5] rounded transition-colors" title="مائل"><Italic size={14} /></button>
                    <button className="p-1.5 text-[#616161] hover:bg-[#e5e5e5] rounded transition-colors" title="إيموجي"><Smile size={14} /></button>
                  </div>
                  <textarea 
                    rows={6}
                    value={templateContent}
                    onChange={(e) => setTemplateContent(e.target.value)}
                    placeholder="اكتب محتوى القالب هنا..."
                    className="w-full p-3 resize-none focus:outline-none text-sm text-[#242424]"
                  ></textarea>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#e5e5e5] bg-[#f9f9f9] flex justify-end gap-3">
              <button 
                onClick={() => setIsTemplateModalOpen(false)}
                className="px-4 py-2 bg-white border border-[#c1c1c1] text-[#242424] text-sm font-medium rounded-md hover:bg-[#f3f2f1] transition-colors"
              >
                إلغاء
              </button>
              <button 
                onClick={handleSaveTemplate}
                className="px-4 py-2 bg-[#0078d4] text-white text-sm font-medium rounded-md hover:bg-[#106ebe] transition-colors shadow-sm flex items-center gap-2"
              >
                <Save size={16} />
                حفظ القالب
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
