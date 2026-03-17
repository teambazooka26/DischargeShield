import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// English
const en = {
  landing: {
    eyebrow: "AI-powered discharge translator",
    title: "Your hospital discharge papers, made simple.",
    subtitle: "Upload your paperwork and DischargeShield's AI will create a clear, easy-to-follow recovery plan for you and your caregivers.",
    uploadBtn: "Upload discharge paper →",
    demoBtn: "Try with sample data",
    secureText: "Your file is processed securely and is not stored.",
    dragDrop: "Drag & drop your discharge paper here",
    browse: "or click to browse your files",
    supports: "Supports PDF, PNG, JPG · Max 10MB · We don't store your data",
    or: "or",
    demoCardTitle: "Try with a sample discharge paper",
    demoCardDesc: "See how DischargeShield simplifies a real-world example",
    howItWorks: "HOW IT WORKS",
    everythingTitle: "Everything you need for a safer recovery",
    everythingSub: "DischargeShield reads your hospital paperwork and organizes the most important information into a plan you can actually follow.",
    feat1Title: "AI-Powered Translation",
    feat1Desc: "Converts complex medical jargon into clear, plain-language instructions anyone can follow.",
    feat2Title: "Medicine Schedule",
    feat2Desc: "Organizes all prescribed medicines with dosages, timing, and purpose in an easy-to-read format.",
    feat3Title: "Follow-Up Tracker",
    feat3Desc: "Lists all upcoming appointments, lab tests, and check-ups with dates and locations.",
    feat4Title: "Emergency Warnings",
    feat4Desc: "Highlights critical symptoms that need immediate medical attention, so you know when to act.",
    feat5Title: "Caregiver Mode",
    feat5Desc: "Provides helpful tips and a dedicated view for family members managing the patient's care.",
    feat6Title: "Multi-Language Support",
    feat6Desc: "Available in English, Hindi, Bengali, and Tamil to reach more patients and families."
  },
  dashboard: {
    listen: "Listen",
    download: "Download",
    share: "Share",
    simplifiedCarePlan: "SIMPLIFIED CARE PLAN",
    patient: "Patient",
    dischargedFrom: "Discharged from",
    dischargeDate: "Discharge date",
    basedOn: "Based on your uploaded discharge paperwork. Always follow your doctor's advice.",
    todaysActions: "Today's Actions",
    remaining: "{{count}} remaining",
    checkOff: "Check off each item as you complete it",
    whenToCall: "When to call 112 or go to the ER immediately",
    dontWait: "Don't wait — these symptoms need immediate attention.",
    thisWeek: "This Week",
    upcomingTasks: "Upcoming tasks and milestones for your first week home",
    dietGuidelines: "Diet Guidelines",
    simpleChanges: "Simple changes that support your heart recovery",
    encouraged: "Encouraged",
    avoid: "Avoid",
    dietFooter: "These guidelines are simplified from your discharge papers. Discuss any specific dietary needs with your doctor or a dietitian.",
    
    // New Sections
    medicineSchedule: "Medicine Schedule",
    medicineSub: "Take all medicines as prescribed. Never stop without asking your doctor.",
    thMedicine: "MEDICINE",
    thDose: "DOSE",
    thWhen: "WHEN",
    thPurpose: "PURPOSE",
    thImportant: "IMPORTANT",
    medicineFooter: "This schedule is simplified from your discharge papers. Always refer to your original prescriptions.",
    
    activityRest: "Activity & Rest",
    activitySub: "What you can do and what to avoid while recovering",
    youCanDo: "You can do",
    avoidForNow: "Avoid for now",
    activityFooter: "Recovery from a heart procedure takes time. Listen to your body. If any activity causes chest pain, stop immediately and rest.",
    
    followUp: "Follow-Up Appointments",
    followUpSub: "Don't miss these — mark them in your calendar",
    
    caregivers: "For Caregivers & Family",
    caregiversSub: "Practical tips for family members helping with recovery",
    caregiversFooter: "Viewing as a caregiver? Share this plan with other family members using the Share button above.",
    
    importantNotes: "Important Notes",
    importantNotesSub: "Keep these details in mind for a smooth recovery",

    callEmergencyBtn: "Call Emergency — 112",
    unclear: "Unclear"
  },
  footer: {
    simplified: "Simplified from discharge paperwork — not a replacement for your doctor's instructions.",
    onlyInstructions: "Only the instructions present in your discharge summary are shown here."
  },
  processing: {
    loading: "Loading sample document...",
    analyzing: "Analysing your document...",
    steps: {
      uploading: "Uploading discharge paper",
      reading: "Reading hospital instructions",
      organizing: "Organising medicines and follow-ups",
      creating: "Creating your simplified recovery view"
    },
    notices: {
      simplifying: "We are only simplifying the instructions already present in your discharge summary.",
      unclear: "If something cannot be identified confidently, it will be marked as unclear.",
      private: "Your document is processed privately — nothing is stored.",
      ready: "Almost ready — building your care plan now."
    }
  }
};

