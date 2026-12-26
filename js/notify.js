// Prayer reminders. They exist only in the installed app; in a browser this does nothing.
import { S } from './store.js';
import { t, n, locale } from './i18n.js';
import { PRAYERS, place, dayIn, timesOn } from './prayer.js';
const plug = () => (window.Capacitor?.isNativePlatform?.() ? window.Capacitor.Plugins.LocalNotifications : null);
export const available = () => !!plug();
export async function reschedule(ask = false) {
  const L = plug();
  if (!L) return;
  try {
    let p = await L.checkPermissions();
    if (p.display !== 'granted' && ask) p = await L.requestPermissions();
    if (p.display !== 'granted') return;
    const old = (await L.getPending()).notifications;
    if (old.length) await L.cancel({ notifications: old.map(({ id }) => ({ id })) });
    if (S.pause) return;
    await L.createChannel?.({ id: 'prayer', name: t('reminders'), importance: 4 }).catch(() => {});
    await L.createChannel?.({ id: 'prayer-silent', name: t('reminders') + ' · ' + t('a_silent'), importance: 2 }).catch(
      () => {},
    );
    // iOS keeps at most 64 pending notifications: six days of five prayers, each with an optional early reminder, is 60.
    const now = Date.now(),
      tz = place(S).tz,
      out = [];
    for (let d = 0; d < 6; d++) {
      const x = timesOn(S, dayIn(tz, new Date(), d));
      PRAYERS.forEach((k, i) => {
        const a = S.alerts[k];
        if (a === 'off') return;
        const put = (id, at, title) =>
          at > now &&
          out.push({
            id,
            title: S.neutral ? t('neutralText') : title,
            body: S.neutral ? '' : t('app'),
            schedule: { at: new Date(at), allowWhileIdle: true },
            channelId: a === 'sound' ? 'prayer' : 'prayer-silent',
            silent: a !== 'sound',
          });
        put(d * 10 + i + 1, +x[k], `${t('timeFor')} ${t(k)}`);
        if (S.pre) put(100 + d * 10 + i + 1, +x[k] - S.pre * 6e4, `${t('soonP')} ${t(k)}`);
      });
    }
    if (out.length) await L.schedule({ notifications: out });
  } catch (e) {
    console.error('reminders were not scheduled', e);
  }
}
