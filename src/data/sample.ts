import { DischargeData } from '../types/discharge';

export const DEMO_DATA: Record<string, DischargeData> = {
  en: {
    diagnosisTitle: "Heart Attack",
    diagnosisSubtitle: "Acute Myocardial Infarction (Heart Attack)",
    admissionDetails: "Mr. Kumar was admitted on March 5 with chest pain and diagnosed with a heart attack. He underwent a coronary angioplasty with stent placement. He is now stable and being discharged with medication and lifestyle modifications.",
    patientName: "Ramesh Kumar",
    doctorName: "Dr. Anita Sharma, Cardiology",
    dischargeDate: "March 10, 2026",
    
    todaysActions: [
      { id: '1', text: "Take Aspirin 75mg with breakfast", time: "8:00 AM", iconType: "pill" },
      { id: '2', text: "Take Atorvastatin 40mg with breakfast", time: "8:00 AM", iconType: "pill" },
      { id: '3', text: "Walk slowly for 10 minutes indoors", time: "10:00 AM", iconType: "activity" },
      { id: '4', text: "Take Clopidogrel 75mg after lunch", time: "1:00 PM", iconType: "pill" },
      { id: '5', text: "Check blood pressure and record", time: "6:00 PM", iconType: "heart" },
      { id: '6', text: "Take Metoprolol 25mg before bed", time: "9:00 PM", iconType: "pill" },
    ],

    emergencySigns: [
      "Chest pain or tightness that doesn't go away in 5 minutes",
      "Sudden difficulty breathing or shortness of breath",
      "Pain spreading to your left arm, jaw, or back",
      "Feeling faint, dizzy, or losing consciousness",
      "Sudden severe headache with no known cause",
      "Swelling in your legs or feet that gets worse quickly"
    ],

    thisWeek: [
      { day: "Thursday", text: "Blood test — INR and Lipid Panel at local lab", iconType: "lab" },
      { day: "Friday", text: "Follow-up call with Dr. Sharma's office", iconType: "phone" },
      { day: "Saturday", text: "Begin 15-minute outdoor walks if feeling comfortable", iconType: "activity" },
      { day: "Sunday", text: "Weigh yourself and record", iconType: "weight" }
    ],

    diet: {
      encouraged: [
        "Fruits and vegetables — at least 5 servings daily",
        "Whole grains — brown rice, oats, whole wheat roti",
        "Lean proteins — fish, dal, chicken (no skin)",
        "Healthy fats — olive oil, nuts in moderation",
        "Plenty of water — aim for 8 glasses a day"
      ],
      avoid: [
        "Fried and oily foods — pakoras, samosas, puris",
        "Excess salt — no added salt at the table",
        "Red meat and processed meats",
        "Sugary drinks and sweets in large amounts",
        "Alcohol — avoid completely for now"
      ]
    },

    medicines: [
      { name: "Aspirin", dose: "75 mg", when: "Morning, with food", purpose: "Prevents blood clots near the stent", important: "Do not stop without asking your doctor" },
      { name: "Clopidogrel (Plavix)", dose: "75 mg", when: "After lunch", purpose: "Prevents blood clots near the stent", important: "Must continue for at least 12 months" },
      { name: "Atorvastatin (Lipitor)", dose: "40 mg", when: "Morning, with food", purpose: "Lowers cholesterol to protect your heart", important: "Report any unusual muscle pain" },
      { name: "Metoprolol", dose: "25 mg", when: "Before bed", purpose: "Slows heart rate and lowers blood pressure", important: "Don't stop suddenly — taper off with doctor" },
      { name: "Ramipril", dose: "2.5 mg", when: "Morning", purpose: "Protects heart and lowers blood pressure", important: "Unclear", isUnclear: true }
    ],

    followUps: [
      { type: "Cardiologist", doctor: "Dr. Anita Sharma", location: "Apollo Hospital, OPD Block B, Room 204", date: "March 24, 2026", time: "10:30 AM", purpose: "Bring blood test reports. Discuss activity level." },
      { type: "General Physician", doctor: "Dr. Rajiv Menon", location: "Location unclear from your document. Please check your original papers.", date: "April 2, 2026", time: "Time unclear", purpose: "Routine review of medications and blood pressure.", isLocationUnclear: true, isTimeUnclear: true }
    ],

    activity: {
      encouraged: [
        "Slow walking indoors — start with 10 minutes, increase gradually",
        "Light stretching and deep breathing exercises",
        "Climbing stairs slowly — one flight, once or twice a day",
        "Light household chores — folding clothes, watering plants"
      ],
      avoid: [
        "Heavy lifting — nothing over 5 kg for 4-6 weeks",
        "Strenuous exercise — running, gym, cycling",
        "Driving — avoid for at least 2 weeks",
        "Sexual activity — discuss timing with your doctor"
      ]
    },

    caregivers: [
      { text: "Help organize medicines in a daily pill box to avoid missed doses" },
      { text: "Accompany the patient on short walks for motivation and safety" },
      { text: "Monitor for warning signs — chest pain, breathlessness, unusual fatigue" },
      { text: "Keep emergency numbers saved on your phone (112, hospital, cardiologist)" },
      { text: "Encourage small, frequent meals rather than large heavy ones" },
      { text: "Help track blood pressure and weight in a notebook or app" },
      { text: "Be patient — recovery can feel slow, and emotional support matters a lot" }
    ],

    importantTips: [
      "Carry your discharge summary and latest prescriptions to all medical appointments.",
      "If you experience any chest pain that feels like your heart attack, use your prescribed emergency medicine and call 112 immediately.",
      "Do not lift anything heavier than 5kg (like a full bucket of water) for the next 4-6 weeks to let your chest heal.",
      "Avoid traveling long distances or flying until cleared by your cardiologist."
    ]
  },
  hi: {
    diagnosisTitle: "हार्ट अटैक",
    diagnosisSubtitle: "एक्यूट मायोकार्डियल इन्फ्रक्शन (हार्ट अटैक)",
    admissionDetails: "श्री कुमार को 5 मार्च को सीने में दर्द के साथ भर्ती कराया गया था और उन्हें हार्ट अटैक का पता चला था। उनकी कोरोनरी एंजियोप्लास्टी की गई और स्टेंट लगाया गया। अब वह स्थिर हैं और उन्हें दवा और जीवनशैली में बदलाव के साथ छुट्टी दी जा रही है।",
    patientName: "रमेश कुमार",
    doctorName: "डॉ. अनीता शर्मा, कार्डियोलॉजी",
    dischargeDate: "10 मार्च, 2026",
    
    todaysActions: [
      { id: '1', text: "नाश्ते के साथ एस्पिरिन 75mg लें", time: "8:00 AM", iconType: "pill" },
      { id: '2', text: "नाश्ते के साथ एटोरवास्टेटिन 40mg लें", time: "8:00 AM", iconType: "pill" },
      { id: '3', text: "घर के अंदर 10 मिनट तक धीरे-धीरे चलें", time: "10:00 AM", iconType: "activity" },
      { id: '4', text: "दोपहर के भोजन के बाद क्लोपिडोग्रेल 75mg लें", time: "1:00 PM", iconType: "pill" },
      { id: '5', text: "ब्लड प्रेशर की जांच करें और रिकॉर्ड करें", time: "6:00 PM", iconType: "heart" },
      { id: '6', text: "सोने से पहले मेटोप्रोलोल 25mg लें", time: "9:00 PM", iconType: "pill" },
    ],

    emergencySigns: [
      "सीने में दर्द या जकड़न जो 5 मिनट में दूर नहीं होती है",
      "अचानक सांस लेने में कठिनाई या सांस फूलना",
      "आपके बाएं हाथ, जबड़े या पीठ तक फैलने वाला दर्द",
      "बेहोश होना, चक्कर आना, या होश खो देना",
      "अचानक गंभीर सिरदर्द जिसका कोई ज्ञात कारण न हो",
      "आपके पैरों या पंजों में सूजन जो तेजी से बदतर हो जाती है"
    ],

    thisWeek: [
      { day: "गुरुवार", text: "रक्त परीक्षण - स्थानीय लैब में INR और लिपिड पैनल", iconType: "lab" },
      { day: "शुक्रवार", text: "डॉ. शर्मा के कार्यालय के साथ फॉलो-अप कॉल", iconType: "phone" },
      { day: "शनिवार", text: "अगर सहज महसूस हो तो 15 मिनट बाहर टहलना शुरू करें", iconType: "activity" },
      { day: "रविवार", text: "अपना वजन करें और रिकॉर्ड करें", iconType: "weight" }
    ],

    diet: {
      encouraged: [
        "फल और सब्जियां — रोजाना कम से कम 5 सर्विंग",
        "साबुत अनाज — ब्राउन राइस, ओट्स, साबुत गेहूं की रोटी",
        "लीन प्रोटीन — मछली, दाल, चिकन (बिना त्वचा के)",
        "स्वस्थ वसा — जैतून का तेल, सीमित मात्रा में नट्स",
        "पर्याप्त पानी — दिन में 8 गिलास का लक्ष्य रखें"
      ],
      avoid: [
        "तले हुए और तैलीय खाद्य पदार्थ — पकोड़े, समोसे, पूड़ी",
        "अतिरिक्त नमक — मेज पर ऊपर से नमक न डालें",
        "रेड मीट और प्रसंस्कृत मीट",
        "मीठे पेय और बहुत अधिक मात्रा में मिठाइयाँ",
        "शराब — अभी के लिए पूरी तरह से बचें"
      ]
    },

    medicines: [
      { name: "एस्पिरिन", dose: "75 mg", when: "सुबह, भोजन के साथ", purpose: "स्टेंट के पास रक्त के थक्के रोकता है", important: "अपने डॉक्टर से पूछे बिना बंद न करें" },
      { name: "क्लोपिडोग्रेल (प्लाविक्स)", dose: "75 mg", when: "दोपहर के भोजन के बाद", purpose: "स्टेंट के पास रक्त के थक्के रोकता है", important: "कम से कम 12 महीने तक जारी रखना चाहिए" },
      { name: "एटोरवास्टेटिन (लिपिटर)", dose: "40 mg", when: "सुबह, भोजन के साथ", purpose: "आपके दिल की रक्षा के लिए कोलेस्ट्रॉल कम करता है", important: "किसी भी असामान्य मांसपेशियों के दर्द की रिपोर्ट करें" },
      { name: "मेटोप्रोलोल", dose: "25 mg", when: "सोने से पहले", purpose: "हृदय गति को धीमा करता है और रक्तचाप को कम करता है", important: "अचानक बंद न करें - डॉक्टर के साथ कम करें" },
      { name: "रैमीप्रिल", dose: "2.5 mg", when: "सुबह", purpose: "दिल की रक्षा करता है और रक्तचाप को कम करता है", important: "अस्पष्ट", isUnclear: true }
    ],

    followUps: [
      { type: "कार्डियोलॉजिस्ट", doctor: "डॉ. अनीता शर्मा", location: "अपोलो अस्पताल, ओपीडी ब्लॉक बी, कमरा 204", date: "24 मार्च, 2026", time: "10:30 पूर्वाह्न", purpose: "रक्त परीक्षण की रिपोर्ट लाएं। गतिविधि स्तर पर चर्चा करें।" },
      { type: "जनरल फिजिशियन", doctor: "डॉ. राजीव मेनन", location: "आपके दस्तावेज़ से स्थान अस्पष्ट है। कृपया अपने मूल कागजात जांचें।", date: "2 अप्रैल, 2026", time: "समय अस्पष्ट", purpose: "दवाओं और रक्तचाप की नियमित समीक्षा।", isLocationUnclear: true, isTimeUnclear: true }
    ],

    activity: {
      encouraged: [
        "घर के अंदर धीमी गति से चलना - 10 मिनट से शुरू करें, धीरे-धीरे बढ़ाएं",
        "हल्का खिंचाव और गहरी साँस लेने के व्यायाम",
        "धीरे-धीरे सीढ़ियाँ चढ़ना - एक उड़ान, दिन में एक या दो बार",
        "हल्के घरेलू काम - कपड़े तहाने, पौधों को पानी देने"
      ],
      avoid: [
        "भारी सामान उठाना - 4-6 सप्ताह के लिए 5 किलो से अधिक कुछ नहीं",
        "कठोर व्यायाम - दौड़ना, जिम, साइकिल चलाना",
        "ड्राइविंग - कम से कम 2 सप्ताह तक बचें",
        "यौन गतिविधि - अपने डॉक्टर के साथ समय पर चर्चा करें"
      ]
    },

    caregivers: [
      { text: "कमी खुराक से बचने के लिए दैनिक गोली बॉक्स में दवाओं को व्यवस्थित करने में सहायता करें" },
      { text: "प्रेरणा और सुरक्षा के लिए छोटी सैर पर रोगी का साथ दें" },
      { text: "पहरेदारी के संकेतों की निगरानी करें - सीने में दर्द, सांस फूलना, असामान्य थकान" },
      { text: "अपने फोन पर आपातकालीन नंबर सहेज कर रखें (112, अस्पताल, कार्डियोलॉजिस्ट)" },
      { text: "बड़े भारी भोजन के बजाय छोटे, लगातार भोजन को प्रोत्साहित करें" },
      { text: "नोटबुक या ऐप में रक्तचाप और वजन को ट्रैक करने में सहायता करें" },
      { text: "धैर्य रखें - रिकवरी धीमी लग सकती है, और भावनात्मक समर्थन बहुत मायने रखता है" }
    ],

    importantTips: [
      "अपनी डिस्चार्ज समरी और नवीनतम नुस्खे सभी मेडिकल अपॉइंटमेंट पर साथ रखें।",
      "यदि आपको सीने में कोई ऐसा दर्द महसूस होता है जो आपके दिल के दौरे जैसा लगता है, तो अपनी निर्धारित आपातकालीन दवा का उपयोग करें और तुरंत 112 पर कॉल करें।",
      "अपनी छाती को ठीक होने देने के लिए अगले 4-6 सप्ताह तक 5 किलो (जैसे पानी से भरी बाल्टी) से भारी कोई चीज न उठाएं।",
      "अपने हृदय रोग विशेषज्ञ द्वारा स्पष्ट किए जाने तक लंबी दूरी की यात्रा करने या उड़ान भरने से बचें।"
    ]
  },
  ta: {
    diagnosisTitle: "மாரடைப்பு",
    diagnosisSubtitle: "கடுமையான மாரடைப்பு (Acute Myocardial Infarction)",
    admissionDetails: "திரு. குமார் மார்ச் 5 ஆம் தேதி நெஞ்சு வலியுடன் அனுமதிக்கப்பட்டு அவருக்கு மாரடைப்பு இருப்பது கண்டறியப்பட்டது. அவருக்கு ஸ்டென்ட் பிளேஸ்மென்டுடன் கரோனரி ஆஞ்சியோபிளாஸ்டி செய்யப்பட்டது. அவர் இப்போது சீராக உள்ளார், மேலும் மருந்து மற்றும் வாழ்க்கைமுறை மாற்றங்களுடன் டிஸ்சார்ஜ் செய்யப்படுகிறார்.",
    patientName: "ரமேஷ் குமார்",
    doctorName: "டாக்டர் அனிதா சர்மா, இருதயவியல்",
    dischargeDate: "மார்ச் 10, 2026",
    
    todaysActions: [
      { id: '1', text: "காலை உணவோடு ஆஸ்பிரின் 75mg எடுக்கவும்", time: "8:00 AM", iconType: "pill" },
      { id: '2', text: "காலை உணவோடு அட்டார்வாஸ்டாடின் 40mg எடுக்கவும்", time: "8:00 AM", iconType: "pill" },
      { id: '3', text: "உள்ளே 10 நிமிடம் மெதுவாக நடக்கவும்", time: "10:00 AM", iconType: "activity" },
      { id: '4', text: "மதிய உணவிற்குப் பிறகு க்ளோபிடோக்ரெல் 75mg எடுக்கவும்", time: "1:00 PM", iconType: "pill" },
      { id: '5', text: "இரத்த அழுத்தத்தை சரிபார்த்து பதிவு செய்யவும்", time: "6:00 PM", iconType: "heart" },
      { id: '6', text: "உறங்குவதற்கு முன் மெட்டோப்ரோலால் 25mg எடுக்கவும்", time: "9:00 PM", iconType: "pill" },
    ],

    emergencySigns: [
      "5 நிமிடங்களில் குறையாத நெஞ்சு வலி அல்லது இறுக்கம்",
      "திடீரென மூச்சு விடுவதில் சிரமம் அல்லது மூச்சுத் திணறல்",
      "உங்கள் இடது கை, தாடை அல்லது முதுகுக்கு பரவும் வலி",
      "மயக்கம், தலைசுற்றல் அல்லது சுயநினைவை இழத்தல்",
      "தெரியாத காரணத்துடன் திடீர் கடுமையான தலைவலி",
      "உங்கள் கால்கள் அல்லது பாதங்களில் வீக்கம் விரைவாக மோசமாகிறது"
    ],

    thisWeek: [
      { day: "வியாழன்", text: "இரத்த பரிசோதனை - உள்ளூர் ஆய்வகத்தில் INR மற்றும் லிப்பிட் பேனல்", iconType: "lab" },
      { day: "வெள்ளி", text: "டாக்டர் சர்மாவின் அலுவலகத்துடன் ஃபாலோ-அப் அழைப்பு", iconType: "phone" },
      { day: "சனி", text: "வசதியாக உணர்ந்தால் 15 நிமிடம் வெளியே நடக்கத் தொடங்கவும்", iconType: "activity" },
      { day: "ஞாயிறு", text: "உங்கள் எடையை சரிபார்த்து பதிவு செய்யவும்", iconType: "weight" }
    ],

    diet: {
      encouraged: [
        "பழங்கள் மற்றும் காய்கறிகள் — தினமும் குறைந்தது 5 பரிமாறல்கள்",
        "முழு தானியங்கள் — பழுப்பு அரிசி, ஓட்ஸ், கோதுமை ரொட்டி",
        "மெலிந்த புரதங்கள் — மீன், பருப்பு, கோழி (தோல் இல்லாமல்)",
        "ஆரோக்கியமான கொழுப்புகள் — ஆலிவ் எண்ணெய், மிதமான அளவில் நட்ஸ்",
        "நிறைய தண்ணீர் — ஒரு நாளைக்கு 8 டம்ளர் அருந்தவும்"
      ],
      avoid: [
        "வறுத்த மற்றும் எண்ணெய் உணவுகள் — பக்கோடா, சமோசா, பூரி",
        "அதிக உப்பு — சாப்பாட்டில் சேர்த்து உப்பு சேர்க்க வேண்டாம்",
        "சிவப்பு இறைச்சி மற்றும் பதப்படுத்தப்பட்ட இறைச்சிகள்",
        "சர்க்கரை பானங்கள் மற்றும் அதிக அளவு இனிப்புகள்",
        "மது — இப்போது முழுமையாக தவிர்க்கவும்"
      ]
    },

    medicines: [
      { name: "ஆஸ்பிரின்", dose: "75 mg", when: "காலையில், உணவோடு", purpose: "ஸ்டென்ட் அருகே இரத்தக் கட்டிகளைத் தடுக்கிறது", important: "உங்கள் மருத்துவரிடம் கேட்காமல் நிறுத்த வேண்டாம்" },
      { name: "க்ளோபிடோக்ரெல் (பிளாவிக்ஸ்)", dose: "75 mg", when: "மதிய உணவிற்குப் பிறகு", purpose: "ஸ்டென்ட் அருகே இரத்தக் கட்டிகளைத் தடுக்கிறது", important: "குறைந்தது 12 மாதங்களுக்கு தொடர வேண்டும்" },
      { name: "அடோர்வாஸ்டாடின் (லிபிடர்)", dose: "40 mg", when: "காலையில், உணவோடு", purpose: "உங்கள் இதயத்தைப் பாதுகாக்க கொலஸ்ட்ராலைக் குறைக்கிறது", important: "ஏதேனும் அசாதாரண தசை வலியைப் புகாரளிக்கவும்" },
      { name: "மெட்டோப்ராலோல்", dose: "25 mg", when: "தூங்கும் முன்", purpose: "இதயத் துடிப்பைக் குறைத்து இரத்த அழுத்தத்தைக் குறைக்கிறது", important: "திடீரென நிறுத்த வேண்டாம் - மருத்துவருடன் சேர்ந்து குறைக்கவும்" },
      { name: "ராமிபிரில்", dose: "2.5 mg", when: "காலை", purpose: "இதயத்தைப் பாதுகாத்து இரத்த அழுத்தத்தைக் குறைக்கிறது", important: "தெளிவாக இல்லை", isUnclear: true }
    ],

    followUps: [
      { type: "இதயவியலாளர்", doctor: "டாக்டர் அனிதா சர்மா", location: "அப்பல்லோ மருத்துவமனை, ஓபிடி பிளாக் பி, அறை 204", date: "மார்ச் 24, 2026", time: "காலை 10:30", purpose: "இரத்த பரிசோதனை அறிக்கைகளை கொண்டு வாருங்கள். செயல்பாட்டு நிலை குறித்து விவாதிக்கவும்." },
      { type: "பொது மருத்துவர்", doctor: "டாக்டர் ராஜீவ் மேனன்", location: "உங்கள் ஆவணத்திலிருந்து இருப்பிடம் தெளிவாக இல்லை. தயவுசெய்து உங்கள் அசல் காகிதங்களைச் சரிபார்க்கவும்.", date: "ஏப்ரல் 2, 2026", time: "நேரம் தெளிவாக இல்லை", purpose: "மருந்துகள் மற்றும் இரத்த அழுத்தத்தின் வழக்கமான ஆய்வு.", isLocationUnclear: true, isTimeUnclear: true }
    ],

    activity: {
      encouraged: [
        "உள்ளே மெதுவாக நடப்பது - 10 நிமிடங்களுடன் தொடங்கி, படிப்படியாக அதிகரிக்கவும்",
        "லேசான நீட்சி மற்றும் ஆழ்ந்த சுவாசம்",
        "மெதுவாக படிக்கட்டுகளில் ஏறுதல் - ஒரு முறை அல்லது இரண்டு முறை",
        "லேசான வீட்டு வேலைகள் - துணிகளை மடிப்பது, செடிகளுக்கு தண்ணீர் பாய்ச்சுவது"
      ],
      avoid: [
        "கனமான தூக்குதல் - 4-6 வாரங்களுக்கு 5 கிலோவுக்கு மேல் எதுவும் இல்லை",
        "கடினமான உடற்பயிற்சி - ஓட்டம், உடற்பயிற்சிக் கூடம், சைக்கிள் ஓட்டுதல்",
        "வாகனம் ஓட்டுதல் - குறைந்தது 2 வாரங்களுக்கு தவிர்க்கவும்",
        "உடலுறவு - உங்கள் மருத்துவரிடம் நேரத்தை விவாதிக்கவும்"
      ]
    },

    caregivers: [
      { text: "தவறவிட்ட அளவுகளைத் தவிர்க்க தினசரி மாத்திரை பெட்டியில் மருந்துகளை ஒழுங்கமைக்க உதவுங்கள்" },
      { text: "உந்துதல் மற்றும் பாதுகாப்பிற்கான குறுகிய நடைகளில் நோயாளியுடன் செல்லுங்கள்" },
      { text: "எச்சரிக்கை அறிகுறிகளைக் கண்காணிக்கவும் - நெஞ்சு வலி, மூச்சுத் திணறல், அசாதாரண சோர்வு" },
      { text: "உங்கள் தொலைபேசியில் அவசரகால எண்களைச் சேமித்து வைக்கவும் (112, மருத்துவமனை, இதயவியலாளர்)" },
      { text: "பெரிய கனமான உணவை விட சிறிய, அடிக்கடி உணவை ஊக்குவிக்கவும்" },
      { text: "நோட்புக் அல்லது பயன்பாட்டில் இரத்த அழுத்தம் மற்றும் எடையைக் கண்காணிக்க உதவுங்கள்" },
      { text: "பொறுமையாக இருங்கள் - மீட்பு மெதுவாக உணரலாம், மற்றும் உணர்ச்சிபூர்வமான ஆதரவு முக்கியமானது" }
    ],

    importantTips: [
      "உங்கள் டிஸ்சார்ஜ் சுருக்கம் மற்றும் சமீபத்திய மருந்து சீட்டுகளை அனைத்து மருத்துவ சந்திப்புகளுக்கும் எடுத்துச் செல்லவும்.",
      "உங்கள் மாரடைப்பைப் போன்ற நெஞ்சு வலியை நீங்கள் அனுபவித்தால், நீங்கள் பரிந்துரைத்த அவசர மருந்தைப் பயன்படுத்தவும், உடனடியாக 112 ஐ அழைக்கவும்.",
      "உங்கள் மார்பு குணமடைய அனுமதிக்க அடுத்த 4-6 வாரங்களுக்கு 5 கிலோவுக்கு மேல் (தண்ணீர் நிரம்பிய வாளி போன்ற) கனமான எதையும் தூக்க வேண்டாம்.",
      "உங்கள் இருதயநோய் நிபுணரால் அனுமதி அளிக்கப்படும் வரை நீண்ட தூரம் பயணம் செய்வதையோ அல்லது விமானத்தில் பறப்பதையோ தவிர்க்கவும்."
    ]
  }
};