// Hindi Translation
const hi = {
  landing: {
    eyebrow: "AI-संचालित डिस्चार्ज अनुवादक",
    title: "आपके अस्पताल के डिस्चार्ज पेपर, अब आसान।",
    subtitle: "अपने पेपर अपलोड करें और DischargeShield का AI आपके और आपके देखभाल करने वालों के लिए एक स्पष्ट, आसानी से पालन किए जाने वाले रिकवरी योजना बनाएगा।",
    uploadBtn: "डिस्चार्ज पेपर अपलोड करें →",
    demoBtn: "नमूना डेटा के साथ प्रयास करें",
    secureText: "आपकी फ़ाइल सुरक्षित रूप से संसाधित होती है और संग्रहीत नहीं की जाती है।",
    dragDrop: "अपने डिस्चार्ज पेपर को यहाँ खींचें और छोड़ें",
    browse: "या अपनी फाइलें ब्राउज़ करने के लिए क्लिक करें",
    supports: "PDF, PNG, JPG का समर्थन करता है · अधिकतम 10MB · हम आपका डेटा संग्रहीत नहीं करते हैं",
    or: "या",
    demoCardTitle: "एक नमूना डिस्चार्ज पेपर के साथ प्रयास करें",
    demoCardDesc: "देखें कि DischargeShield एक वास्तविक दुनिया के उदाहरण को कैसे सरल बनाता है",
    howItWorks: "यह कैसे काम करता है",
    everythingTitle: "सुरक्षित रिकवरी के लिए आपकी ज़रूरत की हर चीज़",
    everythingSub: "DischargeShield आपके अस्पताल के कागजात पढ़ता है और सबसे महत्वपूर्ण जानकारी को एक योजना में व्यवस्थित करता है जिसका आप वास्तव में पालन कर सकते हैं।",
    feat1Title: "AI-संचालित अनुवाद",
    feat1Desc: "जटिल चिकित्सा शब्दजाल को स्पष्ट, सरल भाषा के निर्देशों में परिवर्तित करता है जिसका कोई भी पालन कर सकता है।",
    feat2Title: "दवा अनुसूची",
    feat2Desc: "सभी निर्धारित दवाओं को खुराक, समय और उद्देश्य के साथ आसानी से पढ़े जाने वाले प्रारूप में व्यवस्थित करता है।",
    feat3Title: "फॉलो-अप ट्रैकर",
    feat3Desc: "सभी आगामी अपॉइंटमेंट, लैब टेस्ट और चेक-अप को तारीखों और स्थानों के साथ सूचीबद्ध करता है।",
    feat4Title: "आपातकालीन चेतावनियां",
    feat4Desc: "महत्वपूर्ण लक्षणों को हाइलाइट करता है जिन पर तत्काल चिकित्सा ध्यान देने की आवश्यकता है, ताकि आप जान सकें कि कब कार्रवाई करनी है।",
    feat5Title: "केयरगिवर मोड",
    feat5Desc: "रोगी की देखभाल का प्रबंधन करने वाले परिवार के सदस्यों के लिए उपयोगी टिप्स और एक समर्पित दृश्य प्रदान करता है।",
    feat6Title: "बहु-भाषा समर्थन",
    feat6Desc: "अधिक रोगियों और परिवारों तक पहुंचने के लिए अंग्रेजी, हिंदी, बंगाली और तमिल में उपलब्ध है।"
  },
  dashboard: {
    listen: "सुनें",
    download: "डाउनलोड",
    share: "शेयर करें",
    simplifiedCarePlan: "सरल देखभाल योजना",
    patient: "मरीज़",
    dischargedFrom: "से डिस्चार्ज",
    dischargeDate: "डिस्चार्ज की तारीख",
    basedOn: "आपके अपलोड किए गए डिस्चार्ज पेपरवर्क के आधार पर। हमेशा अपने डॉक्टर की सलाह का पालन करें।",
    todaysActions: "आज के कार्य",
    remaining: "{{count}} शेष",
    checkOff: "जैसे-जैसे आप प्रत्येक आइटम पूरा करते हैं, उसे चेक करें",
    whenToCall: "112 पर कब कॉल करें या तुरंत ईआर (ER) जाएं",
    dontWait: "इंतजार न करें — इन लक्षणों पर तत्काल ध्यान देने की आवश्यकता है।",
    thisWeek: "इस हफ्ते",
    upcomingTasks: "आपके पहले सप्ताह घर पर आगामी कार्य और मील के पत्थर",
    dietGuidelines: "आहार संबंधी दिशा-निर्देश",
    simpleChanges: "सरल परिवर्तन जो आपके हृदय की रिकवरी का समर्थन करते हैं",
    encouraged: "प्रोत्साहित",
    avoid: "बचें",
    dietFooter: "ये दिशानिर्देश आपके डिस्चार्ज पेपर से सरल किए गए हैं। अपने डॉक्टर या आहार विशेषज्ञ के साथ किसी भी विशिष्ट आहार की ज़रूरत पर चर्चा करें।",
    
    // New Sections
    medicineSchedule: "दवा अनुसूची",
    medicineSub: "बताए गए अनुसार सभी दवाएं लें। डॉक्टर से पूछे बिना कभी भी बंद न करें।",
    thMedicine: "दवा",
    thDose: "खुराक",
    thWhen: "कब",
    thPurpose: "उद्देश्य",
    thImportant: "महत्वपूर्ण",
    medicineFooter: "यह अनुसूची आपके डिस्चार्ज पेपर से सरल की गई है। हमेशा अपने मूल नुस्खे देखें।",
    
    activityRest: "गतिविधि और आराम",
    activitySub: "रिकवरी के दौरान आप क्या कर सकते हैं और क्या नहीं",
    youCanDo: "आप कर सकते हैं",
    avoidForNow: "अभी के लिए बचें",
    activityFooter: "हृदय की सर्जरी से ठीक होने में समय लगता है। अपने शरीर की सुनें। यदि किसी गतिविधि से सीने में दर्द होता है, तो तुरंत रुकें और आराम करें।",
    
    followUp: "फॉलो-अप अपॉइंटमेंट",
    followUpSub: "इन्हें याद न करें - इन्हें अपने कैलेंडर में चिह्नित करें",
    
    caregivers: "केयरगिवर और परिवार के लिए",
    caregiversSub: "रिकवरी में मदद करने वाले परिवार के सदस्यों के लिए उपयोगी टिप्स",
    caregiversFooter: "केयरगिवर के रूप में देख रहे हैं? ऊपर दिए गए शेयर बटन का उपयोग करके परिवार के अन्य सदस्यों के साथ इस योजना को साझा करें।",
    
    importantNotes: "महत्वपूर्ण नोट्स",
    importantNotesSub: "सुचारू रूप से ठीक होने के लिए इन विवरणों को ध्यान में रखें",

    callEmergencyBtn: "कॉल इमरजेंसी - 112",
    unclear: "अस्पष्ट"
  },
  footer: {
    simplified: "डिस्चार्ज पेपरवर्क से सरलीकृत - आपके डॉक्टर के निर्देशों का विकल्प नहीं।",
    onlyInstructions: "केवल आपके डिस्चार्ज सारांश में मौजूद निर्देश यहां दिखाए गए हैं।"
  },
  processing: {
    loading: "नमूना दस्तावेज़ लोड किया जा रहा है...",
    analyzing: "आपके दस्तावेज़ का विश्लेषण किया जा रहा है...",
    steps: {
      uploading: "डिस्चार्ज पेपर अपलोड किया जा रहा है",
      reading: "अस्पताल के निर्देश पढ़े जा रहे हैं",
      organizing: "दवाओं और फॉलो-अप को व्यवस्थित किया जा रहा है",
      creating: "आपका सरलीकृत रिकवरी दृश्य बनाया जा रहा है"
    },
    notices: {
      simplifying: "हम केवल आपके डिस्चार्ज सारांश में मौजूद निर्देशों को सरल बना रहे हैं।",
      unclear: "यदि किसी चीज़ की पहचान विश्वास के साथ नहीं की जा सकती है, तो उसे अस्पष्ट के रूप में चिह्नित किया जाएगा।",
      private: "आपका दस्तावेज़ निजी तौर पर संसाधित किया जाता है - कुछ भी संग्रहीत नहीं किया जाता है।",
      ready: "लगभग तैयार - अब आपकी देखभाल योजना बनाई जा रही है।"
    }
  }
};

