# MAT 231 Study Hub — Calculus II

<p align="center">
  <a href="https://n-herling-mk1.github.io/MAT_231_Calc_II/" target="_blank" rel="noopener">
    <img src="assets/img/site-preview.png" alt="MAT 231 Study Hub: top nav with Home button and search box, and columns of slide quizzes, slide decks, homework and review" width="100%">
  </a>
</p>

<p align="center">
  <a href="https://n-herling-mk1.github.io/MAT_231_Calc_II/" target="_blank" rel="noopener"><b>▶ Open the live site ↗</b></a>
  &nbsp;·&nbsp; https://n-herling-mk1.github.io/MAT_231_Calc_II/
</p>

Static study site for MAT 231 (Calculus II, Pima CC, Fall 2026). It is organized by chapter: the home page lists the chapters, and each chapter has its own hub with the lecture slides as handed out, a quiz built from every deck, problem sets with worked solutions, the WebAssign homework with **blind / answers / work** views, and a search page that finds problems, quiz questions and slide pages by keyword or tag. It is plain HTML, CSS and JavaScript with no build step, and it works opened straight from disk (`file://`) or served by GitHub Pages. The theme is TRON light: a white field, Orbitron and Share Tech Mono type, and cyan, violet, green and amber accents.

The course covers Stewart Chapters 6, 7, 8, 10 and 11; each has a button in the top bar. Chapter 11 (Sequences & Series) is loaded: 9 slide decks, 1 problem set, 2 handouts, 2 class quizzes, 9 homework sets (131 problems), and 12 quizzes (232 questions). Chapter 6 (Applications of Integration) has its homework: 5 sets, 6.1–6.5 (66 problems). Chapter 7 (Techniques of Integration) has its homework: 7 sets, 7.1–7.5, 7.7, 7.8 (126 problems; 7.6 was not assigned). Chapter 8 (Further Applications of Integration) has homework for 8.1 and 8.3 (20 problems). Chapter 10 (Parametric Equations & Polar Coordinates) has homework for 10.1–10.4 (41 problems). Every course chapter now has its homework; slides and quizzes beyond Ch. 11 fill in as they come.

Chapter numbers follow the course and WebAssign (Early Transcendentals): Ch. 6 is Applications of Integration. The outline was transcribed from the edition where that chapter is Ch. 5, so `chapters.js` maps it with `book: 5` and the hubs show its sections as 6.1–6.5. The **Outline** button opens the textbook's full chapter / section list (Stewart, *Calculus*, 9th ed.) with page numbers, the course chapters highlighted and linked.

## Layout

Two levels: the **course home** (`index.html`) shows one card per chapter, and each **chapter folder** (`ch11/`, later `ch7/`, …) holds that chapter's hub page, PDFs, homework and quizzes. The slide viewer, the search page and all assets are shared at the root.

