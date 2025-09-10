import React from 'react';
import { 
    Project, ProjectStatus, ContentType, VideoGenerationStep, ScheduledPost, 
    DashboardStats, ConnectedAccount, SupportedApiKeyType, ApiKey, SocialAccount 
} from './types';
import { 
    GeminiIcon, GroqIcon, OpenRouterIcon, HuggingFaceIcon, DeepSeekIcon, GLMIcon,
    YouTubeIcon, TwitterIcon, FacebookIcon, InstagramIcon, TelegramIcon, TikTokIcon
} from './components/icons/Icons';


export const MOCK_PROJECTS: Project[] = [
  { id: 1, title: 'حملة إعلانية لرمضان', type: ContentType.VIDEO, status: ProjectStatus.COMPLETED, createdAt: '2024-05-10' },
  { id: 2, title: 'منشورات تسويقية لمنتج جديد', type: ContentType.POST, status: ProjectStatus.COMPLETED, createdAt: '2024-05-08' },
  { id: 3, title: 'صور لوسائل التواصل الاجتماعي', type: ContentType.IMAGE, status: ProjectStatus.IN_PROGRESS, createdAt: '2024-05-12' },
  { id: 4, title: 'فيديو تعليمي عن البرمجة', type: ContentType.VIDEO, status: ProjectStatus.IN_PROGRESS, createdAt: '2024-05-13' },
  { id: 5, title: 'نصائح لرواد الأعمال', type: ContentType.POST, status: ProjectStatus.FAILED, createdAt: '2024-05-11' },
];

export const MOCK_SCHEDULED_POSTS: ScheduledPost[] = [
    { id: 1, contentPreview: 'نصائح للحفاظ على نمط حياة صحي...', prompt: 'اكتب 5 نصائح للحفاظ على نمط حياة صحي مع صور توضيحية', platforms: ['facebook', 'instagram'], type: ContentType.POST, scheduledAt: '2024-07-25 10:00 AM', status: 'Scheduled' },
    { id: 2, contentPreview: 'صورة لمنتج جديد - عطر رجالي...', prompt: 'صورة عطر رجالي فخم بخلفية داكنة', platforms: ['instagram'], type: ContentType.IMAGE, scheduledAt: '2024-07-26 03:00 PM', status: 'Scheduled' },
    { id: 3, contentPreview: 'فيديو قصير عن أهمية الذكاء الاصطناعي...', prompt: 'فيديو قصير يوضح أهمية الذكاء الاصطناعي في حياتنا اليومية', platforms: ['youtube', 'twitter'], type: ContentType.VIDEO, scheduledAt: '2024-07-24 09:00 AM', status: 'Published' },
  ];

export const VIDEO_GENERATION_STEPS: VideoGenerationStep[] = [
    { id: 'script', name: 'إنشاء السكريبت' },
    { id: 'images', name: 'توليد الصور/المقاطع' },
    { id: 'voiceover', name: 'إنشاء التعليق الصوتي' },
    { id: 'editing', name: 'المونتاج النهائي' },
    { id: 'done', name: 'اكتمل' },
];

export const MOCK_STATS: { weekly: DashboardStats, monthly: DashboardStats } = {
    weekly: {
      followers: { value: '1.2K', label: 'إجمالي المتابعين', change: '+12%', changeType: 'increase' },
      interactions: { value: '8,450', label: 'التفاعلات', change: '+25%', changeType: 'increase' },
      views: { value: '150K', label: 'المشاهدات', change: '-5%', changeType: 'decrease' },
      posts: { value: '25', label: 'المنشورات', change: '+5', changeType: 'increase' },
    },
    monthly: {
      followers: { value: '15.8K', label: 'إجمالي المتابعين', change: '+8%', changeType: 'increase' },
      interactions: { value: '45.1K', label: 'التفاعلات', change: '+18%', changeType: 'increase' },
      views: { value: '1.2M', label: 'المشاهدات', change: '+15%', changeType: 'increase' },
      posts: { value: '98', label: 'المنشورات', change: '+12', changeType: 'increase' },
    },
};

export const MOCK_ACCOUNTS: ConnectedAccount[] = [
    { id: 'youtube', name: 'YouTube', connected: true, followers: '5.2K' },
    { id: 'twitter', name: 'Twitter (X)', connected: false },
    { id: 'facebook', name: 'Facebook', connected: true, followers: '8.1K' },
    { id: 'instagram', name: 'Instagram', connected: true, followers: '2.5K' },
    { id: 'telegram', name: 'Telegram', connected: false },
    { id: 'tiktok', name: 'TikTok', connected: false },
];

// For Settings Page
// FIX: Replaced JSX syntax with React.createElement to be compatible with .ts files, as JSX is not allowed in .ts files by default.
export const API_PROVIDERS: { id: SupportedApiKeyType; name: string; icon: React.ReactNode }[] = [
    { id: 'gemini', name: 'Gemini', icon: React.createElement(GeminiIcon, { className: "w-6 h-6" }) },
    { id: 'groq', name: 'Groq', icon: React.createElement(GroqIcon, { className: "w-6 h-6" }) },
    { id: 'openrouter', name: 'OpenRouter', icon: React.createElement(OpenRouterIcon, { className: "w-6 h-6" }) },
    { id: 'huggingface', name: 'Hugging Face', icon: React.createElement(HuggingFaceIcon, { className: "w-6 h-6" }) },
    { id: 'deepseek', name: 'DeepSeek', icon: React.createElement(DeepSeekIcon, { className: "w-6 h-6" }) },
    { id: 'glm4.5', name: 'GLM-4.5', icon: React.createElement(GLMIcon, { className: "w-6 h-6" }) },
];

export const MOCK_INITIAL_API_KEYS: ApiKey[] = [
    { id: 'default-gemini', provider: 'gemini', value: 'AIzaSy...xxxxxxxx' },
];

// FIX: Replaced JSX syntax with React.createElement to be compatible with .ts files.
export const INITIAL_SOCIAL_ACCOUNTS: SocialAccount[] = [
    { id: 'youtube', name: 'YouTube', icon: React.createElement(YouTubeIcon, { className: "w-6 h-6" }), connected: true, credentials: {apiKey: 'AIzaSy...xxxx', channelId: 'UC...xxxx'} },
    { id: 'twitter', name: 'Twitter (X)', icon: React.createElement(TwitterIcon, { className: "w-6 h-6" }), connected: false },
    { id: 'facebook', name: 'Facebook', icon: React.createElement(FacebookIcon, { className: "w-6 h-6" }), connected: true, credentials: {appId: '123...', appSecret: 'abc...', pageId: '456...'} },
    { id: 'instagram', name: 'Instagram', icon: React.createElement(InstagramIcon, { className: "w-6 h-6" }), connected: false },
    { id: 'telegram', name: 'Telegram', icon: React.createElement(TelegramIcon, { className: "w-6 h-6" }), connected: true, credentials: {botToken: '789...', chatId: '-100...'} },
    { id: 'tiktok', name: 'TikTok', icon: React.createElement(TikTokIcon, { className: "w-6 h-6" }), connected: false },
];