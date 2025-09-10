import React, { useState, useRef, useEffect } from 'react';
import { MOCK_SCHEDULED_POSTS, API_PROVIDERS } from '../constants';
import { ScheduledPost, ContentType, ApiKey, SocialAccount, SupportedApiKeyType } from '../types';
import { 
    PostIcon, ImageIcon, VideoIcon, TwitterIcon, FacebookIcon, InstagramIcon, 
    YouTubeIcon, TelegramIcon, TikTokIcon, CreateIcon, CloseIcon, MoreVerticalIcon,
    EditIcon, TrashIcon, ChevronDownIcon
} from '../components/icons/Icons';

interface SchedulingProps {
    apiKeys: ApiKey[];
    socialAccounts: SocialAccount[];
}

const PlatformIcon: React.FC<{ platform: string, className?: string }> = ({ platform, className = "w-5 h-5 text-text-secondary" }) => {
    switch (platform) {
        case 'twitter': return <TwitterIcon className={className} />;
        case 'facebook': return <FacebookIcon className={className} />;
        case 'instagram': return <InstagramIcon className={className} />;
        case 'youtube': return <YouTubeIcon className={className} />;
        case 'telegram': return <TelegramIcon className={className} />;
        case 'tiktok': return <TikTokIcon className={className} />;
        default: return null;
    }
};

const ContentTypeIcon: React.FC<{ type: ContentType }> = ({ type }) => {
    const commonClasses = "w-6 h-6 text-text-secondary";
    switch (type) {
        case ContentType.POST: return <PostIcon className={commonClasses} />;
        case ContentType.IMAGE: return <ImageIcon className={commonClasses} />;
        case ContentType.VIDEO: return <VideoIcon className={commonClasses} />;
        default: return null;
    }
};

const PostActions: React.FC<{ post: ScheduledPost; onDelete: (id: number) => void; onEdit: (post: ScheduledPost) => void; }> = ({ post, onDelete, onEdit }) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    
    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        if (isOpen) {
            document.addEventListener('mousedown', handleOutsideClick);
        }
        return () => document.removeEventListener('mousedown', handleOutsideClick);
    }, [isOpen]);

    return (
        <div className="relative" ref={menuRef}>
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-full hover:bg-border-color/50 transition-colors"
                aria-label="خيارات"
            >
                <MoreVerticalIcon className="w-5 h-5 text-text-secondary" />
            </button>
            {isOpen && (
                <div className="absolute left-0 top-full mt-2 w-36 bg-primary rounded-lg shadow-2xl z-10 border border-border-color/50 overflow-hidden animate-fade-in" style={{animationDuration: '0.1s'}}>
                    <ul>
                        <li>
                            <button onClick={() => { onEdit(post); setIsOpen(false); }} className="w-full text-right px-4 py-2 text-sm text-text-primary hover:bg-secondary transition-colors flex items-center">
                                <EditIcon className="w-4 h-4 ml-3" />
                                <span>تعديل</span>
                            </button>
                        </li>
                        <li>
                            <button 
                                onClick={() => { onDelete(post.id); setIsOpen(false); }}
                                className="w-full text-right px-4 py-2 text-sm text-red-500 hover:bg-secondary transition-colors flex items-center">
                                <TrashIcon className="w-4 h-4 ml-3" />
                                <span>حذف</span>
                            </button>
                        </li>
                    </ul>
                </div>
            )}
        </div>
    );
};


