(() => {
  const cfg = window.IC_CONFIG;
  const dict = window.IC_I18N;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const storage = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* private mode */ } },
  };

  // ---- Language (ES in the HTML, EN from the dictionary) ----
  const original = new Map();
  $$('[data-i18n]').forEach((el) => original.set(el, el.innerHTML));
  $$('[data-i18n-ph]').forEach((el) => original.set(el, el.placeholder));
  $$('[data-i18n-alt]').forEach((el) => original.set(el, el.alt));
  let lang = 'es';

  const t = (key) => (dict[lang] && dict[lang][key]) || dict.es[key] || key;

  function setLang(next) {
    lang = next === 'en' ? 'en' : 'es';
    document.documentElement.lang = lang;
    const pick = (el, key) => (lang === 'en' && dict.en[key]) || original.get(el);
    $$('[data-i18n]').forEach((el) => { el.innerHTML = pick(el, el.dataset.i18n); });
    $$('[data-i18n-ph]').forEach((el) => { el.placeholder = pick(el, el.dataset.i18nPh); });
    $$('[data-i18n-alt]').forEach((el) => { el.alt = pick(el, el.dataset.i18nAlt); });
    $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    storage.set('ic-lang', lang);
  }
  $$('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  const saved = storage.get('ic-lang');
  if (saved === 'en') setLang('en');

  // ---- Links to the Web App and to the test build of the mobile app ----
  $$('[data-webapp-link]').forEach((a) => { a.href = cfg.webAppUrl; });
  const setAppLinks = (url, download) => $$('[data-app-link]').forEach((a) => {
    a.href = url;
    if (download) a.setAttribute('download', '');
  });
  if (cfg.appDownloadUrl) setAppLinks(cfg.appDownloadUrl, false);
  // Point the buttons straight at the .apk of the latest release, so a click starts the download.
  if (cfg.appRepo) {
    fetch(`https://api.github.com/repos/${cfg.appRepo}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((release) => {
        const apk = (release.assets || []).find((asset) => /\.apk$/i.test(asset.name));
        if (apk) setAppLinks(apk.browser_download_url, true);
      })
      .catch(() => { /* keep the releases page as fallback */ });
  }

  // ---- Contact mailbox and social networks ----
  $$('[data-contact-mail]').forEach((a) => {
    a.href = `mailto:${cfg.contactEmail}`;
    const label = $('span:last-child', a);
    if (label) label.textContent = cfg.contactEmail;
  });
  const social = $('.footer__social');
  const networks = Object.entries(cfg.socialLinks || {}).filter(([, url]) => url);
  if (social && networks.length) {
    networks.forEach(([name, url]) => {
      const a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = name;
      social.append(a);
    });
    social.hidden = false;
  }

  // ---- Toast ----
  const toastEl = $('.toast');
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 3500);
  }

  // ---- Mobile menu ----
  const nav = $('#nav');
  const toggle = $('.menu-toggle');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    $('.ms', toggle).textContent = open ? 'close' : 'menu';
  });
  $$('a', nav).forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    $('.ms', toggle).textContent = 'menu';
  }));

  // ---- Highlight the section in view ----
  const links = new Map($$('a', nav).map((a) => [a.getAttribute('href').slice(1), a]));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.remove('active'));
      const a = links.get(e.target.id);
      if (a) a.classList.add('active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s));

  // ---- Benefits tabs (mobile only; desktop shows both cards) ----
  const tabs = $$('.segmented [role=\"tab\"]');
  const mobile = window.matchMedia('(max-width: 760px)');
  function showPanel(id) {
    tabs.forEach((tab) => {
      const on = tab.getAttribute('aria-controls') === id;
      tab.setAttribute('aria-selected', String(on));
      document.getElementById(tab.getAttribute('aria-controls')).hidden = mobile.matches && !on;
    });
  }
  tabs.forEach((tab) => tab.addEventListener('click', () => showPanel(tab.getAttribute('aria-controls'))));
  mobile.addEventListener('change', () => showPanel($('.segmented [aria-selected=\"true\"]').getAttribute('aria-controls')));
  showPanel('seg-shoppers');

  // ---- Product video ----
  const videoBtn = $('[data-video]');
  if (videoBtn) {
    videoBtn.addEventListener('click', (e) => {
      if (!cfg.productVideoUrl) { toast(t('toast.video')); return; }
      const frame = document.createElement('iframe');
      frame.src = cfg.productVideoUrl + (cfg.productVideoUrl.includes('?') ? '&' : '?') + 'autoplay=1';
      frame.title = 'Innova Carty';
      frame.allow = 'autoplay; encrypted-media; picture-in-picture';
      frame.allowFullscreen = true;
      e.currentTarget.closest('.video').append(frame);
    });
  }

  // ---- Store badges (the app is not in the stores yet) ----
  $$('.store--soon').forEach((badge) => badge.addEventListener('click', () => toast(t('toast.store'))));

  // ---- Demo requests: sent in the background, kept in the browser and retried on the next visit if the send fails ----
  const PENDING = 'ic-pending-demo';
  const pending = () => { try { return JSON.parse(storage.get(PENDING) || '[]'); } catch { return []; } };
  const sendLead = (lead) => fetch(cfg.demoFormEndpoint, {
    method: 'POST',
    keepalive: true,
    headers: { Accept: 'application/json' },
    body: new URLSearchParams(lead),
  })
    .then((res) => res.json().catch(() => ({})).then((data) => {
      if (!res.ok || data.success === false || data.success === 'false') throw new Error(data.message || `HTTP ${res.status}`);
    }))
    .catch(() => storage.set(PENDING, JSON.stringify([...pending(), lead])));
  if (cfg.demoFormEndpoint) {
    const queued = pending();
    storage.set(PENDING, '[]');
    queued.forEach(sendLead);
  }

  // ---- Request-a-demo form ----
  const form = $('#demo-form');
  const rules = {
    company: (v) => v.trim().length > 0,
    ruc: (v) => /^\d{11}$/.test(v.trim()),
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    carts: (v) => Number(v) > 0,
  };
  function validate(input) {
    const ok = rules[input.name] ? rules[input.name](input.value) : true;
    input.closest('.field').classList.toggle('invalid', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    return ok;
  }
  Object.keys(rules).forEach((name) => form.elements[name].addEventListener('blur', (e) => validate(e.target)));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fieldsOk = Object.keys(rules).map((name) => validate(form.elements[name])).every(Boolean);
    const privacyOk = form.elements.privacy.checked;
    $('#privacy-err').classList.toggle('show', !privacyOk);
    if (!fieldsOk || !privacyOk) {
      const first = $('.invalid input', form) || form.elements.privacy;
      first.focus();
      return;
    }
    const { privacy, ...lead } = Object.fromEntries(new FormData(form));
    const ok = $('.form__ok', form);
    ok.hidden = true;

    // Without an endpoint, the request goes out through the visitor's email app (nothing is lost silently).
    if (!cfg.demoFormEndpoint) {
      const body = Object.entries(lead).map(([key, value]) => `${key}: ${value}`).join('\n');
      window.location.href = `mailto:${cfg.contactEmail}?subject=${encodeURIComponent(`Solicitud de demo - ${lead.company}`)}&body=${encodeURIComponent(body)}`;
      toast(t('f.mail'));
      return;
    }

    // The form service can take a while to answer, so the visitor gets the confirmation right away.
    sendLead({ ...lead, _subject: `Solicitud de demo - ${lead.company}`, sentAt: new Date().toISOString() });
    form.reset();
    ok.hidden = false;
    toast(ok.textContent);
  });
})();
