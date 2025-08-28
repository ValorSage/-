
import React from 'react';

interface FlashcardProps {
    word: string;
    userInput: string;
    onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onSubmit: (e: React.FormEvent) => void;
}

const Flashcard: React.FC<FlashcardProps> = ({ word, userInput, onInputChange, onSubmit }) => {

    const handlePlayAudio = () => {
        if (!('speechSynthesis' in window)) {
            alert("عذراً، متصفحك لا يدعم خاصية النطق.");
            return;
        }

        // Cancel any previous speech
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(word);
        utterance.lang = 'en-US';
        utterance.rate = 0.9; // Slightly slower for clarity

        let voices = window.speechSynthesis.getVoices();
        let englishVoice = voices.find(voice => voice.lang.startsWith('en-') && voice.name.includes('Google'));
        
        // If a Google voice is not found, find any English voice
        if (!englishVoice) {
            englishVoice = voices.find(voice => voice.lang.startsWith('en-'));
        }

        if (englishVoice) {
            utterance.voice = englishVoice;
            window.speechSynthesis.speak(utterance);
        } else {
            // If voices are not loaded yet, wait for the event
            window.speechSynthesis.onvoiceschanged = () => {
                voices = window.speechSynthesis.getVoices();
                englishVoice = voices.find(voice => voice.lang.startsWith('en-'));
                if (englishVoice) {
                    utterance.voice = englishVoice;
                }
                window.speechSynthesis.speak(utterance);
            };
            // Fallback for browsers that might not fire the event consistently
            if(!voices.length) {
                 window.speechSynthesis.speak(utterance);
            }
        }
    };

    return (
        <div className="w-full bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
                <h2 className="text-5xl font-bold text-sky-500 dark:text-sky-400" lang="en">{word}</h2>
                <button
                    onClick={handlePlayAudio}
                    className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-opacity-60 transition-colors"
                    aria-label={`الاستماع لنطق كلمة "${word}"`}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    </svg>
                </button>
            </div>
            <form onSubmit={onSubmit}>
                <input
                    type="text"
                    value={userInput}
                    onChange={onInputChange}
                    placeholder="اكتب الترجمة هنا..."
                    className="w-full px-4 py-3 text-lg border-2 border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-shadow"
                    dir="rtl"
                />
                <button
                    type="submit"
                    className="w-full mt-4 bg-sky-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-opacity-50 transition-transform transform hover:scale-105"
                >
                    تحقق من الإجابة
                </button>
            </form>
        </div>
    );
};

export default Flashcard;
