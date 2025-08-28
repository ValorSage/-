
import React from 'react';

interface FlashcardProps {
    word: string;
    userInput: string;
    onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onSubmit: (e: React.FormEvent) => void;
    isInputInvalid: boolean;
    isCorrect: boolean | null;
}

const Flashcard: React.FC<FlashcardProps> = ({ word, userInput, onInputChange, onSubmit, isInputInvalid, isCorrect }) => {

    const handlePlayAudio = () => {
        if (!('speechSynthesis' in window)) {
            alert("عذراً، متصفحك لا يدعم خاصية النطق.");
            return;
        }

        // Cancel any ongoing speech to prevent overlap
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(word);
        utterance.lang = 'en-US';
        utterance.rate = 0.9; // A slightly slower rate can help with clarity for learners

        const performSpeech = () => {
            const voices = window.speechSynthesis.getVoices();
            // Prefer a "Google" voice for quality, but fall back to any available English voice
            let englishVoice = voices.find(voice => voice.lang.startsWith('en-') && voice.name.includes('Google'));
            if (!englishVoice) {
                englishVoice = voices.find(voice => voice.lang.startsWith('en-'));
            }

            if (englishVoice) {
                utterance.voice = englishVoice;
            }
            
            // Speak the word
            window.speechSynthesis.speak(utterance);
        };

        // Voices may load asynchronously. We check if they are loaded,
        // and if not, we wait for the `onvoiceschanged` event to fire.
        if (window.speechSynthesis.getVoices().length === 0) {
            window.speechSynthesis.onvoiceschanged = performSpeech;
        } else {
            // If voices are already available, speak immediately.
            performSpeech();
        }
    };

    const handleSpellWord = () => {
        if (!('speechSynthesis' in window)) {
            alert("عذراً، متصفحك لا يدعم خاصية النطق.");
            return;
        }

        // Cancel any ongoing speech to prevent overlap
        window.speechSynthesis.cancel();

        const letters = word.split('');
        let currentIndex = 0;

        const speakNextLetter = () => {
            // Stop if we've reached the end of the word or if speech was cancelled
            if (currentIndex >= letters.length) {
                return;
            }

            const letter = letters[currentIndex];
            
            // Handle spaces with a pause instead of trying to speak them
            if (letter.trim() === '') {
                currentIndex++;
                setTimeout(speakNextLetter, 250); // 250ms pause for a space
                return;
            }

            const utterance = new SpeechSynthesisUtterance(letter);
            utterance.lang = 'en-US';
            utterance.rate = 0.8; // Speak letters more slowly

            // When one letter finishes, proceed to the next
            utterance.onend = () => {
                currentIndex++;
                speakNextLetter();
            };
            
            const voices = window.speechSynthesis.getVoices();
            let englishVoice = voices.find(voice => voice.lang.startsWith('en-') && voice.name.includes('Google'));
            if (!englishVoice) {
                englishVoice = voices.find(voice => voice.lang.startsWith('en-'));
            }

            if (englishVoice) {
                utterance.voice = englishVoice;
            }

            window.speechSynthesis.speak(utterance);
        };

        // Ensure voices are loaded before starting the spelling sequence
        if (window.speechSynthesis.getVoices().length === 0) {
            window.speechSynthesis.onvoiceschanged = speakNextLetter;
        } else {
            speakNextLetter();
        }
    };


    return (
        <div className={`w-full bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 text-center transition-transform duration-300 ease-in-out ${isCorrect ? 'scale-105' : ''}`}>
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
                <button
                    onClick={handleSpellWord}
                    className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-opacity-60 transition-colors"
                    aria-label={`تهجئة كلمة "${word}"`}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                        <path d="M3.5 15.5l1.5 -6l1.5 6" />
                        <path d="M4 13h2" />
                        <path d="M10 16v-8h2.5a1.5 1.5 0 0 1 0 3h-2.5v5" />
                        <path d="M10 13h1.5" />
                        <path d="M18.5 15.5l1.5 -6l1.5 6" />
                        <path d="M19 13h2" />
                    </svg>
                </button>
            </div>
            <form onSubmit={onSubmit}>
                <input
                    type="text"
                    value={userInput}
                    onChange={onInputChange}
                    placeholder="اكتب الترجمة هنا..."
                    className={`w-full px-4 py-3 text-lg border-2 rounded-lg bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-transparent transition-all ${
                        isInputInvalid
                            ? 'border-red-500 dark:border-red-500 ring-2 ring-red-500/50'
                            : 'border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-sky-500'
                    }`}
                    dir="rtl"
                    aria-invalid={isInputInvalid}
                />
                {isInputInvalid && <p className="text-red-500 dark:text-red-400 text-sm mt-2 text-right">الرجاء إدخال إجابة.</p>}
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
