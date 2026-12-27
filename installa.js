// Riquadro "Installa app": sotto la nota della demo in Cassa e sempre nelle Impostazioni.
// Non compare se l'app è già aperta dall'icona. "Non ora" lo toglie dalla Cassa anche alle aperture successive.
(() => {
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) return;
  const ua = navigator.userAgent, KEY = 'cassa-demo-installa';
  const kind = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'ios' : /Android/.test(ua) ? 'android' : 'pc';
  const X = {
    it: { title: 'Installa Cassa demo', text: 'Aggiungi l’icona e aprila come un’app.', no: 'Non ora', ok: 'Ho capito', go: 'Installa app',
      ios: ['Apri questo link in <b>Safari</b>, se non ci sei già.', 'Tocca <b>Condividi</b> (il quadrato con la freccia in su). Se non lo vedi, è nel menu <b>⋯</b>.', 'Scegli <b>Aggiungi alla schermata Home</b>, poi <b>Aggiungi</b>.'],
      android: ['Apri questo link in <b>Chrome</b>, se non ci sei già.', 'Tocca il menu <b>⋮</b> in alto a destra.', 'Scegli <b>Installa app</b> o <b>Aggiungi a schermata Home</b>.'],
      pc: ['Per averla su telefono o tablet, apri questo link da quel dispositivo.', 'Su questo computer, in <b>Chrome</b> o <b>Edge</b>, usa l’icona di installazione nella barra dell’indirizzo.'] },
    en: { title: 'Install Cassa demo', text: 'Add the icon and open it like an app.', no: 'Not now', ok: 'Got it', go: 'Install app',
      ios: ['Open this link in <b>Safari</b> if you are not there already.', 'Tap <b>Share</b> (the square with the up arrow). If you can’t see it, look in the <b>⋯</b> menu.', 'Choose <b>Add to Home Screen</b>, then <b>Add</b>.'],
      android: ['Open this link in <b>Chrome</b> if you are not there already.', 'Tap the <b>⋮</b> menu at the top right.', 'Choose <b>Install app</b> or <b>Add to Home screen</b>.'],
      pc: ['To get it on a phone or tablet, open this link on that device.', 'On this computer, in <b>Chrome</b> or <b>Edge</b>, use the install icon in the address bar.'] },
    hi: { title: 'Cassa demo इंस्टॉल करें', text: 'आइकन जोड़ें और ऐप की तरह खोलें।', no: 'अभी नहीं', ok: 'समझ गया', go: 'ऐप इंस्टॉल करें',
      ios: ['यह लिंक <b>Safari</b> में खोलें।', '<b>Share</b> बटन दबाएँ (ऊपर तीर वाला चौकोर)। न दिखे तो <b>⋯</b> मेनू में देखें।', '<b>Add to Home Screen</b> चुनें, फिर <b>Add</b>।'],
      android: ['यह लिंक <b>Chrome</b> में खोलें।', 'ऊपर दाईं ओर <b>⋮</b> मेनू दबाएँ।', '<b>Install app</b> या <b>Add to Home screen</b> चुनें।'],
      pc: ['फ़ोन या टैबलेट पर पाने के लिए यह लिंक उसी डिवाइस पर खोलें।', 'इस कंप्यूटर पर <b>Chrome</b> या <b>Edge</b> के पता बार में इंस्टॉल आइकन दबाएँ।'] },
    pa: { title: 'Cassa demo ਇੰਸਟਾਲ ਕਰੋ', text: 'ਆਈਕਨ ਜੋੜੋ ਅਤੇ ਐਪ ਵਾਂਗ ਖੋਲ੍ਹੋ।', no: 'ਹੁਣੇ ਨਹੀਂ', ok: 'ਸਮਝ ਗਿਆ', go: 'ਐਪ ਇੰਸਟਾਲ ਕਰੋ',
      ios: ['ਇਹ ਲਿੰਕ <b>Safari</b> ਵਿੱਚ ਖੋਲ੍ਹੋ।', '<b>Share</b> ਬਟਨ ਦਬਾਓ (ਉੱਪਰ ਤੀਰ ਵਾਲਾ ਚੌਰਸ)। ਨਾ ਦਿਸੇ ਤਾਂ <b>⋯</b> ਮੀਨੂ ਵਿੱਚ ਦੇਖੋ।', '<b>Add to Home Screen</b> ਚੁਣੋ, ਫਿਰ <b>Add</b>।'],
      android: ['ਇਹ ਲਿੰਕ <b>Chrome</b> ਵਿੱਚ ਖੋਲ੍ਹੋ।', 'ਉੱਪਰ ਸੱਜੇ ਪਾਸੇ <b>⋮</b> ਮੀਨੂ ਦਬਾਓ।', '<b>Install app</b> ਜਾਂ <b>Add to Home screen</b> ਚੁਣੋ।'],
      pc: ['ਫ਼ੋਨ ਜਾਂ ਟੈਬਲੇਟ ਲਈ ਇਹ ਲਿੰਕ ਉਸੇ ਡਿਵਾਈਸ ਤੇ ਖੋਲ੍ਹੋ।', 'ਇਸ ਕੰਪਿਊਟਰ ਤੇ <b>Chrome</b> ਜਾਂ <b>Edge</b> ਦੇ ਪਤਾ ਬਾਰ ਵਿੱਚ ਇੰਸਟਾਲ ਆਈਕਨ ਦਬਾਓ।'] },
  };
  let ask = null, view = '', steps = false, hidden = false, installed = false;
  try { hidden = localStorage.getItem(KEY) === 'no'; } catch { /* archivio non disponibile: vale solo per questa apertura */ }

  const box = document.createElement('section');
  box.id = 'installa';
  const draw = () => {
    const x = X[document.documentElement.lang] || X.it, till = view === 'till';
    if (installed || !(view === 'settings' || (till && !hidden))) return box.remove();
    box.setAttribute('aria-label', x.go);
    box.innerHTML = `<p><b>${x.title}</b><span>${x.text}</span></p>`
      + (steps ? `<ol>${x[kind].map(s => `<li>${s}</li>`).join('')}</ol>` : '')
      + `<div class="row">${till ? `<button type="button" data-i="no">${steps ? x.ok : x.no}</button>` : ''}${steps ? '' : `<button type="button" data-i="go" class="main">${x.go}</button>`}</div>`;
    const demo = document.querySelector('#demo');
    if (demo) demo.after(box); else document.querySelector('#main').prepend(box);
  };
  const close = () => { hidden = true; steps = false; try { localStorage.setItem(KEY, 'no'); } catch { /* come sopra */ } draw(); document.querySelector('#demo button')?.focus({ preventScroll: true }); };
  const showSteps = () => { steps = true; draw(); const l = box.querySelector('ol'); if (l) { l.tabIndex = -1; l.focus({ preventScroll: true }); } };
  box.addEventListener('click', async e => {
    const i = e.target.closest('[data-i]')?.dataset.i;
    if (i === 'no') close();
    if (i !== 'go') return;
    if (!ask) return showSteps();
    const p = ask; ask = null;
    try { await p.prompt(); if ((await p.userChoice).outcome === 'accepted') { installed = true; draw(); } } catch { showSteps(); }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && view === 'till' && box.isConnected && !document.querySelector('dialog[open]')) close(); });
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; });
  addEventListener('appinstalled', () => { installed = true; draw(); });
  document.addEventListener('schermata', e => { if (e.detail !== view) steps = false; view = e.detail; draw(); });
})();
