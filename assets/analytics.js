/* Portfolio analytics: Statcounter loads only after explicit opt-in. */
(() => {
  'use strict';
  if (document.getElementById('portfolio-analytics')) return;
  const key = 'portfolio-analytics-consent-v1';
  const lifetime = 180 * 24 * 60 * 60 * 1000;
  let choice = null;
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null');
    if (saved && ['allow', 'deny'].includes(saved.choice) &&
        Number.isFinite(saved.time) && Date.now() - saved.time < lifetime &&
        Date.now() >= saved.time) choice = saved.choice;
  } catch (_) {}
  let loaded = false;
  function start() {
    if (loaded || choice !== 'allow') return;
    loaded = true;
    window.sc_project = 13374689;
    window.sc_invisible = 1;
    window.sc_security = 'dc598b12';
    const tracker = document.createElement('script');
    tracker.src = 'https://www.statcounter.com/counter/counter.js';
    tracker.async = true;
    document.head.appendChild(tracker);
  }
  function clearVisitorCookie() {
    // Third-party cookies cannot be removed by this origin.
    document.cookie = 'sc_is_visitor_unique=; Max-Age=0; path=/; SameSite=Lax; Secure';
  }
  function remember(value) {
    choice = value;
    try { localStorage.setItem(key, JSON.stringify({choice: value, time: Date.now()})); } catch (_) {}
    if (value === 'deny') clearVisitorCookie();
  }
  const host = document.createElement('div');
  host.id = 'portfolio-analytics';
  document.body.appendChild(host);
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = `<style>
    :host{position:fixed;bottom:16px;right:16px;z-index:2147483000;font:13px/1.5 system-ui,sans-serif;color:#e5eaf0}
    *{box-sizing:border-box}
    [hidden]{display:none!important}
    .panel{width:min(390px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;background:#151d29;border:1px solid #536175;border-radius:12px;padding:16px;box-shadow:0 8px 30px #0005}
    h2{font:600 15px/1.3 system-ui,sans-serif;margin:0 0 8px;color:#fff}
    p{margin:0 0 12px}
    a{color:#b9d9ff;text-decoration:underline}
    .actions{display:flex;gap:8px;margin-top:12px}
    button{font:inherit;color:#e5eaf0;background:#263244;border:1px solid #708198;border-radius:7px;padding:8px 12px;cursor:pointer}
    .actions button{flex:1}
    button:hover{background:#34445b}
    button:focus-visible,a:focus-visible,summary:focus-visible{outline:2px solid #9ac7ff;outline-offset:3px}
    .toggle{float:right;font-size:11px;padding:5px 9px;background:#151d29}
    summary{cursor:pointer;color:#b9d9ff}
    details p{margin:8px 0}
    @media print{:host{display:none!important}}
  </style>
  <button class="toggle" type="button" aria-expanded="false" aria-controls="analytics-panel">Analytics settings</button>
  <section id="analytics-panel" class="panel" aria-label="Optional website analytics" hidden>
    <h2>Optional website analytics</h2>
    <p>With your permission, Statcounter measures visits, pages viewed, referral sources, approximate location and device information using IP addresses and analytics cookies. Declining does not affect access to this site.</p>
    <details><summary>Privacy information</summary>
      <p>Hugo Wei uses these statistics to understand and improve this research portfolio. The legal basis for optional analytics is your consent. Statcounter receives visit data, including your IP address, browser, device, referrer and activity. Its cookies may distinguish new and returning visits.</p>
      <p>Your choice is stored locally for 180 days. You may change or withdraw it at any time using Analytics settings. Withdrawal stops future analytics on this site; it does not undo earlier processing. You can also manage Statcounter cookies through its <a href="https://statcounter.com/about/set-refusal-cookie/" target="_blank" rel="noopener noreferrer">cookie controls</a>.</p>
      <p>For provider information, retention and privacy practices, see <a href="https://statcounter.com/about/legal/#privacy" target="_blank" rel="noopener noreferrer">Statcounter's privacy policy</a>. For data rights (including access, correction, deletion or restriction), contact the site owner through <a href="https://www.linkedin.com/in/hugowei/" target="_blank" rel="noopener noreferrer">the public contact profile</a>. You may also complain to the <a href="https://www.cnil.fr/" target="_blank" rel="noopener noreferrer">CNIL</a>.</p>
    </details>
    <div class="actions"><button type="button" data-choice="deny">Decline</button><button type="button" data-choice="allow">Allow analytics</button></div>
  </section>`;
  const toggle = root.querySelector('.toggle');
  const panel = root.querySelector('.panel');
  function show(open) {
    panel.hidden = !open;
    toggle.hidden = open;
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.addEventListener('click', () => show(true));
  root.querySelectorAll('[data-choice]').forEach(button => {
    button.addEventListener('click', () => {
      const value = button.dataset.choice;
      remember(value);
      if (value === 'deny' && loaded) { location.reload(); return; }
      show(false);
      if (value === 'allow') start();
      toggle.focus();
    });
  });
  window.addEventListener('storage', event => {
    if (event.key === key && loaded) {
      try {
        const saved = JSON.parse(event.newValue || 'null');
        if (!saved || saved.choice !== 'allow') location.reload();
      } catch (_) { location.reload(); }
    }
  });
  show(choice === null);
  if (choice === 'allow') start();
  else if (choice === 'deny') clearVisitorCookie();
})();