// Bengali Translation (Keeping it since it might crash if omitted entirely)
const bn = {
  landing: {
    eyebrow: "AI-চালিত ডিসচার্জ অনুবাদক",
    title: "আপনার হাসপাতালের ডিসচার্জ পেপার, এখন সহজ।",
    subtitle: "আপনার কাগজপত্র আপলোড করুন এবং DischargeShield এর AI আপনার এবং আপনার যত্নশীলদের জন্য একটি পরিষ্কার, সহজে অনুসরণযোগ্য নিরাময় পরিকল্পনা তৈরি করবে।",
    uploadBtn: "ডিসচার্জ পেপার আপলোড করুন →",
    demoBtn: "নমুনা ডেটা দিয়ে চেষ্টা করুন",
    secureText: "আপনার ফাইল নিরাপদে প্রক্রিয়া করা হয় এবং সংরক্ষণ করা হয় না।",
    dragDrop: "আপনার ডিসচার্জ পেপারটি এখানে টেনে আনুন এবং ছেড়ে দিন",
    browse: "বা আপনার ফাইল ব্রাউজ করতে ক্লিক করুন",
    supports: "PDF, PNG, JPG সমর্থন করে · সর্বোচ্চ 10MB · আমরা আপনার ডেটা সংরক্ষণ করি না",
    or: "বা",
    demoCardTitle: "একটি বাস্তব ডিসচার্জ পেপার নমুনা দিয়ে চেষ্টা করুন",
    demoCardDesc: "দেখুন DischargeShield কীভাবে একটি বাস্তব উদাহরণকে সহজ করে তোলে",
    howItWorks: "এটি কীভাবে কাজ করে",
    everythingTitle: "একটি নিরাপদ আরোগ্যের জন্য আপনার যা প্রয়োজন",
    everythingSub: "DischargeShield আপনার হাসপাতালের কাগজপত্র পড়ে এবং সবচেয়ে গুরুত্বপূর্ণ তথ্যগুলিকে একটি পরিকল্পনায় সংগঠিত করে যা আপনি অনুসরণ করতে পারেন।",
    feat1Title: "AI-চালিত অনুবাদ",
    feat1Desc: "জটিল চিকিৎসা পরিভাষাকে পরিষ্কার, সরল ভাষার নির্দেশে রূপান্তর করে যা যে কেউ অনুসরণ করতে পারে।",
    feat2Title: "ঔষধের সময়সূচী",
    feat2Desc: "ডোজ, সময় এবং উদ্দেশ্য সহ সমস্ত নির্ধারিত ওষুধগুলিকে একটি সহজে পাঠযোগ্য বিন্যাসে সংগঠিত করে।",
    feat3Title: "ফলো-আপ ট্র্যাকার",
    feat3Desc: "তারিখ এবং অবস্থান সহ সমস্ত আসন্ন অ্যাপয়েন্টমেন্ট, ল্যাব পরীক্ষা এবং চেক-আপ তালিকাভুক্ত করে।",
    feat4Title: "জরুরী সতর্কতা",
    feat4Desc: "জরুরী চিকিৎসার প্রয়োজন এমন গুরুতর লক্ষণগুলিকে হাইলাইট করে, যাতে আপনি জানেন কখন কাজ করতে হবে।",
    feat5Title: "যত্নশীল মোড",
    feat5Desc: "রোগীর যত্ন পরিচালনাকারী পরিবারের সদস্যদের জন্য সহায়ক টিপস এবং একটি ভিউ প্রদান করে।",
    feat6Title: "বহু-ভাষা সমর্থন",
    feat6Desc: "আরও বেশি রোগী এবং পরিবারের কাছে পৌঁছানোর জন্য ইংরেজি, হিন্দি, বাংলা এবং তামিল ভাষায় উপলব্ধ।"
  },
  dashboard: {
    listen: "শুনুন",
    download: "ডাউনলোড",
    share: "শেয়ার করুন",
    simplifiedCarePlan: "সরলীকৃত যত্ন পরিকল্পনা",
    patient: "রোগী",
    dischargedFrom: "ছাড়পত্র দিয়েছেন",
    dischargeDate: "ছাড়পত্রের তারিখ",
    basedOn: "আপনার আপলোড করা ডিসচার্জ পেপারওয়ার্কের উপর ভিত্তি করে। সর্বদা আপনার ডাক্তারের পরামর্শ অনুসরণ করুন।",
    todaysActions: "আজকের কাজ",
    remaining: "{{count}} বাকি",
    checkOff: "আপনি প্রতিটি আইটেম সম্পন্ন করার সাথে সাথে মার্ক করুন",
    whenToCall: "কখন 112 নম্বরে কল করবেন বা অবিলম্বে ER-এ যাবেন",
    dontWait: "অপেক্ষা করবেন না — এই লক্ষণগুলির জন্য অবিলম্বে মনোযোগ প্রয়োজন।",
    thisWeek: "এই সপ্তাহে",
    upcomingTasks: "বাড়িতে আপনার প্রথম সপ্তাহের জন্য আসন্ন কাজ এবং পদক্ষেপ",
    dietGuidelines: "খাদ্যতালিকা নির্দেশিকা",
    simpleChanges: "সরল পরিবর্তন যা আপনার হৃদরোগের আরোগ্যকে সমর্থন করে",
    encouraged: "উৎসাহিত",
    avoid: "এড়িয়ে চলুন",
    dietFooter: "এই নির্দেশিকাগুলি আপনার ডিসচার্জ পেপার থেকে সরলীকৃত করা হয়েছে। আপনার ডাক্তার বা ডায়েটিশিয়ানের সাথে কোনও নির্দিষ্ট খাদ্যতালিকা সম্পর্কে আলোচনা করুন।",
    
    // New Sections
    medicineSchedule: "ঔষধের সময়সূচী",
    medicineSub: "প্রেসক্রিপশন অনুযায়ী সমস্ত ওষুধ নিন। আপনার ডাক্তারকে না জিজ্ঞাসা করে কখনোই বন্ধ করবেন না।",
    thMedicine: "ঔষধ",
    thDose: "ডোজ",
    thWhen: "কখন",
    thPurpose: "উদ্দেশ্য",
    thImportant: "গুরুত্বপূর্ণ",
    medicineFooter: "এই সময়সূচীটি আপনার ডিসচার্জ পেপার থেকে সরলীকৃত করা হয়েছে। সর্বদা আপনার আসল প্রেসক্রিপশন দেখুন।",
    
    activityRest: "কার্যক্রম এবং বিশ্রাম",
    activitySub: "আরোগ্য লাভের সময় আপনি কী করতে পারেন এবং কী এড়াতে পারেন",
    youCanDo: "আপনি করতে পারেন",
    avoidForNow: "এখনকার জন্য এড়িয়ে চলুন",
    activityFooter: "হার্ট পদ্ধতি থেকে পুনরুদ্ধার হতে সময় লাগে। আপনার শরীর কি বলছে তা শুনুন। কোনো কার্যকলাপে বুকে ব্যথা হলে অবিলম্বে থামুন এবং বিশ্রাম নিন।",
    
    followUp: "ফলো-আপ অ্যাপয়েন্টমেন্ট",
    followUpSub: "এগুলি মিস করবেন না - আপনার ক্যালেন্ডারে চিহ্নিত করুন",
    
    caregivers: "পরিবার এবং যত্নশীলদের জন্য",
    caregiversSub: "নিরাময়ে সাহায্যকারী পরিবারের সদস্যদের জন্য ব্যবহারিক টিপস",
    caregiversFooter: "যত্নশীল হিসাবে দেখছেন? শেয়ার বোতাম ব্যবহার করে অন্যান্য পরিবারের সদস্যদের সাথে এই পরিকল্পনাটি ভাগ করুন।",
    
    importantNotes: "গুরুত্বপূর্ণ নোট",
    importantNotesSub: "একটি মসৃণ পুনরুদ্ধারের জন্য এই বিবরণগুলি মনে রাখবেন",

    callEmergencyBtn: "জরুরী কল করুন - 112",
    unclear: "অস্পষ্ট"
  },
  footer: {
    simplified: "ডিসচার্জ পেপারওয়ার্ক থেকে সরলীকৃত - আপনার ডাক্তারের নির্দেশের বিকল্প নয়।",
    onlyInstructions: "কেবলমাত্র আপনার ডিসচার্জ সারাংশে উপস্থিত নির্দেশাবলী এখানে দেখানো হয়েছে।"
  },
  processing: {
    loading: "নমুনা নথি লোড করা হচ্ছে...",
    analyzing: "আপনার নথি বিশ্লেষণ করা হচ্ছে...",
    steps: {
      uploading: "ডিসচার্জ পেপার আপলোড করা হচ্ছে",
      reading: "হাসপাতালের নির্দেশাবলী পড়া হচ্ছে",
      organizing: "ঔষধ এবং ফলো-আপগুলি সংগঠিত করা হচ্ছে",
      creating: "আপনার সরলীকৃত নিরাময় দৃশ্য তৈরি করা হচ্ছে"
    },
    notices: {
      simplifying: "আমরা কেবল আপনার ডিসচার্জ সারাংশে ইতিমধ্যে উপস্থিত নির্দেশাবলী সরল করছি।",
      unclear: "যদি আত্মবিশ্বাসের সাথে কিছু নির্ধারণ করা না যায় তবে তা অস্পষ্ট হিসাবে চিহ্নিত করা হবে।",
      private: "আপনার নথিটি ব্যক্তিগতভাবে প্রক্রিয়া করা হয় — কিছুই সংরক্ষণ করা হয় না।",
      ready: "প্রায় প্রস্তুত — এখন আপনার যত্ন পরিকল্পনা তৈরি করা হচ্ছে।"
    }
  }
};

