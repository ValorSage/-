import React, { useState, useEffect, useCallback } from 'react';
import type { VocabularyItem } from './types';
import { fetchVocabulary } from './services/geminiService';
import Loader from './components/Loader';
import Flashcard from './components/Flashcard';
import Feedback from './components/Feedback';
import Navigation from './components/Navigation';
import Tabs, { Tab } from './components/Tabs';
import Alphabet from './components/Alphabet';

const App: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('vocabulary');
    const [vocabulary, setVocabulary] = useState<VocabularyItem[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [userInput, setUserInput] = useState('');
    const [feedbackMessage, setFeedbackMessage] = useState('');
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [isRevealed, setIsRevealed] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isInputInvalid, setIsInputInvalid] = useState(false);

    const loadVocabulary = useCallback(async () => {
        setIsLoading(true);
        try {
            const words = await fetchVocabulary();
            if (words && words.length > 0) {
                setVocabulary(words);
            } else {
                 setFeedbackMessage("لم نتمكن من تحميل مفردات جديدة. يرجى المحاولة مرة أخرى.");
            }
        } catch (error) {
            console.error("Failed to load vocabulary:", error);
            setFeedbackMessage("حدث خطأ أثناء تحميل المفردات.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadVocabulary();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    
    const resetStateForNewWord = () => {
        setUserInput('');
        setFeedbackMessage('');
        setIsCorrect(null);
        setIsRevealed(false);
        setIsInputInvalid(false);
    };

    const handleNext = () => {
        if (currentIndex < vocabulary.length - 1) {
            setCurrentIndex(currentIndex + 1);
            resetStateForNewWord();
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
            resetStateForNewWord();
        }
    };

    const handleReveal = () => {
        setIsRevealed(true);
        setIsCorrect(null);
        setFeedbackMessage('تم كشف الإجابة!');
    };

    const handleShuffle = () => {
        const array = [...vocabulary];
        // Fisher-Yates (aka Knuth) Shuffle
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        setVocabulary(array);
        setCurrentIndex(0);
        resetStateForNewWord();
    };


    const handleCheckAnswer = (e: React.FormEvent) => {
        e.preventDefault();

        if (userInput.trim() === '') {
            setIsInputInvalid(true);
            setFeedbackMessage('');
            setIsCorrect(null);
            return;
        }

        setIsInputInvalid(false);
        setIsRevealed(false);
        const currentWord = vocabulary[currentIndex];
        
        const userAnswer = userInput.trim().toLowerCase();
        const correctAnswer = currentWord.translation.trim().toLowerCase();
        // Also check against alternative translations
        const isAltCorrect = currentWord.alternativeTranslations
            ?.map(alt => alt.trim().toLowerCase())
            .includes(userAnswer) ?? false;

        if (userAnswer === correctAnswer || isAltCorrect) {
            setIsCorrect(true);
            setFeedbackMessage('إجابة صحيحة! أحسنت!');
        } else {
            setIsCorrect(false);
            setFeedbackMessage('إجابة غير صحيحة. لا بأس، استمر في المحاولة!');
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUserInput(e.target.value);
        if (isInputInvalid) {
            setIsInputInvalid(false);
        }
    };

    const renderVocabularyView = () => {
        if (isLoading) {
            return <Loader />;
        }

        if (vocabulary.length === 0) {
            return (
                <div className="flex items-center justify-center h-screen text-center text-xl text-red-500">
                    <p>فشل تحميل المفردات. يرجى التحقق من اتصالك بالإنترنت ومفتاح API الخاص بك.</p>
                </div>
            );
        }
        
        const currentWord = vocabulary[currentIndex];

        return (
            <div className="w-full max-w-md mx-auto" id="vocabulary-panel" role="tabpanel" aria-labelledby="vocabulary-tab">
                <Flashcard
                    word={currentWord.word}
                    userInput={userInput}
                    onInputChange={handleInputChange}
                    onSubmit={handleCheckAnswer}
                    isInputInvalid={isInputInvalid}
                    isCorrect={isCorrect}
                />
                
                <Navigation
                    onPrev={handlePrev}
                    onNext={handleNext}
                    onReveal={handleReveal}
                    onShuffle={handleShuffle}
                    isFirst={currentIndex === 0}
                    isLast={currentIndex === vocabulary.length - 1}
                />

                <Feedback
                    feedbackMessage={feedbackMessage}
                    isCorrect={isCorrect}
                    isRevealed={isRevealed}
                    correctAnswer={currentWord.translation}
                    exampleSentence={currentWord.example}
                    arabicDefinition={currentWord.arabicDefinition}
                    alternativeTranslations={currentWord.alternativeTranslations}
                />

                <footer className="text-center mt-8 text-slate-500 dark:text-slate-400">
                     {currentIndex + 1} / {vocabulary.length}
                </footer>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
            <header className="text-center mb-8">
                <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 dark:text-white">أتقن الإنجليزية</h1>
                <p className="text-lg text-slate-600 dark:text-slate-400 mt-2">عزز مفرداتك وأساسياتك بطريقة ممتعة</p>
            </header>
            
            <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
            
            <main className="w-full mt-8">
               {activeTab === 'vocabulary' ? renderVocabularyView() : <Alphabet />}
            </main>
        </div>
    );
};

export default App;