```
index.html                  course home (dark theme, assets/css/home-dark.css): chapter tiles across the top with a sliding
                            highlighter (◀ ▶, ← → keys, or the select on narrow screens). Overview = course summary on the
                            left + chapter cards; a chapter = its textbook outline on the left + stats, progress and direct
                            links to every quiz, deck, homework set and review item. index.html#ch-11 opens a chapter
outline.html                Stewart table of contents (all chapters, page numbers); course chapters highlighted → hubs
                            outline.html?view=course shows only the course chapters, &extras=0 hides projects/reviews
search.html                 keyword + tag search over every chapter; filters for chapter, section and type
viewer.html                 viewer.html?d=11-8&v=ans#page=4 — PDF viewer for every chapter: deck picker grouped by
                            chapter, Blank/Answers toggle, Problems/Solutions toggle for problem sets, page deep links
ch6/                        Chapter 6 — Applications of Integration (homework so far)
  index.html                chapter hub (same page as ch11/index.html, data-ch differs)
  hw/hw-6-N/                6.1–6.5: index.html + data.js + notes.js + img/ (pN_.png = WebAssign screenshot,
                            pN_fig.png = clean figure: option graphs numbered 1–4, selections and feedback removed)
ch7/                        Chapter 7 — Techniques of Integration (homework so far)
  index.html                chapter hub
  hw/hw-7-N/                7.1–7.5, 7.7, 7.8: same layout as ch6 (pN_.png screenshot, pN_a/b/c.png for multi-shot problems,
                            pN_fig.png clean figure: option graphs badged 1–4 or labeled A–D, given figures cropped)
ch8/                        Chapter 8 — Further Applications of Integration (homework 8.1, 8.3 so far)
  hw/hw-8-N/                same layout as ch6 / ch7
review/final/               Final Exam Review: 32 problems with worked solutions on the homework engine (section tiles, Blind / Answers /
                            Work, notes), figures in fig/, printable MAT231_Final_Exam_Review_Solutions.pdf. Built by tools/final_review/.
ch10/                       Chapter 10 — Parametric Equations & Polar Coordinates (homework 10.1–10.4)
  hw/hw-10-N/               same layout as ch6 / ch7 (10.3 #1 has three figure rows: p1_fig_a/b/c.png)
ch11/                       Chapter 11 — Sequences & Series
  index.html                chapter hub: four columns (slide quizzes | slides | homework | review, problem sets & handouts)
  slides/                   the instructor's PDFs, as is (11.8 and 11.9 also have *_answers.pdf), plus problem sets
  slides/src/               LaTeX sources of the problem sets
  hw/hw-11-N/               index.html (same page for every set) + data.js + notes.js (empty until you add notes) + img/ (original WebAssign screenshots)
  quizzes/quiz-11-N/        one quiz per deck: index.html + data.js
  quizzes/quiz-tests-guide/ quiz from the "Which Convergence Test Should I Use?" handout
  quizzes/review-quiz-3-3/  practice version of class Quiz 3.3
  quizzes/review-quiz-3-4/  practice version of Review Quiz 3.4 (Exam 3 review)
assets/
  css/home-dark.css         course home only (dark and sleek)
  css/site.css              chapter hubs, outline, search and homework pages (TRON light)
  css/quiz.css              quiz pages and the viewer (D2L-style base from the CHEM 181 hub + TRON light override at the end)
  js/chapters.js            CHAPTERS: the chapter list (number, folder, title, sections, exam) — the top layer
  js/outline.js             STEWART_OUTLINE: the textbook's chapters / sections / page numbers (outline.html, section chips)
  js/nav.js                 top-bar buttons on every site page: Ch. 6 · 7 · 8 · 10 · 11 · Outline · Search
                            (dashed = chapter not loaded yet); pages set <body data-root="" | "../" data-page="…">
  js/hub.js                 draws a chapter hub (ch<N>/index.html picks its chapter with <body data-ch="N">)
  js/slides.js              SLIDE_DECKS: every PDF (chapter, kind deck/handout/review/problems, pages, answers version, quiz/hw links, tags)
  js/manifest.js            GENERATED by tools/build_manifest.js: homework sets + quizzes per chapter, with counts and top tags
  js/slide-text.js          GENERATED by tools/extract_slide_text.py: page text of every PDF, for search
  js/hw-engine.js           homework renderer (blind / answers / work, screenshots, self-marks)
  js/quiz-engine.js         quiz renderer + grader (from the CHEM 181 hub; adds tags, slide-page links, typed expressions)
  vendor/katex/             KaTeX 0.16 + auto-render (MIT), bundled for offline use
  vendor/fonts/             Orbitron + Share Tech Mono (SIL OFL)
tools/                      page templates (chapter hub, homework, quiz, homework notes), authoring helpers, the two generators,
                            and make_smart_zip.py (skeleton zip for chat uploads, below)
hw/ quizzes/ slides/        STALE: copies of Ch. 11 from before the chapter layout. Nothing links to them; safe to delete
```

**Paths.** Inside a chapter, paths in the data are relative to the chapter folder: `quiz: "quizzes/quiz-11-2/index.html"` in `slides.js` and in a homework `data.js`, `hw: "hw/hw-11-2/index.html"` in a quiz `data.js`, and `href` / `data` in the manifest (each manifest entry also carries `ch` and `dir`). PDFs are found at `<dir>/slides/<file>.pdf`. Deck keys (`11-2`, `ps-11-2`, `quiz-3-4`) are unique across all chapters, since the shared viewer looks them up by key.

