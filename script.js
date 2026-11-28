
"use strict";

// ==========================================
// PERSONALITY WORLD - QUIZ ENGINE
// English | Hindi | Assamese
// ==========================================

const translations = {
  en: {
    welcome: "WELCOME TO YOUR INNER WORLD",
    heading: "Discover the Real You",
    subtitle: "Explore your personality, understand your thinking and discover what makes you unique.",
    start: "Explore Tests →",
    collection: "DISCOVER YOURSELF",
    choose: "Choose Your Personality Test",
    chooseDesc: "Select a category and begin your journey.",
    general: "General Personality",
    generalDesc: "Discover your overall personality type.",
    love: "Love & Relationships",
    loveDesc: "Explore how you connect with others.",
    friendship: "Friendship Style",
    friendshipDesc: "Discover what kind of friend you are.",
    thinking: "Thinking Style",
    thinkingDesc: "Explore how your mind approaches life.",
    lifestyle: "Lifestyle",
    lifestyleDesc: "Discover your everyday lifestyle personality.",
    fun: "Fun & Imagination",
    funDesc: "Discover your playful and creative side.",
    takeTest: "Take Test →",
    back: "← Back to tests",
    next: "Next →",
    yourResult: "YOUR PERSONALITY RESULT",
    share: "Share Result",
    download: "Download Result",
    retry: "Try Another Test",
    footer: "A fun journey of self-discovery.",
    disclaimer: "For entertainment and self-reflection only. Not a psychological diagnosis.",
    question: "Question",
    of: "of",
    finish: "See My Result ✨",
    chooseAnswer: "Please choose an answer first.",
    resultNames: [
      "The Calm Observer",
      "The Balanced Explorer",
      "The Passionate Achiever",
      "The Fearless Dreamer"
    ],
    resultDescriptions: [
      "You are thoughtful, calm and observant. You prefer to understand situations before taking action. Your quiet strength is your ability to notice what others may miss.",
      "You have a balanced personality. You can adapt to different situations, value meaningful connections and usually consider different perspectives before deciding.",
      "You are energetic, passionate and determined. You enjoy taking initiative and working towards meaningful goals. Your enthusiasm can inspire the people around you.",
      "You are imaginative, adventurous and full of possibilities. You love exploring new ideas and thinking beyond the ordinary. Your creativity is one of your greatest strengths."
    ],
    resultDetails: [
      "Your strength: patience and careful observation.",
      "Your strength: adaptability and understanding.",
      "Your strength: motivation and determination.",
      "Your strength: imagination and curiosity."
    ],
    shareText: "I discovered my personality on Personality World! Try a personality test and discover yours.",
    copied: "Result text copied. You can now share it!",
    downloadError: "Sorry, the result image could not be created in this browser."
  },
  hi: {
    welcome: "अपने भीतर की दुनिया में आपका स्वागत है",
    heading: "खुद को बेहतर जानें",
    subtitle: "अपने व्यक्तित्व को समझें, अपनी सोच को पहचानें और जानें कि आपको खास क्या बनाता है।",
    start: "टेस्ट देखें →",
    collection: "खुद को पहचानें",
    choose: "अपना व्यक्तित्व टेस्ट चुनें",
    chooseDesc: "एक श्रेणी चुनें और अपनी यात्रा शुरू करें।",
    general: "सामान्य व्यक्तित्व",
    generalDesc: "अपने संपूर्ण व्यक्तित्व को जानें।",
    love: "प्यार और रिश्ते",
    loveDesc: "जानें कि आप दूसरों से कैसे जुड़ते हैं।",
    friendship: "दोस्ती का अंदाज़",
    friendshipDesc: "जानें कि आप किस तरह के दोस्त हैं।",
    thinking: "सोचने का तरीका",
    thinkingDesc: "जानें कि आपका मन कैसे सोचता है।",
    lifestyle: "जीवनशैली",
    lifestyleDesc: "अपनी रोज़मर्रा की जीवनशैली को समझें।",
    fun: "मज़ा और कल्पना",
    funDesc: "अपने रचनात्मक और मज़ेदार पहलू को जानें।",
    takeTest: "टेस्ट शुरू करें →",
    back: "← टेस्ट पर वापस जाएँ",
    next: "आगे →",
    yourResult: "आपका व्यक्तित्व परिणाम",
    share: "परिणाम शेयर करें",
    download: "परिणाम डाउनलोड करें",
    retry: "दूसरा टेस्ट करें",
    footer: "खुद को जानने का एक मज़ेदार सफर।",
    disclaimer: "केवल मनोरंजन और आत्मचिंतन के लिए। यह मनोवैज्ञानिक निदान नहीं है।",
    question: "प्रश्न",
    of: "में से",
    finish: "मेरा परिणाम देखें ✨",
    chooseAnswer: "कृपया पहले एक उत्तर चुनें।",
    resultNames: [
      "शांत निरीक्षक",
      "संतुलित खोजकर्ता",
      "जोशीले लक्ष्य साधक",
      "निडर सपने देखने वाले"
    ],
    resultDescriptions: [
      "आप विचारशील, शांत और ध्यान से देखने वाले व्यक्ति हैं। आप कदम उठाने से पहले परिस्थितियों को समझना पसंद करते हैं। आपकी शांत शक्ति आपकी बारीकी से देखने की क्षमता है।",
      "आपका व्यक्तित्व संतुलित है। आप अलग-अलग परिस्थितियों में खुद को ढाल सकते हैं और फैसले लेने से पहले कई पहलुओं पर विचार करते हैं।",
      "आप ऊर्जावान, उत्साही और दृढ़ निश्चयी हैं। आप पहल करना और अपने लक्ष्यों की ओर बढ़ना पसंद करते हैं। आपका उत्साह दूसरों को प्रेरित कर सकता है।",
      "आप कल्पनाशील, साहसी और नए विचारों से भरे हुए हैं। आपको नई चीज़ें तलाशना और अलग ढंग से सोचना पसंद है। आपकी रचनात्मकता आपकी बड़ी ताकत है।"
    ],
    resultDetails: [
      "आपकी ताकत: धैर्य और सूक्ष्म निरीक्षण।",
      "आपकी ताकत: अनुकूलन क्षमता और समझदारी।",
      "आपकी ताकत: प्रेरणा और दृढ़ संकल्प।",
      "आपकी ताकत: कल्पनाशीलता और जिज्ञासा।"
    ],
    shareText: "मैंने Personality World पर अपना व्यक्तित्व जाना! आप भी अपना टेस्ट करें।",
    copied: "परिणाम कॉपी हो गया है। अब आप इसे शेयर कर सकते हैं!",
    downloadError: "माफ़ कीजिए, इस ब्राउज़र में परिणाम की तस्वीर नहीं बन पाई।"
  },
  as: {
    welcome: "আপোনাৰ অন্তৰ্জগতলৈ স্বাগতম",
    heading: "নিজকে নতুনকৈ আৱিষ্কাৰ কৰক",
    subtitle: "নিজৰ ব্যক্তিত্ব বুজক, চিন্তাধাৰা জানক আৰু আপোনাক কিহে বিশেষ কৰি তোলে আৱিষ্কাৰ কৰক।",
    start: "পৰীক্ষাসমূহ চাওক →",
    collection: "নিজকে আৱিষ্কাৰ কৰক",
    choose: "আপোনাৰ ব্যক্তিত্ব পৰীক্ষা বাছনি কৰক",
    chooseDesc: "এটা শ্ৰেণী বাছনি কৰি আপোনাৰ যাত্ৰা আৰম্ভ কৰক।",
    general: "সাধাৰণ ব্যক্তিত্ব",
    generalDesc: "আপোনাৰ সামগ্ৰিক ব্যক্তিত্ব জানক।",
    love: "প্ৰেম আৰু সম্পৰ্ক",
    loveDesc: "আন মানুহৰ সৈতে আপোনাৰ সম্পৰ্কৰ ধৰণ জানক।",
    friendship: "বন্ধুত্বৰ ধৰণ",
    friendshipDesc: "আপুনি কেনে ধৰণৰ বন্ধু জানক।",
    thinking: "চিন্তাধাৰাৰ ধৰণ",
    thinkingDesc: "আপোনাৰ মনৰ চিন্তাৰ ধৰণ বুজক।",
    lifestyle: "জীৱনশৈলী",
    lifestyleDesc: "আপোনাৰ দৈনন্দিন জীৱনশৈলী জানক।",
    fun: "আমোদ আৰু কল্পনা",
    funDesc: "আপোনাৰ সৃষ্টিশীল আৰু আমোদজনক দিশটো জানক।",
    takeTest: "পৰীক্ষা আৰম্ভ কৰক →",
    back: "← পৰীক্ষালৈ উভতি যাওক",
    next: "পৰৱৰ্তী →",
    yourResult: "আপোনাৰ ব্যক্তিত্বৰ ফলাফল",
    share: "ফলাফল শ্বেয়াৰ কৰক",
    download: "ফলাফল ডাউনলোড কৰক",
    retry: "আন এটা পৰীক্ষা কৰক",
    footer: "নিজকে আৱিষ্কাৰ কৰাৰ এক আনন্দময় যাত্ৰা।",
    disclaimer: "কেৱল মনোৰঞ্জন আৰু আত্ম-অনুধাৱনৰ বাবে। ই কোনো মানসিক ৰোগ নিৰ্ণয় নহয়।",
    question: "প্ৰশ্ন",
    of: "ৰ ভিতৰত",
    finish: "মোৰ ফলাফল চাওক ✨",
    chooseAnswer: "অনুগ্ৰহ কৰি প্ৰথমে এটা উত্তৰ বাছনি কৰক।",
    resultNames: [
      "শান্ত পৰ্যবেক্ষক",
      "সন্তুলিত অন্বেষক",
      "উৎসাহী লক্ষ্যসাধক",
      "নিৰ্ভীক সপোনদ্ৰষ্টা"
    ],
    resultDescriptions: [
      "আপুনি চিন্তাশীল, শান্ত আৰু মনোযোগী ব্যক্তি। কোনো কাম কৰাৰ আগতে পৰিস্থিতি বুজি ল'বলৈ ভাল পায়। আপোনাৰ শান্ত স্বভাৱ আৰু সূক্ষ্ম পৰ্যবেক্ষণ ক্ষমতা আপোনাৰ শক্তি।",
      "আপোনাৰ ব্যক্তিত্ব সন্তুলিত। আপুনি বিভিন্ন পৰিস্থিতিৰ সৈতে নিজকে খাপ খুৱাব পাৰে আৰু সিদ্ধান্ত লোৱাৰ আগতে বিভিন্ন দিশ বিবেচনা কৰে।",
      "আপুনি উদ্যমী, উৎসাহী আৰু দৃঢ়প্ৰতিজ্ঞ। আপুনি আগভাগ লৈ লক্ষ্যৰ দিশে আগবাঢ়ি যাবলৈ ভাল পায়। আপোনাৰ উৎসাহে আনকো অনুপ্ৰাণিত কৰিব পাৰে।",
      "আপুনি কল্পনাপ্ৰৱণ, সাহসী আৰু নতুন চিন্তাৰে ভৰপূৰ। নতুন কথা আৱিষ্কাৰ আৰু ব্যতিক্ৰমীভাৱে চিন্তা কৰিবলৈ ভাল পায়। সৃষ্টিশীলতা আপোনাৰ অন্যতম শক্তি।"
    ],
    resultDetails: [
      "আপোনাৰ শক্তি: ধৈৰ্য আৰু সূক্ষ্ম পৰ্যবেক্ষণ।",
      "আপোনাৰ শক্তি: পৰিস্থিতিৰ সৈতে খাপ খুৱাব পৰা ক্ষমতা।",
      "আপোনাৰ শক্তি: উদ্যম আৰু দৃঢ় সংকল্প।",
      "আপোনাৰ শক্তি: কল্পনাশক্তি আৰু কৌতূহল।"
    ],
    shareText: "মই Personality World-ত মোৰ ব্যক্তিত্ব আৱিষ্কাৰ কৰিলোঁ! আপুনিও পৰীক্ষা কৰি চাওক।",
    copied: "ফলাফল কপি কৰা হৈছে। এতিয়া শ্বেয়াৰ কৰিব পাৰিব!",
    downloadError: "ক্ষমা কৰিব, এই ব্ৰাউজাৰত ফলাফলৰ ছবি সৃষ্টি কৰিব পৰা নগ'ল।"
  }
};

