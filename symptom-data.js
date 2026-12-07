/*
  EVERWELL - Pregnancy Symptom Checker

  Severity:
  1 = GREEN (Normal)
  2 = YELLOW (Consult doctor)
  3 = RED (Emergency)

  Format:
  [id, level, category, English name, Hindi name, English tip, Hindi tip]
*/

const CONTACTS = {
    ambulance: "108",
    emergency: "112",
    asha: "6398196935",
    mamamove: "7900742695",
    mentalHealth: "14416"
};

const CATS = {
    neuro: {
        en: "Neurological & mental",
        hi: "मस्तिष्क और मन"
    },

    senses: {
        en: "Senses, mouth & airways",
        hi: "इंद्रियां, मुंह और सांस"
    },

    heart: {
        en: "Heart & lungs",
        hi: "हृदय और फेफड़े"
    },

    digest: {
        en: "Digestive system",
        hi: "पाचन तंत्र"
    },

    skin: {
        en: "Skin, hair & nails",
        hi: "त्वचा, बाल और नाखून"
    },

    bones: {
        en: "Muscles & bones",
        hi: "मांसपेशियां और हड्डियां"
    },

    repro: {
        en: "Reproductive & urinary",
        hi: "प्रजनन और मूत्र"
    }
};

const RAW = [

    // ========== GREEN ==========

    // Neurological & Mental

    ["brain", 1, "neuro",
        "Pregnancy Brain",
        "प्रेग्नेंसी ब्रेन",
        "Keep notes and lists, and sleep well.",
        "नोट्स और लिस्ट बनाएं और अच्छी नींद लें।"
    ],

    ["dreams", 1, "neuro",
        "Vivid Dreams",
        "तेज सपने",
        "",
        ""
    ],

    ["insomnia", 1, "neuro",
        "Insomnia",
        "अनिद्रा",
        "Use a pillow between your knees, avoid screens at night and have a warm drink.",
        "घुटनों के बीच तकिया रखें, रात में स्क्रीन से बचें और गर्म पेय लें।"
    ],

    ["fatigue", 1, "neuro",
        "Fatigue",
        "थकान",
        "Rest often, nap in the day and eat iron-rich food.",
        "अक्सर आराम करें, दिन में झपकी लें और आयरन वाला खाना खाएं।"
    ],

    ["mood", 1, "neuro",
        "Mood Swings",
        "मूड बदलाव",
        "Talk to family, take short walks and rest.",
        "परिवार से बात करें, छोटी सैर करें और आराम करें।"
    ],

    ["dizzy", 1, "neuro",
        "Mild Dizziness",
        "हल्का चक्कर",
        "Get up slowly and drink enough water.",
        "धीरे उठें और पर्याप्त पानी पिएं।"
    ],


    // Senses

    ["metallic", 1, "senses",
        "Metallic Taste",
        "धातु जैसा स्वाद",
        "Rinse your mouth and try sour or citrus foods.",
        "कुल्ला करें और नींबू जैसे खट्टे चीजें आजमाएं।"
    ],

    ["smell", 1, "senses",
        "Heightened Smell",
        "तेज गंध",
        "",
        ""
    ],

    ["saliva", 1, "senses",
        "Excessive Saliva",
        "ज्यादा लार",
        "",
        ""
    ],

    ["rhinitis", 1, "senses",
        "Pregnancy Rhinitis",
        "प्रेग्नेंसी राइनाइटिस",
        "Use saline drops and keep your head raised while sleeping.",
        "नमक के पानी की बूंदें डालें और सोते समय सिर ऊंचा रखें।"
    ],

    ["nosebleed", 1, "senses",
        "Nosebleed",
        "नाक से खून आना",
        "",
        ""
    ],

    ["gums", 1, "senses",
        "Bleeding Gums",
        "मसूड़ों से खून",
        "Use a soft brush and see a dentist for a check.",
        "मुलायम ब्रश इस्तेमाल करें और दंत चिकित्सक को दिखाएं।"
    ],


    // Heart & Lungs

    ["palpit", 1, "heart",
        "Heart Palpitations",
        "दिल की धड़कन तेज होना",
        "Sit and breathe slowly.",
        "बैठ जाएं और धीरे-धीरे सांस लें।"
    ],

    ["breathless", 1, "heart",
        "Mild Breathlessness",
        "हल्की सांस फूलना",
        "Go slow, rest between tasks and sit upright.",
        "धीरे काम करें, बीच में आराम करें और सीधे बैठें।"
    ],

    ["swell", 1, "heart",
        "Mild Swelling",
        "हल्की सूजन",
        "Raise your feet, rest and cut down on salt.",
        "पैर ऊंचे रखें, आराम करें और नमक कम करें।"
    ],


    // Digestive System

    ["morning", 1, "digest",
        "Morning Sickness",
        "सुबह की मतली",
        "Eat small, frequent meals and sip ginger or lemon water.",
        "थोड़ा-थोड़ा खाएं और अदरक या नींबू का पानी पिएं।"
    ],

    ["cravings", 1, "digest",
        "Food Cravings",
        "खाने की इच्छा",
        "",
        ""
    ],

    ["heartburn", 1, "digest",
        "Heartburn",
        "सीने में जलन",
        "Avoid spicy food, eat small meals and do not lie down right after eating.",
        "मसालेदार खाना न खाएं, थोड़ा-थोड़ा खाएं और खाने के तुरंत बाद न लेटें।"
    ],

    ["digestion", 1, "digest",
        "Slow Digestion",
        "धीमा पाचन",
        "Eat fibre (fruits, vegetables, whole grains), drink water and walk lightly.",
        "फाइबर खाएं, पानी पिएं और हल्की सैर करें।"
    ],

    ["piles", 1, "digest",
        "Hemorrhoids",
        "बवासीर",
        "Avoid constipation, drink water and sit in a warm water bath.",
        "कब्ज से बचें, पानी पिएं और गुनगुने पानी में बैठें।"
    ],


    // Skin, Hair & Nails

    ["melasma", 1, "skin",
        "Melasma",
        "झाइयां",
        "Cover up from strong sun.",
        "तेज धूप से बचें।"
    ],

    ["linea", 1, "skin",
        "Linea Nigra",
        "काली रेखा",
        "",
        ""
    ],

    ["pigment", 1, "skin",
        "Hyperpigmentation",
        "त्वचा का रंग गहरा होना",
        "",
        ""
    ],

    ["stretch", 1, "skin",
        "Stretch Marks",
        "स्ट्रेच मार्क्स",
        "Keep skin moisturised.",
        "त्वचा को मॉइस्चराइज रखें।"
    ],

    ["hair", 1, "skin",
        "Excess Hair Growth",
        "अधिक बाल",
        "",
        ""
    ],

    ["skintags", 1, "skin",
        "Skin Tags",
        "स्किन टैग",
        "",
        ""
    ],

    ["nails", 1, "skin",
        "Nail Changes",
        "नाखूनों में बदलाव",
        "",
        ""
    ],

    ["acne", 1, "skin",
        "Acne",
        "मुंहासे",
        "Wash your face gently twice a day.",
        "दिन में दो बार धीरे से चेहरा धोएं।"
    ],

    ["itch", 1, "skin",
        "Skin Itching",
        "त्वचा में खुजली",
        "Moisturise and wear loose cotton clothes.",
        "मॉइस्चराइजर लगाएं और ढीले सूती कपड़े पहनें।"
    ],


    // Muscles & Bones

    ["ligament", 1, "bones",
        "Round Ligament Pain",
        "राउंड लिगामेंट दर्द",
        "Change position slowly and rest.",
        "स्थिति धीरे बदलें और आराम करें।"
    ],

    ["pelvic", 1, "bones",
        "Pelvic Girdle Pain",
        "पेल्विक दर्द",
        "Avoid long standing, use a pillow between knees and rest.",
        "लंबे समय तक खड़े न रहें, घुटनों के बीच तकिया लगाएं और आराम करें।"
    ],

    ["backache", 1, "bones",
        "Lower Backache",
        "कमर दर्द",
        "Use a warm (not hot) compress and avoid standing for long.",
        "गुनगुना सेक करें और देर तक खड़े न रहें।"
    ],

    ["cramps", 1, "bones",
        "Leg Cramps",
        "पैरों में ऐंठन",
        "Stretch your calf gently, stay hydrated and ask your doctor about calcium.",
        "पिंडली की हल्की स्ट्रेचिंग करें, पानी पिएं और कैल्शियम के बारे में डॉक्टर से पूछें।"
    ],

    ["carpal", 1, "bones",
        "Carpal Tunnel Symptoms",
        "कार्पल टनल",
        "Rest your hands and avoid bending your wrists for long.",
        "हाथों को आराम दें और कलाई मोड़कर देर तक न रखें।"
    ],


    // Reproductive & Urinary

    ["implant", 1, "repro",
        "Implantation Spotting",
        "इम्प्लांटेशन स्पॉटिंग",
        "",
        ""
    ],

    ["leuko", 1, "repro",
        "Leukorrhea",
        "सफेद पानी",
        "Wear cotton underwear and keep the area clean and dry.",
        "सूती अंडरवियर पहनें और जगह साफ व सूखी रखें।"
    ],

    ["urinefreq", 1, "repro",
        "Frequent Urination",
        "बार-बार पेशाब",
        "Drink water through the day, less before bedtime.",
        "दिन में पानी पिएं, सोने से पहले कम।"
    ],

    ["leak", 1, "repro",
        "Leaking Urine",
        "पेशाब का रिसाव",
        "Ask your doctor about pelvic floor exercises.",
        "पेल्विक फ्लोर व्यायाम के बारे में डॉक्टर से पूछें।"
    ],

    ["braxton", 1, "repro",
        "Braxton Hicks",
        "ब्रेक्सटन हिक्स",
        "Drink water, change position and rest.",
        "पानी पिएं, स्थिति बदलें और आराम करें।"
    ],

    ["plug", 1, "repro",
        "Mucus Plug Loss",
        "म्यूकस प्लग निकलना",
        "",
        ""
    ],


    // ========== YELLOW ==========

    ["spotting", 2, "",
        "Persistent Spotting",
        "लगातार स्पॉटिंग",
        "",
        ""
    ],

    ["painurine", 2, "",
        "Painful Urination",
        "दर्दनाक पेशाब",
        "",
        ""
    ],

    ["abdisch", 2, "",
        "Abnormal Discharge",
        "असामान्य स्राव",
        "",
        ""
    ],

    ["lowfever", 2, "",
        "Low-grade Fever",
        "हल्का बुखार",
        "",
        ""
    ],

    ["headache", 2, "",
        "Chronic Headaches",
        "लगातार सिरदर्द",
        "",
        ""
    ],

    ["cantkeep", 2, "",
        "Unable to Keep Food Down",
        "खाना न रुकना",
        "",
        ""
    ],

    ["depress", 2, "",
        "Perinatal Depression or Anxiety",
        "प्रसवकालीन अवसाद या चिंता",
        "",
        ""
    ],

    ["legswell", 2, "",
        "Asymmetrical Leg Swelling",
        "एक पैर में अधिक सूजन",
        "",
        ""
    ],


    // ========== RED ==========

    ["bleed", 3, "",
        "Heavy Vaginal Bleeding",
        "भारी रक्तस्राव",
        "",
        ""
    ],

    ["amniotic", 3, "",
        "Amniotic Fluid Leak",
        "पानी का रिसाव",
        "",
        ""
    ],

    ["abpain", 3, "",
        "Severe Abdominal Pain",
        "तेज पेट दर्द",
        "",
        ""
    ],

    ["blindhead", 3, "",
        "Severe Headache",
        "भयंकर सिरदर्द",
        "",
        ""
    ],

    ["vision", 3, "",
        "Visual Changes",
        "नजर में बदलाव",
        "",
        ""
    ],

    ["suddenswell", 3, "",
        "Sudden Extreme Swelling",
        "अचानक भारी सूजन",
        "",
        ""
    ],

    ["ruq", 3, "",
        "Upper Right Abdominal Pain",
        "ऊपरी दाएं पेट में दर्द",
        "",
        ""
    ],

    ["fetal", 3, "",
        "Decreased Fetal Movement",
        "शिशु की हलचल कम होना",
        "",
        ""
    ],

    ["hyper", 3, "",
        "Severe Hyperemesis",
        "गंभीर उल्टी",
        "",
        ""
    ],

    ["highfever", 3, "",
        "High Fever",
        "तेज बुखार",
        "",
        ""
    ],

    ["dvt", 3, "",
        "DVT Symptoms",
        "DVT के लक्षण",
        "",
        ""
    ],

    ["itchbody", 3, "",
        "Total-body Itching",
        "पूरे शरीर में खुजली",
        "",
        ""
    ],

    ["preterm", 3, "",
        "Preterm Contractions",
        "समय से पहले संकुचन",
        "",
        ""
    ],

    ["cardio", 3, "",
        "Cardiovascular Distress",
        "हृदय संबंधी संकट",
        "",
        ""
    ],

    ["neurosh", 3, "",
        "Neurological Changes",
        "तंत्रिका संबंधी बदलाव",
        "",
        ""
    ],

    ["selfharm", 3, "",
        "Mental Crisis",
        "मानसिक संकट",
        "",
        ""
    ]

];


// Convert RAW data into SYMPTOMS objects

const SYMPTOMS = RAW.map(
    ([id, sev, cat, en, hi, tipEn, tipHi]) => ({
        id,
        sev,
        cat,
        en,
        hi,
        tipEn,
        tipHi
    })
);