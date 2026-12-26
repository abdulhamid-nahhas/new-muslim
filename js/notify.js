// Prayer reminders. They exist only in the installed app; in a browser this does nothing.
import { S } from './store.js';
import { t } from './i18n.js';
import { PRAYERS, place, dayIn, timesOn } from './prayer.js';
const plug = () => (window.Capacitor?.isNativePlatform?.() ? window.Capacitor.Plugins.LocalNotifications : null);
export const available = () => !!plug();
// One at a time, so that two quick changes cannot both cancel and both schedule.
let last = Promise.resolve();
export const reschedule = (ask = false) => (last = last.then(() => schedule(ask)));
async function schedule(ask) {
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
    // iOS keeps at most 64 pending notifications: six days of five prayers, each with
    // an optional early reminder, is 60. Yesterday may add its Isha, when that is after midnight, and one more asks to open the app.
    const now = Date.now(),
      tz = place(S).tz,
      out = [];
    for (let d = -1; d < 6; d++) {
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
        put((d + 1) * 10 + i + 1, +x[k], `${t('timeFor')} ${t(k)}`);
        if (S.pre) put(100 + (d + 1) * 10 + i + 1, +x[k] - S.pre * 6e4, `${t('soonP')} ${t(k)}`);
      });
    }
    // The phone cannot plan further ahead, so the person is told before the reminders end.
    if (out.length) {
      const end = Math.max(...out.map(x => +x.schedule.at));
      out.push({
        id: 999,
        title: t('app'),
        body: S.neutral ? '' : t('alertsEnd'),
        schedule: { at: new Date(end + 6e4), allowWhileIdle: true },
        channelId: 'prayer-silent',
        silent: true,
      });
    }
    if (out.length) await L.schedule({ notifications: out });
  } catch (e) {
    console.error('reminders were not scheduled', e);
  }
}
