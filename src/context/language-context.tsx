
'use client';

import React, { createContext, useState, ReactNode, useContext } from 'react';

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
    "Welcome back, here's your fleet overview.": "Welcome back, here's your fleet overview.",
    "Active Shipments": "Active Shipments",
    "Currently on the move": "Currently on the move",
    "Vehicles on Road": "Vehicles on Road",
    "Total active vehicles": "Total active vehicles",
    "Pending Payments": "Pending Payments",
    "Awaiting settlement": "Awaiting settlement",
    "Maintenance Alerts": "Maintenance Alerts",
    "Vehicles needing attention": "Vehicles needing attention",
    "Recent Shipments": "Recent Shipments",
    "Top Rated Drivers": "Top Rated Drivers",
    "Last month's most hired drivers with 4+ stars.": "Last month's most hired drivers with 4+ stars.",
    "Live Fleet View": "Live Fleet View",
    "Map Placeholder": "Map Placeholder"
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
    "Welcome back, here's your fleet overview.": "वापस स्वागत है, यहाँ आपके बेड़े का अवलोकन है।",
    "Active Shipments": "सक्रिय शिपमेंट",
    "Currently on the move": "वर्तमान में चल रहे हैं",
    "Vehicles on Road": "सड़क पर वाहन",
    "Total active vehicles": "कुल सक्रिय वाहन",
    "Pending Payments": "लंबित भुगतान",
    "Awaiting settlement": "निपटान की प्रतीक्षा है",
    "Maintenance Alerts": "रखरखाव अलर्ट",
    "Vehicles needing attention": "वाहनों पर ध्यान देने की आवश्यकता है",
    "Recent Shipments": "हाल के शिपमेंट",
    "Top Rated Drivers": "टॉप रेटेड ड्राइवर",
    "Last month's most hired drivers with 4+ stars.": "पिछले महीने 4+ स्टार वाले सबसे ज्यादा काम पर रखे गए ड्राइवर।",
    "Live Fleet View": "लाइव फ्लीट व्यू",
    "Map Placeholder": "नक्शा प्लेसहोल्डर"
  },
  pa: {
    'Dashboard': 'ਡੈਸ਼ਬੋਰਡ',
    'Shipments': 'ਸ਼ਿਪਮੈਂਟਸ',
    'AI Routes': 'ਏਆਈ ਰੂਟਸ',
    'Maintenance': 'ਰखरखाव',
    'Documents': 'ਦਸਤਾਵੇਜ਼',
    'Payments': 'ਭੁਗਤਾਨ',
    'Predictive Maintenance': 'ਭਵਿੱਖਬਾਣੀ ਸੰਭਾਲ',
    'AI Route Optimization': 'ਏਆਈ ਰੂਟ ਅਨੁਕੂਲਨ',
    'Digital Documents': 'ਡਿਜੀਟਲ ਦਸਤਾਵੇਜ਼',
    "Welcome back, here's your fleet overview.": "ਜੀ ਆਇਆਂ ਨੂੰ, ਇੱਥੇ ਤੁਹਾਡੇ ਫਲੀਟ ਦੀ ਸੰਖੇਪ ਜਾਣਕਾਰੀ ਹੈ।",
    "Active Shipments": "ਸਰਗਰਮ ਸ਼ਿਪਮੈਂਟ",
    "Currently on the move": "ਇਸ ਵੇਲੇ ਚਲ ਰਹੇ ਹਨ",
    "Vehicles on Road": "ਸੜਕ 'ਤੇ ਵਾਹਨ",
    "Total active vehicles": "ਕੁੱਲ ਸਰਗਰਮ ਵਾਹਨ",
    "Pending Payments": "ਬਕਾਇਆ ਭੁਗਤਾਨ",
    "Awaiting settlement": "ਨਿਪਟਾਰੇ ਦੀ ਉਡੀਕ ਹੈ",
    "Maintenance Alerts": "ਰੱਖ-ਰਖਾਅ ਚੇਤਾਵਨੀਆਂ",
    "Vehicles needing attention": "ਧਿਆਨ ਦੇਣ ਦੀ ਲੋੜ ਵਾਲੇ ਵਾਹਨ",
    "Recent Shipments": "ਹਾਲੀਆ ਸ਼ਿਪਮੈਂਟਸ",
    "Top Rated Drivers": "ਪ੍ਰਮੁੱਖ ਦਰਜਾ ਪ੍ਰਾਪਤ ਡਰਾਈਵਰ",
    "Last month's most hired drivers with 4+ stars.": "ਪਿਛਲੇ ਮਹੀਨੇ 4+ ਸਟਾਰਾਂ ਵਾਲੇ ਸਭ ਤੋਂ ਵੱਧ ਨਿਯੁਕਤ ਕੀਤੇ ਗਏ ਡਰਾਈਵਰ।",
    "Live Fleet View": "ਲਾਈਵ ਫਲੀਟ ਵਿਯੂ",
    "Map Placeholder": "ਨਕਸ਼ਾ ਪਲੇਸਹੋਲਡਰ"
  },
  ta: {
    'Dashboard': 'டாஷ்போர்டு',
    'Shipments': 'ஏற்றுமதிகள்',
    'AI Routes': 'AI வழிகள்',
    'Maintenance': 'பராமரிப்பு',
    'Documents': 'ஆவணங்கள்',
    'Payments': 'பணம் செலுத்துதல்',
    'Predictive Maintenance': 'முன்கணிப்பு பராமரிப்பு',
    'AI Route Optimization': 'AI வழி tối ưu hóa',
    'Digital Documents': 'டிஜிட்டல் ஆவணங்கள்',
    "Welcome back, here's your fleet overview.": "மீண்டும் வருக, இங்கே உங்கள் கடற்படையின் கண்ணோட்டம் உள்ளது.",
    "Active Shipments": "செயலில் உள்ள ஏற்றுமதிகள்",
    "Currently on the move": "தற்போது நகர்வில் உள்ளது",
    "Vehicles on Road": "சாலையில் வாகனங்கள்",
    "Total active vehicles": "மொத்த செயலில் உள்ள வாகனங்கள்",
    "Pending Payments": "நிலுவையில் உள்ள கொடுப்பனவுகள்",
    "Awaiting settlement": "தீர்வுக்காக காத்திருக்கிறது",
    "Maintenance Alerts": "பராமரிப்பு எச்சரிக்கைகள்",
    "Vehicles needing attention": "கவனம் தேவைப்படும் வாகனங்கள்",
    "Recent Shipments": "சமீபத்திய ஏற்றுமதிகள்",
    "Top Rated Drivers": "சிறந்த மதிப்பிடப்பட்ட ஓட்டுநர்கள்",
    "Last month's most hired drivers with 4+ stars.": "கடந்த மாதம் 4+ நட்சத்திரங்களுடன் அதிகம் பணியமர்த்தப்பட்ட ஓட்டுநர்கள்.",
    "Live Fleet View": "நேரடி கடற்படை பார்வை",
    "Map Placeholder": "வரைபட ஒதுக்கிடம்"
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
    "Welcome back, here's your fleet overview.": "తిరిగి స్వాగతం, ఇక్కడ మీ ఫ్లీట్ యొక్క అవలోకనం ఉంది.",
    "Active Shipments": "క్రియాశీల రవాణా",
    "Currently on the move": "ప్రస్తుతం కదులుతోంది",
    "Vehicles on Road": "రహదారిపై వాహనాలు",
    "Total active vehicles": "మొత్తం క్రియాశీల వాహనాలు",
    "Pending Payments": "పెండింగ్ చెల్లింపులు",
    "Awaiting settlement": "సెటిల్మెంట్ కోసం వేచి ఉంది",
    "Maintenance Alerts": "నిర్వహణ హెచ్చరికలు",
    "Vehicles needing attention": "శ్రద్ధ అవసరమైన వాహనాలు",
    "Recent Shipments": "ఇటీవలి రవాణా",
    "Top Rated Drivers": "టాప్ రేటెడ్ డ్రైవర్లు",
    "Last month's most hired drivers with 4+ stars.": "గత నెలలో 4+ నక్షత్రాలతో అత్యధికంగా నియమించబడిన డ్రైవర్లు.",
    "Live Fleet View": "లైవ్ ఫ్లీట్ వీక్షణ",
    "Map Placeholder": "మ్యాప్ ప్లేస్హోల్డర్"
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
    "Welcome back, here's your fleet overview.": "परत स्वागत आहे, येथे आपल्या ताफ्याचा आढावा आहे.",
    "Active Shipments": "सक्रिय शिपमेंट्स",
    "Currently on the move": "सध्या चालू आहे",
    "Vehicles on Road": "रस्त्यावरील वाहने",
    "Total active vehicles": "एकूण सक्रिय वाहने",
    "Pending Payments": "प्रलंबित देयके",
    "Awaiting settlement": "तोडणीसाठी प्रलंबित",
    "Maintenance Alerts": "देखभाल सूचना",
    "Vehicles needing attention": "लक्ष देण्याची गरज असलेली वाहने",
    "Recent Shipments": "अलीकडील शिपमेंट्स",
    "Top Rated Drivers": "टॉप रेटेड ड्रायव्हर्स",
    "Last month's most hired drivers with 4+ stars.": "गेल्या महिन्यात 4+ स्टार्स असलेले सर्वाधिक नियुक्त केलेले ड्रायव्हर्स.",
    "Live Fleet View": "थेट फ्लीट दृश्य",
    "Map Placeholder": " नकाशा प्लेसहोल्डर"
  },
};

type LanguageContextType = {
  language: string;
  setLanguage: (language: string) => void;
  t: (key: string) => string;
};

export const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key: string) => translations.en[key] || key,
});

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState('en');

  const t = (key: string) => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  const value = {
    language,
    setLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
