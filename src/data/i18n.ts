import type { LanguageCode } from '@/types';

export interface LanguagePack {
  code: LanguageCode;
  nativeName: string;
  shortLabel: string;
  notice?: string;
  strings: Record<string, string>;
}

export const LANGUAGE_PACKS: Record<LanguageCode, LanguagePack> = {
  en: {
    code: 'en',
    nativeName: 'English',
    shortLabel: 'EN',
    strings: {
      'nav.home': 'Home',
      'nav.about': 'About Us',
      'nav.treatments': 'Treatments',
      'nav.experts': 'Our Experts',
      'nav.blogs': 'Blogs',
      'nav.events': 'Events',
      'nav.prevention': 'Cancer Prevention',
      'nav.stories': 'Patient Stories',
      'nav.contact': 'Contact',
      'cta.book': 'Book Appointment',
      'cta.explore': 'Explore Our Treatments',
      'hero.eyebrow': 'Comprehensive Oncology & Supportive Care · Pune',
      'hero.headline': 'Compassionate Cancer Care. Advanced Treatment. Hope for Every Journey.',
      'hero.description':
        'At Renatus Cancer Centre, we bring together medical expertise, personalised care and compassionate support to help patients and families navigate their cancer journey.',
      'finalCta.headline': 'Your Journey to Better Care Starts Here.',
    },
  },
  mr: {
    code: 'mr',
    nativeName: 'मराठी',
    shortLabel: 'मर',
    notice: 'मराठी भाषा सक्रिय — मुख्य नेव्हिगेशन व शीर्षक मराठीत आहेत; सविस्तर क्लिनिकल माहिती इंग्रजीत उपलब्ध आहे.',
    strings: {
      'nav.home': 'मुख्यपृष्ठ',
      'nav.about': 'आमच्याबद्दल',
      'nav.treatments': 'उपचार',
      'nav.experts': 'तज्ज्ञ डॉक्टर',
      'nav.blogs': 'ब्लॉग',
      'nav.events': 'उपक्रम',
      'nav.prevention': 'कर्करोग प्रतिबंध',
      'nav.stories': 'रुग्णांचे अनुभव',
      'nav.contact': 'संपर्क',
      'cta.book': 'अपॉइंटमेंट घ्या',
      'cta.explore': 'उपचार पहा',
      'hero.eyebrow': 'समग्र कर्करोग उपचार व सहाय्यक सेवा · पुणे',
      'hero.headline': 'संवेदनशील कर्करोग उपचार. प्रगत वैद्यकीय सेवा. प्रत्येक प्रवासासाठी नवी आशा.',
      'hero.description':
        'रेनाटस कॅन्सर सेंटरमध्ये आम्ही वैद्यकीय कौशल्य, वैयक्तिक उपचार आणि सहानुभूतीपूर्ण आधाराचा संगम घडवून रुग्ण व त्यांच्या कुटुंबियांना प्रत्येक टप्प्यावर मार्गदर्शन करतो.',
      'finalCta.headline': 'उत्तम आरोग्याच्या दिशेने तुमचा प्रवास येथून सुरू होतो.',
    },
  },
  hi: {
    code: 'hi',
    nativeName: 'हिन्दी',
    shortLabel: 'हिं',
    notice: 'हिन्दी भाषा सक्रिय — मुख्य नेविगेशन एवं शीर्षक हिन्दी में हैं; विस्तृत चिकित्सीय विवरण अंग्रेज़ी में उपलब्ध हैं।',
    strings: {
      'nav.home': 'होम',
      'nav.about': 'हमारे बारे में',
      'nav.treatments': 'उपचार',
      'nav.experts': 'विशेषज्ञ चिकित्सक',
      'nav.blogs': 'ब्लॉग',
      'nav.events': 'कार्यक्रम',
      'nav.prevention': 'कैंसर रोकथाम',
      'nav.stories': 'मरीजों के अनुभव',
      'nav.contact': 'संपर्क',
      'cta.book': 'अपॉइंटमेंट बुक करें',
      'cta.explore': 'उपचार देखें',
      'hero.eyebrow': 'समग्र कैंसर देखभाल और सहायक चिकित्सा · पुणे',
      'hero.headline': 'संवेदनशील कैंसर देखभाल। उन्नत उपचार। हर सफ़र के लिए नई उम्मीद।',
      'hero.description':
        'रेनाटस कैंसर सेंटर में हम चिकित्सा विशेषज्ञता, व्यक्तिगत देखभाल और सहानुभूतिपूर्ण सहयोग को साथ लाकर मरीजों और उनके परिवारों का मार्गदर्शन करते हैं।',
      'finalCta.headline': 'बेहतर देखभाल की आपकी यात्रा यहीं से शुरू होती है।',
    },
  },
};