// Each category has five questions in all three languages.
// Answer values: 0, 1, 2, 3.

const questions = {
  general: [
    ["When you enter a new place, what do you usually do?",
     "जब आप किसी नई जगह पर जाते हैं, तो आमतौर पर क्या करते हैं?",
     "আপুনি নতুন ঠাইলৈ গ'লে সাধাৰণতে কি কৰে?"],
    ["How do you usually make an important decision?",
     "आप आमतौर पर कोई महत्वपूर्ण फैसला कैसे लेते हैं?",
     "আপুনি সাধাৰণতে গুৰুত্বপূৰ্ণ সিদ্ধান্ত কেনেকৈ লয়?"],
    ["What do you enjoy most in your free time?",
     "आप खाली समय में सबसे ज़्यादा क्या करना पसंद करते हैं?",
     "আজৰি সময়ত আপুনি আটাইতকৈ বেছি কি কৰি ভাল পায়?"],
    ["When something unexpected happens, how do you react?",
     "जब कुछ अचानक होता है, तो आप कैसी प्रतिक्रिया देते हैं?",
     "হঠাতে কিবা ঘটনা ঘটিলে আপুনি কেনে প্ৰতিক্ৰিয়া প্ৰকাশ কৰে?"],
    ["Which quality describes you best?",
     "कौन-सा गुण आपका सबसे अच्छा वर्णन करता है?",
     "কোনটো গুণে আপোনাক আটাইতকৈ ভালদৰে বৰ্ণনা কৰে?"]
  ],
  love: [
    ["What matters most to you in a relationship?",
     "किसी रिश्ते में आपके लिए सबसे ज़रूरी क्या है?",
     "এটা সম্পৰ্কত আপোনাৰ বাবে আটাইতকৈ গুৰুত্বপূৰ্ণ কি?"],
    ["How do you show someone that you care?",
     "आप किसी को अपनी परवाह कैसे दिखाते हैं?",
     "আপুনি কাৰোবাৰ প্ৰতি মৰম বা যত্ন কেনেকৈ প্ৰকাশ কৰে?"],
    ["When there is a disagreement, what do you prefer?",
     "जब मतभेद होता है, तो आप क्या करना पसंद करते हैं?",
     "মতভেদ হ'লে আপুনি কি কৰিবলৈ ভাল পায়?"],
    ["What makes you feel appreciated?",
     "किस बात से आपको लगता है कि आपकी कद्र की जाती है?",
     "কিহে আপোনাক অনুভৱ কৰায় যে আপোনাক মূল্য দিয়া হৈছে?"],
    ["What is your ideal way to spend time with someone special?",
     "किसी खास व्यक्ति के साथ समय बिताने का आपका पसंदीदा तरीका क्या है?",
     "বিশেষ কাৰোবাৰ সৈতে সময় কটোৱাৰ আপোনাৰ প্ৰিয় উপায় কি?"]
  ],
  friendship: [
    ["What role do you usually play in your friend group?",
     "दोस्तों के समूह में आप आमतौर पर कौन-सी भूमिका निभाते हैं?",
     "বন্ধুৰ দলত আপুনি সাধাৰণতে কি ভূমিকা পালন কৰে?"],
    ["A friend is having a difficult day. What do you do?",
     "आपका दोस्त मुश्किल दिन से गुज़र रहा है। आप क्या करेंगे?",
     "বন্ধুৰ এটা বেয়া দিন পাৰ হৈছে। আপুনি কি কৰিব?"],
    ["What do you value most in friendship?",
     "दोस्ती में आप किस बात को सबसे ज़्यादा महत्व देते हैं?",
     "বন্ধুত্বত আপুনি কোনটো কথাক আটাইতকৈ বেছি গুৰুত্ব দিয়ে?"],
    ["How do you prefer to spend time with friends?",
     "आप दोस्तों के साथ समय बिताना कैसे पसंद करते हैं?",
     "বন্ধুৰ সৈতে আপুনি কেনেকৈ সময় কটাবলৈ ভাল পায়?"],
    ["When a friend needs honest advice, what do you do?",
     "जब दोस्त को सच्ची सलाह चाहिए, तो आप क्या करते हैं?",
     "বন্ধুক সৎ পৰামৰ্শৰ প্ৰয়োজন হ'লে আপুনি কি কৰে?"]
  ],
  thinking: [
    ["When facing a problem, what is your first approach?",
     "किसी समस्या का सामना करते समय आपका पहला तरीका क्या होता है?",
     "সমস্যাৰ সন্মুখীন হ'লে আপোনাৰ প্ৰথম পদক্ষেপ কি?"],
    ["How do you learn something new most comfortably?",
     "आप नई चीज़ सबसे आसानी से कैसे सीखते हैं?",
     "নতুন কথা আপুনি কেনেকৈ শিকিবলৈ বেছি ভাল পায়?"],
    ["What guides your choices most often?",
     "आपके फैसलों को अक्सर क्या दिशा देता है?",
     "আপোনাৰ সিদ্ধান্তক সাধাৰণতে কিহে পৰিচালিত কৰে?"],
    ["How do you react to a completely new idea?",
     "किसी बिल्कुल नए विचार पर आपकी प्रतिक्रिया कैसी होती है?",
     "একেবাৰে নতুন চিন্তা এটা শুনিলে আপোনাৰ প্ৰতিক্ৰিয়া কেনে হয়?"],
    ["When planning something, what do you focus on?",
     "कुछ योजना बनाते समय आप किस पर ध्यान देते हैं?",
     "কিবা পৰিকল্পনা কৰোঁতে আপুনি কিহৰ ওপৰত গুৰুত্ব দিয়ে?"]
  ],
  lifestyle: [
    ["How do you prefer to begin your day?",
     "आप अपना दिन शुरू करना कैसे पसंद करते हैं?",
     "আপুনি দিনটো কেনেকৈ আৰম্ভ কৰিবলৈ ভাল পায়?"],
    ["How do you usually organise your day?",
     "आप आमतौर पर अपने दिन को कैसे व्यवस्थित करते हैं?",
     "আপুনি সাধাৰণতে দিনটোৰ কামবোৰ কেনেকৈ সজায়?"],
    ["What kind of weekend do you enjoy most?",
     "आपको किस तरह का सप्ताहांत सबसे ज़्यादा पसंद है?",
     "আপুনি কেনে ধৰণৰ সপ্তাহান্ত বেছি ভাল পায়?"],
    ["When you have free time, what attracts you?",
     "जब आपके पास खाली समय होता है, तो आपको क्या अच्छा लगता है?",
     "আজৰি সময় পালে আপোনাৰ কিহলৈ মন যায়?"],
    ["How do you handle a change in your routine?",
     "आप अपनी दिनचर्या में बदलाव को कैसे संभालते हैं?",
     "দৈনন্দিন ৰুটিন সলনি হ'লে আপুনি কেনেকৈ চম্ভালে?"]
  ],
  fun: [
    ["If you could travel anywhere, what would you choose?",
     "अगर आप कहीं भी घूमने जा सकते, तो कहाँ जाते?",
     "আপুনি যিকোনো ঠাইলৈ যাব পাৰিলে ক'লৈ যাব?"],
    ["What would you do with a completely free day?",
     "अगर पूरा दिन खाली मिले, तो आप क्या करेंगे?",
     "গোটেই দিনটো আজৰি পালে আপুনি কি কৰিব?"],
    ["Which sounds most exciting to you?",
     "आपको इनमें से सबसे रोमांचक क्या लगता है?",
     "তলৰ কোনটো আপোনাৰ বাবে আটাইতকৈ ৰোমাঞ্চকৰ?"],
    ["If you could learn one unusual skill, what would it be?",
     "अगर आप कोई अनोखा हुनर सीख सकते, तो वह क्या होता?",
     "আপুনি এটা ব্যতিক্ৰমী দক্ষতা শিকিব পাৰিলে কি শিকিলেহেঁতেন?"],
    ["How do you respond when someone suggests a spontaneous adventure?",
     "जब कोई अचानक रोमांचक योजना बनाता है, तो आप कैसे प्रतिक्रिया देते हैं?",
     "কোনোবাই হঠাতে নতুন দুঃসাহসিক পৰিকল্পনা কৰিলে আপুনি কেনে প্ৰতিক্ৰিয়া দিয়ে?"]
  ]
};

