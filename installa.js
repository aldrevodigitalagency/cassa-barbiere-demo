// Pulsante "Installa app" per telefono, tablet e computer. Non compare se l'app è già aperta dall'icona.
(() => {
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) return;
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const android = /Android/.test(ua);
  const inApp = /FBAN|FBAV|Instagram|WhatsApp|Line\/|; wv\)/.test(ua);
  let ask = null;

  const steps = () => {
    if (ios) return (inApp ? ['Apri questo link in <b>Safari</b>.'] : ['Se non sei in Safari, apri questo link in <b>Safari</b>.'])
      .concat('Tocca <b>Condividi</b> (il quadrato con la freccia in su; può essere nel menu <b>⋯</b>).', 'Scegli <b>Aggiungi alla schermata Home</b>, poi <b>Aggiungi</b>.');
    if (android) return [(inApp ? 'Apri' : 'Se non sei in Chrome, apri') + ' questo link in <b>Chrome</b>.', 'Tocca il menu <b>⋮</b> in alto a destra.', 'Scegli <b>Installa app</b> o <b>Aggiungi a schermata Home</b>.'];
    return ['Per averla su telefono o tablet, apri questo stesso link da quel dispositivo.', 'Su questo computer: in <b>Chrome</b> o <b>Edge</b> usa l\'icona di installazione nella barra dell\'indirizzo.'];
  };

  const css = document.createElement('style');
  css.textContent = `
#installa{position:fixed;z-index:50;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));max-width:440px;margin:auto;padding:16px;border-radius:14px;background:#fff;color:#14292c;border:1px solid #c79a4b;box-shadow:0 10px 36px rgba(0,0,0,.35);font:400 16px/1.45 'Hanken Grotesk',system-ui,sans-serif}
#installa[hidden],#installa ol[hidden]{display:none}
#installa strong{display:block;font-size:18px}
#installa ol{margin:12px 0 0;padding-left:22px}
#installa li{margin:6px 0}
#installa .r{display:flex;gap:10px;margin-top:14px}
#installa button{flex:1;min-height:48px;border-radius:10px;border:1px solid #b9c4c5;background:#fff;color:#14292c;font:600 16px/1.2 inherit;font-family:inherit;cursor:pointer}
#installa .go{background:#0b5a60;border-color:#0b5a60;color:#fff}`;
  document.head.append(css);

  const box = document.createElement('section');
  box.id = 'installa';
  box.setAttribute('aria-label', 'Installa app');
  box.innerHTML = '<strong>Installa Cassa barbiere</strong>Aggiungi l\'icona e aprila come un\'app.<ol hidden></ol><div class="r"><button class="no" type="button">Non ora</button><button class="go" type="button">Installa app</button></div>';
  const list = box.querySelector('ol'), go = box.querySelector('.go');
  const show = () => { list.innerHTML = steps().map(s => `<li>${s}</li>`).join(''); list.hidden = false; go.hidden = true; go.style.display = 'none'; box.querySelector('.no').textContent = 'Ho capito'; };
  box.querySelector('.no').onclick = () => { box.hidden = true; };
  go.onclick = async () => {
    if (!ask) return show();
    const e = ask; ask = null;
    try { await e.prompt(); if ((await e.userChoice).outcome === 'accepted') box.hidden = true; } catch { show(); }
  };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; });
  addEventListener('appinstalled', () => { box.hidden = true; });
  document.body.append(box);
})();
