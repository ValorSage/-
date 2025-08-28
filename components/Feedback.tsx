import React from 'react';

interface FeedbackProps {
    feedbackMessage: string;
    isCorrect: boolean | null;
    isRevealed: boolean;
    correctAnswer: string;
    exampleSentence: string;
    arabicDefinition: string;
    alternativeTranslations?: string[];
}

const Feedback: React.FC<FeedbackProps> = ({ feedbackMessage, isCorrect, isRevealed, correctAnswer, exampleSentence, arabicDefinition, alternativeTranslations }) => {
    if (isCorrect === null && !isRevealed) {
        return null;
    }

    const baseClasses = "w-full mt-6 p-4 rounded-lg text-center transition-all duration-300";
    const correctClasses = "bg-green-100 dark:bg-green-900 border border-green-400 dark:border-green-600 text-green-800 dark:text-green-200";
    const incorrectClasses = "bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-600 text-red-800 dark:text-red-200";
    const revealedClasses = "bg-blue-100 dark:bg-blue-900 border border-blue-400 dark:border-blue-600 text-blue-800 dark:text-blue-200";

    const getFeedbackClasses = () => {
        if (isRevealed) return revealedClasses;
        if (isCorrect === true) return correctClasses;
        if (isCorrect === false) return incorrectClasses;
        return "";
    };

    return (
        <div className={`${baseClasses} ${getFeedbackClasses()}`}>
            <p className="font-bold text-lg mb-2">{feedbackMessage}</p>
            {(isCorrect === false || isRevealed) && (
                <div className="mt-2 space-y-3 text-right pr-4">
                     <div>
                        <p><span className="font-semibold">الترجمة الصحيحة:</span> <span className="font-bold">{correctAnswer}</span></p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">تأكد من الهجاء وعلامات التشكيل إن وجدت.</p>
                    </div>

                    {alternativeTranslations && alternativeTranslations.length > 0 && (
                         <div>
                            <p className="font-semibold">ترجمات أخرى مقبولة:</p>
                            <ul className="list-disc list-inside">
                                {alternativeTranslations.map((alt, index) => (
                                    <li key={index} className="font-medium">{alt}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <p><span className="font-semibold">الشرح:</span> {arabicDefinition}</p>
                </div>
            )}
            <p className="mt-3 text-md italic text-slate-600 dark:text-slate-400 text-left pl-4" lang="en">"{exampleSentence}"</p>
        </div>
    );
};

export default Feedback;
