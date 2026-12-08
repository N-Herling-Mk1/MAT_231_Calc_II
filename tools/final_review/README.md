# Final Exam Review builder

Single source → PDF + site page for `review/final/`.

| File | What |
|---|---|
| `content.py` | the 32 problems: section, prompt, answer, worked solution (`$math$`, `$$display$$`, `**bold**`, `- bullets`) |
| `check_answers.py` | re-checks every answer with sympy / mpmath |
| `figs.py` | draws the figures (problems 7, 8, 9, 30, 31, 32) into `fig/` — PNG for the site, PDF for LaTeX |
| `build_pdf.py` | writes `build/MAT231_Final_Exam_Review_Solutions.pdf` (pdflatex; one or two problems per page, section banners) |
| `build_site.py <repo-root>` | writes `review/final/` (data.js, index.html, notes.js if missing, fig/, the PDF) |

Order: `python figs.py && python build_pdf.py && python build_site.py ../..`
