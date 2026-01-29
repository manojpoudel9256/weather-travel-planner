import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Globe } from 'lucide-react';

const LanguageToggle = () => {
    const { language, toggleLanguage } = useLanguage();

    return (
        <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-full transition-all backdrop-blur-sm border border-white/30"
            title="Switch Language"
        >
            <Globe className="w-4 h-4" />
            <span className="font-semibold text-sm">
                {language === 'ja' ? 'English' : '日本語'}
            </span>
        </button>
    );
};

export default LanguageToggle;
