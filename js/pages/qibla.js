import { S } from '../store.js';
import { t, n } from '../i18n.js';
import { qibla } from '../prayer.js';
import { star } from '../art.js';
import { esc, $, bar } from '../dom.js';
import { app, cityName } from '../ui.js';
import { onLeave } from '../page.js';

export function qiblaView() {
  const q = qibla(S);
  app.className = '';
  app.innerHTML = `${bar(t('qibla'), esc(cityName()), '#prayer')}<main class="center"><div class="dial" id="dial"><svg viewBox="0 0 300 300" role="img" aria-label="${t('qibla')} ${Math.round(q)}°">${star(150, 150, 146, 'var(--calm)')}<circle cx="150" cy="150" r="104" fill="var(--card)"/>${[...Array(24)].map((_, i) => `<path d="M150 52v${i % 6 ? 7 : 13}" stroke="var(--gold-line)" stroke-width="2.500" transform="rotate(${i * 15} 150 150)"/>`).join('')}<text x="150" y="86" text-anchor="middle" fill="var(--muted)" font-size="17">${t('north')}</text><g transform="rotate(${q} 150 150)"><path d="M150 150V84" stroke="var(--primary)" stroke-width="6" stroke-linecap="round"/><path d="M132 34l18-9 18 9v26l-18 9-18-9z" fill="#17201F" stroke="var(--muted)"/><path d="M132 41l18 8 18-8v5l-18 8-18-8z" fill="#C9A85C"/></g><circle cx="150" cy="150" r="9" fill="var(--primary)"/></svg></div><p class="deg">${n(Math.round(q))}°</p><p class="muted">${t('qiblaDeg')}</p><button class="cta" id="cmp">${t('qiblaOn')}</button><p class="hint" id="qm" role="status">${S.city === 'makkah' ? t('qiblaMakkah') : ''}</p></main>`;
  $('#cmp').onclick = async () => {
    const m = $('#qm'),
      no = () => {
        m.textContent = t('qiblaNo');
      };
    try {
      if (
        window.DeviceOrientationEvent?.requestPermission &&
        (await DeviceOrientationEvent.requestPermission()) !== 'granted'
      )
        return no();
    } catch {
      return no();
    }
    let seen = false,
      was = false;
    const ev = 'ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation';
    const f = e => {
      const top = e.webkitCompassHeading ?? (e.absolute && e.alpha != null ? 360 - e.alpha : null),
        // The sensor speaks of the top of the phone; a phone held sideways shows the page turned.
        h = top == null ? null : top + (screen.orientation?.angle ?? window.orientation ?? 0);
      if (h == null || !$('#dial')) return;
      seen = true;
      $('#dial').style.transform = `rotate(${-h}deg)`;
      const d = Math.abs(((((q - h + 540) % 360) + 360) % 360) - 180),
        ok = d < 5;
      if (ok && !was) navigator.vibrate?.(40);
      was = ok;
      m.textContent = ok ? t('qiblaYes') : '';
    };
    addEventListener(ev, f);
    onLeave(() => removeEventListener(ev, f));
    $('#cmp').disabled = true;
    setTimeout(() => {
      if (seen || !m.isConnected) return;
      no();
      $('#cmp').disabled = false;
    }, 1500);
  };
}
