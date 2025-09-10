import React from 'react';
import { Page } from '../types';
import { ArrowRightIcon, CopyIcon } from '../components/icons/Icons';

interface PlatformGuidesProps {
    onNavigate: (page: Page) => void;
}

const guides = [
    {
        platform: 'YouTube',
        description: 'للنشر التلقائي على يوتيوب، تحتاج إلى مفتاح API من Google Cloud Console.',
        steps: [
            'اذهب إلى Google Cloud Console وأنشئ مشروعًا جديدًا.',
            'من القائمة الجانبية، اذهب إلى "APIs & Services" > "Enabled APIs & services".',
            'اضغط على "ENABLE APIS AND SERVICES" وابحث عن "YouTube Data API v3" وقم بتفعيله.',
            'اذهب إلى "Credentials"، اضغط "Create Credentials" واختر "API key".',
            'انسخ مفتاح الـ API. ستحتاج أيضًا إلى Channel ID الخاص بقناتك.',
        ],
        link: 'https://console.cloud.google.com/'
    },
    {
        platform: 'Facebook / Instagram',
        description: 'للنشر على فيسبوك وإنستغرام، تحتاج إلى تطبيق فيسبوك للمطورين.',
        steps: [
            'اذهب إلى Meta for Developers وأنشئ تطبيقًا جديدًا.',
            'أضف منتج "Facebook Login" و "Graph API".',
            'من إعدادات التطبيق الأساسية، ستحصل على App ID و App Secret.',
            'ستحتاج إلى إنشاء رمز وصول (Access Token) مع الصلاحيات اللازمة للنشر (e.g., pages_manage_posts, pages_read_engagement).',
            'ستحتاج أيضًا إلى Page ID للصفحة التي ترغب بالنشر عليها.',
        ],
        link: 'https://developers.facebook.com/'
    },
    {
        platform: 'Twitter (X)',
        description: 'للنشر على تويتر، تحتاج إلى حساب مطور والحصول على مفاتيح من تطبيقك.',
        steps: [
            'تقدم بطلب للحصول على حساب مطور على Twitter Developer Platform.',
            'بعد الموافقة، أنشئ مشروعًا جديدًا وتطبيقًا بداخله.',
            'من صفحة التطبيق، اذهب إلى قسم "Keys and tokens".',
            'ستجد هناك API Key, API Secret Key. ستحتاج أيضًا إلى إنشاء Access Token و Access Token Secret.',
        ],
        link: 'https://developer.twitter.com/'
    },
    {
        platform: 'Telegram',
        description: 'للنشر على تيليجرام، تحتاج إلى إنشاء "بوت" (Bot).',
        steps: [
            'افتح تيليجرام وابحث عن "BotFather".',
            'ابدأ محادثة معه وأرسل أمر /newbot.',
            'اتبع التعليمات لاختيار اسم واسم مستخدم للبوت الخاص بك.',
            'بعد الإنشاء، سيعطيك BotFather رمزًا (Bot Token)، احتفظ به.',
            'ستحتاج أيضًا إلى Chat ID للقناة أو المجموعة التي ستنشر فيها. يمكنك الحصول عليه باستخدام بوتات مساعدة مثل "userinfobot".',
        ],
        link: 'https://t.me/BotFather'
    },
    {
        platform: 'TikTok',
        description: 'للنشر على تيك توك، تحتاج إلى حساب مطور وتطبيق من منصة المطورين.',
        steps: [
            'اذهب إلى TikTok for Developers وسجل الدخول أو أنشئ حسابًا.',
            'اضغط على "Manage apps" ثم "Create new app".',
            'اختر "Web app"، واملأ تفاصيل التطبيق المطلوب.',
            'بعد إنشاء التطبيق، ستجد "Client Key" و "Client Secret" في لوحة التحكم.',
            'تأكد من طلب الصلاحيات اللازمة مثل "video.upload".',
        ],
        link: 'https://developers.tiktok.com/'
    },
];

const GuideCard: React.FC<{ guide: typeof guides[0] }> = ({ guide }) => (
    <div className="bg-primary p-6 rounded-lg shadow-lg border border-border-color/50">
        <h3 className="text-xl font-bold text-accent mb-2">{guide.platform}</h3>
        <p className="text-text-secondary mb-4">{guide.description}</p>
        <ol className="list-decimal list-inside space-y-2 text-text-primary mb-4">
            {guide.steps.map((step, index) => (
                <li key={index}>{step}</li>
            ))}
        </ol>
        <a 
            href={guide.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="font-semibold text-accent hover:underline"
        >
            الذهاب إلى صفحة المطورين &rarr;
        </a>
    </div>
);

const PlatformGuides: React.FC<PlatformGuidesProps> = ({ onNavigate }) => {
    return (
        <div className="animate-fade-in space-y-8 max-w-4xl mx-auto">
            <div className="flex items-center gap-4">
                <button 
                    onClick={() => onNavigate('settings')}
                    className="p-2 rounded-full hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-accent/50 transition-colors"
                    aria-label="العودة إلى الإعدادات"
                >
                    <ArrowRightIcon className="w-6 h-6 text-text-primary" />
                </button>
                <div className="flex-1">
                    <h1 className="text-3xl font-bold text-text-primary">دليل الحصول على مفاتيح API</h1>
                    <p className="text-text-secondary">اتبع هذه الخطوات لربط حساباتك الاجتماعية والنشر عليها تلقائيًا.</p>
                </div>
            </div>

            <div className="space-y-6">
                {guides.map(guide => (
                    <GuideCard key={guide.platform} guide={guide} />
                ))}
            </div>
        </div>
    );
};

export default PlatformGuides;