const answerOptions = {
  en: [
    "I observe quietly before joining in.",
    "I take my time and consider the options.",
    "I get involved and enjoy the moment.",
    "I explore boldly and try something new."
  ],
  hi: [
    "मैं पहले चुपचाप देखकर समझता/समझती हूँ।",
    "मैं समय लेकर सभी विकल्पों पर विचार करता/करती हूँ।",
    "मैं सक्रिय रूप से शामिल होकर आनंद लेता/लेती हूँ।",
    "मैं निडर होकर कुछ नया आज़माता/आज़माती हूँ।"
  ],
  as: [
    "মই প্ৰথমে মনে মনে চাই বুজি লওঁ।",
    "মই সময় লৈ সকলো বিকল্প বিবেচনা কৰোঁ।",
    "মই সক্ৰিয়ভাৱে অংশ লৈ আনন্দ উপভোগ কৰোঁ।",
    "মই সাহসেৰে নতুন কিবা এটা চেষ্টা কৰোঁ।"
  ]
};

const categoryNames = {
  general: ["General Personality", "सामान्य व्यक्तित्व", "সাধাৰণ ব্যক্তিত্ব"],
  love: ["Love & Relationships", "प्यार और रिश्ते", "প্ৰেম আৰু সম্পৰ্ক"],
  friendship: ["Friendship Style", "दोस्ती का अंदाज़", "বন্ধুত্বৰ ধৰণ"],
  thinking: ["Thinking Style", "सोचने का तरीका", "চিন্তাধাৰাৰ ধৰণ"],
  lifestyle: ["Lifestyle", "जीवनशैली", "জীৱনশৈলী"],
  fun: ["Fun & Imagination", "मज़ा और कल्पना", "আমোদ আৰু কল্পনা"]
};

