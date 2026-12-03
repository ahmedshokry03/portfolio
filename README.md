# Ahmed Shokry portfolio (static site)

Plain HTML, CSS and one JavaScript file. No build step, no accounts, no libraries.
English and Arabic (button top right). Two pages: `index.html` (work) and `services.html` (freelance).

## Add a new piece (no code)
1. Put the video in `media/video/` (MP4, H.264, under 25 MB if you upload through a web page).
2. Put a poster image (JPG) in `media/poster/`. One frame from the video is fine.
3. Open `content.json`, copy one block inside `"items"`, change `id`, `category`, `video`, `poster`, `aspect` ("16/9" or "9/16"), `title`, `desc`, `tags`.
   Categories: `3d`, `explainer`, `reels`, `subtitles`. A piece can be in several.
4. Save. The page picks it up on the next load.

## Change text, email or price
All in `content.json`. `site` = name, email, honesty line. `services` = service cards and the price.
To hide the price: set `"show": false` under `services.pricing`.
Every text has `en` and `ar` versions.

## Rules the site follows
- Only his own projects, AI-assisted production. Never label anything as client work.
- Add a "SPEC SAMPLE" watermark to any preview you send to a prospect.

## Preview on a computer
Run `python3 -m http.server` in this folder and open http://localhost:8000
(opening the file directly will not load `content.json`).
