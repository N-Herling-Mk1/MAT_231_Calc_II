"""Write the site page review/final/ (data.js, index.html, notes.js, fig/, the solutions PDF) into a repo checkout.
Usage: python build_site.py <repo-root>"""
import os, re, sys, json, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from content import SECTIONS, P

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = sys.argv[1]
DST = os.path.join(REPO, "review", "final")
os.makedirs(os.path.join(DST, "fig"), exist_ok=True)

def html(t):
    out = []
    for para in re.split(r"\n\s*\n", t.strip()):
        para = para.strip(); lines = para.split("\n")
        if all(l.startswith("- ") for l in lines):
            out.append("<ul>" + "".join(f"<li>{inl(l[2:])}</li>" for l in lines) + "</ul>")
        elif para.startswith("$$") and para.endswith("$$") and para.count("$$") == 2:
            out.append(para)                          # display math on its own
        else:
            out.append(f"<p>{inl(para)}</p>")
    return "\n".join(out)
def inl(s): return re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s)
def js(s): return "String.raw`" + s.replace("`", "\\`") + "`"

secs = []
for k, title, st, intro in SECTIONS:
    ns = [p["n"] for p in P if p["sec"] == k]
    secs.append({"n": k, "title": title, "secs": st, "first": ns[0], "last": ns[-1], "intro": intro})
SEC = {s["n"]: s for s in secs}

probs = []
for p in P:
    s = SEC[p["sec"]]
    banner = ""
    if p["n"] == s["first"]:
        banner = f'<div class="rev-sec"><b>{s["n"]}. {s["title"]}</b> <span>Stewart {s["secs"]}</span></div>'
        if s["intro"]: banner += f'<p class="rev-sec-intro">{s["intro"]}</p>'
    fig = f'\n      fig: [{{ img: "fig/{p["fig"]}.png", alt: {json.dumps("Figure for problem %d" % p["n"])} }}],' if p.get("fig") else ""
    probs.append(f"""    {{ n: {p["n"]}, tags: {json.dumps(["final-review"] + p["tags"])}, src: [],{fig}
      prompt: {js(banner + html(p["prompt"]))},
      a: {js(p["ans"])},
      w: {js(html(p["work"]))} }},""")

data = f"""/* MAT 231 Final Exam Review — all 32 problems with worked solutions.
 * Generated from the review sheet (MAT231_Final_Exam_Review.pdf); every answer checked with sympy / mpmath and matching the sheet's
 * own solutions. Same schema as the homework sets (see assets/js/hw-engine.js); HW.sections drives the section tiles.
 * The printable version is MAT231_Final_Exam_Review_Solutions.pdf in this folder. */
(function () {{
  const R = String.raw;
  window.HW = {{
    id: "mat231-final-review", sec: "Final", kicker: "Final Exam", title: "Final Exam Review", heading: "Final Exam Review", source: "Final Exam Review sheet", root: "../../", chRoot: "../../",
    deck: null, quiz: null,
    intro: R`Thirty-two review problems in ten sections, from the course's final-exam review sheet. <b>Blind</b> to practice, <b>Answers</b> to check, <b>Work</b> for the full solution. The tiles above jump between sections. <a href="MAT231_Final_Exam_Review_Solutions.pdf" target="_blank" rel="noopener">Printable PDF of all solutions ↗</a> (one or two problems per page).`,
    sections: {json.dumps([{k: v for k, v in s.items() if k != "intro"} for s in secs])},
    problems: [
{chr(10).join(probs)}
    ],
  }};
}})();
"""
open(os.path.join(DST, "data.js"), "w").write(data)

# page: the homework page template, one folder level shallower (review/final/ instead of ch<N>/hw/<set>/)
tpl = open(os.path.join(REPO, "tools", "hw_page_template.html")).read()
page = tpl.replace("../../../", "../../").replace('title="Back to this chapter\'s hub"', 'title="Course home"')
page = page.replace("<title>Homework · MAT 231</title>", "<title>Final Exam Review · MAT 231</title>")
assert "../../../" not in page
open(os.path.join(DST, "index.html"), "w").write(page)

notes = open(os.path.join(REPO, "tools", "hw_notes_template.js")).read()
notes = notes.replace("mat231-hw-N-N", "mat231-final-review").replace(
    "Notes for one homework set — copy to ch<N>/hw/<set>/notes.js (next to data.js) and set id to that set's HW.id.",
    "Notes for the Final Exam Review — shown under each problem on review/final/. Format below; the page's Export notes.js rewrites this file.")
if not os.path.exists(os.path.join(DST, "notes.js")):
    open(os.path.join(DST, "notes.js"), "w").write(notes)

for f in os.listdir(os.path.join(HERE, "fig")):
    if f.endswith(".png"): shutil.copy(os.path.join(HERE, "fig", f), os.path.join(DST, "fig", f))
shutil.copy(os.path.join(HERE, "build", "MAT231_Final_Exam_Review_Solutions.pdf"), DST)
print("wrote", DST, sorted(os.listdir(DST)))
