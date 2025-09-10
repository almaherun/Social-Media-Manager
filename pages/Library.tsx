import React, { useState, useEffect, useCallback } from 'react';
import { ContentIdea } from '../types';
import { generateContentIdeas } from '../services/geminiService';
import { SparklesIcon, SaveIcon, CopyIcon, TrashIcon, CheckIcon } from '../components/icons/Icons';

const Library: React.FC = () => {
    const [baseText, setBaseText] = useState('');
    const [generatedIdeas, setGeneratedIdeas] = useState<Omit<ContentIdea, 'id'>[]>([]);
    const [savedIdeas, setSavedIdeas] = useState<ContentIdea[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    useEffect(() => {
        try {
            const storedIdeas = localStorage.getItem('savedContentIdeas');
            if (storedIdeas) {
                setSavedIdeas(JSON.parse(storedIdeas));
            }
        } catch (e) {
            console.error("Failed to load saved ideas from localStorage", e);
        }
    }, []);

    const handleGenerate = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        if (!baseText.trim()) {
            setError('يرجى إدخال موضوع لتوليد الأفكار.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setGeneratedIdeas([]);
        try {
            const ideas = await generateContentIdeas(baseText);
            setGeneratedIdeas(ideas);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('حدث خطأ غير متوقع.');
            }
        } finally {
            setIsLoading(false);
        }
    }, [baseText]);
    
    const handleSaveIdea = (idea: Omit<ContentIdea, 'id'>) => {
        const newIdea: ContentIdea = { ...idea, id: `idea-${Date.now()}` };
        const updatedSavedIdeas = [...savedIdeas, newIdea];
        setSavedIdeas(updatedSavedIdeas);
        localStorage.setItem('savedContentIdeas', JSON.stringify(updatedSavedIdeas));
    };

    const handleDeleteIdea = (id: string) => {
        const updatedSavedIdeas = savedIdeas.filter(idea => idea.id !== id);
        setSavedIdeas(updatedSavedIdeas);
        localStorage.setItem('savedContentIdeas', JSON.stringify(updatedSavedIdeas));
    };

    const handleCopy = (idea: ContentIdea) => {
        navigator.clipboard.writeText(idea.prompt);
        setCopiedId(idea.id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const IdeaCard = ({ idea, onSave, onDelete, onCopy, isSaved }: { idea: any, onSave?: (idea: any) => void, onDelete?: (id: string) => void, onCopy?: (idea: any) => void, isSaved: boolean }) => (
        <div className="bg-primary p-4 rounded-lg shadow-md border border-border-color/50 flex flex-col justify-between">
            <div>
                <span className="text-xs font-semibold bg-accent/20 text-accent py-1 px-2 rounded-full">{idea.category}</span>
                <p className="mt-3 text-text-primary">{idea.prompt}</p>
            </div>
            <div className="mt-4 flex justify-end space-x-2 space-x-reverse">
                {!isSaved && onSave && (
                    <button onClick={() => onSave(idea)} className="p-2 rounded-full text-text-secondary hover:bg-secondary hover:text-accent transition-colors" aria-label="حفظ الفكرة">
                        <SaveIcon className="w-5 h-5" />
                    </button>
                )}
                {isSaved && onDelete && onCopy && (
                    <>
                        <button onClick={() => onCopy(idea)} className="p-2 rounded-full text-text-secondary hover:bg-secondary hover:text-green-500 transition-colors" aria-label="نسخ الفكرة">
                            {copiedId === idea.id ? <CheckIcon className="w-5 h-5 text-green-500" /> : <CopyIcon className="w-5 h-5" />}
                        </button>
                        <button onClick={() => onDelete(idea.id)} className="p-2 rounded-full text-text-secondary hover:bg-secondary hover:text-red-500 transition-colors" aria-label="حذف الفكرة">
                            <TrashIcon className="w-5 h-5" />
                        </button>
                    </>
                )}
            </div>
        </div>
    );

    return (
        <div className="animate-fade-in space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-text-primary">مكتبة الأفكار</h1>
                <p className="text-text-secondary">ولّد أفكارًا جديدة للمحتوى واحفظها هنا للرجوع إليها لاحقًا.</p>
            </div>

            <div className="bg-secondary p-6 rounded-lg shadow-xl">
                <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-4 items-center">
                    <input
                        type="text"
                        value={baseText}
                        onChange={(e) => setBaseText(e.target.value)}
                        placeholder="أدخل موضوعًا أو كلمة مفتاحية (مثال: تسويق رقمي)"
                        className="flex-grow w-full p-3 bg-input-bg text-text-primary rounded-md border border-border-color focus:ring-accent focus:border-accent transition"
                    />
                    <button type="submit" disabled={isLoading} className="w-full sm:w-auto bg-accent text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:brightness-90 transition-all duration-300 flex items-center justify-center disabled:bg-gray-500 disabled:cursor-not-allowed">
                        <SparklesIcon className="w-5 h-5" />
                        <span className="mr-2">{isLoading ? 'جاري التوليد...' : 'ولّد أفكار'}</span>
                    </button>
                </form>
            </div>

            {error && <div className="bg-red-500/10 text-red-500 p-4 rounded-lg text-center">{error}</div>}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <section>
                    <h2 className="text-2xl font-bold mb-4 text-text-primary">الأفكار المولّدة</h2>
                    {isLoading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[...Array(4)].map((_, i) => (
                                <div key={i} className="bg-primary p-4 rounded-lg shadow-md border border-border-color/50 animate-pulse">
                                    <div className="h-4 bg-secondary rounded w-1/4 mb-4"></div>
                                    <div className="h-3 bg-secondary rounded w-full mb-2"></div>
                                    <div className="h-3 bg-secondary rounded w-3/4"></div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {generatedIdeas.length > 0 ? (
                            generatedIdeas.map((idea, index) => (
                                <IdeaCard key={index} idea={idea} onSave={handleSaveIdea} isSaved={false} />
                            ))
                        ) : (
                            <div className="md:col-span-2 text-center py-10 bg-primary rounded-lg">
                                <p className="text-text-secondary">لم يتم توليد أي أفكار بعد. ابدأ بكتابة موضوع أعلاه!</p>
                            </div>
                        )}
                        </div>
                    )}
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 text-text-primary">الأفكار المحفوظة</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {savedIdeas.length > 0 ? (
                        savedIdeas.map((idea) => (
                            <IdeaCard key={idea.id} idea={idea} onDelete={handleDeleteIdea} onCopy={handleCopy} isSaved={true} />
                        ))
                    ) : (
                        <div className="md:col-span-2 text-center py-10 bg-primary rounded-lg">
                            <p className="text-text-secondary">لا توجد أفكار محفوظة. قم بتوليد أفكار واحفظها هنا.</p>
                        </div>
                    )}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Library;
