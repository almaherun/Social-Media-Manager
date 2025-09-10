import React, { useState } from 'react';
import { ApiKey, SupportedApiKeyType, SocialAccount, PlatformConnectionDetails, SocialAccountName, Page } from '../types';
import { API_PROVIDERS } from '../constants';
import { 
    KeyIcon,
    CloseIcon, TrashIcon, CreateIcon, HelpCircleIcon
} from '../components/icons/Icons';

type SaveStatus = 'idle' | 'saving' | 'saved';

interface SettingsProps {
    theme: 'light' | 'dark';
    setTheme: (theme: 'light' | 'dark') => void;
    onNavigate: (page: Page) => void;
    apiKeys: ApiKey[];
    setApiKeys: React.Dispatch<React.SetStateAction<ApiKey[]>>;
    socialAccounts: SocialAccount[];
    setSocialAccounts: React.Dispatch<React.SetStateAction<SocialAccount[]>>;
}

// FIX: Changed `keyof PlatformConnectionDetails` to `string` to resolve `string | number` type issue.
const PLATFORM_FIELDS: Record<SocialAccountName, { name: string, label: string, type: 'text' | 'password' }[]> = {
    youtube: [ { name: 'apiKey', label: 'API Key v3', type: 'password' }, { name: 'channelId', label: 'Channel ID', type: 'text' } ],
    twitter: [ { name: 'apiKey', label: 'API Key', type: 'password' }, { name: 'apiSecret', label: 'API Secret Key', type: 'password' }, { name: 'accessToken', label: 'Access Token', type: 'password' }, { name: 'accessTokenSecret', label: 'Access Token Secret', type: 'password' } ],
    facebook: [ { name: 'appId', label: 'App ID', type: 'text' }, { name: 'appSecret', label: 'App Secret', type: 'password' }, { name: 'pageId', label: 'Page ID', type: 'text' } ],
    instagram: [ { name: 'userId', label: 'User ID', type: 'text' }, { name: 'accessToken', label: 'Access Token', type: 'password' } ],
    telegram: [ { name: 'botToken', label: 'Bot Token', type: 'password' }, { name: 'chatId', label: 'Chat ID', type: 'text' } ],
    tiktok: [ { name: 'clientKey', label: 'Client Key', type: 'text' }, { name: 'clientSecret', label: 'Client Secret', type: 'password' } ]
};


const ProviderIcon: React.FC<{ provider: SupportedApiKeyType, className?: string }> = ({ provider, className = "w-6 h-6 text-text-secondary" }) => {
    const providerInfo = API_PROVIDERS.find(p => p.id === provider);
    return providerInfo ? <div className={className}>{providerInfo.icon}</div> : <KeyIcon className={className}/>;
};


