
import React from 'react';

export type Tab = 'vocabulary' | 'alphabet';

interface TabsProps {
    activeTab: Tab;
    onTabChange: (tab: Tab) => void;
}

const Tabs: React.FC<TabsProps> = ({ activeTab, onTabChange }) => {
    const getButtonClasses = (tabName: Tab) => {
        const baseClasses = "px-6 py-2 text-lg font-semibold rounded-t-lg transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-opacity-50";
        if (activeTab === tabName) {
            return `${baseClasses} bg-slate-100 dark:bg-slate-900 border-x border-t border-slate-300 dark:border-slate-600 text-sky-600 dark:text-sky-400`;
        }
        return `${baseClasses} bg-slate-200 dark:bg-slate-700 border-x border-t border-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600`;
    };

    return (
        <nav className="flex justify-center -mb-px z-10">
            <button
              onClick={() => onTabChange('vocabulary')}
              className={getButtonClasses('vocabulary')}
              role="tab"
              aria-selected={activeTab === 'vocabulary'}
              aria-controls="vocabulary-panel"
              id="vocabulary-tab"
            >
                المفردات
            </button>
            <button
              onClick={() => onTabChange('alphabet')}
              className={getButtonClasses('alphabet')}
              role="tab"
              aria-selected={activeTab === 'alphabet'}
              aria-controls="alphabet-panel"
              id="alphabet-tab"
            >
                الأحرف الأبجدية
            </button>
        </nav>
    );
};

export default Tabs;
