# المسلم الجديد · New Muslim

دليل مبسط للمسلم الجديد: الأركان، الطهارة، الصلاة، السور القصيرة، الأذكار، الحروف العربية ومواقيت الصلاة، بالمراجع.

A simple guide to the basics of Islam for new Muslims. Trial version: the content has not yet been reviewed by a scholar.

The site is plain HTML, CSS and JavaScript. Nothing has to be built to run it; only a change of the lessons needs one command (see Content). To run it locally: `python3 -m http.server 8123`.

## Sources and licences

- Quran text and translations: [QuranEnc.com](https://quranenc.com). Hadith translations: [HadeethEnc.com](https://hadeethenc.com). Version numbers are listed on the site under Settings, and the texts must not be altered.
- Recordings: Wikimedia Commons, under CC0, CC BY or CC BY-SA. Names and licences are listed on the site under Settings.
- Font: Amiri Quran, SIL Open Font License (`fonts/amiri-quran-OFL.txt`), for verses only. Interface text uses the device font on Apple devices, and Vazirmatn, Roboto and Noto Sans Bengali elsewhere (SIL Open Font License, texts in `fonts/`).
- Prayer times: [adhan-js](https://github.com/batoulapps/adhan-js), MIT.

Languages: Arabic, English, Urdu and Bengali. Verses and most hadiths use the translations published by QuranEnc.com and HadeethEnc.com. The Urdu and Bengali lesson explanations, adhkar and some hadiths are this site's own translation and have not been reviewed yet.

## Content

- `data/content.json` holds all the lessons. It is generated outside this repository; do not edit it by hand.
- `tools/corrections.json` holds corrections to it, each with its reason and, for religious texts, its source.
- `tools/quran-en.json` holds the English meaning of every verse used, word for word (Rowwad, QuranEnc.com). `python3 tools/fetch_quran_en.py` fills it when a new verse is added.
- `python3 tools/build.py` applies these, checks that nothing is missing, and writes `data/ar.json`, `en.json`, `ur.json` and `bn.json`, which are what the site loads. Run it after every change of the files above, and commit the result.
- If a corrected text has changed in `content.json`, the build stops and names it, so that a correction is never lost silently.

## Code

- `js/app.js` starts the site and opens pages; each page is a file in `js/pages/`.
- `js/lesson.js` turns a lesson into pages, `js/activities.js` has the activities, `js/evidence.js` shows verses and hadiths.
- A new file in `js/` must be added to the lists in `sw.js` and `index.html`; `node tools/test.mjs` checks this, and the prayer times.

Letter sounds: made with elevenlabs.io (free plan), for non-commercial use only.
