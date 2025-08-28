import React from 'react';

interface NavigationProps {
    onPrev: () => void;
    onNext: () => void;
    onReveal: () => void;
    onShuffle: () => void;
    isFirst: boolean;
    isLast: boolean;
}

const NavButton: React.FC<{ 
    onClick: () => void; 
    disabled?: boolean; 
    children: React.ReactNode;
    className?: string;
    icon?: React.ReactNode;
}> = ({ onClick, disabled = false, children, className = '', icon }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className={`flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white rounded-lg transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-opacity-50 disabled:bg-slate-400 disabled:dark:bg-slate-600 disabled:cursor-not-allowed disabled:scale-100 disabled:opacity-60 ${className}`}
    >
        {children}
        {icon}
    </button>
);


const Navigation: React.FC<NavigationProps> = ({ onPrev, onNext, onReveal, onShuffle, isFirst, isLast }) => {
    // In RTL, "Previous" should have a right-pointing arrow.
    const prevIcon = (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
    );

    // In RTL, "Next" should have a left-pointing arrow.
    const nextIcon = (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
    );
    
    // Lightbulb icon for "Reveal".
    const revealIcon = (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
         <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
    );

    // Shuffle icon
    const shuffleIcon = (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 12l-4-4m4 4l4-4m-6 8v4m0-4H5m2 0h4M17 8v12m0-12l-4 4m4-4l4 4m-6-8V4m0 4h-2m2 0h4" />
      </svg>
    );
    
    return (
        <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
            <NavButton onClick={onPrev} disabled={isFirst} className="bg-slate-500 hover:bg-slate-600 focus:ring-slate-400" icon={prevIcon}>
                السابق
            </NavButton>
            <NavButton onClick={onNext} disabled={isLast} className="bg-slate-500 hover:bg-slate-600 focus:ring-slate-400" icon={nextIcon}>
                التالي
            </NavButton>
            <NavButton onClick={onReveal} className="bg-amber-500 hover:bg-amber-600 focus:ring-amber-400" icon={revealIcon}>
                كشف الإجابة
            </NavButton>
            <NavButton onClick={onShuffle} className="bg-purple-500 hover:bg-purple-600 focus:ring-purple-400" icon={shuffleIcon}>
                خلط عشوائي
            </NavButton>
        </div>
    );
};

export default Navigation;