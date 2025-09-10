import React, { useState } from 'react';
import { MOCK_PROJECTS, MOCK_STATS, MOCK_ACCOUNTS } from '../constants';
import { Project, Page, ProjectStatus, ContentType, Stat, ConnectedAccount as ConnectedAccountType } from '../types';
import { 
    CreateIcon, ImageIcon, PostIcon, VideoIcon, UsersIcon, HeartIcon, EyeIcon, 
    FileTextIcon, ArrowUpRightIcon, ArrowDownRightIcon, YouTubeIcon, TwitterIcon, 
    FacebookIcon, InstagramIcon, TelegramIcon, TikTokIcon 
} from '../components/icons/Icons';

interface DashboardProps {
    onNavigate: (page: Page) => void;
}

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
    const getStatusColor = (status: ProjectStatus) => {
        switch (status) {
            case ProjectStatus.COMPLETED:
                return 'bg-green-500';
            case ProjectStatus.IN_PROGRESS:
                return 'bg-yellow-500';
            case ProjectStatus.FAILED:
                return 'bg-red-500';
            default:
                return 'bg-gray-500';
        }
    };
    const getIcon = (type: ContentType) => {
        switch (type) {
            case ContentType.VIDEO:
                return <VideoIcon className="w-6 h-6 text-text-secondary"/>;
            case ContentType.IMAGE:
                return <ImageIcon className="w-6 h-6 text-text-secondary"/>;
            case ContentType.POST:
                return <PostIcon className="w-6 h-6 text-text-secondary"/>;
        }
    }

    return (
        <div className="bg-secondary p-4 rounded-lg shadow-lg transition-transform hover:scale-105">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="font-bold text-lg text-text-primary">{project.title}</h3>
                    <p className="text-sm text-text-secondary">{project.createdAt}</p>
                </div>
                {getIcon(project.type)}
            </div>
            <div className="mt-4 flex items-center">
                <span className={`px-3 py-1 text-xs font-semibold text-white rounded-full ${getStatusColor(project.status)}`}>
                    {project.status}
                </span>
            </div>
        </div>
    );
};


const StatCard: React.FC<{ icon: React.ReactNode; stat: Stat }> = ({ icon, stat }) => {
    const isIncrease = stat.changeType === 'increase';
    return (
        <div className="bg-secondary p-5 rounded-lg shadow-lg flex flex-col justify-between">
            <div className="flex justify-between items-center">
                <h4 className="text-text-secondary font-medium">{stat.label}</h4>
                <div className="text-text-secondary">{icon}</div>
            </div>
            <div>
                <p className="text-3xl font-bold text-text-primary my-2">{stat.value}</p>
                <div className="flex items-center text-sm">
                    <span className={`flex items-center ${isIncrease ? 'text-green-500' : 'text-red-500'}`}>
                        {isIncrease ? <ArrowUpRightIcon className="w-4 h-4" /> : <ArrowDownRightIcon className="w-4 h-4" />}
                        <span className="font-semibold mx-1">{stat.change}</span>
                    </span>
                    <span className="text-text-secondary">عن الفترة السابقة</span>
                </div>
            </div>
        </div>
    );
};

const PlatformIcon: React.FC<{ platform: ConnectedAccountType['id'] }> = ({ platform }) => {
    const commonClasses = "w-6 h-6";
    switch (platform) {
        case 'youtube': return <YouTubeIcon className={commonClasses} />;
        case 'twitter': return <TwitterIcon className={commonClasses} />;
        case 'facebook': return <FacebookIcon className={commonClasses} />;
        case 'instagram': return <InstagramIcon className={commonClasses} />;
        case 'telegram': return <TelegramIcon className={commonClasses} />;
        case 'tiktok': return <TikTokIcon className={commonClasses} />;
        default: return null;
    }
};

const ConnectedAccountRow: React.FC<{ account: ConnectedAccountType; onNavigate: (page: Page) => void }> = ({ account, onNavigate }) => {
    return (
        <div className="flex justify-between items-center bg-secondary p-3 rounded-lg">
            <div className="flex items-center gap-4">
                <PlatformIcon platform={account.id} />
                <span className="font-semibold text-text-primary">{account.name}</span>
            </div>
            <div className="flex items-center gap-4">
                {account.connected ? (
                    <div className="text-center">
                        <span className="font-bold text-text-primary block">{account.followers}</span>
                        <span className="text-xs text-text-secondary">متابع</span>
                    </div>
                ) : (
                    <span className="text-sm text-yellow-500 font-medium">غير مربوط</span>
                )}
                <button
                    onClick={() => onNavigate('settings')}
                    className={`font-bold py-2 px-4 rounded-md text-sm transition-colors ${
                        account.connected ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30' : 'bg-accent text-white hover:brightness-90'
                    }`}
                >
                    {account.connected ? 'إدارة' : 'ربط'}
                </button>
            </div>
        </div>
    );
};


const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const [timeframe, setTimeframe] = useState<'weekly' | 'monthly'>('weekly');
  const stats = MOCK_STATS[timeframe];

  return (
    <div className="animate-fade-in space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h1 className="text-3xl font-bold text-text-primary">مرحباً بعودتك!</h1>
                <p className="text-text-secondary">إليك نظرة سريعة على أداء حساباتك.</p>
            </div>
            <button 
                onClick={() => onNavigate('create')}
                className="bg-accent text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:brightness-90 transition-all duration-300 flex items-center w-full sm:w-auto justify-center"
            >
                <CreateIcon/>
                <span className="mr-2">إنشاء محتوى جديد</span>
            </button>
        </div>
      
        {/* Stats Section */}
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-text-primary">الإحصائيات العامة</h2>
                <div className="bg-secondary p-1 rounded-lg flex space-x-1" dir="ltr">
                    <button onClick={() => setTimeframe('weekly')} className={`font-semibold py-1.5 px-4 rounded-md text-sm transition-colors ${timeframe === 'weekly' ? 'bg-accent text-white' : 'text-text-secondary hover:bg-primary'}`}>أسبوعي</button>
                    <button onClick={() => setTimeframe('monthly')} className={`font-semibold py-1.5 px-4 rounded-md text-sm transition-colors ${timeframe === 'monthly' ? 'bg-accent text-white' : 'text-text-secondary hover:bg-primary'}`}>شهري</button>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={<UsersIcon className="w-6 h-6"/>} stat={stats.followers} />
                <StatCard icon={<HeartIcon className="w-6 h-6"/>} stat={stats.interactions} />
                <StatCard icon={<EyeIcon className="w-6 h-6"/>} stat={stats.views} />
                <StatCard icon={<FileTextIcon className="w-6 h-6"/>} stat={stats.posts} />
            </div>
        </div>

        {/* Connected Accounts & Recent Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
                <h2 className="text-2xl font-bold mb-4 text-text-primary">الحسابات المرتبطة</h2>
                <div className="space-y-3">
                    {MOCK_ACCOUNTS.map(account => (
                        <ConnectedAccountRow key={account.id} account={account} onNavigate={onNavigate} />
                    ))}
                </div>
            </div>
            <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold mb-4 text-text-primary">المشاريع الأخيرة</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {MOCK_PROJECTS.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
};

export default Dashboard;