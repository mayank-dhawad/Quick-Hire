import React, { useState } from 'react';
import { ArrowRight, Globe2, Users, Building2, ShieldCheck, CheckCircle2, BriefcaseBusiness, ClipboardCheck, Wallet, Search, UserRoundCheck, CalendarCheck, Bell, Languages, CircleCheck, Phone, Siren } from 'lucide-react';
import { VoiceAssistanceToggle } from './VoiceAssistanceToggle';
import { getTranslation } from '../lib/translations';

interface PublicLandingPageProps {
  currentLang: string;
  languages: string[];
  onLanguageChange: (language: string) => void;
  onLogin: () => void;
  onRegister: () => void;
}

export function PublicLandingPage({
  currentLang,
  languages,
  onLanguageChange,
  onLogin,
  onRegister,
}: PublicLandingPageProps) {
  const publicCopy: Record<string, Record<string, string>> = {
  "हिंदी (Hindi)": {
    "FOR WORKERS": "श्रमिकों के लिए",
    "FOR EMPLOYERS": "नियोक्ताओं के लिए",
    "STEP": "चरण",
    "Get started": "शुरू करें",
    "QUICKHIRE RURAL EMPLOYMENT PLATFORM": "क्विकहायर ग्रामीण रोजगार मंच",
    "QuickHire | Independent rural employment platform": "QuickHire | स्वतंत्र ग्रामीण रोजगार मंच",
    "QuickHire connects rural workers and employers through one platform for discovering opportunities, coordinating assignments and keeping clearer work records.": "QuickHire ग्रामीण श्रमिकों और नियोक्ताओं को काम के अवसर खोजने, काम का समन्वय करने और रिकॉर्ड रखने के लिए एक मंच पर जोड़ता है।",
    "Language": "भाषा",
    "How to use": "कैसे उपयोग करें",
    "Safety information": "सुरक्षा जानकारी",
    "Connecting rural talent with local opportunities": "ग्रामीण प्रतिभा को स्थानीय काम के अवसरों से जोड़ना",
    "A shared platform for job discovery, work coordination and clearer work and wage records.": "काम खोजने, काम का समन्वय करने और मजदूरी का रिकॉर्ड रखने का साझा मंच।",
    "Find work and track work records": "काम खोजें और रिकॉर्ड रखें",
    "Hire local talent and manage work": "स्थानीय श्रमिकों को काम पर रखें और काम संभालें",
    "ABOUT QUICKHIRE": "QuickHire के बारे में",
    "Local work. Clearer connections.": "स्थानीय काम। बेहतर संपर्क।",
    "For workers": "श्रमिकों के लिए",
    "For employers": "नियोक्ताओं के लिए",
    "Find nearby work, apply and keep a record of completed jobs.": "पास में काम खोजें, आवेदन करें और पूरे काम का रिकॉर्ड रखें।",
    "Post work, connect with local people and coordinate assignments.": "काम पोस्ट करें, स्थानीय लोगों से जुड़ें और काम का समन्वय करें।",
    "Clear records": "स्पष्ट रिकॉर्ड",
    "Keep job, application and wage information together.": "काम, आवेदन और मजदूरी की जानकारी एक जगह रखें।",
    "A SIMPLE JOURNEY": "आसान प्रक्रिया",
    "How QuickHire works": "QuickHire कैसे काम करता है",
    "Choose how you use QuickHire and explore the steps. No complicated process—just a clear path from joining to getting work done.": "QuickHire का उपयोग कैसे करना है, चुनें और आसान चरण देखें। जुड़ने से काम पूरा करने तक सरल प्रक्रिया।",
    "I’m a worker": "मैं श्रमिक हूँ",
    "I’m an employer": "मैं नियोक्ता हूँ",
    "Find work that fits your skills.": "अपने हुनर के अनुसार काम खोजें।",
    "Find people and manage work with clarity.": "लोगों को खोजें और काम आसानी से संभालें।",
    "Build your profile, explore local opportunities and keep your work records together.": "अपनी प्रोफ़ाइल बनाएं, स्थानीय काम खोजें और रिकॉर्ड रखें।",
    "Create job opportunities, connect with local workers and keep assignments and wage records organised.": "काम पोस्ट करें, स्थानीय श्रमिकों से जुड़ें और काम व मजदूरी का रिकॉर्ड रखें।",
    "Create your worker profile": "अपनी श्रमिक प्रोफ़ाइल बनाएं",
    "Add your skills, experience and location so employers can understand the work you can do.": "अपने हुनर, अनुभव और स्थान की जानकारी दें।",
    "Explore local jobs": "स्थानीय काम खोजें",
    "Browse opportunities and review the work, location, dates and wage details.": "काम के अवसर देखें और काम, जगह, तारीख व मजदूरी की जानकारी पढ़ें।",
    "Apply and get selected": "आवेदन करें और चुने जाएं",
    "Send an application and follow its status as the employer reviews it.": "काम के लिए आवेदन करें और उसकी स्थिति देखें।",
    "Complete work and track records": "काम पूरा करें और रिकॉर्ड देखें",
    "Follow your assignments and review completed work and recorded wages.": "पूरे किए गए काम और मजदूरी का रिकॉर्ड देखें।",
    "Set up your employer profile": "नियोक्ता प्रोफ़ाइल बनाएं",
    "Add your organisation or business details so workers know who is offering the job.": "अपने व्यवसाय की जानकारी दें ताकि श्रमिक जान सकें कि काम कौन दे रहा है।",
    "Post a clear job": "काम की जानकारी पोस्ट करें",
    "Describe the work, location, dates, required skills and wage information.": "काम, स्थान, तारीख, जरूरी हुनर और मजदूरी की जानकारी दें।",
    "Review and select workers": "आवेदन देखें और श्रमिक चुनें",
    "Review applications and choose workers for your assignment.": "आवेदन देखें और काम के लिए श्रमिक चुनें।",
    "Coordinate and record work": "काम का समन्वय और रिकॉर्ड रखें",
    "Manage your workers and keep completion and wage records organised.": "श्रमिकों का प्रबंधन करें और काम व मजदूरी का रिकॉर्ड रखें।",
    "MADE FOR EVERYDAY WORK": "रोज़मर्रा के काम के लिए",
    "Explore QuickHire features": "QuickHire की सुविधाएँ",
    "Select a role to see the tools available. Each feature is designed to make work easier to find, organise and follow.": "सुविधाएँ देखने के लिए अपनी भूमिका चुनें। काम खोजना और संभालना आसान बनाएं।",
    "For everyone": "सभी के लिए",
    "Find nearby work": "पास में काम खोजें",
    "Check your applications": "अपने आवेदन देखें",
    "Past work": "पहले किए गए काम",
    "Wages and payments": "मजदूरी और भुगतान",
    "Worker profile": "श्रमिक प्रोफ़ाइल",
    "Post work": "काम पोस्ट करें",
    "Find local workers": "स्थानीय श्रमिक खोजें",
    "Review applications": "आवेदन देखें",
    "Manage your workers": "अपने श्रमिकों का प्रबंधन करें",
    "Wage records": "मजदूरी का रिकॉर्ड",
    "Common questions": "आम सवाल",
    "Who can use QuickHire?": "QuickHire का उपयोग कौन कर सकता है?",
    "How do I start?": "शुरुआत कैसे करें?",
    "Join now or log in. QuickHire opens the dashboard associated with your account role.": "रजिस्टर करें या लॉग इन करें। आपके खाते की भूमिका के अनुसार डैशबोर्ड खुलेगा।",
    "Public safety information": "सार्वजनिक सुरक्षा जानकारी",
    "Keep important help numbers close": "जरूरी सहायता नंबर अपने पास रखें",
    "For police, fire or ambulance emergency assistance in India, call 112.": "भारत में पुलिस, आग या एम्बुलेंस की आपातकालीन सहायता के लिए 112 पर कॉल करें।",
    "Call": "कॉल करें",
    "Public helplines": "सार्वजनिक हेल्पलाइन",
    "National emergency": "राष्ट्रीय आपातकाल",
    "Women helpline": "महिला हेल्पलाइन",
    "Child helpline": "बाल हेल्पलाइन",
    "Cyber crime helpline": "साइबर अपराध हेल्पलाइन",
    "Free legal aid": "निःशुल्क कानूनी सहायता",
    "QUICKHIRE SUPPORT": "QuickHire सहायता",
    "Need help using QuickHire?": "QuickHire उपयोग करने में मदद चाहिए?",
    "Rural work and workforce management, made simple.": "ग्रामीण काम और श्रमिक प्रबंधन, अब आसान।"
  },
  "मराठी (Marathi)": {
    "FOR WORKERS": "कामगारांसाठी",
    "FOR EMPLOYERS": "नियोक्त्यांसाठी",
    "STEP": "टप्पा",
    "Get started": "सुरू करा",
    "QUICKHIRE RURAL EMPLOYMENT PLATFORM": "QuickHire ग्रामीण रोजगार मंच",
    "QuickHire | Independent rural employment platform": "QuickHire | स्वतंत्र ग्रामीण रोजगार मंच",
    "QuickHire connects rural workers and employers through one platform for discovering opportunities, coordinating assignments and keeping clearer work records.": "QuickHire ग्रामीण कामगार आणि नियोक्त्यांना कामाच्या संधी शोधण्यासाठी, कामाचे नियोजन करण्यासाठी आणि नोंदी ठेवण्यासाठी जोडते.",
    "Language": "भाषा",
    "How to use": "वापरण्याची पद्धत",
    "Safety information": "सुरक्षा माहिती",
    "Connecting rural talent with local opportunities": "ग्रामीण कौशल्यांना स्थानिक कामाच्या संधींशी जोडणे",
    "A shared platform for job discovery, work coordination and clearer work and wage records.": "काम शोधणे, कामाचे नियोजन आणि मजुरीच्या नोंदींसाठी एकच मंच.",
    "Find work and track work records": "काम शोधा आणि नोंदी ठेवा",
    "Hire local talent and manage work": "स्थानिक कामगार नेमा आणि काम सांभाळा",
    "ABOUT QUICKHIRE": "QuickHire बद्दल",
    "Local work. Clearer connections.": "स्थानिक काम. अधिक चांगला संपर्क.",
    "For workers": "कामगारांसाठी",
    "For employers": "नियोक्त्यांसाठी",
    "Find nearby work, apply and keep a record of completed jobs.": "जवळचे काम शोधा, अर्ज करा आणि पूर्ण कामाची नोंद ठेवा.",
    "Post work, connect with local people and coordinate assignments.": "काम पोस्ट करा, स्थानिक लोकांशी जोडा आणि कामाचे नियोजन करा.",
    "Clear records": "स्पष्ट नोंदी",
    "Keep job, application and wage information together.": "काम, अर्ज आणि मजुरीची माहिती एकाच ठिकाणी ठेवा.",
    "A SIMPLE JOURNEY": "सोपी प्रक्रिया",
    "How QuickHire works": "QuickHire कसे कार्य करते",
    "Choose how you use QuickHire and explore the steps. No complicated process—just a clear path from joining to getting work done.": "QuickHire कसे वापरायचे ते निवडा आणि सोप्या पायऱ्या पाहा.",
    "I’m a worker": "मी कामगार आहे",
    "I’m an employer": "मी नियोक्ता आहे",
    "Find work that fits your skills.": "तुमच्या कौशल्यानुसार काम शोधा.",
    "Find people and manage work with clarity.": "लोक शोधा आणि काम सोप्या पद्धतीने सांभाळा.",
    "Build your profile, explore local opportunities and keep your work records together.": "प्रोफाइल तयार करा, स्थानिक संधी शोधा आणि कामाच्या नोंदी ठेवा.",
    "Create job opportunities, connect with local workers and keep assignments and wage records organised.": "काम पोस्ट करा, स्थानिक कामगारांशी जोडा आणि काम व मजुरीच्या नोंदी ठेवा.",
    "Create your worker profile": "कामगार प्रोफाइल तयार करा",
    "Add your skills, experience and location so employers can understand the work you can do.": "तुमचे कौशल्य, अनुभव आणि ठिकाण भरा.",
    "Explore local jobs": "स्थानिक काम शोधा",
    "Browse opportunities and review the work, location, dates and wage details.": "कामाच्या संधी पाहा आणि काम, ठिकाण, तारीख व मजुरी तपासा.",
    "Apply and get selected": "अर्ज करा आणि निवड व्हा",
    "Send an application and follow its status as the employer reviews it.": "अर्ज करा आणि त्याची स्थिती पाहा.",
    "Complete work and track records": "काम पूर्ण करा आणि नोंदी पाहा",
    "Follow your assignments and review completed work and recorded wages.": "पूर्ण केलेले काम आणि मजुरीच्या नोंदी पाहा.",
    "Set up your employer profile": "नियोक्ता प्रोफाइल तयार करा",
    "Add your organisation or business details so workers know who is offering the job.": "काम कोण देत आहे हे समजण्यासाठी व्यवसायाची माहिती भरा.",
    "Post a clear job": "कामाची माहिती पोस्ट करा",
    "Describe the work, location, dates, required skills and wage information.": "काम, ठिकाण, तारीख, आवश्यक कौशल्ये आणि मजुरीची माहिती द्या.",
    "Review and select workers": "अर्ज तपासा आणि कामगार निवडा",
    "Review applications and choose workers for your assignment.": "अर्ज तपासा आणि कामासाठी कामगार निवडा.",
    "Coordinate and record work": "कामाचे नियोजन आणि नोंदी ठेवा",
    "Manage your workers and keep completion and wage records organised.": "कामगारांचे व्यवस्थापन करा आणि काम व मजुरीच्या नोंदी ठेवा.",
    "MADE FOR EVERYDAY WORK": "दैनंदिन कामासाठी",
    "Explore QuickHire features": "QuickHire ची वैशिष्ट्ये",
    "Select a role to see the tools available. Each feature is designed to make work easier to find, organise and follow.": "उपलब्ध सुविधा पाहण्यासाठी तुमची भूमिका निवडा.",
    "For everyone": "सर्वांसाठी",
    "Find nearby work": "जवळचे काम शोधा",
    "Check your applications": "तुमचे अर्ज तपासा",
    "Past work": "मागील काम",
    "Wages and payments": "मजुरी आणि देयके",
    "Worker profile": "कामगार प्रोफाइल",
    "Post work": "काम पोस्ट करा",
    "Find local workers": "स्थानिक कामगार शोधा",
    "Review applications": "अर्ज तपासा",
    "Manage your workers": "कामगारांचे व्यवस्थापन करा",
    "Wage records": "मजुरीच्या नोंदी",
    "Common questions": "सामान्य प्रश्न",
    "Who can use QuickHire?": "QuickHire कोण वापरू शकते?",
    "How do I start?": "सुरुवात कशी करावी?",
    "Join now or log in. QuickHire opens the dashboard associated with your account role.": "नोंदणी करा किंवा लॉग इन करा. तुमच्या भूमिकेनुसार डॅशबोर्ड उघडेल.",
    "Public safety information": "सार्वजनिक सुरक्षा माहिती",
    "Keep important help numbers close": "महत्त्वाचे मदत क्रमांक जवळ ठेवा",
    "For police, fire or ambulance emergency assistance in India, call 112.": "भारतात पोलीस, अग्निशमन किंवा रुग्णवाहिकेसाठी 112 वर कॉल करा.",
    "Call": "कॉल करा",
    "Public helplines": "सार्वजनिक हेल्पलाइन",
    "National emergency": "राष्ट्रीय आपत्कालीन सेवा",
    "Women helpline": "महिला हेल्पलाइन",
    "Child helpline": "बाल हेल्पलाइन",
    "Cyber crime helpline": "सायबर गुन्हे हेल्पलाइन",
    "Free legal aid": "मोफत कायदेशीर मदत",
    "QUICKHIRE SUPPORT": "QuickHire मदत",
    "Need help using QuickHire?": "QuickHire वापरण्यास मदत हवी आहे?",
    "Rural work and workforce management, made simple.": "ग्रामीण काम आणि कामगार व्यवस्थापन सोपे."
  },
  "বাংলা (Bengali)": {
    "FOR WORKERS": "কর্মীদের জন্য",
    "FOR EMPLOYERS": "নিয়োগকর্তাদের জন্য",
    "STEP": "ধাপ",
    "Get started": "শুরু করুন",
    "QUICKHIRE RURAL EMPLOYMENT PLATFORM": "QuickHire গ্রামীণ কর্মসংস্থান প্ল্যাটফর্ম",
    "QuickHire | Independent rural employment platform": "QuickHire | স্বাধীন গ্রামীণ কর্মসংস্থান প্ল্যাটফর্ম",
    "QuickHire connects rural workers and employers through one platform for discovering opportunities, coordinating assignments and keeping clearer work records.": "QuickHire গ্রামীণ কর্মী ও নিয়োগকর্তাদের কাজের সুযোগ খোঁজা, কাজের সমন্বয় এবং রেকর্ড রাখার জন্য একত্র করে।",
    "Language": "ভাষা",
    "How to use": "কীভাবে ব্যবহার করবেন",
    "Safety information": "নিরাপত্তার তথ্য",
    "Connecting rural talent with local opportunities": "গ্রামীণ দক্ষতাকে স্থানীয় কাজের সুযোগের সঙ্গে যুক্ত করা",
    "A shared platform for job discovery, work coordination and clearer work and wage records.": "কাজ খোঁজা, কাজের সমন্বয় এবং মজুরির রেকর্ড রাখার একটি প্ল্যাটফর্ম।",
    "Find work and track work records": "কাজ খুঁজুন ও রেকর্ড রাখুন",
    "Hire local talent and manage work": "স্থানীয় কর্মী নিয়োগ ও কাজ পরিচালনা করুন",
    "ABOUT QUICKHIRE": "QuickHire সম্পর্কে",
    "Local work. Clearer connections.": "স্থানীয় কাজ। আরও সহজ যোগাযোগ।",
    "For workers": "কর্মীদের জন্য",
    "For employers": "নিয়োগকর্তাদের জন্য",
    "Find nearby work, apply and keep a record of completed jobs.": "কাছাকাছি কাজ খুঁজুন, আবেদন করুন এবং সম্পন্ন কাজের রেকর্ড রাখুন।",
    "Post work, connect with local people and coordinate assignments.": "কাজ পোস্ট করুন, স্থানীয় মানুষের সঙ্গে যোগাযোগ করুন এবং কাজের সমন্বয় করুন।",
    "Clear records": "পরিষ্কার রেকর্ড",
    "Keep job, application and wage information together.": "কাজ, আবেদন ও মজুরির তথ্য এক জায়গায় রাখুন।",
    "A SIMPLE JOURNEY": "সহজ প্রক্রিয়া",
    "How QuickHire works": "QuickHire কীভাবে কাজ করে",
    "Choose how you use QuickHire and explore the steps. No complicated process—just a clear path from joining to getting work done.": "QuickHire কীভাবে ব্যবহার করবেন তা বেছে নিয়ে সহজ ধাপগুলো দেখুন।",
    "I’m a worker": "আমি একজন কর্মী",
    "I’m an employer": "আমি একজন নিয়োগকর্তা",
    "Find work that fits your skills.": "আপনার দক্ষতার উপযুক্ত কাজ খুঁজুন।",
    "Find people and manage work with clarity.": "কর্মী খুঁজুন এবং সহজে কাজ পরিচালনা করুন।",
    "Build your profile, explore local opportunities and keep your work records together.": "প্রোফাইল তৈরি করুন, স্থানীয় কাজ খুঁজুন এবং কাজের রেকর্ড রাখুন।",
    "Create job opportunities, connect with local workers and keep assignments and wage records organised.": "কাজ পোস্ট করুন, স্থানীয় কর্মীদের সঙ্গে যুক্ত হন এবং কাজ ও মজুরির রেকর্ড রাখুন।",
    "Create your worker profile": "কর্মী প্রোফাইল তৈরি করুন",
    "Add your skills, experience and location so employers can understand the work you can do.": "আপনার দক্ষতা, অভিজ্ঞতা ও অবস্থান যোগ করুন।",
    "Explore local jobs": "স্থানীয় কাজ খুঁজুন",
    "Browse opportunities and review the work, location, dates and wage details.": "কাজের সুযোগ দেখুন এবং কাজ, স্থান, তারিখ ও মজুরির তথ্য পড়ুন।",
    "Apply and get selected": "আবেদন করুন ও নির্বাচিত হন",
    "Send an application and follow its status as the employer reviews it.": "আবেদন জমা দিন এবং তার অবস্থা দেখুন।",
    "Complete work and track records": "কাজ শেষ করুন ও রেকর্ড দেখুন",
    "Follow your assignments and review completed work and recorded wages.": "সম্পন্ন কাজ ও মজুরির রেকর্ড দেখুন।",
    "Set up your employer profile": "নিয়োগকর্তার প্রোফাইল তৈরি করুন",
    "Add your organisation or business details so workers know who is offering the job.": "ব্যবসার তথ্য যোগ করুন যাতে কর্মীরা জানতে পারেন কে কাজ দিচ্ছেন।",
    "Post a clear job": "কাজের বিবরণ পোস্ট করুন",
    "Describe the work, location, dates, required skills and wage information.": "কাজ, স্থান, তারিখ, দক্ষতা ও মজুরির তথ্য দিন।",
    "Review and select workers": "আবেদন দেখুন ও কর্মী বেছে নিন",
    "Review applications and choose workers for your assignment.": "আবেদন পর্যালোচনা করে কর্মী বেছে নিন।",
    "Coordinate and record work": "কাজের সমন্বয় ও রেকর্ড রাখুন",
    "Manage your workers and keep completion and wage records organised.": "কর্মীদের পরিচালনা করুন এবং কাজ ও মজুরির রেকর্ড রাখুন।",
    "MADE FOR EVERYDAY WORK": "প্রতিদিনের কাজের জন্য",
    "Explore QuickHire features": "QuickHire-এর সুবিধা দেখুন",
    "Select a role to see the tools available. Each feature is designed to make work easier to find, organise and follow.": "সুবিধাগুলো দেখতে আপনার ভূমিকা বেছে নিন।",
    "For everyone": "সবার জন্য",
    "Find nearby work": "কাছাকাছি কাজ খুঁজুন",
    "Check your applications": "আপনার আবেদন দেখুন",
    "Past work": "আগের কাজ",
    "Wages and payments": "মজুরি ও পেমেন্ট",
    "Worker profile": "কর্মী প্রোফাইল",
    "Post work": "কাজ পোস্ট করুন",
    "Find local workers": "স্থানীয় কর্মী খুঁজুন",
    "Review applications": "আবেদন পর্যালোচনা করুন",
    "Manage your workers": "কর্মীদের পরিচালনা করুন",
    "Wage records": "মজুরির রেকর্ড",
    "Common questions": "সাধারণ প্রশ্ন",
    "Who can use QuickHire?": "কারা QuickHire ব্যবহার করতে পারেন?",
    "How do I start?": "কীভাবে শুরু করব?",
    "Join now or log in. QuickHire opens the dashboard associated with your account role.": "নিবন্ধন করুন বা লগ ইন করুন। আপনার ভূমিকা অনুযায়ী ড্যাশবোর্ড খুলবে।",
    "Public safety information": "জননিরাপত্তার তথ্য",
    "Keep important help numbers close": "জরুরি সহায়তার নম্বর কাছে রাখুন",
    "For police, fire or ambulance emergency assistance in India, call 112.": "ভারতে জরুরি সহায়তার জন্য ১১২ নম্বরে ফোন করুন।",
    "Call": "ফোন করুন",
    "Public helplines": "সরকারি সহায়তা নম্বর",
    "National emergency": "জাতীয় জরুরি পরিষেবা",
    "Women helpline": "মহিলা সহায়তা নম্বর",
    "Child helpline": "শিশু সহায়তা নম্বর",
    "Cyber crime helpline": "সাইবার অপরাধ সহায়তা নম্বর",
    "Free legal aid": "বিনামূল্যে আইনি সহায়তা",
    "QUICKHIRE SUPPORT": "QuickHire সহায়তা",
    "Need help using QuickHire?": "QuickHire ব্যবহার করতে সাহায্য দরকার?",
    "Rural work and workforce management, made simple.": "গ্রামীণ কাজ ও কর্মী ব্যবস্থাপনা সহজ করুন।"
  },
  "తెలుగు (Telugu)": {
    "FOR WORKERS": "కార్మికుల కోసం",
    "FOR EMPLOYERS": "యజమానుల కోసం",
    "STEP": "దశ",
    "Get started": "ప్రారంభించండి",
    "QUICKHIRE RURAL EMPLOYMENT PLATFORM": "QuickHire గ్రామీణ ఉపాధి వేదిక",
    "QuickHire | Independent rural employment platform": "QuickHire | స్వతంత్ర గ్రామీణ ఉపాధి వేదిక",
    "QuickHire connects rural workers and employers through one platform for discovering opportunities, coordinating assignments and keeping clearer work records.": "QuickHire గ్రామీణ కార్మికులు మరియు యజమానులను పని అవకాశాలు, పనుల సమన్వయం, రికార్డుల కోసం ఒకే వేదికపై కలుపుతుంది.",
    "Language": "భాష",
    "How to use": "ఎలా ఉపయోగించాలి",
    "Safety information": "భద్రత సమాచారం",
    "Connecting rural talent with local opportunities": "గ్రామీణ నైపుణ్యాలను స్థానిక అవకాశాలతో కలపడం",
    "A shared platform for job discovery, work coordination and clearer work and wage records.": "పని వెతకడం, పని సమన్వయం మరియు వేతన రికార్డుల కోసం ఒకే వేదిక.",
    "Find work and track work records": "పని కనుగొని రికార్డులు చూడండి",
    "Hire local talent and manage work": "స్థానిక కార్మికులను నియమించి పనిని నిర్వహించండి",
    "ABOUT QUICKHIRE": "QuickHire గురించి",
    "Local work. Clearer connections.": "స్థానిక పని. మెరుగైన అనుసంధానం.",
    "For workers": "కార్మికుల కోసం",
    "For employers": "యజమానుల కోసం",
    "Find nearby work, apply and keep a record of completed jobs.": "దగ్గరలోని పని వెతికి దరఖాస్తు చేసి పూర్తయిన పనుల రికార్డు ఉంచండి.",
    "Post work, connect with local people and coordinate assignments.": "పని వివరాలు పోస్ట్ చేసి స్థానిక వ్యక్తులతో కలసి పనులను సమన్వయం చేయండి.",
    "Clear records": "స్పష్టమైన రికార్డులు",
    "Keep job, application and wage information together.": "పని, దరఖాస్తు, వేతన వివరాలను ఒకచోట ఉంచండి.",
    "A SIMPLE JOURNEY": "సులభమైన విధానం",
    "How QuickHire works": "QuickHire ఎలా పనిచేస్తుంది",
    "Choose how you use QuickHire and explore the steps. No complicated process—just a clear path from joining to getting work done.": "QuickHire ను ఎలా ఉపయోగించాలో ఎంచుకుని సులభమైన దశలను చూడండి.",
    "I’m a worker": "నేను కార్మికుడిని",
    "I’m an employer": "నేను యజమానిని",
    "Find work that fits your skills.": "మీ నైపుణ్యానికి సరిపోయే పని కనుగొనండి.",
    "Find people and manage work with clarity.": "వ్యక్తులను కనుగొని పనిని సులభంగా నిర్వహించండి.",
    "Build your profile, explore local opportunities and keep your work records together.": "మీ ప్రొఫైల్ తయారు చేసి స్థానిక అవకాశాలు చూసి పని రికార్డులు ఉంచండి.",
    "Create job opportunities, connect with local workers and keep assignments and wage records organised.": "పని పోస్టు చేసి స్థానిక కార్మికులతో కలసి పని, వేతన రికార్డులు ఉంచండి.",
    "Create your worker profile": "కార్మిక ప్రొఫైల్ సృష్టించండి",
    "Add your skills, experience and location so employers can understand the work you can do.": "మీ నైపుణ్యాలు, అనుభవం, ప్రాంతం నమోదు చేయండి.",
    "Explore local jobs": "స్థానిక పనులు చూడండి",
    "Browse opportunities and review the work, location, dates and wage details.": "పని అవకాశాలు, ప్రాంతం, తేదీలు, వేతన వివరాలు చూడండి.",
    "Apply and get selected": "దరఖాస్తు చేసి ఎంపిక అవ్వండి",
    "Send an application and follow its status as the employer reviews it.": "దరఖాస్తు పంపి దాని స్థితిని తెలుసుకోండి.",
    "Complete work and track records": "పని పూర్తి చేసి రికార్డులు చూడండి",
    "Follow your assignments and review completed work and recorded wages.": "పూర్తయిన పని, వేతన రికార్డులు చూడండి.",
    "Set up your employer profile": "యజమాని ప్రొఫైల్ ఏర్పాటు చేయండి",
    "Add your organisation or business details so workers know who is offering the job.": "పని ఎవరు ఇస్తున్నారో తెలియడానికి వ్యాపార వివరాలు నమోదు చేయండి.",
    "Post a clear job": "పని వివరాలు పోస్ట్ చేయండి",
    "Describe the work, location, dates, required skills and wage information.": "పని, ప్రాంతం, తేదీలు, నైపుణ్యాలు, వేతనం వివరించండి.",
    "Review and select workers": "దరఖాస్తులు చూసి కార్మికులను ఎంచుకోండి",
    "Review applications and choose workers for your assignment.": "దరఖాస్తులు పరిశీలించి పనికి కార్మికులను ఎంచుకోండి.",
    "Coordinate and record work": "పనిని సమన్వయం చేసి రికార్డు ఉంచండి",
    "Manage your workers and keep completion and wage records organised.": "కార్మికులను నిర్వహించి పని, వేతన రికార్డులు ఉంచండి.",
    "MADE FOR EVERYDAY WORK": "రోజువారీ పనుల కోసం",
    "Explore QuickHire features": "QuickHire సౌకర్యాలు",
    "Select a role to see the tools available. Each feature is designed to make work easier to find, organise and follow.": "సౌకర్యాలు చూడటానికి మీ పాత్రను ఎంచుకోండి.",
    "For everyone": "అందరికీ",
    "Find nearby work": "దగ్గరలో పని వెతకండి",
    "Check your applications": "మీ దరఖాస్తులు చూడండి",
    "Past work": "గత పనులు",
    "Wages and payments": "వేతనాలు, చెల్లింపులు",
    "Worker profile": "కార్మిక ప్రొఫైల్",
    "Post work": "పని పోస్ట్ చేయండి",
    "Find local workers": "స్థానిక కార్మికులను కనుగొనండి",
    "Review applications": "దరఖాస్తులు పరిశీలించండి",
    "Manage your workers": "కార్మికులను నిర్వహించండి",
    "Wage records": "వేతన రికార్డులు",
    "Common questions": "సాధారణ ప్రశ్నలు",
    "Who can use QuickHire?": "QuickHire ను ఎవరు ఉపయోగించవచ్చు?",
    "How do I start?": "ఎలా ప్రారంభించాలి?",
    "Join now or log in. QuickHire opens the dashboard associated with your account role.": "నమోదు చేయండి లేదా లాగిన్ అవ్వండి. మీ పాత్రకు సంబంధించిన డ్యాష్‌బోర్డ్ తెరుచుకుంటుంది.",
    "Public safety information": "ప్రజా భద్రత సమాచారం",
    "Keep important help numbers close": "ముఖ్యమైన సహాయ నంబర్లు దగ్గర ఉంచుకోండి",
    "For police, fire or ambulance emergency assistance in India, call 112.": "అత్యవసర సహాయం కోసం 112కు కాల్ చేయండి.",
    "Call": "కాల్ చేయండి",
    "Public helplines": "ప్రజా హెల్ప్‌లైన్లు",
    "National emergency": "జాతీయ అత్యవసర సేవ",
    "Women helpline": "మహిళల హెల్ప్‌లైన్",
    "Child helpline": "పిల్లల హెల్ప్‌లైన్",
    "Cyber crime helpline": "సైబర్ నేర హెల్ప్‌లైన్",
    "Free legal aid": "ఉచిత న్యాయ సహాయం",
    "QUICKHIRE SUPPORT": "QuickHire సహాయం",
    "Need help using QuickHire?": "QuickHire ఉపయోగించడంలో సహాయం కావాలా?",
    "Rural work and workforce management, made simple.": "గ్రామీణ పని మరియు కార్మికుల నిర్వహణ ఇప్పుడు సులభం。"
  }
};
  const extraPublicCopy: Record<string, Record<string, string>> = {
  "हिंदी (Hindi)": {
    "Public safety information": "सार्वजनिक सुरक्षा जानकारी",
    "SAFETY, SUPPORT & TRUST": "सुरक्षा, सहायता और भरोसा",
    "Quick access to public helplines. These services are operated by the relevant government agencies, not by QuickHire.": "सार्वजनिक हेल्पलाइन से सीधे संपर्क करें। ये सेवाएँ संबंधित सरकारी विभागों द्वारा संचालित हैं, QuickHire द्वारा नहीं।",
    "Farmers, construction workers, masons, drivers, painters, plumbers, shop owners and people who need workers.": "किसान, निर्माण श्रमिक, राजमिस्त्री, ड्राइवर, पेंटर, प्लंबर, दुकानदार और श्रमिकों की आवश्यकता वाले लोग।",
    "For account, job, application or platform questions, use Help & Support after signing in. For emergencies, contact the relevant public helpline above—not QuickHire support.": "खाते, काम या आवेदन से जुड़ी मदद के लिए लॉग इन करने के बाद सहायता लें। आपात स्थिति में QuickHire से नहीं, संबंधित सार्वजनिक हेल्पलाइन से संपर्क करें।",
    "See jobs near your village or town and check the pay and work details.": "अपने गाँव या शहर के पास काम खोजें और मजदूरी व काम की जानकारी देखें।",
    "Know if an employer has seen or accepted your application.": "जानें कि नियोक्ता ने आपका आवेदन देखा या स्वीकार किया है।",
    "See the jobs you have finished.": "अपने पूरे किए गए काम देखें।",
    "Check the wages and payments recorded for your work.": "अपने काम की दर्ज मजदूरी और भुगतान देखें।",
    "Maintain your skills, experience, location and availability.": "अपने हुनर, अनुभव, स्थान और उपलब्धता की जानकारी रखें।",
    "Tell nearby workers what work you have and how much you will pay.": "स्थानीय श्रमिकों को काम और मजदूरी की जानकारी दें।",
    "Explore worker profiles and the skills and availability they share.": "श्रमिकों की प्रोफ़ाइल, हुनर और उपलब्धता देखें।",
    "Check your applications and select workers for your jobs.": "आवेदन देखें और अपने काम के लिए श्रमिक चुनें।",
    "Know who is working and what work is complete.": "जानें कौन काम कर रहा है और कौन सा काम पूरा हुआ है।",
    "Keep a record of wages agreed and payments made.": "तय मजदूरी और किए गए भुगतान का रिकॉर्ड रखें।",
    "Need help using QuickHire?": "QuickHire इस्तेमाल करने में मदद चाहिए?",
    "Explore QuickHire features": "QuickHire की सुविधाएँ देखें",
    "QuickHire": "QuickHire"
  },
  "मराठी (Marathi)": {
    "Public safety information": "सार्वजनिक सुरक्षा माहिती",
    "SAFETY, SUPPORT & TRUST": "सुरक्षा, मदत आणि विश्वास",
    "Quick access to public helplines. These services are operated by the relevant government agencies, not by QuickHire.": "सार्वजनिक हेल्पलाइनशी थेट संपर्क साधा. या सेवा संबंधित सरकारी विभाग चालवतात, QuickHire नाही.",
    "Farmers, construction workers, masons, drivers, painters, plumbers, shop owners and people who need workers.": "शेतकरी, बांधकाम कामगार, गवंडी, चालक, रंगारी, प्लंबर, दुकानदार आणि कामगारांची गरज असलेले लोक.",
    "For account, job, application or platform questions, use Help & Support after signing in. For emergencies, contact the relevant public helpline above—not QuickHire support.": "खाते, काम किंवा अर्जासाठी लॉग इन केल्यानंतर मदत घ्या. आपत्कालीन परिस्थितीत QuickHire ऐवजी संबंधित सार्वजनिक हेल्पलाइनशी संपर्क साधा.",
    "See jobs near your village or town and check the pay and work details.": "तुमच्या गावाजवळील काम शोधा आणि मजुरी व कामाची माहिती तपासा.",
    "Know if an employer has seen or accepted your application.": "नियोक्त्याने तुमचा अर्ज पाहिला किंवा स्वीकारला आहे का ते पाहा.",
    "See the jobs you have finished.": "पूर्ण केलेली कामे पाहा.",
    "Check the wages and payments recorded for your work.": "तुमच्या कामाची मजुरी आणि देयकांच्या नोंदी पाहा.",
    "Maintain your skills, experience, location and availability.": "कौशल्य, अनुभव, ठिकाण आणि उपलब्धतेची माहिती ठेवा.",
    "Tell nearby workers what work you have and how much you will pay.": "जवळच्या कामगारांना काम आणि मजुरीची माहिती द्या.",
    "Explore worker profiles and the skills and availability they share.": "कामगारांची प्रोफाइल, कौशल्ये आणि उपलब्धता पाहा.",
    "Check your applications and select workers for your jobs.": "अर्ज तपासा आणि कामासाठी कामगार निवडा.",
    "Know who is working and what work is complete.": "कोण काम करत आहे आणि कोणते काम पूर्ण झाले ते पाहा.",
    "Keep a record of wages agreed and payments made.": "ठरलेली मजुरी आणि केलेल्या देयकांची नोंद ठेवा.",
    "Need help using QuickHire?": "QuickHire वापरण्यास मदत हवी आहे?",
    "Explore QuickHire features": "QuickHire ची वैशिष्ट्ये पाहा",
    "QuickHire": "QuickHire",
    "QUICKHIRE SUPPORT": "QuickHire मदत"
  },
  "বাংলা (Bengali)": {
    "Public safety information": "জননিরাপত্তার তথ্য",
    "SAFETY, SUPPORT & TRUST": "নিরাপত্তা, সহায়তা ও আস্থা",
    "Quick access to public helplines. These services are operated by the relevant government agencies, not by QuickHire.": "সরকারি সহায়তা নম্বরে সরাসরি যোগাযোগ করুন। এই পরিষেবাগুলি সংশ্লিষ্ট সরকারি সংস্থার, QuickHire-এর নয়।",
    "Farmers, construction workers, masons, drivers, painters, plumbers, shop owners and people who need workers.": "কৃষক, নির্মাণকর্মী, রাজমিস্ত্রি, চালক, রংমিস্ত্রি, প্লাম্বার, দোকানদার এবং যাঁদের কর্মী দরকার।",
    "For account, job, application or platform questions, use Help & Support after signing in. For emergencies, contact the relevant public helpline above—not QuickHire support.": "অ্যাকাউন্ট, কাজ বা আবেদন সংক্রান্ত সাহায্যের জন্য লগ ইন করার পর সহায়তা নিন। জরুরি অবস্থায় QuickHire নয়, সংশ্লিষ্ট সরকারি হেল্পলাইনে যোগাযোগ করুন।",
    "See jobs near your village or town and check the pay and work details.": "আপনার গ্রামের কাছাকাছি কাজ খুঁজুন এবং মজুরি ও কাজের বিবরণ দেখুন।",
    "Know if an employer has seen or accepted your application.": "নিয়োগকর্তা আপনার আবেদন দেখেছেন বা গ্রহণ করেছেন কি না দেখুন।",
    "See the jobs you have finished.": "আপনার সম্পন্ন করা কাজ দেখুন।",
    "Check the wages and payments recorded for your work.": "আপনার কাজের মজুরি ও পেমেন্টের রেকর্ড দেখুন।",
    "Maintain your skills, experience, location and availability.": "আপনার দক্ষতা, অভিজ্ঞতা, অবস্থান ও উপলভ্যতার তথ্য রাখুন।",
    "Tell nearby workers what work you have and how much you will pay.": "স্থানীয় কর্মীদের কাজ ও মজুরির তথ্য জানান।",
    "Explore worker profiles and the skills and availability they share.": "কর্মীদের প্রোফাইল, দক্ষতা ও উপলভ্যতা দেখুন।",
    "Check your applications and select workers for your jobs.": "আবেদন দেখুন এবং কাজের জন্য কর্মী বেছে নিন।",
    "Know who is working and what work is complete.": "কে কাজ করছেন এবং কোন কাজ শেষ হয়েছে দেখুন।",
    "Keep a record of wages agreed and payments made.": "নির্ধারিত মজুরি ও দেওয়া পেমেন্টের রেকর্ড রাখুন।",
    "Need help using QuickHire?": "QuickHire ব্যবহার করতে সাহায্য দরকার?",
    "Explore QuickHire features": "QuickHire-এর সুবিধাগুলি দেখুন",
    "QuickHire": "QuickHire",
    "QUICKHIRE SUPPORT": "QuickHire সহায়তা"
  },
  "తెలుగు (Telugu)": {
    "Public safety information": "ప్రజా భద్రత సమాచారం",
    "SAFETY, SUPPORT & TRUST": "భద్రత, సహాయం మరియు నమ్మకం",
    "Quick access to public helplines. These services are operated by the relevant government agencies, not by QuickHire.": "ప్రభుత్వ హెల్ప్‌లైన్‌లను నేరుగా సంప్రదించండి. ఈ సేవలు సంబంధిత ప్రభుత్వ సంస్థలవి, QuickHire నిర్వహించదు.",
    "Farmers, construction workers, masons, drivers, painters, plumbers, shop owners and people who need workers.": "రైతులు, నిర్మాణ కార్మికులు, మేస్త్రీలు, డ్రైవర్లు, పెయింటర్లు, ప్లంబర్లు, దుకాణదారులు మరియు కార్మికులు అవసరమైన వారు.",
    "For account, job, application or platform questions, use Help & Support after signing in. For emergencies, contact the relevant public helpline above—not QuickHire support.": "ఖాతా, పని లేదా దరఖాస్తు సహాయం కోసం లాగిన్ అయిన తర్వాత సహాయాన్ని పొందండి. అత్యవసర పరిస్థితిలో QuickHire కాకుండా సంబంధిత ప్రభుత్వ హెల్ప్‌లైన్‌ను సంప్రదించండి.",
    "See jobs near your village or town and check the pay and work details.": "మీ గ్రామం దగ్గర పనులు వెతికి వేతనం, పని వివరాలు చూడండి.",
    "Know if an employer has seen or accepted your application.": "యజమాని మీ దరఖాస్తును చూశారా లేదా అంగీకరించారా తెలుసుకోండి.",
    "See the jobs you have finished.": "మీరు పూర్తి చేసిన పనులను చూడండి.",
    "Check the wages and payments recorded for your work.": "మీ పని వేతనాలు, చెల్లింపుల రికార్డులు చూడండి.",
    "Maintain your skills, experience, location and availability.": "మీ నైపుణ్యాలు, అనుభవం, ప్రాంతం, అందుబాటులో ఉన్న సమయాన్ని నమోదు చేయండి.",
    "Tell nearby workers what work you have and how much you will pay.": "దగ్గరలోని కార్మికులకు పని, వేతనం వివరాలు తెలియజేయండి.",
    "Explore worker profiles and the skills and availability they share.": "కార్మికుల ప్రొఫైళ్లు, నైపుణ్యాలు, అందుబాటు వివరాలు చూడండి.",
    "Check your applications and select workers for your jobs.": "దరఖాస్తులను పరిశీలించి పనికి కార్మికులను ఎంచుకోండి.",
    "Know who is working and what work is complete.": "ఎవరు పని చేస్తున్నారు, ఏ పని పూర్తయిందో చూడండి.",
    "Keep a record of wages agreed and payments made.": "అంగీకరించిన వేతనాలు, చేసిన చెల్లింపుల రికార్డు ఉంచండి。",
    "Need help using QuickHire?": "QuickHire ఉపయోగించడంలో సహాయం కావాలా?",
    "Explore QuickHire features": "QuickHire సౌకర్యాలను చూడండి",
    "QuickHire": "QuickHire",
    "QUICKHIRE SUPPORT": "QuickHire సహాయం"
  }
};
  const locale = currentLang.includes('हिंदी') ? 'हिंदी (Hindi)' : currentLang.includes('मराठी') ? 'मराठी (Marathi)' : currentLang.includes('বাংলা') ? 'বাংলা (Bengali)' : currentLang.includes('తెలుగు') ? 'తెలుగు (Telugu)' : 'English';
  const publicFallbacks: Record<string, string> = {
    publicPlatformTitle: 'Connecting rural talent with local opportunities',
    publicAboutDescription: 'QuickHire connects rural workers and employers through one platform for discovering opportunities, coordinating assignments and keeping clearer work records.',
  };
  const tr = (key: string, fallback: string) => {
    const resolvedFallback = publicFallbacks[key] || (fallback === key ? publicFallbacks[fallback] : fallback) || fallback;
    const localCopy = extraPublicCopy[locale]?.[resolvedFallback] || publicCopy[locale]?.[resolvedFallback];
    if (localCopy) return localCopy;
    const translated = getTranslation(currentLang, key);
    return translated !== key ? translated : resolvedFallback;
  };
  const [journeyRole, setJourneyRole] = useState<'worker' | 'employer'>('worker');
  const [featureRole, setFeatureRole] = useState<'worker' | 'employer' | 'shared'>('worker');

  const sections = [
    { label: tr('publicNavAbout', 'About'), id: 'about' },
    { label: tr('publicFaqWho', 'Who can use QuickHire?'), id: 'community' },
    { label: tr('publicNavHow', 'How It Works'), id: 'how-it-works' },
    { label: tr('publicNavFeatures', 'Features'), id: 'features' },
    { label: tr('publicNavFaq', 'FAQ'), id: 'faq' },
    { label: tr('publicNavSafety', 'Safety'), id: 'safety' },
    { label: tr('publicNavContact', 'Contact'), id: 'contact' },
  ];

  return (
    <div className="min-h-screen bg-[#fbfcf8] text-[#102a43] font-sans">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="h-1 bg-gradient-to-r from-[#ed8b23] via-white to-[#16834a]" aria-hidden="true" />
        <div className="border-b border-slate-200 bg-[#102a43] px-5 py-2 text-xs font-semibold text-white sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2">
            <span className="tracking-wide">{tr('publicPlatformIdentity', 'QuickHire | Independent rural employment platform')}</span>
            <span className="flex items-center gap-4 text-slate-100"><a href="#how-it-works" className="hover:text-[#f5b45f]">{tr('publicSeeHowWorks', 'How to use')}</a><a href="#safety" className="hover:text-[#f5b45f]">{tr('publicSafetyTitle', 'Safety information')}</a></span>
          </div>
        </div>
        <div className="mx-auto flex min-h-[88px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="QuickHire home">
            <img src="/quickhire-logo.svg" alt="" className="h-14 w-14 rounded-2xl object-contain" />
            <span className="hidden sm:block">
              <span className="block text-[27px] font-extrabold leading-none tracking-tight">Quick<span className="text-[#f28c28]">Hire</span></span>
              <span className="mt-1 block text-xs font-medium tracking-wide text-slate-500">{tr('appTagline', 'Rural work and workforce management, made simple.')}</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 xl:flex" aria-label="Main navigation">
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`} className="text-[15px] font-semibold text-slate-600 transition hover:text-[#102a43]">
                {section.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <label className="flex items-center gap-2 rounded-xl px-2 py-2 text-sm font-semibold text-slate-700">
              <Globe2 className="h-4 w-4" />
              <span className="hidden md:inline">{tr('language', 'Language')}</span>
              <select aria-label="Language" value={currentLang} onChange={(event) => onLanguageChange(event.target.value)} className="max-w-[105px] bg-transparent outline-none">
                {languages.map((language) => <option key={language} value={language}>{language}</option>)}
              </select>
            </label>
            <button onClick={onRegister} className="rounded-xl border border-[#102a43] bg-white px-4 py-3 text-sm font-bold text-[#102a43] transition hover:bg-slate-50 sm:px-5">{tr('authRegisterTab', 'Register')}</button>
            <button onClick={onLogin} className="rounded-xl bg-[#102a43] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1a3d60] sm:px-5">{tr('authLoginTab', 'Login')}</button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden bg-gradient-to-r from-white via-[#fbfcf8] to-[#eaf5eb]">
          <div className="mx-auto grid min-h-[640px] max-w-[1440px] items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:px-12 lg:py-16">
            <div className="relative z-10">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2.5 text-xs font-extrabold tracking-[0.16em] text-[#147a43] shadow-sm sm:text-sm">
                <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
                {tr('publicPlatformTitle', 'QUICKHIRE RURAL EMPLOYMENT PLATFORM')}
              </div>
              <h1 className="max-w-[780px] text-[clamp(3rem,5.2vw,5.2rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-[#102a43]">
                {tr('publicHeroTitle', 'Connecting rural talent with local opportunities')}
              </h1>
              <p className="mt-7 max-w-[760px] text-lg leading-relaxed text-slate-600 sm:text-xl">
                {tr('publicHeroBody', 'QuickHire brings workers and employers together to discover work, connect locally and manage assignments with clearer records.')}
              </p>
              <div className="mt-10 flex flex-wrap gap-3.5">
                <button onClick={onRegister} className="inline-flex items-center gap-3 rounded-2xl bg-[#102a43] px-7 py-4 text-base font-bold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-[#1a3d60]">
                  {tr('authRegisterTab', 'Register')} <ArrowRight className="h-5 w-5" />
                </button>
                <button onClick={onLogin} className="rounded-2xl border border-slate-300 bg-white px-7 py-4 text-base font-bold text-[#102a43] transition hover:bg-slate-50">{tr('authLoginTab', 'Login')}</button>
              </div>
              <p className="mt-8 flex items-center gap-2.5 text-sm font-medium text-slate-500">
                <CheckCircle2 className="h-5 w-5 text-green-700" />
                {tr('publicTrustSummary', 'A shared platform for job discovery, work coordination and clearer work and wage records.')}
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-[660px] rounded-[38px] bg-white p-4 shadow-[0_24px_70px_rgba(16,42,67,0.10)] sm:p-5">
              <div className="rounded-[28px] bg-[#102a43] p-7 text-white sm:p-8">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-[11px] font-extrabold tracking-[0.22em] text-[#f5a64b]">QUICKHIRE</p>
                    <h2 className="mt-3 max-w-[470px] text-2xl font-bold leading-[1.35] sm:text-[28px]">{tr('publicTrustSummary', 'A shared platform for job discovery, work coordination and clearer work and wage records.')}</h2>
                  </div>
                  <div className="mt-10 hidden rounded-2xl bg-white/10 p-4 text-[#f5b45f] sm:block"><Users className="h-7 w-7" /></div>
                </div>
                <div className="my-6 border-t border-white/15" />
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[22px] border border-white/15 bg-white/10 p-5">
                    <Users className="h-7 w-7 text-[#8bd0a6]" />
                    <p className="mt-4 text-sm font-extrabold tracking-wide text-[#8bd0a6]">{tr('publicWorkerTitle', 'FOR WORKERS')}</p>
                    <p className="mt-1 text-base font-semibold leading-snug">{tr('publicWorkerShort', 'Find work and track work records')}</p>
                  </div>
                  <div className="rounded-[22px] border border-white/15 bg-white/10 p-5">
                    <Building2 className="h-7 w-7 text-[#f5b45f]" />
                    <p className="mt-4 text-sm font-extrabold tracking-wide text-[#f5b45f]">{tr('publicEmployerTitle', 'FOR EMPLOYERS')}</p>
                    <p className="mt-1 text-base font-semibold leading-snug">{tr('publicEmployerShort', 'Hire local talent and manage work')}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-start gap-3 rounded-2xl bg-white/10 p-5 text-sm leading-relaxed text-slate-200">
                  <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#8bd0a6]" />
                  <span>{tr('publicMobileAndLanguage', 'Designed for mobile access, with support for English, Hindi, Marathi, Bengali and Telugu.')}</span>
                </div>
              </div>
              <div className="flex items-center gap-4 px-5 pb-1 pt-5 text-[11px] font-extrabold tracking-[0.2em] text-slate-500">
                <span>{tr('publicWorkerTitle', 'FOR WORKERS')}</span><span className="h-px flex-1 bg-slate-200" /><span>{tr('publicEmployerTitle', 'FOR EMPLOYERS')}</span>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-28 border-y border-slate-200 bg-gradient-to-b from-[#f5f8f5] to-white px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-extrabold tracking-[0.18em] text-green-700">{tr('publicAboutTitle', 'ABOUT QUICKHIRE')}</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{tr('publicAboutBody', 'Local work. Clearer connections.')}</h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">{tr('publicAboutDescription', 'QuickHire connects rural workers and employers through one platform for discovering opportunities, coordinating assignments and keeping clearer work records.')}</p>
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><Users className="h-7 w-7 text-green-700" /><h3 className="mt-3 font-bold">{tr('publicWorkerTitle', 'For workers')}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{tr('publicGuideJobsDescription', 'Find nearby work, apply and keep a record of completed jobs.')}</p></article>
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><Building2 className="h-7 w-7 text-[#c7781b]" /><h3 className="mt-3 font-bold">{tr('publicEmployerTitle', 'For employers')}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{tr('publicGuideEmployerDescription', 'Post work, connect with local people and coordinate assignments.')}</p></article>
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><ClipboardCheck className="h-7 w-7 text-[#102a43]" /><h3 className="mt-3 font-bold">{tr('publicFeatureWages', 'Clear records')}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{tr('publicGuideWagesDescription', 'Keep job, application and wage information together.')}</p></article>
            </div>
          </div>
        </section>
        <section id="community" className="scroll-mt-28 border-b border-slate-200 bg-white px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#fbfcf8] shadow-sm">
              <div className="h-1.5 bg-gradient-to-r from-[#ed8b23] via-white to-[#16834a]" aria-hidden="true" />
              <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                <div>
                  <p className="text-xs font-extrabold tracking-[0.18em] text-green-800">{tr('publicFaqWho', 'Who can use QuickHire?')}</p>
                  <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#102a43] sm:text-4xl">{tr('publicAboutBody', 'Local work. Clearer connections.')}</h2>
                  <p className="mt-4 leading-relaxed text-slate-600">{tr('publicFaqWhoAnswer', 'Farmers, construction workers, masons, drivers, painters, plumbers, shop owners and people who need workers.')}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <article className="rounded-2xl border border-green-200 bg-white p-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-800"><Users className="h-6 w-6" /></div>
                    <h3 className="mt-3 font-bold text-[#102a43]">{tr('publicWorkerTitle', 'For workers')}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{tr('publicGuideJobsDescription', 'Find nearby work, apply and keep a record of completed jobs.')}</p>
                    <button type="button" onClick={onRegister} className="mt-4 inline-flex items-center gap-2 font-bold text-green-800 hover:text-green-950">{tr('publicGetStarted', 'Get started')} <ArrowRight className="h-4 w-4" /></button>
                  </article>
                  <article className="rounded-2xl border border-amber-200 bg-white p-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-800"><Building2 className="h-6 w-6" /></div>
                    <h3 className="mt-3 font-bold text-[#102a43]">{tr('publicEmployerTitle', 'For employers')}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{tr('publicGuideEmployerDescription', 'Post work, connect with local people and coordinate assignments.')}</p>
                    <button type="button" onClick={onRegister} className="mt-4 inline-flex items-center gap-2 font-bold text-amber-800 hover:text-amber-950">{tr('publicGetStarted', 'Get started')} <ArrowRight className="h-4 w-4" /></button>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="how-it-works" className="scroll-mt-28 bg-gradient-to-b from-white to-[#f7faf7] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold tracking-[0.18em] text-green-700">{tr('publicRoleWalkthrough', 'A SIMPLE JOURNEY')}</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{tr('publicHowTitle', 'How QuickHire works')}</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{tr('publicGuideWorkerDescription', 'Choose how you use QuickHire and explore the steps. No complicated process—just a clear path from joining to getting work done.')}</p>
              <div className="mt-7 inline-flex rounded-2xl bg-slate-100 p-1.5" role="group" aria-label="Choose your QuickHire journey">
                <button type="button" onClick={() => setJourneyRole('worker')} aria-pressed={journeyRole === 'worker'} className={`rounded-xl px-5 py-3 text-sm font-bold transition ${journeyRole === 'worker' ? 'bg-[#102a43] text-white shadow' : 'text-slate-600 hover:bg-white'}`}>{tr('publicWorkerTitle', tr('publicWorkerTitle', 'I’m a worker'))}</button>
                <button type="button" onClick={() => setJourneyRole('employer')} aria-pressed={journeyRole === 'employer'} className={`rounded-xl px-5 py-3 text-sm font-bold transition ${journeyRole === 'employer' ? 'bg-[#102a43] text-white shadow' : 'text-slate-600 hover:bg-white'}`}>{tr('publicEmployerTitle', tr('publicEmployerTitle', 'I’m an employer'))}</button>
              </div>
            </div>
            <div className="mt-12 grid gap-7 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
              <div className="rounded-3xl bg-[#102a43] p-7 text-white sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#8bd0a6]">{journeyRole === 'worker' ? <Users className="h-6 w-6" /> : <Building2 className="h-6 w-6 text-[#f5b45f]" />}</div>
                <p className="mt-6 text-xs font-extrabold tracking-[0.18em] text-[#f5b45f]">{journeyRole === 'worker' ? tr('publicWorkerLabel', 'FOR WORKERS') : tr('publicEmployerLabel', 'FOR EMPLOYERS')}</p>
                <h3 className="mt-2 text-2xl font-extrabold">{journeyRole === 'worker' ? tr('publicGuideWorkerDescription', 'Find work that fits your skills.') : tr('publicGuideEmployerDescription', 'Find people and manage work with clarity.')}</h3>
                <p className="mt-3 leading-relaxed text-slate-300">{journeyRole === 'worker' ? tr('publicGuideWorkerDescription', 'Build your profile, explore local opportunities and keep your work records together.') : tr('publicGuideEmployerDescription', 'Create job opportunities, connect with local workers and keep assignments and wage records organised.')}</p>
                <button type="button" onClick={onRegister} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-[#102a43] hover:bg-slate-100">{tr('publicGetStarted', 'Get started')} <ArrowRight className="h-4 w-4" /></button>
              </div>
              <div className="space-y-3">
                {(journeyRole === 'worker' ? [
                  ['01', tr('publicGuideWorkerDescription', 'Create your worker profile'), tr('publicGuideWorkerSteps', 'Add your skills, experience and location so employers can understand the work you can do.'), Users],
                  ['02', tr('publicFeatureJobs', 'Explore local jobs'), tr('publicGuideJobsSteps', 'Browse opportunities and review the work, location, dates and wage details.'), Search],
                  ['03', tr('publicFaqApply', 'Apply and get selected'), tr('publicFaqApplyAnswer', 'Send an application and follow its status as the employer reviews it.'), ClipboardCheck],
                  ['04', tr('publicGuideWagesDescription', 'Complete work and track records'), tr('publicGuideWagesSteps', 'Follow your assignments and review completed work and recorded wages.'), Wallet],
                ] : [
                  ['01', tr('publicGuideEmployerDescription', 'Set up your employer profile'), tr('publicGuideEmployerSteps', 'Add your organisation or business details so workers know who is offering the job.'), Building2],
                  ['02', tr('publicFeatureJobPosting', 'Post a clear job'), tr('publicGuideEmployerSteps', 'Describe the work, location, dates, required skills and wage information.'), BriefcaseBusiness],
                  ['03', tr('publicGuideWorkforceDescription', 'Review and select workers'), tr('publicGuideWorkforceSteps', 'Review applications and choose workers for your assignment.'), UserRoundCheck],
                  ['04', tr('publicGuideAttendanceDescription', 'Coordinate and record work'), tr('publicGuideAttendanceSteps', 'Manage your workers and keep completion and wage records organised.'), CalendarCheck],
                ]).map(([number, title, description, Icon]) => {
                  const StepIcon = Icon as React.ComponentType<{ className?: string }>;
                  return (
                  <article key={number as string} className="flex gap-4 rounded-2xl border border-slate-200 bg-[#fbfcf8] p-5 sm:p-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700" ><StepIcon className="h-5 w-5" /></div>
                    <div><p className="text-xs font-extrabold tracking-widest text-green-700">{tr('publicStepLabel', 'STEP')} {number as string}</p><h4 className="mt-1 text-lg font-bold">{title as string}</h4><p className="mt-1 leading-relaxed text-slate-600">{description as string}</p></div>
                  </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
        <section id="features" className="scroll-mt-28 border-y border-slate-200 bg-gradient-to-b from-[#f4f8f4] via-[#f8faf8] to-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold tracking-[0.18em] text-green-700">{tr('publicFeaturesTitle', 'MADE FOR EVERYDAY WORK')}</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{tr('publicFeaturesTitle', 'Explore QuickHire features')}</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{tr('publicFeaturesBody', 'Select a role to see the tools available. Each feature is designed to make work easier to find, organise and follow.')}</p>
              <div className="mt-7 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter features by role">
                {([{id:'worker',label:tr('publicWorkerTitle','For workers')},{id:'employer',label:tr('publicEmployerTitle','For employers')},{id:'shared',label:tr('publicFeaturesTitle','For everyone')}] as const).map(option => <button type="button" key={option.id} onClick={() => setFeatureRole(option.id)} aria-pressed={featureRole === option.id} className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${featureRole === option.id ? 'border-[#102a43] bg-[#102a43] text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-[#102a43]'}`}>{option.label}</button>)}
              </div>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {(featureRole === 'worker' ? [
                [tr('publicFeatureJobs','Find nearby work'), tr('publicGuideJobsDescription','See jobs near your village or town and check the pay and work details.'), Search],
                [tr('publicFaqApply','Check your applications'), tr('publicFaqApplyAnswer','Know if an employer has seen or accepted your application.'), ClipboardCheck],
                [tr('wageWorkHistory','Past work'), tr('workCompletedLabel','See the jobs you have finished.'), BriefcaseBusiness],
                [tr('publicFeatureWages','Wages and payments'), tr('publicGuideWagesDescription','Check the wages and payments recorded for your work.'), Wallet],
                [tr('workerProfile','Worker profile'), tr('publicGuideProfilesDescription','Maintain your skills, experience, location and availability.'), Users],
              ] : featureRole === 'employer' ? [
                [tr('publicFeatureJobPosting','Post work'), tr('publicGuideEmployerDescription','Tell nearby workers what work you have and how much you will pay.'), BriefcaseBusiness],
                [tr('publicFeatureProfiles','Find local workers'), tr('publicGuideProfilesDescription','Explore worker profiles and the skills and availability they share.'), Search],
                [tr('publicGuideWorkforceDescription','Review applications'), tr('publicGuideWorkforceDescription','Check your applications and select workers for your jobs.'), UserRoundCheck],
                [tr('publicGuideWorkforceDescription','Manage your workers'), tr('publicGuideAttendanceDescription','Know who is working and what work is complete.'), CalendarCheck],
                [tr('publicFeatureWages','Wage records'), tr('publicGuideWagesDescription','Keep a record of wages agreed and payments made.'), Wallet],
              ] : [
                [tr('notifications','Notifications'), tr('publicFaqRecordsAnswer', 'Receive relevant updates about applications, assignments and account activity.'), Bell],
                [tr('publicMobileAndLanguage','Language support'), tr('publicMobileAndLanguage', 'Choose from the languages available on QuickHire.'), Languages],
                [tr('profileButton','Account and profile'), tr('profileButton', 'Manage your account details and the information associated with your role.'), Users],
                [tr('publicContactTitle','Help and support'), tr('publicContactBody', 'Find guidance and a way to get help when something is not clear.'), ShieldCheck],
              ]).map(([title, description, Icon]) => <article key={title as string} className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-green-300 hover:shadow-lg"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700"><Icon className="h-5 w-5" /></div><h3 className="mt-4 text-lg font-bold">{title as string}</h3><p className="mt-2 leading-relaxed text-slate-600">{description as string}</p><div className="mt-5 flex items-center gap-2 text-sm font-bold text-green-700">{tr('publicExplore', 'Available in your dashboard')} <CircleCheck className="h-4 w-4" /></div></article>)}
            </div>
            <div className="mt-9 rounded-2xl border border-green-200 bg-white p-5 text-center sm:p-6">
              <p className="font-semibold text-[#102a43]">{tr('publicExplore', 'Ready to get started?')}</p>
              <p className="mt-1 text-sm text-slate-600">{tr('publicTrustSummary', 'Join QuickHire to find work or hire workers.')}</p>
              <button type="button" onClick={onRegister} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#102a43] px-5 py-3 font-bold text-white hover:bg-[#1a3d60]">{tr('publicExplore', 'Join now')} <ArrowRight className="h-4 w-4" /></button>
            </div>
          </div>
        </section>
        <section id="faq" className="scroll-mt-28 bg-gradient-to-b from-white to-[#f7faf7] py-20"><div className="mx-auto max-w-6xl px-5 sm:px-8"><h2 className="text-3xl font-extrabold">{tr('publicFaqTitle', 'Common questions')}</h2><div className="mt-8 grid gap-6 md:grid-cols-2"><div><h3 className="font-bold">{tr('publicFaqWho', 'Who can use QuickHire?')}</h3><p className="mt-2 text-slate-600">{tr('publicFaqWhoAnswer', 'Farmers, construction workers, masons, drivers, painters, plumbers, shop owners and people who need workers.')}</p></div><div><h3 className="font-bold">{tr('publicFaqWorker', 'How do I start?')}</h3><p className="mt-2 text-slate-600">{tr('publicAuthDialogIntro', 'Join now or log in. QuickHire opens the dashboard associated with your account role.')}</p></div></div></div></section>
        <section id="safety" className="scroll-mt-28 border-y border-slate-200 bg-gradient-to-b from-[#f5f8f5] to-[#fffaf2] py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col gap-5 rounded-3xl border border-green-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-green-800"><ShieldCheck className="h-4 w-4" /> {tr('publicSafetyBadge', 'Public safety information')}</div>
                <h2 className="mt-4 text-2xl font-extrabold text-[#102a43] sm:text-3xl">{tr('publicSafetyTitle', 'Keep important help numbers close')}</h2>
                <p className="mt-2 leading-relaxed text-slate-600">{tr('publicSafetyIntro', 'For police, fire or ambulance emergency assistance in India, call 112.')}</p>
              </div>
              <a href="tel:112" className="inline-flex shrink-0 items-center justify-center gap-3 rounded-2xl bg-[#147a43] px-7 py-5 text-xl font-extrabold text-white shadow-sm transition hover:bg-[#0f6336]"><Phone className="h-6 w-6" /> {tr('publicCallAction', 'Call')} 112</a>
            </div>
            <div className="mt-12">
              <div className="flex items-center gap-3"><ShieldCheck className="h-8 w-8 text-green-700" /><div><p className="text-xs font-extrabold tracking-[0.18em] text-green-800">{tr('publicSafetyTitle', 'SAFETY, SUPPORT & TRUST')}</p><h2 className="mt-1 text-3xl font-extrabold text-[#102a43]">{tr('publicHelplineDirectory', 'Public helplines')}</h2></div></div>
              <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">{tr('publicSafetyIntro', 'Quick access to public helplines. These services are operated by the relevant government agencies, not by QuickHire.')}</p>
              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ['112', tr('sos112Title','National emergency'), tr('publicSafetyIntro','Police, fire and ambulance emergency response.'), 'tel:112'],
                  ['181', tr('publicWomen181','Women helpline'), tr('publicWomenSafetyBody','Support and information for women in distress.'), 'tel:181'],
                  ['1098', tr('publicChild1098','Child helpline'), tr('publicChild1098','Help for children in need of care and protection.'), 'tel:1098'],
                  ['1930', tr('publicCyber1930','Cyber crime helpline'), tr('publicCyber1930','Report cyber and online financial fraud.'), 'tel:1930'],
                  ['15100', tr('publicHelplineDirectory', 'Free legal aid'), tr('publicSafetyIntro', 'National Legal Services Authority legal aid helpline.'), 'tel:15100'],
                ].map(([number, title, description, href]) => <article key={number} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-2xl font-extrabold tracking-tight text-[#147a43]">{number}</p><h3 className="mt-2 font-bold text-[#102a43]">{title}</h3><p className="mt-2 min-h-[52px] text-sm leading-relaxed text-slate-600">{description}</p><a href={href} className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#147a43] px-4 py-2.5 text-sm font-bold text-[#126b3c] hover:bg-green-50"><Phone className="h-4 w-4" /> {tr('publicCallAction', 'Call')} {number}</a></article>)}
              </div>
              <p className="mt-5 text-xs leading-relaxed text-slate-500">{tr('publicEmergencyNote', 'Helpline availability and coverage may vary by service and location. In an immediate emergency, call 112. QuickHire does not dispatch emergency services or receive these calls.')}</p>
            </div>
          </div>
        </section>
        <section id="contact" className="scroll-mt-28 bg-white px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 rounded-3xl border border-slate-200 bg-[#fbfcf8] p-7 sm:p-10 md:grid-cols-[1fr_auto] md:items-center">
              <div><p className="text-xs font-extrabold tracking-[0.18em] text-green-800">{tr('publicContactTitle', 'QUICKHIRE SUPPORT')}</p><h2 className="mt-3 text-3xl font-extrabold text-[#102a43]">{tr('publicContactTitle', 'Need help using QuickHire?')}</h2><p className="mt-3 max-w-2xl leading-relaxed text-slate-600">{tr('publicContactBody', 'For account, job, application or platform questions, use Help & Support after signing in. For emergencies, contact the relevant public helpline above—not QuickHire support.')}</p></div>
              <div className="flex flex-wrap gap-3"><button onClick={onRegister} className="rounded-xl bg-[#102a43] px-6 py-3 font-bold text-white">{tr('authRegisterTab', 'Register')}</button><button onClick={onLogin} className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-bold text-[#102a43]">{tr('authLoginTab', 'Login')}</button></div>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-slate-200 bg-white px-5 py-8 text-center text-sm text-slate-500"><p>© {new Date().getFullYear()} QuickHire. {tr('appTagline', 'Rural work and workforce management, made simple.')}</p><p className="mx-auto mt-2 max-w-3xl text-xs">{tr('publicDisclaimer', 'QuickHire is an independent employment platform and is not a Government of India or State Government website. Government helpline numbers are provided as public information.')}</p></footer>
      <div className="fixed bottom-4 right-4 z-40"><VoiceAssistanceToggle currentLang={currentLang} /></div>
    </div>
  );
}
