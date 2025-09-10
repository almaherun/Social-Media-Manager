import React, { useState } from 'react';
import { ApiKey, ContentType } from '../types';
import { generateText, generateImage, generateVideo } from '../services/geminiService';
import { PostIcon, ImageIcon, VideoIcon, SparklesIcon, CopyIcon, CheckIcon } from '../components/icons/Icons';

interface CreateContentProps {
    apiKeys: ApiKey[];
}

const CreateContent: React.FC<CreateContentProps> = ({ apiKeys }) => {
    const [contentType, setContentType] = useState<ContentType>(ContentType.POST);
    const [prompt, setPrompt] = useState('');
    const [generatedContent, setGeneratedContent] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);
    const [videoProgress, setVideoProgress] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!prompt.trim()) {
            setError('يرجى إدخال وصف للمحتوى المطلوب.');
            return;
        }

        setIsLoading(true);
        setError(null);
        setGeneratedContent(null);
        setCopied(false);
        setVideoProgress(null);

        try {
            let result: string;
            if (contentType === ContentType.POST) {
                result = await generateText(prompt);
            } else if (contentType === ContentType.IMAGE) {
                result = await generateImage(prompt);
            } else if (contentType === ContentType.VIDEO) {
                result = await generateVideo(prompt, setVideoProgress);
            } else {
                setError('نوع المحتوى غير مدعوم.');
                setIsLoading(false);
                return;
            }
            setGeneratedContent(result);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('حدث خطأ غير متوقع أثناء إنشاء المحتوى.');
            }
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleCopy = () => {
        if (generatedContent && contentType === ContentType.POST) {
            navigator.clipboard.writeText(generatedContent);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };
    
    const renderResult = () => {
        if (isLoading) {
            if (contentType === ContentType.VIDEO) {
                return (
                    <div className="w-full bg-primary p-6 rounded-lg flex flex-col items-center justify-center min-h-[300px] space-y-4">
                        <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-lg font-semibold text-text-primary">جاري إنشاء الفيديو...</p>
                        <p className="text-text-secondary text-center">{videoProgress || "يرجى الانتظار، قد تستغرق هذه العملية عدة دقائق."}</p>
                    </div>
                );
            }
            return (
                <div className="w-full bg-primary p-6 rounded-lg animate-pulse">
                    <div className="h-4 bg-secondary rounded w-1/4 mb-4"></div>
                    <div className="h-3 bg-secondary rounded w-full mb-2"></div>
                    <div className="h-3 bg-secondary rounded w-full mb-2"></div>
                    <div className="h-3 bg-secondary rounded w-3/4"></div>
                </div>
            );
        }

        if (error) {
            return <div className="bg-red-500/10 text-red-500 p-4 rounded-lg text-center">{error}</div>;
        }

        if (!generatedContent) {
            return (
                 <div className="text-center py-10 bg-primary rounded-lg">
                    <p className="text-text-secondary">ستظهر النتائج هنا بعد الإنشاء.</p>
                </div>
            );
        }

        if (contentType === ContentType.POST) {
            return (
                <div className="bg-primary p-6 rounded-lg relative">
                    <button onClick={handleCopy} className="absolute top-4 left-4 p-2 rounded-full text-text-secondary hover:bg-secondary hover:text-accent transition-colors" aria-label="نسخ النص">
                        {copied ? <CheckIcon className="w-5 h-5 text-green-500" /> : <CopyIcon className="w-5 h-5" />}
                    </button>
                    <p className="text-text-primary whitespace-pre-wrap">{generatedContent}</p>
                </div>
            );
        }

        if (contentType === ContentType.IMAGE) {
            return (
                <div className="bg-primary p-4 rounded-lg">
                    <img src={generatedContent} alt={prompt} className="rounded-md max-w-full mx-auto" />
                </div>
            );
        }

        if (contentType === ContentType.VIDEO) {
            return (
                <div className="bg-primary p-4 rounded-lg">
                    <video src={generatedContent} controls className="rounded-md w-full mx-auto" autoPlay loop>
                        متصفحك لا يدعم عرض الفيديو.
                    </video>
                </div>
            );
        }

        return null;
    };


    const tabs = [
        { type: ContentType.POST, label: 'منشور', icon: <PostIcon className="w-5 h-5" /> },
        { type: ContentType.IMAGE, label: 'صورة', icon: <ImageIcon className="w-5 h-5" /> },
        { type: ContentType.VIDEO, label: 'فيديو', icon: <VideoIcon className="w-5 h-5" /> },
    ];

    return (
        <div className="animate-fade-in space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-text-primary">إنشاء محتوى جديد</h1>
                <p className="text-text-secondary">استخدم الذكاء الاصطناعي لإنشاء منشورات، صور، وفيديوهات جذابة.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Controls */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-secondary p-6 rounded-lg shadow-xl">
                        <h2 className="text-xl font-bold mb-4 text-text-primary">1. اختر نوع المحتوى</h2>
                        <div className="grid grid-cols-3 gap-2 bg-primary p-1 rounded-lg">
                            {tabs.map(tab => (
                                <button
                                    key={tab.type}
                                    onClick={() => {
                                        setContentType(tab.type);
                                        setGeneratedContent(null);
                                        setError(null);
                                    }}
                                    className={`flex flex-col sm:flex-row items-center justify-center p-3 rounded-md transition-colors text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed ${
                                        contentType === tab.type
                                            ? 'bg-accent text-white'
                                            : 'text-text-secondary hover:bg-border-color/50'
                                    }`}
                                >
                                    {tab.icon}
                                    <span className="mt-1 sm:mt-0 sm:mr-2">{tab.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-secondary p-6 rounded-lg shadow-xl">
                        <h2 className="text-xl font-bold mb-4 text-text-primary">2. اكتب طلبك</h2>
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder={`مثال: ${contentType === ContentType.IMAGE ? 'صورة قط يرتدي نظارة شمسية' : (contentType === ContentType.VIDEO ? 'فيديو قصير عن تموجات الماء بالأبيض والأسود' : 'اكتب منشورًا عن أهمية التسويق الرقمي')}`}
                            className="w-full p-3 h-40 bg-input-bg text-text-primary rounded-md border border-border-color focus:ring-accent focus:border-accent transition"
                        />
                    </div>
                    
                    <button
                        onClick={handleGenerate}
                        disabled={isLoading}
                        className="w-full bg-accent text-white font-bold py-4 px-6 rounded-lg shadow-lg hover:brightness-90 transition-all duration-300 flex items-center justify-center disabled:bg-gray-500 disabled:cursor-not-allowed text-lg"
                    >
                        <SparklesIcon className="w-6 h-6" />
                        <span className="mr-2">{isLoading ? 'جاري الإنشاء...' : 'إنشاء'}</span>
                    </button>
                </div>

                {/* Results */}
                <div className="lg:col-span-2">
                    <div className="bg-secondary p-6 rounded-lg shadow-xl min-h-[400px]">
                         <h2 className="text-xl font-bold mb-4 text-text-primary">3. النتائج</h2>
                         {renderResult()}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateContent;