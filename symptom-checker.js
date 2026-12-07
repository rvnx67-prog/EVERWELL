/* Symptom checker: rule-based triage using the severity levels in symptoms-data.js */
const DOCTOR_PHONE="+91 7037049194";
const SC = {
  en: {
    title: "Symptom checker", intro: "Tick everything you are feeling right now. Then tap Check.",
    g1: "Common symptoms", g2: "Medium symptoms: need a doctor", g3: "Danger signs: need urgent help",
    check: "Check my symptoms", none: "Please select at least one symptom.", reset: "Start over", back: "← Back to home",
    greenTitle: "Chill, you are normal 🌿", greenText: "Your symptoms look common in pregnancy. Here is what can help at home:",
    generalTips: ["Drink 8–10 glasses of water.", "Eat iron-rich food and take your supplements as advised.", "Do light walking and rest well."],
    greenWatch: "If anything gets worse or a new symptom appears, check again or call your doctor.",
    amberTitle: "See a doctor soon", amberText: "Some of your symptoms need a doctor's check. Please book an appointment today.",
    book: "Book immediate appointment", booked: "Appointment request saved for today. Your clinic will confirm.",
    callDoctor: "Call your doctor", meanwhile: "Until then: rest, drink fluids and do not take medicines without advice.",
    redTitle: "Urgent: get help now", redText: "You have danger signs. Do not wait. Call for help right now and keep someone with you.",
    amb: "Call an ambulance", asha: "Call nearby ASHA", mama: "Call MamaMove (Evergreen ambulance)",
    notSet: "This number is not set yet.", mind: "You are not alone. Please tell someone you trust right now and do not stay by yourself.", helpline: "Call mental health helpline", picked: "Symptoms you selected",
    disclaimer: "This checker gives general guidance only. It is not a diagnosis. If you are worried, call your doctor."
  },
  hi: {
    title: "लक्षण जाँच", intro: "जो भी लक्षण अभी महसूस हो रहे हैं उन्हें चुनें। फिर “जाँचें” दबाएँ।",
    g1: "सामान्य लक्षण", g2: "मध्यम लक्षण: डॉक्टर को दिखाएँ", g3: "खतरे के संकेत: तुरंत मदद लें",
    check: "मेरे लक्षण जाँचें", none: "कृपया कम से कम एक लक्षण चुनें।", reset: "फिर से शुरू करें", back: "← होम पर वापस",
    greenTitle: "चिल, आप सामान्य हैं 🌿", greenText: "आपके लक्षण गर्भावस्था में आम हैं। घर पर ये करने से आराम मिलेगा:",
    generalTips: ["रोज़ 8–10 गिलास पानी पिएँ।", "आयरन वाला खाना खाएँ और सप्लीमेंट सलाह अनुसार लें।", "हल्की सैर करें और अच्छी तरह आराम करें।"],
    greenWatch: "अगर कुछ बढ़े या नया लक्षण आए तो फिर से जाँचें या डॉक्टर को फ़ोन करें।",
    amberTitle: "जल्द डॉक्टर को दिखाएँ", amberText: "आपके कुछ लक्षणों में डॉक्टर की जाँच ज़रूरी है। कृपया आज ही अपॉइंटमेंट बुक करें।",
    book: "तुरंत अपॉइंटमेंट बुक करें", booked: "आज के लिए अपॉइंटमेंट अनुरोध सेव हो गया। क्लिनिक पुष्टि करेगा।",
    callDoctor: "डॉक्टर को फ़ोन करें", meanwhile: "तब तक आराम करें, तरल पिएँ और बिना सलाह दवा न लें।",
    redTitle: "ज़रूरी: अभी मदद लें", redText: "आपमें खतरे के संकेत हैं। इंतज़ार न करें। अभी मदद बुलाएँ और किसी को अपने साथ रखें।",
    amb: "एम्बुलेंस बुलाएँ", asha: "नज़दीकी आशा को फ़ोन करें", mama: "ममामूव (एवरग्रीन एम्बुलेंस) बुलाएँ",
    notSet: "यह नंबर अभी सेट नहीं है।", mind: "आप अकेली नहीं हैं। कृपया अभी किसी भरोसेमंद व्यक्ति को बताएँ और अकेली न रहें।", helpline: "मानसिक स्वास्थ्य हेल्पलाइन पर कॉल करें", picked: "आपके चुने हुए लक्षण",
    disclaimer: "यह जाँच केवल सामान्य मार्गदर्शन देती है। यह निदान नहीं है। चिंता हो तो डॉक्टर को फ़ोन करें."
  }
};

const scState = { picked: new Set(), result: null, booked: false };
const sc = k => SC[lang][k];

/* Triage rules: any level-3 → red; any level-2, or 4+ common → amber; else green */
function triage(picked) {
  const items = SYMPTOMS.filter(s => picked.has(s.id));
  if (items.some(s => s.sev === 3)) return "red";
  if (items.some(s => s.sev === 2)) return "amber";
  return "green";
}

