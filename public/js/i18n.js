// WORLD SPORTS - languages. Texts are in lang/*.json. English is the fallback for anything missing.
(function () {
  const LANGS = { en: "English", hi: "हिन्दी", bn: "বাংলা", mr: "मराठी", te: "తెలుగు", ta: "தமிழ்", gu: "ગુજરાતી", ur: "اردو", kn: "ಕನ್ನಡ", ml: "മലയാളം", pa: "ਪੰਜਾਬੀ", or: "ଓଡ଼ିଆ", as: "অসমীয়া", es: "Español", pt: "Português", fr: "Français", de: "Deutsch", it: "Italiano", ar: "العربية", ru: "Русский", tr: "Türkçe", ja: "日本語", ko: "한국어", id: "Bahasa Indonesia" };
  const RTL = ["ur", "ar"], INDIA = ["hi", "bn", "mr", "te", "ta", "gu", "ur", "kn", "ml", "pa", "or", "as"];
  let en = {}, now = {};
  const load = async l => { const r = await fetch(`/lang/${l}.json`); if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); };
  const store = { get() { try { return localStorage.getItem("ws-lang"); } catch (e) { return null; } }, set(v) { try { localStorage.setItem("ws-lang", v); } catch (e) { /* storage is off */ } } };
  window.I18n = {
    LANGS, lang: "en",
    t: k => now[k] || en[k] || k,
    // Latin digits in every language, so scores and dates read the same everywhere.
    locale() { return this.lang === "en" ? undefined : `${this.lang}-u-nu-latn`; },
    async use(l) {
      if (!LANGS[l]) l = "en";
      if (!Object.keys(en).length) en = await load("en");
      try { now = l === "en" ? en : await load(l); } catch (e) { l = "en"; now = en; }
      this.lang = l; store.set(l);
      const h = document.documentElement; h.lang = l; h.dir = RTL.includes(l) ? "rtl" : "ltr"; h.classList.toggle("latin", ["en", "es", "pt", "fr", "de", "it", "tr", "id"].includes(l));
      document.querySelectorAll("[data-t]").forEach(e => { e.textContent = this.t(e.dataset.t); });
      document.querySelectorAll("[data-ph]").forEach(e => { e.placeholder = this.t(e.dataset.ph); e.setAttribute("aria-label", this.t(e.dataset.ph)); });
    },
    async init() {
      const sel = document.getElementById("lang"), opt = l => `<option value="${l}" lang="${l}">${LANGS[l]}</option>`;
      sel.innerHTML = opt("en") + `<optgroup label="India">${INDIA.map(opt).join("")}</optgroup><optgroup label="World">${Object.keys(LANGS).filter(l => l !== "en" && !INDIA.includes(l)).map(opt).join("")}</optgroup>`;
      const auto = (navigator.languages || []).map(x => x.slice(0, 2)).find(x => LANGS[x]);
      await this.use(store.get() || auto || "en"); sel.value = this.lang;
      sel.addEventListener("change", async () => { await this.use(sel.value); sel.value = this.lang; Main.setLanguage(); App.route(); });
    }
  };
})();
