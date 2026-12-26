# المسلم الجديد · New Muslim

دليل مبسط للمسلم الجديد: الأركان، الطهارة، الصلاة، السور القصيرة، الأذكار، الحروف العربية ومواقيت الصلاة، بالمراجع.

A simple guide to the basics of Islam for new Muslims. Trial version: the content has not yet been reviewed by a scholar.

The site is plain HTML, CSS and JavaScript with no build step. To run it locally: `python3 -m http.server 8123`.

## Sources and licences

- Quran text and translations: [QuranEnc.com](https://quranenc.com). Hadith translations: [HadeethEnc.com](https://hadeethenc.com). Version numbers are listed on the site under Settings, and the texts must not be altered.
- Recordings: Wikimedia Commons, under CC0, CC BY or CC BY-SA. Names and licences are listed on the site under Settings.
- Font: Amiri Quran, SIL Open Font License (`fonts/amiri-quran-OFL.txt`), for verses only. Interface text uses the device font on Apple devices, and Vazirmatn, Roboto and Noto Sans Bengali elsewhere (SIL Open Font License, texts in `fonts/`).
- Prayer times: [adhan-js](https://github.com/batoulapps/adhan-js), MIT.

Languages: Arabic, English, Urdu and Bengali. Verses and most hadiths use the translations published by QuranEnc.com and HadeethEnc.com. The Urdu and Bengali lesson explanations, adhkar and some hadiths are this site's own translation and have not been reviewed yet.

`data/content.json` is generated; do not edit it by hand.

Letter sounds: made with elevenlabs.io (free plan), for non-commercial use only.