function scEl(tag, text, cls) {
  const n = document.createElement(tag);
  if (text) n.textContent = text; if (cls) n.className = cls; return n;
}
function scCall(label, number, cls) {
    const a = scEl("a", label, "call-btn " + cls);

    // Remove spaces and check the phone number
    const phone = String(number || "").trim();

    if (!/^\+?\d{3,15}$/.test(phone)) {
        a.href = "#";

        a.addEventListener("click", e => {
            e.preventDefault();
            toast(sc("notSet"));
        });

    } else {
        a.href = "tel:" + phone;
    }

    return a;
}

function renderSymptoms() {
  const root = document.getElementById("view-symptoms");
  if (!root) return;
  root.innerHTML = "";
  const back = scEl("button", sc("back"), "text-button"); back.type = "button";
  back.onclick = () => showView("home");
  root.append(back, scEl("h1", sc("title")), scEl("p", sc("intro"), "quiz-meta"));

  if (scState.result) return root.append(renderResult(), scEl("p", sc("disclaimer"), "footer-note"));

  [1, 2, 3].forEach(level => {
    const box = scEl("fieldset", "", "sym-group lvl" + level);
    box.append(scEl("legend", sc("g" + level)));
    let lastCat = null;
    SYMPTOMS.filter(s => s.sev === level).forEach(s => {
      if (s.cat && s.cat !== lastCat) { box.append(scEl("h3", CATS[s.cat][lang], "sym-cat")); lastCat = s.cat; }
      const lab = scEl("label", "", "sym-chip"), cb = document.createElement("input");
      cb.type = "checkbox"; cb.checked = scState.picked.has(s.id);
      cb.onchange = () => { cb.checked ? scState.picked.add(s.id) : scState.picked.delete(s.id); err.hidden = true; };
      const [nm, ...rest] = s[lang].split(": "), txt = scEl("span", "", "sym-text");
      txt.append(scEl("strong", nm), scEl("small", rest.join(": ")));
      lab.append(cb, txt);
      box.append(lab);
    });
    root.append(box);
  });
  const err = scEl("p", sc("none"), "form-error"); err.hidden = true; err.setAttribute("role", "alert");
  const go = scEl("button", sc("check"), "primary-button"); go.type = "button";
  go.onclick = () => {
    if (!scState.picked.size) { err.hidden = false; return; }
    scState.result = triage(scState.picked); scState.booked = false; renderSymptoms(); root.scrollIntoView();
  };
  root.append(err, go, scEl("p", sc("disclaimer"), "footer-note"));
}

function renderResult() {
  const r = scState.result, box = scEl("article", "", "result " + r);
  box.setAttribute("role", "status");
  const items = SYMPTOMS.filter(s => scState.picked.has(s.id));

  if (r === "green") {
    box.append(scEl("h2", sc("greenTitle")), scEl("p", sc("greenText")));
    const ul = scEl("ul");
    const tips = items.map(s => (lang === "en" ? s.tipEn : s.tipHi)).filter(Boolean).concat(sc("generalTips"));
    tips.forEach(x => ul.append(scEl("li", x)));
    box.append(ul, scEl("p", sc("greenWatch"), "quiz-meta"));
  }
  if (r === "amber") {
    box.append(scEl("h2", sc("amberTitle")), scEl("p", sc("amberText")));
    const row = scEl("div", "", "call-row");
    const book = scEl("button", sc("book"), "call-btn amber-btn"); book.type = "button";
    book.onclick = () => {
      scState.booked = true;
      const req = { when: new Date().toISOString(), symptoms: [...scState.picked] };
      user.appointments = (user.appointments || []).concat(req);
      if (typeof saveUser === "function") saveUser();
      renderSymptoms();
    };
    row.append(book);
    if (DOCTOR_PHONE) row.append(scCall(sc("callDoctor") + (user.doctorName ? " (" + user.doctorName + ")" : ""), DOCTOR_PHONE, "ghost"));
    box.append(row);
    if (scState.booked) box.append(scEl("p", "✓ " + sc("booked"), "booked-note"));
    box.append(scEl("p", sc("meanwhile"), "quiz-meta"));
  }
  if (r === "red") {
    box.append(scEl("h2", sc("redTitle")), scEl("p", sc("redText")));
    const row = scEl("div", "", "call-row");
    row.append(scCall("🚑 " + sc("amb") + " (" + CONTACTS.ambulance + ")", CONTACTS.ambulance, "red-btn"),
               scCall("🩺 " + sc("asha"), CONTACTS.asha, "red-btn"),
               scCall("💚 " + sc("mama"), CONTACTS.mamamove, "red-btn"));
    box.append(row);
    if (scState.picked.has("selfharm")) {
      box.append(scEl("p", sc("mind"), "quiz-meta"), scCall("📞 " + sc("helpline") + " (" + CONTACTS.mentalHealth + ")", CONTACTS.mentalHealth, "red-btn"));
    }
  }
  const sel = scEl("p", sc("picked") + ": " + items.map(s => s[lang].split(": ")[0]).join(", "), "quiz-meta");
  const again = scEl("button", sc("reset"), "ghost-button"); again.type = "button";
  again.onclick = () => { scState.picked.clear(); scState.result = null; renderSymptoms(); };
  box.append(sel, again);
  return box;
}

/* Open the checker from the dashboard quick card */
document.querySelectorAll("[data-view-open]").forEach(b =>
  b.addEventListener("click", () => { scState.result = null; showView(b.dataset.viewOpen); renderSymptoms(); }));