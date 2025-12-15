
'use client';

import React, { createContext, useState, ReactNode } from 'react';

type Language = {
  code: string;
  name: string;
};

export const languages: Language[] = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ' },
  { code: 'ta', name: 'தமிழ்' },
  { code: 'te', name: 'తెలుగు' },
  { code: 'mr', name: 'मराठी' },
];

const translations: Record<string, Record<string, string>> = {
  en: {
    'Dashboard': 'Dashboard',
    'Shipments': 'Shipments',
    'AI Routes': 'AI Routes',
    'Maintenance': 'Maintenance',
    'Documents': 'Documents',
    'Payments': 'Payments',
    'Predictive Maintenance': 'Predictive Maintenance',
    'AI Route Optimization': 'AI Route Optimization',
    'Digital Documents': 'Digital Documents',
  },
  hi: {
    'Dashboard': 'डैशबोर्ड',
    'Shipments': 'शिपमेंट',
    'AI Routes': 'एआई रूट्स',
    'Maintenance': 'रखरखाव',
    'Documents': 'दस्तावेज़',
    'Payments': 'भुगतान',
    'Predictive Maintenance': 'अनुमानित रखरखाव',
    'AI Route Optimization': 'एआई रूट ऑप्टिमाइज़ेशन',
    'Digital Documents': 'डिजिटल दस्तावेज़',
  },
  pa: {
    'Dashboard': 'ਡੈਸ਼ਬੋਰਡ',
    'Shipments': 'ਸ਼ਿਪਮੈਂਟਸ',
    'AI Routes': 'ਏਆਈ ਰੂਟਸ',
    'Maintenance': 'ਰखरखाव',
    'Documents': 'ਦਸताਵੇਜ਼',
    'Payments': 'ਭੁਗਤਾਨ',
    'Predictive Maintenance': 'ਭਵਿੱਖਬਾਣੀ ਸੰਭाल',
    'AI Route Optimization': 'ਏਆਈ ਰੂટ ਅਨुकूलन',
    'Digital Documents': 'ਡਿਜੀਟਲ ਦਸਤਾਵੇਜ਼',
  },
  ta: {
    'Dashboard': 'டாஷ்போர்டு',
    'Shipments': 'ஏற்றுమதிகள்',
    'AI Routes': 'AI வழிகள்',
    'Maintenance': 'பராமரிப்பு',
    'Documents': 'ஆவணங்கள்',
    'Payments': 'பணம் செலுத்துதல்',
    'Predictive Maintenance': 'முன்கணிப்பு பராமரிப்பு',
    'AI Route Optimization': 'AI வழி tối ưu hóa',
    'Digital Documents': 'டிஜிட்டல் ஆவணங்கள்',
  },
  te: {
    'Dashboard': 'డాష్బోర్డ్',
    'Shipments': 'రవాణా',
    'AI Routes': 'AI మార్గాలు',
    'Maintenance': 'నిర్వహణ',
    'Documents': 'పత్రాలు',
    'Payments': 'చెల్లింపులు',
    'Predictive Maintenance': 'മുൻകൂട്ടി പ്രവചിക്കുന്ന പരിപാലന',
    'AI Route Optimization': 'AI మార్గం ఆప్టిమైజేషన్',
    'Digital Documents': 'డిజిటల్ పత్రాలు',
  },
  mr: {
    'Dashboard': 'डॅशबोर्ड',
    'Shipments': 'शिपमेंट्स',
    'AI Routes': 'एआय रूट्स',
    'Maintenance': 'देखभाल',
    'Documents': 'कागदपत्रे',
    'Payments': 'पेमेंट्स',
    'Predictive Maintenance': 'भविष्यसूचक देखभाल',
    'AI Route Optimization': 'एआय मार्ग ऑप्टिमायझेशन',
    'Digital Documents': 'डिजिटल कागदपत्रे',
  },
};

type LanguageContextType = {
  language: string;
  setLanguage: (language: string) => void;
  translations: Record<string, string>;
};

export const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  translations: translations.en,
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState('en');

  const value = {
    language,
    setLanguage,
    translations: translations[language] || translations.en,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
