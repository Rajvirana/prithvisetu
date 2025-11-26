import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navbar
      "nav.home": "Home",
      "nav.about": "About",
      "nav.join": "Join Community",
      
      // Hero Section
      "hero.title": "Building a Bridge to a Greener Future",
      "hero.subtitle": "Together, we sustain. Together, we thrive.",
      "hero.cta": "Get Started",
      
      // Info Cards
      "cards.title": "Why Sustainability Matters",
      "cards.card1.title": "Protect Our Planet",
      "cards.card1.desc": "Every action counts towards preserving Earth's natural resources and biodiversity for future generations.",
      "cards.card2.title": "Clean Energy Future",
      "cards.card2.desc": "Transitioning to renewable energy sources reduces carbon emissions and creates a healthier environment.",
      "cards.card3.title": "Community Impact",
      "cards.card3.desc": "Together we can build sustainable communities that thrive in harmony with nature.",
      
      // Footer
      "footer.tagline": "Building bridges to a sustainable tomorrow",
      "footer.rights": "All rights reserved."
    }
  },
  hi: {
    translation: {
      // Navbar
      "nav.home": "होम",
      "nav.about": "परिचय",
      "nav.join": "समुदाय में शामिल हों",
      
      // Hero Section
      "hero.title": "हरित भविष्य के लिए एक पुल का निर्माण",
      "hero.subtitle": "साथ मिलकर हम बनाए रखते हैं। साथ मिलकर हम फलते-फूलते हैं।",
      "hero.cta": "शुरू करें",
      
      // Info Cards
      "cards.title": "स्थिरता क्यों महत्वपूर्ण है",
      "cards.card1.title": "हमारे ग्रह की रक्षा करें",
      "cards.card1.desc": "भविष्य की पीढ़ियों के लिए पृथ्वी के प्राकृतिक संसाधनों और जैव विविधता को संरक्षित करने में प्रत्येक कार्य मायने रखता है।",
      "cards.card2.title": "स्वच्छ ऊर्जा भविष्य",
      "cards.card2.desc": "नवीकरणीय ऊर्जा स्रोतों में संक्रमण कार्बन उत्सर्जन को कम करता है और एक स्वस्थ वातावरण बनाता है।",
      "cards.card3.title": "सामुदायिक प्रभाव",
      "cards.card3.desc": "साथ मिलकर हम टिकाऊ समुदायों का निर्माण कर सकते हैं जो प्रकृति के साथ सामंजस्य में फलते-फूलते हैं।",
      
      // Footer
      "footer.tagline": "एक सतत कल के लिए पुल बना रहे हैं",
      "footer.rights": "सर्वाधिकार सुरक्षित।"
    }
  },
  mr: {
    translation: {
      // Navbar
      "nav.home": "मुख्यपृष्ठ",
      "nav.about": "माहिती",
      "nav.join": "समुदायात सामील व्हा",
      
      // Hero Section
      "hero.title": "हिरव्या भविष्यासाठी एक पूल तयार करत आहोत",
      "hero.subtitle": "एकत्र आम्ही टिकून राहतो. एकत्र आम्ही भरभराट करतो.",
      "hero.cta": "सुरुवात करा",
      
      // Info Cards
      "cards.title": "शाश्वतता का महत्त्वाची आहे",
      "cards.card1.title": "आपल्या ग्रहाचे संरक्षण करा",
      "cards.card1.desc": "भविष्यातील पिढ्यांसाठी पृथ्वीची नैसर्गिक संसाधने आणि जैवविविधता जतन करण्यासाठी प्रत्येक कृती महत्त्वाची आहे.",
      "cards.card2.title": "स्वच्छ ऊर्जा भविष्य",
      "cards.card2.desc": "नवीकरणीय ऊर्जा स्रोतांकडे संक्रमण कार्बन उत्सर्जन कमी करते आणि निरोगी वातावरण तयार करते.",
      "cards.card3.title": "समुदायावर परिणाम",
      "cards.card3.desc": "एकत्रितपणे आपण शाश्वत समुदाय तयार करू शकतो जे निसर्गाच्या सुसंवादात भरभराट करतात.",
      
      // Footer
      "footer.tagline": "शाश्वत उद्याचे पूल बांधत आहोत",
      "footer.rights": "सर्व हक्क राखीव."
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;