const resultEmojis = ["🌿", "⚖️", "🔥", "🚀"];

let currentLanguage = "en";
let currentTest = "";
let currentQuestion = 0;
let selectedAnswer = null;
let answers = [];
let latestResult = null;

const $ = (id) => document.getElementById(id);

function languageIndex() {
  return { en: 0, hi: 1, as: 2 }[currentLanguage];
}

function translatePage() {
  const t = translations[currentLanguage];

  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (t[key]) element.textContent = t[key];
  });

  if (currentTest && !$("quizSection").hidden) {
    showQuestion();
  }
}

function showTests() {
  $("tests").hidden = false;
  $("quizSection").hidden = true;
  $("resultSection").hidden = true;
  $("tests").scrollIntoView({ behavior: "smooth" });
}

function startTest(category) {
  if (!questions[category]) return;

  currentTest = category;
  currentQuestion = 0;
  selectedAnswer = null;
  answers = [];

  $("tests").hidden = true;
  $("resultSection").hidden = true;
  $("quizSection").hidden = false;

  showQuestion();
  $("quizSection").scrollIntoView({ behavior: "smooth" });
}

function showQuestion() {
  const t = translations[currentLanguage];
  const index = languageIndex();
  const questionList = questions[currentTest];

  $("quizCategory").textContent = categoryNames[currentTest][index];
  $("questionCount").textContent =
    `${t.question} ${currentQuestion + 1} ${t.of} ${questionList.length}`;

  $("progressBar").style.width =
    `${((currentQuestion) / questionList.length) * 100}%`;

  $("questionText").textContent = questionList[currentQuestion][index];

  const optionsContainer = $("answerOptions");
  optionsContainer.innerHTML = "";

  answerOptions[currentLanguage].forEach((option, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-option";
    button.textContent = option;
    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", () => {
      selectedAnswer = i;

      optionsContainer.querySelectorAll(".answer-option").forEach((item, j) => {
        item.classList.toggle("selected", j === i);
        item.setAttribute("aria-pressed", String(j === i));
      });

      $("nextButton").disabled = false;
    });

    optionsContainer.appendChild(button);
  });

  selectedAnswer = null;
  $("nextButton").disabled = true;
  $("nextButton").textContent =
    currentQuestion === questionList.length - 1 ? t.finish : t.next;
}