const Settings: React.FC<SettingsProps> = ({ theme, setTheme, onNavigate, apiKeys, setApiKeys, socialAccounts, setSocialAccounts }) => {
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);
  const [newApiKey, setNewApiKey] = useState<{ provider: SupportedApiKeyType, value: string }>({ provider: 'gemini', value: '' });

  const [automationData, setAutomationData] = useState(
    'محتوى يستهدف رواد الأعمال الشباب في مجال التكنولوجيا، باستخدام نبرة صوت احترافية وملهمة. المواضيع الرئيسية تشمل: استراتيجيات النمو، نصائح في القيادة، وآخر أخبار الذكاء الاصطناعي.'
  );

  const [connectionModal, setConnectionModal] = useState<{isOpen: boolean, platform: SocialAccount | null}>({isOpen: false, platform: null});
  const [tempCredentials, setTempCredentials] = useState<PlatformConnectionDetails>({});

  const [apiKeysSaveStatus, setApiKeysSaveStatus] = useState<SaveStatus>('idle');
  const [socialSaveStatus, setSocialSaveStatus] = useState<SaveStatus>('idle');
  const [automationSaveStatus, setAutomationSaveStatus] = useState<SaveStatus>('idle');
  
  const handleSave = (setter: React.Dispatch<React.SetStateAction<SaveStatus>>, data: any, dataName: string) => {
    setter('saving');
    setTimeout(() => {
      console.log(`Saving ${dataName}:`, data);
      setter('saved');
      setTimeout(() => setter('idle'), 2000);
    }, 1000);
  };
  
  const handleAddApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newApiKey.value.trim()) {
        alert("يرجى إدخال قيمة المفتاح.");
        return;
    }
    const keyToAdd: ApiKey = {
        id: `${newApiKey.provider}-${Date.now()}`,
        ...newApiKey
    };
    setApiKeys(prev => [...prev, keyToAdd]);
    setIsApiModalOpen(false);
    setNewApiKey({ provider: 'gemini', value: '' });
  };

  const handleDeleteApiKey = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المفتاح؟')) {
        setApiKeys(prev => prev.filter(key => key.id !== id));
    }
  };
  
  const openConnectionModal = (platform: SocialAccount) => {
    setTempCredentials(platform.credentials || {});
    setConnectionModal({ isOpen: true, platform });
  };

  const handleDisconnect = (platformId: SocialAccountName) => {
    if (window.confirm(`هل أنت متأكد من قطع الاتصال مع ${socialAccounts.find(p=>p.id === platformId)?.name}؟`)) {
        setSocialAccounts(prev => prev.map(acc => acc.id === platformId ? { ...acc, connected: false, credentials: {} } : acc));
    }
  };

  const handleSaveConnection = (e: React.FormEvent) => {
    e.preventDefault();
    const platformId = connectionModal.platform?.id;
    if (!platformId) return;

    setSocialAccounts(prev => prev.map(acc => acc.id === platformId ? { ...acc, connected: true, credentials: tempCredentials } : acc));
    setConnectionModal({ isOpen: false, platform: null });
    setTempCredentials({});
  };


  const ThemeToggle = () => (
    <div className='mb-10'>
      <h2 className="text-xl font-bold mb-4 text-text-primary">المظهر</h2>
      <div className="bg-primary p-2 rounded-lg flex space-x-2" dir="ltr">
        <button
          onClick={() => setTheme('light')}
          className={`w-full font-bold py-2 px-4 rounded-md transition-colors ${theme === 'light' ? 'bg-accent text-white' : 'hover:bg-secondary'}`}
        >
          فاتح
        </button>
        <button
          onClick={() => setTheme('dark')}
          className={`w-full font-bold py-2 px-4 rounded-md transition-colors ${theme === 'dark' ? 'bg-accent text-white' : 'hover:bg-secondary'}`}
        >
          داكن
        </button>
      </div>
    </div>
  );
  
  const SaveButton: React.FC<{status: SaveStatus, onSave: () => void}> = ({ status, onSave }) => (
    <div className="mt-4 flex justify-end">
        <button
            onClick={onSave}
            disabled={status !== 'idle'}
            className="bg-accent text-white font-bold py-2 px-5 rounded-lg shadow-md hover:brightness-90 transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed text-sm"
        >
            {status === 'saving' && 'جاري الحفظ...'}
            {status === 'saved' && 'تم الحفظ!'}
            {status === 'idle' && 'حفظ الإعدادات'}
        </button>
    </div>
  );

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold mb-2 text-text-primary">الإعدادات</h1>
      <p className="text-text-secondary mb-8">
        إدارة إعدادات المنصة، ربط الحسابات، وتخصيص بيانات الأتمتة.
      </p>

      <div className="max-w-3xl mx-auto bg-secondary p-8 rounded-lg shadow-2xl space-y-12">
        <ThemeToggle />

        {/* API Keys Section */}
        <div className="border-t border-border-color pt-8">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-text-primary">مفاتيح النماذج (API Keys)</h2>
                <button 
                    onClick={() => setIsApiModalOpen(true)}
                    aria-label="إضافة مفتاح جديد"
                    className="p-2 bg-accent/20 text-accent rounded-full hover:bg-accent/30 transition-colors">
                    <CreateIcon />
                </button>
            </div>
            <div className="bg-primary p-4 rounded-lg space-y-3">
                {apiKeys.length > 0 ? apiKeys.map(key => {
                    const provider = API_PROVIDERS.find(p => p.id === key.provider);
                    return (
                        <div key={key.id} className="flex items-center p-3 bg-secondary rounded-lg">
                            <ProviderIcon provider={key.provider} />
                            <span className="w-1/3 mr-4 text-text-secondary font-medium">{provider?.name || 'مفتاح مخصص'}</span>
                            <span className="flex-1 font-mono text-left text-text-primary" style={{ direction: 'ltr' }}>
                                {`${key.value.substring(0, 8)}...${key.value.substring(key.value.length - 4)}`}
                            </span>
                            <button onClick={() => handleDeleteApiKey(key.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-full transition-colors">
                                <TrashIcon className="w-5 h-5"/>
                            </button>
                        </div>
                    );
                }) : (
                    <p className="text-center text-text-secondary py-4">لا توجد مفاتيح مضافة حاليًا.</p>
                )}
            </div>
            <SaveButton status={apiKeysSaveStatus} onSave={() => handleSave(setApiKeysSaveStatus, apiKeys, 'API Keys')} />
        </div>

        {/* Social Accounts Section */}
        <div className="border-t border-border-color pt-8">
             <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-text-primary">ربط الحسابات</h2>
                <button onClick={() => onNavigate('platformGuides')} className="flex items-center text-sm text-accent hover:underline">
                    <HelpCircleIcon className="w-4 h-4 ml-1" />
                    <span>كيف أحصل على المفاتيح؟</span>
                </button>
            </div>
            <div className="space-y-3">
                {socialAccounts.map(acc => (
                    <div key={acc.id} className="flex justify-between items-center bg-primary p-3 rounded-lg">
                        <div className="flex items-center">
                            {acc.icon}
                            <span className="mr-4 font-semibold">{acc.name}</span>
                        </div>
                        {acc.connected ? (
                             <div className="flex items-center gap-2">
                                <button onClick={() => openConnectionModal(acc)} className="font-semibold py-2 px-4 rounded-md text-sm transition-all duration-300 bg-gray-500/20 text-text-primary hover:bg-gray-500/30">إدارة</button>
                                <button onClick={() => handleDisconnect(acc.id)} className="font-bold py-2 px-4 rounded-md text-sm transition-all duration-300 bg-red-500/20 text-red-500 hover:bg-red-500/30">قطع الاتصال</button>
                             </div>
                        ) : (
                            <button onClick={() => openConnectionModal(acc)} className="font-bold py-2 px-4 rounded-md text-sm transition-all duration-300 bg-green-500/20 text-green-600 hover:bg-green-500/30">ربط الحساب</button>
                        )}
                    </div>
                ))}
            </div>
            <SaveButton status={socialSaveStatus} onSave={() => handleSave(setSocialSaveStatus, socialAccounts, 'Social Connections')} />
        </div>

        {/* Automation Data Section */}
        <div className="border-t border-border-color pt-8">
            <h2 className="text-xl font-bold mb-2 text-text-primary">بيانات الأتمتة</h2>
            <p className="text-text-secondary mb-4 text-sm">
                صف هنا بالتفصيل نوع المحتوى الذي ترغب في أتمتته. سيستخدم الذكاء الاصطناعي هذه المعلومات لإنشاء ونشر محتوى مخصص لك.
            </p>
            <textarea
                value={automationData}
                onChange={(e) => setAutomationData(e.target.value)}
                placeholder="مثال: شركة تبيع القهوة المختصة، استهدف عشاق القهوة..."
                className="w-full p-4 bg-input-bg text-text-primary rounded-md border border-border-color focus:ring-accent focus:border-accent transition"
                rows={6}
            />
            <SaveButton status={automationSaveStatus} onSave={() => handleSave(setAutomationSaveStatus, automationData, 'Automation Data')} />
        </div>
      </div>
      
      {/* Add API Key Modal */}
      {isApiModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4" onClick={() => setIsApiModalOpen(false)}>
            <div className="bg-secondary rounded-2xl shadow-2xl w-full max-w-lg p-8 animate-fade-in" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-text-primary">إضافة مفتاح API جديد</h2>
                    <button onClick={() => setIsApiModalOpen(false)} className="text-text-secondary hover:text-text-primary"><CloseIcon/></button>
                </div>
                <form onSubmit={handleAddApiKey} className="space-y-6">
                    <div>
                        <label htmlFor="provider-select" className="block text-lg font-medium text-text-secondary mb-2">اختر النموذج</label>
                        <select
                            id="provider-select"
                            value={newApiKey.provider}
                            onChange={(e) => setNewApiKey(p => ({...p, provider: e.target.value as SupportedApiKeyType}))}
                            className="w-full p-3 bg-input-bg text-text-primary rounded-md border border-border-color focus:ring-accent focus:border-accent transition appearance-none"
                            style={{backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'left 0.5rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em 1.5em'}}
                        >
                            {API_PROVIDERS.map(p => (
                                <option key={p.id} value={p.id}>{p.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="api-key-value" className="block text-lg font-medium text-text-secondary mb-2">قيمة المفتاح (API Key)</label>
                        <input
                            type="password"
                            id="api-key-value"
                            value={newApiKey.value}
                            onChange={(e) => setNewApiKey(p => ({...p, value: e.target.value}))}
                            className="w-full p-3 bg-input-bg text-text-primary rounded-md border border-border-color focus:ring-accent focus:border-accent transition text-left"
                            style={{ direction: 'ltr' }}
                            placeholder="ادخل مفتاح الـ API هنا"
                        />
                    </div>
                    <div className="flex justify-end items-center space-x-4 space-x-reverse pt-4 border-t border-border-color">
                        <button type="button" onClick={() => setIsApiModalOpen(false)} className="py-2 px-5 rounded-lg text-text-primary bg-primary hover:bg-border-color/50 font-semibold transition-colors">إلغاء</button>
                        <button type="submit" className="py-2 px-5 rounded-lg bg-accent text-white font-bold hover:brightness-90 transition-all">إضافة وحفظ</button>
                    </div>
                </form>
            </div>
        </div>
      )}

       {/* Social Connection Modal */}
      {connectionModal.isOpen && connectionModal.platform && (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4" onClick={() => setConnectionModal({ isOpen: false, platform: null })}>
            <div className="bg-secondary rounded-2xl shadow-2xl w-full max-w-lg p-8 animate-fade-in" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-text-primary">ربط حساب {connectionModal.platform.name}</h2>
                    <button onClick={() => setConnectionModal({ isOpen: false, platform: null })} className="text-text-secondary hover:text-text-primary"><CloseIcon/></button>
                </div>
                <form onSubmit={handleSaveConnection} className="space-y-4">
                    {PLATFORM_FIELDS[connectionModal.platform.id].map(field => (
                        <div key={field.name}>
                            <label htmlFor={field.name} className="block text-sm font-medium text-text-secondary mb-2">{field.label}</label>
                            <input
                                type={field.type}
                                id={field.name}
                                value={tempCredentials[field.name] || ''}
                                onChange={(e) => setTempCredentials(prev => ({ ...prev, [field.name]: e.target.value }))}
                                className="w-full p-3 bg-input-bg text-text-primary rounded-md border border-border-color focus:ring-accent focus:border-accent transition text-left"
                                style={{ direction: 'ltr' }}
                                placeholder={`أدخل ${field.label}`}
                            />
                        </div>
                    ))}
                     <div className="flex justify-end items-center space-x-4 space-x-reverse pt-4 border-t border-border-color">
                        <button type="button" onClick={() => setConnectionModal({ isOpen: false, platform: null })} className="py-2 px-5 rounded-lg text-text-primary bg-primary hover:bg-border-color/50 font-semibold transition-colors">إلغاء</button>
                        <button type="submit" className="py-2 px-5 rounded-lg bg-accent text-white font-bold hover:brightness-90 transition-all">حفظ والاتصال</button>
                    </div>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};

export default Settings;