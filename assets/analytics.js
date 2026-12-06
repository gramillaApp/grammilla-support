// Grammilla — Google Analytics 4 with consent banner.
// GA loads only after the visitor clicks "Accept" (GDPR / ePrivacy).
(function () {
  var GA_ID = "G-JYJPPW6HRX";
  var KEY = "grammilla-analytics-consent";
  var lang = (document.documentElement.lang || "en").slice(0, 2);
  var T = {
    en: ["We use Google Analytics to count visits and improve this site. Allow analytics cookies?", "Accept", "Decline"],
    it: ["Usiamo Google Analytics per contare le visite e migliorare il sito. Accetti i cookie analitici?", "Accetto", "Rifiuto"],
    ru: ["Мы используем Google Analytics, чтобы считать посещения и улучшать сайт. Разрешить аналитические cookie?", "Разрешить", "Отклонить"],
    de: ["Wir nutzen Google Analytics, um Besuche zu zählen und die Seite zu verbessern. Analyse-Cookies erlauben?", "Akzeptieren", "Ablehnen"],
    es: ["Usamos Google Analytics para contar visitas y mejorar el sitio. ¿Permites las cookies analíticas?", "Aceptar", "Rechazar"],
    fr: ["Nous utilisons Google Analytics pour compter les visites et améliorer le site. Autoriser les cookies d’analyse ?", "Accepter", "Refuser"],
    pt: ["Usamos o Google Analytics para contar as visitas e melhorar o site. Você permite os cookies de análise?", "Aceitar", "Recusar"]
  };
  var t = T[lang] || T.en;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadGA() {
    if (window.__grammillaGA) return;
    window.__grammillaGA = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
  }

  function banner() {
    var box = document.createElement("div");
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-live", "polite");
    // Compact strip in the site's night/gold colours. On phones it sits at the top, so the store buttons stay visible.
    var narrow = window.matchMedia && window.matchMedia("(max-width: 600px)").matches;
    box.style.cssText = "position:fixed;z-index:9999;box-sizing:border-box;" +
      (narrow ? "left:0;right:0;top:0;border-radius:0 0 12px 12px;padding:8px 12px 10px;font:12.5px/1.3 "
              : "left:16px;bottom:16px;max-width:520px;border-radius:12px;padding:10px 14px;font:13.5px/1.35 ") +
      "Nunito,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;" +
      "background:#10231d;color:#f2e7c9;border:1px solid #e3ae4a66;box-shadow:0 4px 18px rgba(0,0,0,.3);" +
      "display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;justify-content:flex-end";
    var p = document.createElement("span");
    p.textContent = t[0];
    p.style.cssText = narrow ? "flex:1 1 100%" : "flex:1 1 240px";
    var yes = document.createElement("button");
    var no = document.createElement("button");
    yes.textContent = t[1];
    no.textContent = t[2];
    var btn = "border-radius:8px;padding:" + (narrow ? "6px 14px" : "7px 14px") + ";font:inherit;font-weight:700;cursor:pointer;min-height:32px;";
    yes.style.cssText = btn + "background:#e3ae4a;color:#241800;border:1px solid #e3ae4a";
    no.style.cssText = btn + "background:transparent;color:#f2e7c9;border:1px solid #f2e7c980";
    yes.onclick = function () { set("granted"); box.remove(); loadGA(); };
    no.onclick = function () { set("denied"); box.remove(); };
    box.appendChild(p); box.appendChild(yes); box.appendChild(no);
    document.body.appendChild(box);
  }

  var c = get();
  if (c === "granted") loadGA();
  else if (c !== "denied") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", banner);
    else banner();
  }
})();