// Tamil Translation
const ta = {
  landing: {
    eyebrow: "AI-ஆதரவு டிஸ்சார்ஜ் மொழிபெயர்ப்பாளர்",
    title: "உங்கள் மருத்துவமனை டிஸ்சார்ஜ் தாள்கள் எளிமைப்படுத்தப்பட்டன.",
    subtitle: "உங்கள் ஆவணங்களைப் பதிவேற்றவும், DischargeShield-இன் AI உங்களுக்கும் உங்கள் பராமரிப்பாளர்களுக்கும் தெளிவான, எளிதில் பின்பற்றக்கூடிய மீட்புத் திட்டத்தை உருவாக்கும்.",
    uploadBtn: "டிஸ்சார்ஜ் தாளைப் பதிவேற்றவும் →",
    demoBtn: "மாதிரித் தரவுடன் முயற்சிக்கவும்",
    secureText: "உங்கள் கோப்பு பாதுகாப்பாகச் செயல்படுத்தப்படுகிறது மற்றும் சேமிக்கப்படுவதில்லை.",
    dragDrop: "உங்கள் டிஸ்சார்ஜ் தாளை இங்கே இழுத்து விடவும்",
    browse: "அல்லது உங்கள் கோப்புகளைத் தேட கிளிக் செய்யவும்",
    supports: "PDF, PNG, JPG ஐ ஆதரிக்கிறது · அதிகபட்சம் 10MB · உங்கள் தரவை நாங்கள் சேமிப்பதில்லை",
    or: "அல்லது",
    demoCardTitle: "மாதிரித் தரவுடன் முயற்சிக்கவும்",
    demoCardDesc: "DischargeShield எவ்வாறு நிஜ உலக உதாரணத்தை எளிதாக்குகிறது என்று பாருங்கள்",
    howItWorks: "எப்படி செயல்படுகிறது",
    everythingTitle: "பாதுகாப்பான மீட்புக்குத் தேவையான அனைத்தும்",
    everythingSub: "DischargeShield உங்கள் மருத்துவமனை ஆவணங்களைப் படித்து, மிக முக்கியமான தகவல்களை நீங்கள் பின்பற்றக்கூடியத் திட்டமாக ஒழுங்கமைக்கிறது.",
    feat1Title: "AI மொழிபெயர்ப்பு",
    feat1Desc: "சிக்கலான மருத்துவ சொற்களை அனைவரும் பின்பற்றக்கூடிய எளிய மொழி வழிமுறைகளாக மாற்றுகிறது.",
    feat2Title: "மருந்து அட்டவணை",
    feat2Desc: "அனைத்து பரிந்துரைக்கப்பட்ட மருந்துகளையும் அளவுகள், நேரம் மற்றும் நோக்கத்துடன் எளிதில் படிக்கக்கூடிய வடிவத்தில் ஒழுங்கமைக்கிறது.",
    feat3Title: "பின்தொடர்தல் டிராக்கர்",
    feat3Desc: "வரவிருக்கும் அனைத்து சந்திப்புகள், ஆய்வக சோதனைகள் மற்றும் சோதனைகளை தேதிகள் மற்றும் இடங்களுடன் பட்டியலிடுகிறது.",
    feat4Title: "அவசரகால எச்சரிக்கைகள்",
    feat4Desc: "உடனடி மருத்துவ கவனிப்பு தேவைப்படும் முக்கியமான அறிகுறிகளை எடுத்துக்காட்டுகிறது.",
    feat5Title: "பராமரிப்பாளர் முறை",
    feat5Desc: "நோயாளியின் கவனிப்பை நிர்வகிக்கும் குடும்ப உறுப்பினர்களுக்கான பயனுள்ள குறிப்புகள் மற்றும் பிரத்யேக காட்சியகத்தை வழங்குகிறது.",
    feat6Title: "பன்மொழி ஆதரவு",
    feat6Desc: "அதிக நோயாளிகள் மற்றும் குடும்பங்களைச் சென்றடைய ஆங்கிலம், இந்தி, பெங்காலி மற்றும் தமிழில் கிடைக்கிறது."
  },
  dashboard: {
    listen: "கேள்வி",
    download: "பதிவிறக்க",
    share: "பகிர",
    simplifiedCarePlan: "எளிதாக்கப்பட்ட கவனிப்புத் திட்டம்",
    patient: "நோயாளி",
    dischargedFrom: "மருத்துவர்",
    dischargeDate: "டிஸ்சார்ஜ் தேதி",
    basedOn: "உங்கள் பதிவேற்றப்பட்ட டிஸ்சார்ஜ் ஆவணத்தின் அடிப்படையில். எப்போதும் மருத்துவரின் ஆலோசனையைப் பின்பற்றவும்.",
    todaysActions: "இன்றைய செயல்கள்",
    remaining: "{{count}} மீதம்",
    checkOff: "நீங்கள் ஒவ்வொரு செயலையும் முடிக்கும்போது சரிபார்க்கவும்",
    whenToCall: "எப்போது 112 ஐ அழைக்க வேண்டும் அல்லது உடனடியாக ER-க்கு செல்ல வேண்டும்",
    dontWait: "காத்திருக்க வேண்டாம் — இந்த அறிகுறிகளுக்கு உடனடி கவனம் தேவை.",
    thisWeek: "இந்த வாரம்",
    upcomingTasks: "முதல் வாரம் வீட்டிற்கான வரவிருக்கும் பணிகள் மற்றும் மைல்கற்கள்",
    dietGuidelines: "உணவு வழிகாட்டுதல்கள்",
    simpleChanges: "உங்கள் இதய மீட்புக்கு ஆதரவளிக்கும் எளிய மாற்றங்கள்",
    encouraged: "பரிந்துரைக்கப்படுபவை",
    avoid: "தவிர்க்க",
    dietFooter: "இந்த வழிகாட்டுதல்கள் உங்கள் டிஸ்சார்ஜ் தாள்களிலிருந்து எளிமைப்படுத்தப்பட்டுள்ளன. உங்கள் மருத்துவரிடம் குறிப்பிட்ட உணவுத் தேவைகளைப் பற்றி விவாதிக்கவும்.",
    
    // New Sections
    medicineSchedule: "மருந்து அட்டவணை",
    medicineSub: "பரிந்துரைக்கப்பட்டபடி அனைத்து மருந்துகளையும் எடுத்துக் கொள்ளுங்கள். உங்கள் மருத்துவரிடம் ஆலோசிக்காமல் நிறுத்த வேண்டாம்.",
    thMedicine: "மருந்து",
    thDose: "மருந்தளவு",
    thWhen: "எப்போது",
    thPurpose: "நோக்கம்",
    thImportant: "முக்கியமானது",
    medicineFooter: "இந்த அட்டவணை உங்கள் டிஸ்சார்ஜ் தாள்களில் இருந்து எளிமைப்படுத்தப்பட்டுள்ளது. எப்போதும் உங்கள் அசல் மருந்துச்சீட்டைப் பார்க்கவும்.",
    
    activityRest: "செயல்பாடு மற்றும் ஓய்வு",
    activitySub: "குணமடைந்து வரும்போது என்ன செய்ய வேண்டும் மற்றும் எதை தவிர்க்க வேண்டும்",
    youCanDo: "நீங்கள் செய்யக்கூடியவை",
    avoidForNow: "இப்போது தவிர்க்கவும்",
    activityFooter: "இதய சிகிச்சையில் இருந்து குணமடைய நேரம் எடுக்கும். உங்கள் உடலின் பேச்சைக் கேளுங்கள். எந்தவொரு செயலும் நெஞ்சு வலியை ஏற்படுத்தினால், உடனடியாக நிறுத்தி ஓய்வெடுக்கவும்.",
    
    followUp: "பின்தொடர்தல் சந்திப்புகள்",
    followUpSub: "இவற்றைக் தவறவிடாதீர்கள் - உங்கள் காலெண்டரில் குறிக்கவும்",
    
    caregivers: "பராமரிப்பாளர்கள் மற்றும் குடும்பத்தினருக்கு",
    caregiversSub: "மீட்புக்கு உதவும் குடும்ப உறுப்பினர்களுக்கான பயனுள்ள குறிப்புகள்",
    caregiversFooter: "பராமரிப்பாளராகப் பார்க்கிறீர்களா? பகிர் பொத்தானைப் பயன்படுத்தி மற்ற குடும்ப உறுப்பினர்களுடன் இந்தத் திட்டத்தைப் பகிரவும்.",
    
    importantNotes: "முக்கிய குறிப்புகள்",
    importantNotesSub: "மென்மையான மீட்புக்கு இந்த விவரங்களை நினைவில் கொள்ளுங்கள்",

    callEmergencyBtn: "அவசர அழைப்பு - 112",
    unclear: "தெளிவில்லை"
  },
  footer: {
    simplified: "டிஸ்சார்ஜ் ஆவணத்தில் இருந்து எளிமையாக்கப்பட்டது - உங்கள் மருத்துவரின் அறிவுறுத்தல்களுக்கு மாற்றாகாது.",
    onlyInstructions: "உங்கள் டிஸ்சார்ஜ் சுருக்கத்தில் உள்ள அறிவுறுத்தல்கள் மட்டுமே இங்கு காட்டப்பட்டுள்ளன."
  },
  processing: {
    loading: "மாதிரி ஆவணத்தை ஏற்றுகிறது...",
    analyzing: "உங்கள் ஆவணத்தை பகுப்பாய்வு செய்கிறது...",
    steps: {
      uploading: "டிஸ்சார்ஜ் தாளைப் பதிவேற்றுகிறது",
      reading: "மருத்துவமனை வழிமுறைகளைப் படிக்கிறது",
      organizing: "மருந்துகள் மற்றும் பின்தொடர்தல்களை ஒழுங்கமைக்கிறது",
      creating: "உங்கள் எளிமைப்படுத்தப்பட்ட மீட்பு பார்வையை உருவாக்குகிறது"
    },
    notices: {
      simplifying: "உங்கள் டிஸ்சார்ஜ் சுருக்கத்தில் ஏற்கனவே உள்ள வழிமுறைகளை மட்டுமே நாங்கள் எளிமையாக்குகிறோம்.",
      unclear: "ஏதேனும் ஒன்றை நம்பிக்கையுடன் அடையாளம் காண முடியவில்லை என்றால், அது தெளிவாக இல்லை என்று குறிக்கப்படும்.",
      private: "உங்கள் ஆவணம் தனிப்பட்ட முறையில் செயல்படுத்தப்படுகிறது — எதுவும் சேமிக்கப்படுவதில்லை.",
      ready: "கிட்டத்தட்ட தயார் — உங்கள் கவனிப்புத் திட்டம் இப்போது உருவாக்கப்படுகிறது."
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      hi: { translation: hi },
      bn: { translation: bn },
      ta: { translation: ta },
    },
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;
