
import React, { useState, useEffect, useRef } from 'react';
import { alphabetData, AlphabetLetter } from '../data/alphabetData';

const Alphabet: React.FC = () => {
    const [selectedLetter, setSelectedLetter] = useState<AlphabetLetter | null>(null);
    const [isPlayingAll, setIsPlayingAll] = useState(false);
    const [currentlySpeakingLetter, setCurrentlySpeakingLetter] = useState<string | null>(null);
    
    // Use a ref to hold the sequence index to avoid stale state in callbacks
    const sequenceIndex = useRef(0);

    const handleLetterClick = (letter: AlphabetLetter) => {
        // If "Play All" is active, stop it when a user interacts with a letter
        if (isPlayingAll) {
            window.speechSynthesis.cancel();
            setIsPlayingAll(false);
            setCurrentlySpeakingLetter(null);
        }
        setSelectedLetter(letter);
        speakLetter(letter.name);
    };
    
    // Preload voices and set up cleanup for speech synthesis
    useEffect(() => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.getVoices();
        }
        // Cleanup function to stop any speech when the component unmounts
        return () => {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
            }
        };
    }, []);

    const speakLetter = (name: string, onEndCallback?: () => void) => {
        if (!('speechSynthesis' in window)) {
            // If speech is not supported, call the callback immediately to not break the sequence
            if (onEndCallback) onEndCallback();
            return;
        }
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(name);
        utterance.lang = 'en-US';
        utterance.rate = 0.8;
        if (onEndCallback) {
            utterance.onend = onEndCallback;
        }

        const performSpeech = () => {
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

        if (window.speechSynthesis.getVoices().length === 0) {
            window.speechSynthesis.onvoiceschanged = performSpeech;
        } else {
            performSpeech();
        }
    };

    const playSequence = () => {
        // Check if the sequence should stop
        if (sequenceIndex.current >= alphabetData.length || !isPlayingAll) {
            setIsPlayingAll(false);
            setCurrentlySpeakingLetter(null);
            return;
        }

        const letter = alphabetData[sequenceIndex.current];
        setCurrentlySpeakingLetter(letter.letter);
        
        speakLetter(letter.name, () => {
            sequenceIndex.current++;
            playSequence();
        });
    };

    const handlePlayAll = () => {
        if (isPlayingAll) {
            window.speechSynthesis.cancel();
            setIsPlayingAll(false);
            setCurrentlySpeakingLetter(null);
        } else {
            setSelectedLetter(null); // Clear selection when starting sequence
            setIsPlayingAll(true);
            sequenceIndex.current = 0;
            // A small delay to allow state to update before speech starts
            setTimeout(() => playSequence(), 100);
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto" id="alphabet-panel" role="tabpanel" aria-labelledby="alphabet-tab">
            <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg min-h-[180px] flex items-center justify-center text-center">
                {selectedLetter ? (
                    <div>
                        <h2 className="text-8xl font-bold text-sky-500 dark:text-sky-400" lang="en">{selectedLetter.letter}</h2>
                        <p className="text-2xl mt-2 text-slate-700 dark:text-slate-300">الاسم: {selectedLetter.arabicName}</p>
                        <p className="mt-1 text-slate-500 dark:text-slate-400">{selectedLetter.pronunciationTip}</p>
                    </div>
                ) : (
                    <p className="text-xl text-slate-500 dark:text-slate-400">اختر حرفًا، أو اضغط على "تشغيل الكل" للاستماع إلى الأبجدية كاملة.</p>
                )}
            </div>
            
            <div className="text-center my-6">
                <button
                    onClick={handlePlayAll}
                    className="flex items-center justify-center gap-3 mx-auto px-6 py-3 text-lg font-medium text-white rounded-lg transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-opacity-50 bg-sky-500 hover:bg-sky-600 focus:ring-sky-400"
                    aria-live="polite"
                >
                    {isPlayingAll ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1zm4 0a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    )}
                    <span>{isPlayingAll ? 'إيقاف' : 'تشغيل الكل'}</span>
                </button>
            </div>
            
            <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-9 gap-3 text-center">
                {alphabetData.map((item) => {
                    const isSpeaking = currentlySpeakingLetter === item.letter;
                    return (
                        <button
                            key={item.letter}
                            onClick={() => handleLetterClick(item)}
                            className={`flex items-center justify-center gap-2 p-3 rounded-lg text-3xl font-bold text-slate-800 dark:text-slate-200 hover:bg-sky-500 hover:text-white dark:hover:bg-sky-500 transition-all transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                                isSpeaking 
                                ? '!bg-sky-500 !text-white scale-110 shadow-lg' 
                                : 'bg-slate-200 dark:bg-slate-700'
                            }`}
                            aria-label={`تعلم حرف ${item.letter}`}
                        >
                            {item.letter}
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                            </svg>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default Alphabet;
