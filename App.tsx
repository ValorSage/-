
import React, { useState, useEffect, useCallback } from 'react';
import type { VocabularyItem } from './types';
import { fetchVocabulary } from './services/geminiService';
import Loader from './components/Loader';
import Flashcard from './components/Flashcard';
import Feedback from './components/Feedback';
import Navigation from './components/Navigation';

const App: React.FC = () => {
    const [vocabulary, setVocabulary] = useState<VocabularyItem[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [userInput, setUserInput] = useState('');
    const [feedbackMessage, setFeedbackMessage] = useState('');
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [isRevealed, setIsRevealed] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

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
        setIsRevealed(false);
        const currentWord = vocabulary[currentIndex];
        const correctAnswer = currentWord.translation.trim().toLowerCase();
        const userAnswer = userInput.trim().toLowerCase();

        if (userAnswer === correctAnswer) {
            setIsCorrect(true);
            setFeedbackMessage('إجابة صحيحة! أحسنت!');
        } else {
            setIsCorrect(false);
            setFeedbackMessage('إجابة خاطئة، حاول مرة أخرى.');
        }
    };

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
        <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
            <header className="text-center mb-8">
                <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 dark:text-white">أتقن الإنجليزية</h1>
                <p className="text-lg text-slate-600 dark:text-slate-400 mt-2">عزز مفرداتك بطريقة ممتعة</p>
            </header>
            
            <main className="w-full max-w-md mx-auto">
                <Flashcard
                    word={currentWord.word}
                    userInput={userInput}
                    onInputChange={(e) => setUserInput(e.target.value)}
                    onSubmit={handleCheckAnswer}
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
                />

                <footer className="text-center mt-8 text-slate-500 dark:text-slate-400">
                     {currentIndex + 1} / {vocabulary.length}
                </footer>
            </main>
        </div>
    );
};

export default App;