function nextQuestion() {
  const t = translations[currentLanguage];

  if (selectedAnswer === null) {
    alert(t.chooseAnswer);
    return;
  }

  answers.push(selectedAnswer);
  currentQuestion++;

  if (currentQuestion < questions[currentTest].length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  const t = translations[currentLanguage];
  const total = answers.reduce((sum, value) => sum + value, 0);

  // Five answers, each scored from 0 to 3.
  // Four result ranges.
  const resultIndex = Math.min(3, Math.floor(total / 4));

  latestResult = {
    category: categoryNames[currentTest][languageIndex()],
    title: t.resultNames[resultIndex],
    description: t.resultDescriptions[resultIndex],
    detail: t.resultDetails[resultIndex],
    emoji: resultEmojis[resultIndex]
  };

  $("quizSection").hidden = true;
  $("resultSection").hidden = false;

  $("resultEmoji").textContent = latestResult.emoji;
  $("resultTitle").textContent = latestResult.title;
  $("resultDescription").textContent = latestResult.description;
  $("resultDetail").textContent = latestResult.detail;

  $("progressBar").style.width = "100%";
  $("resultSection").scrollIntoView({ behavior: "smooth" });
}

function resultShareText() {
  const t = translations[currentLanguage];

  return `${t.shareText}\n\n${latestResult.category}\n${latestResult.emoji} ${latestResult.title}\n${latestResult.description}\n\nhttps://bidyutk9.github.io/personality-world/`;
}

async function shareResult() {
  if (!latestResult) return;

  const text = resultShareText();

  if (navigator.share) {
    try {
      await navigator.share({
        title: "Personality World",
        text: text,
        url: "https://bidyutk9.github.io/personality-world/"
      });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }

  try {
    await navigator.clipboard.writeText(text);
    alert(translations[currentLanguage].copied);
  } catch (error) {
    const whatsappUrl =
      "https://wa.me/?text=" + encodeURIComponent(text);
    window.open(whatsappUrl, "_blank", "noopener");
  }
}

function downloadResult() {
  if (!latestResult) return;

  try {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = 1080;
    canvas.height = 1080;

    const gradient = ctx.createLinearGradient(0, 0, 1080, 1080);
    gradient.addColorStop(0, "#7659e9");
    gradient.addColorStop(1, "#e99acb");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1080, 1080);

    ctx.fillStyle = "#ffffff";
    roundRect(ctx, 65, 65, 950, 950, 42);
    ctx.fill();

    ctx.textAlign = "center";
    ctx.fillStyle = "#7056df";
    ctx.font = "bold 43px Arial";
    ctx.fillText("PERSONALITY WORLD", 540, 175);

    ctx.fillStyle = "#292344";
    ctx.font = "bold 35px Arial";
    ctx.fillText(latestResult.category, 540, 260);

    ctx.font = "100px Arial";
    ctx.fillText(latestResult.emoji, 540, 430);

    ctx.fillStyle = "#5237bd";
    ctx.font = "bold 55px Arial";
    drawWrappedText(ctx, latestResult.title, 540, 530, 820, 70);

    ctx.fillStyle = "#55516b";
    ctx.font = "30px Arial";
    drawWrappedText(ctx, latestResult.description, 540, 660, 790, 48);

    ctx.fillStyle = "#7056df";
    ctx.font = "bold 27px Arial";
    ctx.fillText("Discover yourself. Celebrate your uniqueness.", 540, 890);

    ctx.fillStyle = "#77728c";
    ctx.font = "23px Arial";
    ctx.fillText("For fun and self-reflection", 540, 950);

    const link = document.createElement("a");
    link.download = "personality-world-result.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  } catch (error) {
    alert(translations[currentLanguage].downloadError);
  }
}

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;

  for (const word of words) {
    const testLine = line ? line + " " + word : word;

    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = word;
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }

  if (line) ctx.fillText(line, x, currentY);
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
}

// ==========================================
// EVENT LISTENERS
// ==========================================

$("languageSelect").addEventListener("change", (event) => {
  currentLanguage = event.target.value;
  translatePage();
});

$("startButton").addEventListener("click", () => {
  $("tests").scrollIntoView({ behavior: "smooth" });
});

$("testGrid").addEventListener("click", (event) => {
  const card = event.target.closest(".test-card");
  if (card) startTest(card.dataset.test);
});

$("backButton").addEventListener("click", showTests);
$("nextButton").addEventListener("click", nextQuestion);
$("shareButton").addEventListener("click", shareResult);
$("downloadButton").addEventListener("click", downloadResult);
$("retryButton").addEventListener("click", showTests);

// Initialise the website.
translatePage();