## Problem sets

A problem set is a PDF built from a deck: every problem from the slides with repeats removed, problems first and worked solutions after. It is listed in `slides.js` with `kind: "problems"`, `deck` (the source deck's key) and `solPage` (first page of the solutions). The chapter hub shows it in the review column with **Problems** and **Solutions** buttons, the source deck's card gets a **Problems** link, and the viewer adds a Problems / Solutions switch. The LaTeX source sits in `<dir>/slides/src/`.

## Homework pages

- **Blind** shows only the problem; each answer slot is a blank you can click to reveal that one part. **Answers** shows the final answers. **Work** adds the worked solution. The page-wide mode is in the top bar, and every problem has its own mode buttons that override it.
- **Screenshot** opens the original WebAssign capture. These captures include the graded submission, so they stay hidden until asked for.
- Multiple-choice parts list all the options; the keyed option lights up when the part is shown.
- **✓ Got it / ↻ Review** marks each problem; the side map colors them, and **Show Review only** filters the page down to the flagged ones. Marks are saved per set in `localStorage`.
- `#p12` at the end of the URL jumps to problem 12 (the search page uses this).
- **Section tiles** (above the top bar, built by the engine from `manifest.js`): one large tile per homework section in the page's chapter — section number, title, problem count, and a green/amber bar plus ✓ / ↻ counts from that set's Got it / Review marks. The current section is highlighted; the strip scrolls away while the top bar stays pinned. A fully got-it section gets a green outline.
- **Pages outside the sets** (the Final Exam Review) use the same engine with `HW.root` and `HW.sections`: the tile strip shows that page's sections (click jumps to the section, the tile under the current problem lights up, bars count Got it / Review per section), problems without screenshots get no Screenshot buttons, and the set picker can still jump into any homework set.
- **No reload between sets:** tiles, **◀ Set / Set ▶**, the set picker, `[` `]` and *End of set* switch sets in place — the engine loads the target's `data.js`, moves the URL there (`history.pushState`, so Back / Forward and bookmarks work) and re-mounts the set under the tile strip, which is built once and stays put. Opened from disk (`file://`) the browser refuses `pushState`, so there it falls back to a normal page load.
- **Navigation row** (second line of the top bar, built by the engine, so every set has it without editing its `index.html`): **◀ Set / Set ▶** and a picker of every homework set in every chapter (from `manifest.js`); **◀ Problem 3 · 3 / 15 ▶**; **List / One** — One shows a single problem at a time and, on the last problem, offers *End of set → next set*. The List / One choice is remembered across sets.
- **Keys:** `←` `→` previous / next problem · `[` `]` previous / next set · `o` List / One · `b` `a` `w` Blind / Answers / Work for the current problem · `n` notes shown / hidden · `e` edit the current problem's note (`Ctrl+Enter` saves, `Esc` closes).
- **Notes:** `✎ Note` on a problem opens an editor; text is plain text with `$…$` math, a blank line starts a new paragraph. Notes typed on the page are drafts kept in this browser (marked *draft*). **Export notes.js** (side panel) downloads `notes.js` — the file's notes plus your drafts — to save next to that set's `data.js` and commit; drafts that match the file are cleared on the next load. **Notes: shown / hidden** toggles them on every set. Format:
  ```js
  window.HW_NOTES = { id: "mat231-hw-6-2", notes: { "3": String.raw`Washer: $R_{out} = 1 - x^2$.` } };
  ```
  `notes.js` is optional (template: `tools/hw_notes_template.js`); a set without one works as before.

## Quizzes

- Every question links to its source slide page (`p. 7 ↗`) and carries tags that link to the search page.
- Question types are `single`, `multi` (scored right-minus-wrong per option) and `numeric`. Typed answers accept fractions and expressions: `5/7`, `ln(3)`, `pi/4`, `e^-2`, `sqrt(2)/2`, `1/(3e)`.
- **Check**, **Grade all**, **Peek** and the explanation panel work as on the CHEM 181 hub. `#q12` jumps to question 12.

## Search and tags

`search.html?q=telescoping`, `search.html?tag=ratio-test&type=hw`, `search.html?q=%23p-series%20integral`. All keywords must match (title, text or tags). `#tag` in the box filters by tag, and `"quoted phrases"` stay together. Clicking tags in the cloud combines them. Filters cover chapter, section and type (homework / quiz / PDF / slide page); `ch=11` in the URL limits the search to one chapter, and the search box on a chapter hub searches that chapter.

Tags are added by hand: `tags: [...]` on every homework problem and quiz question, and on every PDF in `slides.js`. Use the existing vocabulary (lower-case, hyphenated: `ratio-test`, `interval-of-convergence`, `alternating-series-estimate`, …) so the tag cloud stays clean.

## Adding a chapter

Chapters 6, 7, 8 and 10 are already registered and have hub pages, so for those skip steps 1–2 and start at step 3. All four already have homework (Ch. 7: no 7.6; Ch. 8: 8.1 and 8.3 only; Ch. 10: 10.1–10.4).

1. **Register it:** add `{ ch: 12, dir: "ch12", title: "…", sections: "…", exam: "…", blurb: "…" }` to `CHAPTERS` in `assets/js/chapters.js`.
2. **Hub page:** make `ch12/` and copy `tools/chapter_page_template.html` to `ch12/index.html`, changing `data-ch="11"` to `data-ch="12"`.
3. **Slides:** copy the PDFs into `ch12/slides/`, add entries with `ch: 12` to `SLIDE_DECKS` in `assets/js/slides.js`, then run `python3 tools/extract_slide_text.py` (needs poppler's `pdftotext`).
4. **Homework:** make `ch12/hw/hw-12-N/`, copy `tools/hw_page_template.html` to `index.html`, put the screenshots in `img/`, and write `data.js` (schema at the top of `assets/js/hw-engine.js`; `ch11/hw/hw-11-4/data.js` shows multiple-choice parts, `ch6/hw/hw-6-2/data.js` shows numbered option graphs with `fig: [{ img, alt, wide: true }]`). Optionally copy `tools/hw_notes_template.js` to `notes.js` and set its `id`.
5. **Quizzes:** make `ch12/quizzes/quiz-12-N/`, copy `tools/quiz_page_template.html` to `index.html`, and write `data.js` starting with the helper block in `tools/quiz_helpers.txt` (`mc`, `multi`, `num`).
6. Run `node tools/build_manifest.js` to refresh the cards and the search index list.

The top-bar buttons, the course home, the viewer's deck picker and the search filters all pick up the new chapter from `chapters.js`; a chapter's button turns solid once it has any slides, homework or quizzes.

## Skeleton zip for chat uploads

The full repo is ~40 MB, almost all of it PDFs, homework screenshots, and the stale root copies. `tools/make_smart_zip.py` writes `MAT_231_Calc_II_skeleton.zip` (~170 KB) one folder above the repo root, outside git: every HTML, CSS and JS file, every homework and quiz `data.js`, the LaTeX sources, the tools and this README. It leaves out PDFs, images, the bundled KaTeX and fonts, `slide-text.js` (generated) and the stale `hw/ quizzes/ slides/` copies. `SKELETON_INDEX.md` inside the zip lists every left-out file with its path and size, so a chat still knows what exists.

```
python tools/make_smart_zip.py                    # build the zip
python tools/make_smart_zip.py --list             # dry run: kept / cut summary and the kept-file list
python tools/make_smart_zip.py --with-slide-text  # add the page text of every PDF (~110 KB)
python tools/make_smart_zip.py --with-pdfs        # add the slide PDFs (+~7 MB)
python tools/make_smart_zip.py --with-images      # add the homework screenshots (+~12 MB)
```

Re-run it after changes; the zip is a snapshot of the folder at that moment.

## Hosting on GitHub Pages

Settings → Pages → Deploy from branch → `main` / root. The `.nojekyll` file makes Pages serve the files as they are.
