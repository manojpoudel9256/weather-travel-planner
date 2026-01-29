import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../utils/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    // Default to Japanese as per original app, or check browser preference could be an option.
    // Let's stick to 'ja' default for continuity, or user preference.
    const [language, setLanguage] = useState('ja');

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === 'ja' ? 'en' : 'ja'));
    };

    const t = (key, ...args) => {
        let translation = translations[language][key] || key;

        // Simple interpolation for arguments like {0}, {1} etc.
        args.forEach((arg, index) => {
            translation = translation.replace(`{${index}}`, arg);
        });

        return translation;
    };

    const value = {
        language,
        toggleLanguage,
        t
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
