/* ---------- Translations ---------- */
const T = {
  en: {
    tagline: "Every mother matters. Every moment counts.", heroEyebrow: "Care that reaches you sooner",
    heroTitle: "Feel supported,<br /><span>every step</span> of the way.",
    heroCopy: "Everwell helps mothers track pregnancy care, understand possible warning signs, and find trusted support when they need it.",
    pillLanguage: "◉ Simple language", pillVoice: "◉ Voice-friendly", pillPrivacy: "◉ Privacy-first",
    signIn: "Sign in", register: "Register",
    loginTitle: "Welcome back", loginText: "Sign in with your phone number and 4-digit password.",
    regTitle: "Create your account", regText: "Tell us a little about you and your care.",
    loginBtn: "Sign in securely →", regBtn: "Create account →",
    fullNameLabel: "Your full name", fullNamePh: "For example, Asha Sharma",
    phoneLabel: "Phone number", phonePh: "10-digit mobile number",
    addressLabel: "Address", addressPh: "House, area, city",
    doctorNameLabel: "Doctor's name", doctorNamePh: "For example, Dr. Mehta",
    doctorPhoneLabel: "Doctor's phone number",
    pregnancyWeekLabel: "Stage of pregnancy (in weeks)", weekPh: "For example, 24",
    passwordLabel: "Password (4 digits)",
    sampleDashboard: "View sample dashboard", prototypeNote: "Prototype only. Do not enter real medical or personal information.",
    errPhone: "Enter a valid 10-digit phone number.", errPass: "Password must be exactly 4 digits.",
    errFields: "Please fill in all the details.", errWeek: "Weeks must be between 1 and 42.",
    errDocPhone: "Enter a valid 10-digit doctor phone number.", errExists: "This phone number is already registered. Please sign in.",
    errWrong: "Phone number or password is incorrect.",
    navHome: "Home", navWallet: "Everwell Wallet", navQuiz: "Quiz", navSettings: "Settings",
    careSpace: "Your care space", logout: "Log out", welcomeText: "Here is a gentle overview of your pregnancy care today.",
    morning: "Good morning", afternoon: "Good afternoon", evening: "Good evening",
    namesTitle: "Today's baby name ideas", ifBoy: "If it's a boy, call him", ifGirl: "If it's a girl, call her",
    namesNote: "Both names change every day, moving through the alphabet.",
    emergencyTitle: "Need urgent help?", emergencyCopy: "Contact local emergency services or your clinician immediately. This prototype cannot provide emergency care.",
    emergencyButton: "Get emergency help", emergencyToast: "In India dial 112 (emergency) or 102 (ambulance) right now.",
    journeyTitle: "Your pregnancy journey", weeks: "weeks",
    t1: "You are in your first trimester.", t2: "You are in your second trimester.", t3: "You are in your third trimester.",
    careContactTitle: "Your care contact", doctorDefaultTitle: "Add a doctor or clinic", doctorDefaultCopy: "You can add this during registration.",
    appointmentButton: "View appointment →", appointmentToast: "Appointment details are coming soon.",
    supportTitle: "How can we support you today?",
    symptomTitle: "Check symptoms", symptomCopy: "Share how you are feeling and see the next appropriate step.", symptomToast: "Symptom checker is coming soon.",
    nearbyTitle: "Find nearby care", nearbyCopy: "See verified hospitals and health centres near you.", nearbyToast: "Nearby care is coming soon.",
    voiceTitle: "Listen to a guide", voiceCopy: "Use a simple voice guide in your preferred language.", voiceToast: "Voice guide is coming soon.",
    footerNote: "Everwell prototype — it uses fictional sample data and is not a medical device or source of medical advice.",
    balance: "Available balance", payCheckup: "Pay for checkup −₹150", history: "Recent activity",
    added: "Money added", checkup: "Checkup payment", noFunds: "Not enough balance. Add money first.", noTx: "No activity yet.",
    languageSetting: "Language", themeSetting: "Theme", accountSetting: "Signed in as", sampleUser: "Sample user",
    light: "☀ Light", dark: "☾ Dark",
    quizOf: "Question", score: "Your score", again: "Try again", next: "Next question →", finish: "See score",
    correct: "Correct!", incorrect: "Not quite."
  },
  hi: {
    tagline: "हर माँ अहम है। हर पल कीमती है।", heroEyebrow: "देखभाल जो आप तक जल्दी पहुँचे",
    heroTitle: "हर कदम पर<br /><span>महसूस करें</span> सहारा।",
    heroCopy: "एवरवेल माताओं को गर्भावस्था की देखभाल ट्रैक करने, संभावित चेतावनी संकेत समझने और ज़रूरत पर भरोसेमंद मदद पाने में सहायता करता है।",
    pillLanguage: "◉ सरल भाषा", pillVoice: "◉ आवाज़ के अनुकूल", pillPrivacy: "◉ गोपनीयता पहले",
    signIn: "साइन इन", register: "रजिस्टर करें",
    loginTitle: "वापसी पर स्वागत है", loginText: "अपने फ़ोन नंबर और 4 अंकों के पासवर्ड से साइन इन करें।",
    regTitle: "अपना खाता बनाएँ", regText: "अपने और अपनी देखभाल के बारे में थोड़ा बताएँ।",
    loginBtn: "सुरक्षित साइन इन →", regBtn: "खाता बनाएँ →",
    fullNameLabel: "आपका पूरा नाम", fullNamePh: "जैसे, आशा शर्मा",
    phoneLabel: "फ़ोन नंबर", phonePh: "10 अंकों का मोबाइल नंबर",
    addressLabel: "पता", addressPh: "मकान, इलाका, शहर",
    doctorNameLabel: "डॉक्टर का नाम", doctorNamePh: "जैसे, डॉ. मेहता",
    doctorPhoneLabel: "डॉक्टर का फ़ोन नंबर",
    pregnancyWeekLabel: "गर्भावस्था की अवस्था (सप्ताह में)", weekPh: "जैसे, 24",
    passwordLabel: "पासवर्ड (4 अंक)",
    sampleDashboard: "नमूना डैशबोर्ड देखें", prototypeNote: "केवल प्रोटोटाइप। असली चिकित्सा या निजी जानकारी न डालें।",
    errPhone: "सही 10 अंकों का फ़ोन नंबर डालें।", errPass: "पासवर्ड ठीक 4 अंकों का होना चाहिए।",
    errFields: "कृपया सभी जानकारी भरें।", errWeek: "सप्ताह 1 से 42 के बीच होने चाहिए।",
    errDocPhone: "डॉक्टर का सही 10 अंकों का नंबर डालें।", errExists: "यह नंबर पहले से रजिस्टर है। कृपया साइन इन करें।",
    errWrong: "फ़ोन नंबर या पासवर्ड गलत है।",
    navHome: "होम", navWallet: "एवरवेल वॉलेट", navQuiz: "क्विज़", navSettings: "सेटिंग्स",
    careSpace: "आपकी देखभाल का स्थान", logout: "लॉग आउट", welcomeText: "आज आपकी गर्भावस्था देखभाल का एक सरल अवलोकन।",
    morning: "सुप्रभात", afternoon: "नमस्कार", evening: "शुभ संध्या",
    namesTitle: "आज के शिशु नाम सुझाव", ifBoy: "लड़का हो तो नाम रखें", ifGirl: "लड़की हो तो नाम रखें",
    namesNote: "दोनों नाम रोज़ बदलते हैं और वर्णमाला के क्रम में आगे बढ़ते हैं।",
    emergencyTitle: "तुरंत मदद चाहिए?", emergencyCopy: "तुरंत स्थानीय आपातकालीन सेवा या अपने डॉक्टर से संपर्क करें। यह प्रोटोटाइप आपातकालीन देखभाल नहीं दे सकता।",
    emergencyButton: "आपातकालीन मदद पाएँ", emergencyToast: "भारत में अभी 112 (आपातकाल) या 102 (एम्बुलेंस) डायल करें।",
    journeyTitle: "आपकी गर्भावस्था यात्रा", weeks: "सप्ताह",
    t1: "आप पहली तिमाही में हैं।", t2: "आप दूसरी तिमाही में हैं।", t3: "आप तीसरी तिमाही में हैं।",
    careContactTitle: "आपका देखभाल संपर्क", doctorDefaultTitle: "डॉक्टर या क्लिनिक जोड़ें", doctorDefaultCopy: "आप इसे रजिस्ट्रेशन के समय जोड़ सकती हैं।",
    appointmentButton: "अपॉइंटमेंट देखें →", appointmentToast: "अपॉइंटमेंट की जानकारी जल्द आ रही है।",
    supportTitle: "आज हम आपकी कैसे मदद करें?",
    symptomTitle: "लक्षण जाँचें", symptomCopy: "बताएँ आप कैसा महसूस कर रही हैं और अगला उचित कदम जानें।", symptomToast: "लक्षण जाँच जल्द आ रही है।",
    nearbyTitle: "नज़दीकी देखभाल खोजें", nearbyCopy: "अपने पास के सत्यापित अस्पताल और स्वास्थ्य केंद्र देखें।", nearbyToast: "नज़दीकी देखभाल जल्द आ रही है।",
    voiceTitle: "गाइड सुनें", voiceCopy: "अपनी पसंदीदा भाषा में सरल आवाज़ गाइड सुनें।", voiceToast: "वॉइस गाइड जल्द आ रही है।",
    footerNote: "एवरवेल प्रोटोटाइप — यह काल्पनिक नमूना डेटा इस्तेमाल करता है और कोई चिकित्सा उपकरण या चिकित्सा सलाह का स्रोत नहीं है।",
    balance: "उपलब्ध बैलेंस", payCheckup: "चेकअप का भुगतान −₹150", history: "हाल की गतिविधि",
    added: "पैसे जोड़े गए", checkup: "चेकअप भुगतान", noFunds: "बैलेंस कम है। पहले पैसे जोड़ें।", noTx: "अभी कोई गतिविधि नहीं।",
    languageSetting: "भाषा", themeSetting: "थीम", accountSetting: "साइन इन किया हुआ", sampleUser: "नमूना उपयोगकर्ता",
    light: "☀ लाइट", dark: "☾ डार्क",
    quizOf: "प्रश्न", score: "आपका स्कोर", again: "फिर से करें", next: "अगला प्रश्न →", finish: "स्कोर देखें",
    correct: "सही!", incorrect: "सही नहीं।"
  }
};

