"""Build MAT231_Final_Exam_Review_Solutions.pdf: every review problem with its worked solution, at most 2 per page,
section labels from the review sheet. Usage: python build_pdf.py  (needs pdflatex)."""
import re, subprocess, sys, shutil, os
sys.path.insert(0, os.path.dirname(__file__))
from content import SECTIONS, P

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "build")
os.makedirs(OUT, exist_ok=True)
SEC = {s[0]: s for s in SECTIONS}
BY = {p["n"]: p for p in P}
# pages: 1 or 2 problems each (long two-method volume problems and the cardioid get a page to themselves)
PAGES = [[1, 2], [3, 4], [5, 6], [7], [8], [9], [10, 11], [12, 13], [14, 15], [16, 17], [18, 19], [20, 21],
         [22, 23], [24, 25], [26, 27], [28, 29], [30], [31], [32]]
assert sorted(n for pg in PAGES for n in pg) == list(range(1, 33))

def tex(t):
    """content markup -> LaTeX"""
    out = []
    for para in re.split(r"\n\s*\n", t.strip()):
        para = para.strip()
        lines = para.split("\n")
        if all(l.startswith("- ") for l in lines):
            out.append("\\begin{itemize}[nosep,leftmargin=1.4em]\n" + "\n".join("\\item " + inline(l[2:]) for l in lines) + "\n\\end{itemize}")
            continue
        out.append(inline(para))
    return "\n\n".join(out)

def inline(s):
    s = re.sub(r"\*\*(.+?)\*\*", r"\\textbf{\1}", s)
    # display math $$...$$ -> \[ ... \]
    s = re.sub(r"\$\$(.+?)\$\$", lambda m: "\n\\[" + m.group(1).strip() + "\\]\n", s, flags=re.S)
    return s

def problem(n):
    p = BY[n]; s = SEC[p["sec"]]
    head = f"\\probhead{{{n}}}{{{s[0]}. {s[1]}}}{{{s[2].replace('&', chr(92) + '&')}}}"
    body = tex(p["prompt"])
    if p.get("fig"):
        stmt = (f"\\begin{{minipage}}[t]{{0.54\\linewidth}}\\vspace{{0pt}}{body}\\end{{minipage}}\\hfill"
                f"\\begin{{minipage}}[t]{{0.42\\linewidth}}\\vspace{{0pt}}\\centering\\includegraphics[width=\\linewidth]{{fig/{p['fig']}.pdf}}\\end{{minipage}}")
    else:
        stmt = body
    return (f"{head}\n{stmt}\n\n\\begin{{solbox}}\n{tex(p['work'])}\n\n\\answerline{{{inline(p['ans'])}}}\n\\end{{solbox}}\n")

def section_banner(k):
    s = SEC[k]
    intro = f"\n\\par\\smallskip{{\\small {tex(s[3])}}}" if s[3] else ""
    return f"\\secbanner{{{s[0]}. {s[1]}}}{{{s[2].replace('&', chr(92) + '&')}}}{intro}\n"