const Scheduling: React.FC<SchedulingProps> = ({ apiKeys, socialAccounts }) => {
    const [posts, setPosts] = useState<ScheduledPost[]>(MOCK_SCHEDULED_POSTS);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPost, setEditingPost] = useState<ScheduledPost | null>(null);
    const [showAdvanced, setShowAdvanced] = useState(false);
    
    const initialNewPostState = {
        prompt: '',
        useAutomationData: false,
        type: ContentType.IMAGE as ContentType,
        platforms: [] as string[],
        scheduledAt: '',
        imageModel: 'gemini' as SupportedApiKeyType,
        textModel: 'gemini' as SupportedApiKeyType,
    };
    const [newPost, setNewPost] = useState(initialNewPostState);

    const availableProviders = API_PROVIDERS.filter(p => apiKeys.some(k => k.provider === p.id));
    
    const socialPlatforms = [
        { id: 'youtube', name: 'YouTube', icon: <YouTubeIcon className="w-6 h-6" /> },
        { id: 'twitter', name: 'Twitter (X)', icon: <TwitterIcon className="w-6 h-6" /> },
        { id: 'facebook', name: 'Facebook', icon: <FacebookIcon className="w-6 h-6" /> },
        { id: 'instagram', name: 'Instagram', icon: <InstagramIcon className="w-6 h-6" /> },
        { id: 'telegram', name: 'Telegram', icon: <TelegramIcon className="w-6 h-6" /> },
        { id: 'tiktok', name: 'TikTok', icon: <TikTokIcon className="w-6 h-6" /> },
      ];
    
    const connectedPlatforms = socialPlatforms.filter(p => socialAccounts.some(sa => sa.id === p.id && sa.connected));

    const handlePlatformToggle = (platformId: string) => {
        setNewPost(prev => ({
            ...prev,
            platforms: prev.platforms.includes(platformId)
                ? prev.platforms.filter(p => p !== platformId)
                : [...prev.platforms, platformId],
        }));
    };

    const handleDelete = (postId: number) => {
        if (window.confirm('هل أنت متأكد من رغبتك في حذف هذا المنشور المجدول؟')) {
            setPosts(prevPosts => prevPosts.filter(p => p.id !== postId));
        }
    };
    
    const handleEdit = (post: ScheduledPost) => {
        setEditingPost(post);
        const postDate = new Date(post.scheduledAt.replace(/(\d{2})\/(\d{2})\/(\d{4}), (\d{1,2}):(\d{2}) (AM|PM)/, '$3-$2-$1T$4:$5:00'));
        setNewPost({
            prompt: post.prompt || '',
            useAutomationData: post.useAutomationData || false,
            type: post.type,
            platforms: post.platforms,
            scheduledAt: post.scheduledAt, // Needs formatting for datetime-local
            imageModel: post.imageModel || 'gemini',
            textModel: post.textModel || 'gemini',
        });
        setIsModalOpen(true);
    };

    const handleSubmitPost = (e: React.FormEvent) => {
        e.preventDefault();
        if ((!newPost.prompt && !newPost.useAutomationData) || !newPost.scheduledAt || newPost.platforms.length === 0) {
            alert('يرجى ملء جميع الحقول المطلوبة.');
            return;
        }

        const contentPreview = newPost.useAutomationData
          ? 'فكرة مولدة تلقائيًا...'
          : newPost.prompt.substring(0, 40) + (newPost.prompt.length > 40 ? '...' : '');

        if (editingPost) {
            // Update existing post
            const updatedPost: ScheduledPost = {
                ...editingPost,
                contentPreview,
                platforms: newPost.platforms,
                type: newPost.type,
                scheduledAt: new Date(newPost.scheduledAt).toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' }),
                prompt: newPost.prompt,
                useAutomationData: newPost.useAutomationData,
                imageModel: newPost.imageModel,
                textModel: newPost.textModel,
            };
            setPosts(posts.map(p => p.id === editingPost.id ? updatedPost : p));
        } else {
            // Add new post
            const postToAdd: ScheduledPost = {
                id: Date.now(),
                contentPreview,
                platforms: newPost.platforms,
                type: newPost.type,
                scheduledAt: new Date(newPost.scheduledAt).toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' }),
                status: 'Scheduled',
                prompt: newPost.prompt,
                useAutomationData: newPost.useAutomationData,
                imageModel: newPost.imageModel,
                textModel: newPost.textModel,
            };
            setPosts(prevPosts => [postToAdd, ...prevPosts]);
        }
        
        setIsModalOpen(false);
        setEditingPost(null);
        setNewPost(initialNewPostState);
    };
    
    const openNewPostModal = () => {
        setEditingPost(null);
        setNewPost(initialNewPostState);
        setIsModalOpen(true);
    };

    const getStatusChip = (status: ScheduledPost['status']) => {
        const baseClasses = 'px-3 py-1 text-xs font-semibold rounded-full text-white';
        switch (status) {
            case 'Scheduled': return `${baseClasses} bg-blue-500`;
            case 'Published': return `${baseClasses} bg-green-500`;
            case 'Failed': return `${baseClasses} bg-red-500`;
        }
    };

    return (
        <div className="animate-fade-in">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold mb-2 text-text-primary">جدولة المنشورات</h1>
                    <p className="text-text-secondary">إدارة وجدولة المحتوى الخاص بك للنشر التلقائي.</p>
                </div>
                <button 
                    onClick={openNewPostModal}
                    className="bg-accent text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:brightness-90 transition-all duration-300 flex items-center mt-4 md:mt-0 w-full md:w-auto justify-center"
                >
                    <CreateIcon/>
                    <span className="mr-2">جدولة منشور جديد</span>
                </button>
            </div>

            <div className="bg-secondary rounded-lg shadow-2xl overflow-hidden p-4 md:p-0">
                <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-right">
                        <thead className="bg-primary/50">
                            <tr>{['المحتوى', 'المنصات', 'تاريخ النشر', 'الحالة', 'إجراءات'].map(h => <th key={h} className="p-4 font-semibold text-text-primary tracking-wider">{h}</th>)}</tr>
                        </thead>
                        <tbody>{posts.map(post => (<tr key={post.id} className="bg-secondary border-b border-border-color/50 hover:bg-primary/80 transition-colors duration-200"><td className="p-4"><div className="flex items-center space-x-3 space-x-reverse"><ContentTypeIcon type={post.type} /><span className="text-text-primary font-medium">{post.contentPreview}</span></div></td><td className="p-4"><div className="flex space-x-2 space-x-reverse">{post.platforms.map(p => <PlatformIcon key={p} platform={p} />)}</div></td><td className="p-4 text-text-secondary">{post.scheduledAt}</td><td className="p-4"><span className={getStatusChip(post.status)}>{post.status}</span></td><td className="p-4 text-center"><PostActions post={post} onDelete={handleDelete} onEdit={handleEdit} /></td></tr>))}</tbody>
                    </table>
                </div>
                <div className="md:hidden space-y-4">{posts.map(post => (<div key={post.id} className="bg-primary rounded-lg p-4 shadow-md space-y-3 relative"><div className="absolute top-2 left-2"><PostActions post={post} onDelete={handleDelete} onEdit={handleEdit} /></div><div className="flex items-center space-x-3 space-x-reverse pr-10"><ContentTypeIcon type={post.type} /><h3 className="font-bold text-text-primary">{post.contentPreview}</h3></div><div className="flex justify-between items-center text-sm border-t border-border-color pt-3"><span className="text-text-secondary font-semibold">الحالة:</span><span className={getStatusChip(post.status)}>{post.status}</span></div><div className="flex justify-between items-center text-sm"><span className="text-text-secondary font-semibold">التوقيت:</span><span className="text-text-primary">{post.scheduledAt}</span></div><div className="flex justify-between items-center text-sm"><span className="text-text-secondary font-semibold">المنصات:</span><div className="flex space-x-2 space-x-reverse">{post.platforms.map(p => <PlatformIcon key={p} platform={p} />)}</div></div></div>))}</div>
                 {posts.length === 0 && (<div className="text-center p-8 text-text-secondary"><p>لا توجد منشورات مجدولة حاليًا.</p></div>)}
            </div>
            
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4" onClick={() => setIsModalOpen(false)}>
                    <div className="bg-secondary rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8 animate-fade-in" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-text-primary">{editingPost ? 'تعديل المنشور' : 'جدولة منشور جديد'}</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-text-secondary hover:text-text-primary"><CloseIcon/></button>
                        </div>
                        
                        <form onSubmit={handleSubmitPost} className="space-y-6">
                            <div><label className="block text-lg font-medium text-text-secondary mb-2">1. المحتوى</label><textarea value={newPost.prompt} onChange={(e) => setNewPost(p => ({...p, prompt: e.target.value}))} placeholder="اكتب وصفًا للمحتوى المطلوب..." className="w-full p-3 bg-input-bg text-text-primary rounded-md border border-border-color focus:ring-accent focus:border-accent transition" rows={3} disabled={newPost.useAutomationData}></textarea><div className="flex items-center mt-3"><input type="checkbox" id="auto-data" checked={newPost.useAutomationData} onChange={e => setNewPost(p => ({...p, useAutomationData: e.target.checked}))} className="ml-2 w-4 h-4 text-accent bg-gray-100 border-gray-300 rounded focus:ring-accent dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"/><label htmlFor="auto-data" className="text-sm font-medium text-text-primary">استخدام بيانات الأتمتة (لتوليد فكرة فريدة)</label></div></div>
                            <div><h3 className="text-lg font-medium text-text-secondary mb-3">2. نوع المخرج</h3><div className="grid grid-cols-2 gap-4"> {[ { type: ContentType.IMAGE, label: 'صورة', icon: <ImageIcon/> }, { type: ContentType.VIDEO, label: 'فيديو', icon: <VideoIcon/> }, ].map(item => ( <button type="button" key={item.type} onClick={() => setNewPost(p => ({...p, type: item.type}))} className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all duration-200 ${ newPost.type === item.type ? 'border-accent bg-accent/20 text-text-primary' : 'border-border-color hover:border-accent/50 text-text-secondary' }`}> {item.icon} <span className="mt-2 font-semibold">{item.label}</span> </button> ))} </div></div>
                            <div><h3 className="text-lg font-medium text-text-secondary mb-3">3. منصات النشر</h3><div className="grid grid-cols-2 sm:grid-cols-3 gap-3">{connectedPlatforms.map(p => (<label key={p.id} className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-all ${newPost.platforms.includes(p.id) ? 'border-accent bg-accent/20' : 'border-border-color'}`}><input type="checkbox" className="hidden" checked={newPost.platforms.includes(p.id)} onChange={() => handlePlatformToggle(p.id)}/>{p.icon}<span className="mr-3 font-semibold text-text-primary">{p.name}</span></label>))}</div>{connectedPlatforms.length === 0 && <p className="text-sm text-center text-text-secondary mt-2">لم تقم بربط أي حسابات بعد. اذهب إلى الإعدادات للبدء.</p>}</div>
                            <div><label htmlFor="schedule-time" className="block text-lg font-medium text-text-secondary mb-2">4. وقت النشر</label><input type="datetime-local" id="schedule-time" value={newPost.scheduledAt} onChange={(e) => setNewPost(p => ({...p, scheduledAt: e.target.value}))} className="w-full p-3 bg-input-bg text-text-primary rounded-md border border-border-color focus:ring-accent focus:border-accent transition"/></div>
                            {/* Advanced Options */}
                            <div className="border-t border-border-color pt-4"><button type="button" onClick={() => setShowAdvanced(!showAdvanced)} className="flex justify-between items-center w-full text-lg font-medium text-text-secondary mb-2"><span>خيارات متقدمة</span><ChevronDownIcon className={`w-6 h-6 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} /></button>{showAdvanced && (<div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-primary rounded-lg animate-fade-in" style={{animationDuration: '0.3s'}}><div><label htmlFor="text-model-select" className="block text-sm font-medium text-text-primary mb-2">نموذج إنشاء النص</label><select id="text-model-select" value={newPost.textModel} onChange={(e) => setNewPost(p => ({...p, textModel: e.target.value as SupportedApiKeyType}))} className="w-full p-2 bg-input-bg text-text-primary rounded-md border border-border-color focus:ring-accent focus:border-accent transition">{availableProviders.map(p => (<option key={p.id} value={p.id}>{p.name}</option>))}</select></div><div><label htmlFor="image-model-select" className="block text-sm font-medium text-text-primary mb-2">نموذج إنشاء الصور</label><select id="image-model-select" value={newPost.imageModel} onChange={(e) => setNewPost(p => ({...p, imageModel: e.target.value as SupportedApiKeyType}))} className="w-full p-2 bg-input-bg text-text-primary rounded-md border border-border-color focus:ring-accent focus:border-accent transition">{availableProviders.map(p => (<option key={p.id} value={p.id}>{p.name}</option>))}</select></div></div>)}</div>
                            <div className="flex justify-end items-center space-x-4 space-x-reverse pt-4 border-t border-border-color"><button type="button" onClick={() => setIsModalOpen(false)} className="py-2 px-5 rounded-lg text-text-primary bg-primary hover:bg-border-color/50 font-semibold transition-colors">إلغاء</button><button type="submit" className="py-2 px-5 rounded-lg bg-accent text-white font-bold hover:brightness-90 transition-all">{editingPost ? 'حفظ التعديلات' : 'جدولة الآن'}</button></div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Scheduling;