const BOYS = "Aarav Bhavya Chirag Dev Eshan Farhan Gautam Harsh Ishaan Jay Kabir Laksh Manav Nikhil Om Pranav Qasim Rohan Sahil Tanay Uday Vihaan Waris Xavier Yash Zayan".split(" ");
const GIRLS = "Aanya Bhavna Charvi Diya Esha Falak Gauri Harini Ishita Jiya Kavya Lavanya Meera Naina Oviya Pari Qirat Riya Saanvi Tara Uma Vanya Wamika Xena Yashika Zoya".split(" ");

const QUIZ = [
  { q: { en: "Which nutrient helps prevent neural tube defects in early pregnancy?", hi: "शुरुआती गर्भावस्था में न्यूरल ट्यूब दोष रोकने में कौन-सा पोषक तत्व मदद करता है?" },
    o: { en: ["Folic acid", "Vitamin K", "Sodium"], hi: ["फोलिक एसिड", "विटामिन K", "सोडियम"] }, a: 0 },
  { q: { en: "Which is a warning sign that needs a doctor right away?", hi: "कौन-सा चेतावनी संकेत है जिसमें तुरंत डॉक्टर चाहिए?" },
    o: { en: ["Mild tiredness", "Heavy bleeding", "Wanting to nap"], hi: ["हल्की थकान", "ज़्यादा रक्तस्राव", "झपकी लेने का मन"] }, a: 1 },
  { q: { en: "How much water should a pregnant woman aim to drink daily?", hi: "गर्भवती महिला को रोज़ लगभग कितना पानी पीना चाहिए?" },
    o: { en: ["Almost none", "8–10 glasses", "1 sip an hour"], hi: ["लगभग नहीं", "8–10 गिलास", "घंटे में 1 घूँट"] }, a: 1 },
  { q: { en: "Antenatal check-ups should happen…", hi: "प्रसवपूर्व जाँच कब होनी चाहिए…" },
    o: { en: ["Only at delivery", "Regularly through pregnancy", "Never if you feel fine"], hi: ["सिर्फ़ प्रसव के समय", "पूरी गर्भावस्था में नियमित रूप से", "ठीक लगे तो कभी नहीं"] }, a: 1 }
];