doc = [r"""\documentclass[11pt]{article}
\usepackage[letterpaper,margin=0.75in,top=0.7in,bottom=0.75in]{geometry}
\usepackage{amsmath,amssymb,graphicx,enumitem,xcolor,fancyhdr,lastpage}
\usepackage[most]{tcolorbox}
\usepackage[T1]{fontenc}\usepackage{lmodern}
\usepackage[colorlinks=true,linkcolor=inkc,urlcolor=inkc]{hyperref}
\definecolor{cyanc}{HTML}{00B4D8}\definecolor{inkc}{HTML}{00708A}\definecolor{washc}{HTML}{ECF9FC}
\definecolor{greenc}{HTML}{00703C}\definecolor{greenw}{HTML}{E8F8EF}\definecolor{greyc}{HTML}{61727D}
\setlength{\parindent}{0pt}\setlength{\parskip}{4pt}
\allowdisplaybreaks
\pagestyle{fancy}\fancyhf{}
\fancyhead[L]{\small\color{greyc}MAT 231 Calculus II --- Final Exam Review: Solutions}
\fancyhead[R]{\small\color{greyc}Page \thepage\ of \pageref{LastPage}}
\renewcommand{\headrulewidth}{0.4pt}
\newcommand{\secbanner}[2]{\par\vspace{2pt}\begin{tcolorbox}[enhanced,colback=inkc,colframe=inkc,coltext=white,arc=0pt,boxrule=0pt,left=8pt,top=4pt,bottom=4pt]
  {\large\bfseries #1}\hfill{\small Stewart #2}\end{tcolorbox}\vspace{-2pt}}
\newcommand{\probhead}[3]{\par\vspace{6pt}{\large\bfseries\color{inkc}Problem #1}\hspace{0.6em}{\small\color{greyc}#2\ \ (Stewart \S#3)}\par\vspace{2pt}}
\newtcolorbox{solbox}{enhanced,breakable,colback=washc,colframe=cyanc,boxrule=0.5pt,arc=0pt,left=7pt,right=7pt,top=4pt,bottom=4pt,
  title={\small\bfseries Solution},coltitle=inkc,colbacktitle=washc,attach boxed title to top left={xshift=6pt,yshift=-6pt},boxed title style={boxrule=0pt,colframe=washc}}
\newcommand{\answerline}[1]{\par\vspace{2pt}\begin{tcolorbox}[colback=greenw,colframe=greenc,boxrule=0.5pt,arc=0pt,left=6pt,top=2pt,bottom=2pt]{\small\bfseries\color{greenc}Answer:}\ \ #1\end{tcolorbox}}
\begin{document}
\begin{center}
{\LARGE\bfseries MAT 231 Calculus II}\\[3pt]
{\Large Final Exam Review --- Worked Solutions}\\[6pt]
{\color{greyc}All 32 review problems, one or two per page, grouped by the review sheet's sections.}
\end{center}
\vspace{6pt}
\begin{tcolorbox}[colback=washc,colframe=cyanc,boxrule=0.5pt,arc=0pt]
\textbf{How to use.} Work each problem on your own first; the statement is at the top of each block and the full solution sits in the
shaded box below it, ending with the boxed answer. Every answer was checked symbolically/numerically and agrees with the solutions on the review sheet.
Problems 7--9 show both the shell and the washer method.
\end{tcolorbox}
\vspace{4pt}
\begin{center}\renewcommand{\arraystretch}{1.25}
\begin{tabular}{rllc}
\multicolumn{1}{c}{\textbf{\#}} & \textbf{Section} & \textbf{Stewart} & \textbf{Problems}\\\hline
"""]
for k, title, secs, _ in SECTIONS:
    ns = [p["n"] for p in P if p["sec"] == k]
    doc.append(f"{k} & {title} & {secs.replace(chr(38), chr(92)+chr(38))} & \\hyperref[prob{ns[0]}]{{{ns[0]}}}--\\hyperref[prob{ns[-1]}]{{{ns[-1]}}}\\\\\n")
doc.append(r"""\end{tabular}\end{center}
\vfill
{\small\color{greyc}Figures are drawn from the equations. Answers in exact form; decimals are for checking.}
\newpage
""")
seen = set()
for i, pg in enumerate(PAGES):
    for n in pg:
        k = BY[n]["sec"]
        if k not in seen:
            seen.add(k); doc.append(section_banner(k))
        doc.append(f"\\phantomsection\\label{{prob{n}}}" + problem(n))
    if i < len(PAGES) - 1: doc.append("\\newpage\n")
doc.append("\\end{document}\n")

src = os.path.join(OUT, "MAT231_Final_Exam_Review_Solutions.tex")
open(src, "w").write("".join(doc))
if os.path.exists(os.path.join(OUT, "fig")): shutil.rmtree(os.path.join(OUT, "fig"))
shutil.copytree(os.path.join(HERE, "fig"), os.path.join(OUT, "fig"))
for run in (1, 2):
    print(f"[pdflatex {run}/2] ...", flush=True)
    r = subprocess.run(["pdflatex", "-interaction=nonstopmode", "-halt-on-error", os.path.basename(src)], cwd=OUT, capture_output=True, text=True)
    if r.returncode: print(r.stdout[-3000:]); sys.exit(1)
log = open(src[:-4] + ".log").read()
over = re.findall(r"Overfull \\hbox \(([\d.]+)pt too wide\)[^\n]*lines (\d+)", log)
print("overfull boxes (>1pt):", [(float(a), l) for a, l in over if float(a) > 1])
print("done:", src[:-4] + ".pdf")