/* ---------- State & helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let lang = "en", mode = "login", user = null, quizState = { i: 0, score: 0, done: false, picked: null };
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const t = k => T[lang][k] ?? T.en[k] ?? k;
const users = () => store.get("ew_users", {});
const saveUser = () => { if (user && !user.sample) { const u = users(); u[user.phone] = user; store.set("ew_users", u); } };

function toast(msg) {
  const el = $("#toast"); el.textContent = msg; el.hidden = false;
  clearTimeout(toast.id); toast.id = setTimeout(() => (el.hidden = true), 3200);
}

/* ---------- Language ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(e => (e.textContent = t(e.dataset.i18n)));
  $$("[data-i18n-html]").forEach(e => (e.innerHTML = t(e.dataset.i18nHtml)));
  $$("[data-i18n-placeholder]").forEach(e => (e.placeholder = t(e.dataset.i18nPlaceholder)));
  $$("[data-language-select]").forEach(s => (s.value = lang));
  setMode(mode);
  applyTheme(document.documentElement.dataset.theme || "light");
  if (user) renderDashboard();
}
$$("[data-language-select]").forEach(s => s.addEventListener("change", e => { lang = e.target.value; store.set("ew_lang", lang); applyLang(); }));

/* ---------- Theme ---------- */
function applyTheme(th) {
  document.documentElement.dataset.theme = th; store.set("ew_theme", th);
  $$("[data-theme-toggle]").forEach(b => (b.textContent = b.classList.contains("wide") ? (th === "dark" ? t("dark") : t("light")) : (th === "dark" ? "☀" : "☾")));
}
$$("[data-theme-toggle]").forEach(b => b.addEventListener("click", () => applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark")));

/* ---------- Auth ---------- */
function setMode(m) {
  mode = m;
  $$(".tab").forEach(b => b.classList.toggle("active", b.dataset.mode === m));
  $("#registerFields").hidden = m !== "register";
  $("#formTitle").textContent = t(m === "login" ? "loginTitle" : "regTitle");
  $("#formText").textContent = t(m === "login" ? "loginText" : "regText");
  $("#submitButton").textContent = t(m === "login" ? "loginBtn" : "regBtn");
  $("#formError").hidden = true;
}
$$(".tab").forEach(b => b.addEventListener("click", () => setMode(b.dataset.mode)));
["phone", "doctorPhone", "password"].forEach(id => $("#" + id).addEventListener("input", e => (e.target.value = e.target.value.replace(/\D/g, ""))));

function fail(key) { const e = $("#formError"); e.textContent = t(key); e.hidden = false; }

$("#accountForm").addEventListener("submit", ev => {
  ev.preventDefault();
  const phone = $("#phone").value.trim(), pass = $("#password").value;
  if (!/^\d{10}$/.test(phone)) return fail("errPhone");
  if (!/^\d{4}$/.test(pass)) return fail("errPass");
  const all = users();
  if (mode === "login") {
    if (!all[phone] || all[phone].password !== pass) return fail("errWrong");
    return openDashboard(all[phone]);
  }
  const name = $("#fullName").value.trim(), address = $("#address").value.trim();
  const doctorName = $("#doctorName").value.trim(), doctorPhone = $("#doctorPhone").value.trim();
  const week = parseInt($("#pregnancyWeek").value, 10);
  if (!name || !address || !doctorName || !doctorPhone || !week) return fail("errFields");
  if (!/^\d{10}$/.test(doctorPhone)) return fail("errDocPhone");
  if (week < 1 || week > 42) return fail("errWeek");
  if (all[phone]) return fail("errExists");
  openDashboard({ name, phone, address, doctorName, doctorPhone, week, password: pass, balance: 0, tx: [] });
  saveUser();
});

$("#sampleDashboard").addEventListener("click", () =>
  openDashboard({ sample: true, name: "Asha Sharma", phone: "9876543210", doctorName: "Dr. Mehta", doctorPhone: "9812345678", week: 24, balance: 500, tx: [] }));

function openDashboard(u) {
  user = u; store.set("ew_session", u.sample ? null : u.phone);
  $("#authPage").hidden = true; $("#dashboard").hidden = false;
  $("#accountForm").reset(); showView("home"); renderDashboard();
}
function logout() { user = null; store.set("ew_session", null); $("#dashboard").hidden = true; $("#authPage").hidden = false; setMode("login"); }
$("#logoutButton").addEventListener("click", logout);
$("#logoutButton2").addEventListener("click", logout);

/* ---------- Navigation ---------- */
function showView(v) {
  $$(".view").forEach(s => (s.hidden = s.id !== "view-" + v));
  $$(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === v));
  if (v === "quiz") renderQuiz();
}
$$(".nav-item").forEach(b => b.addEventListener("click", () => showView(b.dataset.view)));
$$("[data-toast]").forEach(b => b.addEventListener("click", () => toast(t(b.dataset.toast))));
$("#emergencyButton").addEventListener("click", () => toast(t("emergencyToast")));

/* ---------- Dashboard rendering ---------- */
function dailyNames() {
  const now = new Date(), day = Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
  const i = day % 26; return [BOYS[i], GIRLS[i]];
}
function renderDashboard() {
  const h = new Date().getHours(), greet = h < 12 ? "morning" : h < 17 ? "afternoon" : "evening";
  $("#dashboardName").textContent = `${t(greet)}, ${user.name.split(" ")[0]}`;
  const [boy, girl] = dailyNames(); $("#boyName").textContent = boy; $("#girlName").textContent = girl;
  const w = user.week; $("#weekNumber").textContent = w;
  $("#pregnancyStage").textContent = t(w <= 13 ? "t1" : w <= 27 ? "t2" : "t3");
  $("#progressBar").style.width = Math.min(100, Math.round((w / 40) * 100)) + "%";
  $("#doctorDisplay").textContent = user.doctorName || t("doctorDefaultTitle");
  $("#doctorNumber").textContent = user.doctorPhone || t("doctorDefaultCopy");
  $("#settingsPhone").textContent = user.sample ? t("sampleUser") : "+91 " + user.phone;
  renderWallet(); if (!$("#view-quiz").hidden) renderQuiz();
}

/* ---------- Wallet ---------- */
function renderWallet() {
  $("#balance").textContent = user.balance;
  const list = $("#txList");
  list.innerHTML = user.tx.length ? "" : `<li>${t("noTx")}</li>`;
  user.tx.slice(0, 10).forEach(x => {
    const li = document.createElement("li"), a = document.createElement("span"), b = document.createElement("span");
    a.textContent = t(x.type === "in" ? "added" : "checkup");
    b.textContent = (x.type === "in" ? "+₹" : "−₹") + x.amount; b.className = x.type === "in" ? "tx-in" : "tx-out";
    li.append(a, b); list.append(li);
  });
}
function addTx(type, amount) { user.balance += type === "in" ? amount : -amount; user.tx.unshift({ type, amount }); saveUser(); renderWallet(); }
$$("[data-add]").forEach(b => b.addEventListener("click", () => addTx("in", +b.dataset.add)));
$$("[data-spend]").forEach(b => b.addEventListener("click", () => (user.balance >= +b.dataset.spend ? addTx("out", +b.dataset.spend) : toast(t("noFunds")))));

/* ---------- Quiz ---------- */
function renderQuiz() {
  const card = $("#quizCard"); card.innerHTML = "";
  const el = (tag, txt, cls) => { const n = document.createElement(tag); if (txt) n.textContent = txt; if (cls) n.className = cls; return n; };
  if (quizState.done) {
    card.append(el("p", `${t("score")}: ${quizState.score} / ${QUIZ.length}`, "quiz-q"));
    const again = el("button", t("again"), "primary-button small");
    again.onclick = () => { quizState = { i: 0, score: 0, done: false, picked: null }; renderQuiz(); };
    return card.append(again);
  }
  const q = QUIZ[quizState.i], p = quizState.picked;
  card.append(el("p", `${t("quizOf")} ${quizState.i + 1} / ${QUIZ.length}`, "quiz-meta"), el("p", q.q[lang], "quiz-q"));
  const opts = el("div", "", "quiz-opts");
  q.o[lang].forEach((label, idx) => {
    const b = el("button", label, "quiz-opt"); b.type = "button"; b.disabled = p !== null;
    if (p !== null) { if (idx === q.a) b.classList.add("right"); else if (idx === p) b.classList.add("wrong"); }
    b.onclick = () => { quizState.picked = idx; if (idx === q.a) quizState.score++; renderQuiz(); };
    opts.append(b);
  });
  card.append(opts);
  if (p !== null) {
    card.append(el("p", t(p === q.a ? "correct" : "incorrect"), "quiz-meta"));
    const n = el("button", t(quizState.i === QUIZ.length - 1 ? "finish" : "next"), "primary-button small");
    n.onclick = () => { quizState.picked = null; quizState.i === QUIZ.length - 1 ? (quizState.done = true) : quizState.i++; renderQuiz(); };
    card.append(n);
  }
}

/* ---------- Init ---------- */
lang = store.get("ew_lang", "en");
const savedTheme = store.get("ew_theme", null) || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
document.documentElement.dataset.theme = savedTheme;
applyLang();
const sessionPhone = store.get("ew_session", null);
if (sessionPhone && users()[sessionPhone]) openDashboard(users()[sessionPhone]);

// EMERGENCY HELP - CALL 112
const emergencyButton = document.getElementById("emergencyButton");

if (emergencyButton) {
    emergencyButton.addEventListener("click", function () {
        window.location.href = "tel:112";
    });
}

// ===== CARE CONTACTS =====

const contactNameInput = document.getElementById("newContactName");
const contactNumberInput = document.getElementById("newContactNumber");
const addContactButton = document.getElementById("addContactButton");
const careContactList = document.getElementById("careContactList");

let careContacts = JSON.parse(
    localStorage.getItem("everwellCareContacts") || "[]"
);

function displayCareContacts() {
    careContactList.innerHTML = "";

    careContacts.forEach((contact, index) => {
        const item = document.createElement("div");
        item.className = "care-contact-item";

        const details = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = "♡ " + contact.name;

        const number = document.createElement("p");
        number.textContent = contact.number;

        const callButton = document.createElement("a");
        callButton.href = "tel:" + contact.number;
        callButton.textContent = "Call";
        callButton.className = "text-button";

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "✕";
        deleteButton.className = "remove-contact";

        deleteButton.addEventListener("click", function () {
            careContacts.splice(index, 1);

            localStorage.setItem(
                "everwellCareContacts",
                JSON.stringify(careContacts)
            );

            displayCareContacts();
        });

        details.append(name, number, callButton);
        item.append(details, deleteButton);
        careContactList.appendChild(item);
    });
}

if (addContactButton) {
    displayCareContacts();

    addContactButton.addEventListener("click", function () {
        const name = contactNameInput.value.trim();
        const number = contactNumberInput.value.trim();

        if (!name || !number) {
            alert("Please enter both name and phone number.");
            return;
        }

        if (!/^\+?[0-9\s()-]{7,20}$/.test(number)) {
            alert("Please enter a valid phone number.");
            return;
        }

        careContacts.push({ name, number });

        localStorage.setItem(
            "everwellCareContacts",
            JSON.stringify(careContacts)
        );

        contactNameInput.value = "";
        contactNumberInput.value = "";

        displayCareContacts();

        alert("Care contact saved successfully!");
    });
}

const address = document.querySelector("#address").value.trim();

localStorage.setItem("everwellAddress", address);

// FIND NEARBY CARE BUTTON

document.addEventListener("DOMContentLoaded", function () {

    const nearbyButton = document.getElementById("nearbyCareBtn");

    if (nearbyButton) {
        nearbyButton.addEventListener("click", function () {

            const city = localStorage.getItem("everwellAddress");

            if (!city || !city.trim()) {
                alert("City not found. Please register again.");
                return;
            }

            const searchQuery =
                "Maternity hospitals and pregnancy care clinics near " + city;

            const mapsURL =
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(searchQuery);

            window.open(mapsURL, "_blank");

        });
    }

});
