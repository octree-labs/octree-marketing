import { learnModified } from '@/data/learn-modified'
import type { Metadata } from 'next/types'

import { learnMetadata, type FaqItem } from '@/utilities/learnMetadata'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import React from 'react'
import {
  generateBreadcrumbSchema,
  getLearnBreadcrumbs,
} from '@/utilities/generateBreadcrumbs'
import { RelatedPosts } from '@/components/Learn/related-posts'
import { LearnSchema } from '@/components/Learn/schema'

export const dynamic = 'force-static'
export const revalidate = 3600

const breadcrumbs = getLearnBreadcrumbs('lstlisting and Code Listings in LaTeX', 'code-listings')
const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs)

const page = {
  slug: 'code-listings',
  title: 'lstlisting in LaTeX: Code Listings with listings, minted and verbatim',
  seoTitle: 'lstlisting: Code Listings in LaTeX (listings, minted)',
  description: 'lstlisting in LaTeX: code listings with the listings package, every supported language, a Python example, \\lstinline inline code, minted and verbatim.',
  keywords: 'lstlisting, lstlisting latex, latex lstlisting, lstlisting languages, lstlisting python, latex listing, latex listings, listings latex, listing latex, listing in latex, latex code listing, code listing latex, code listing, code in latex, latex code, latex code block, latex inline code, latex code inline, inline code latex, coding in latex, latex source code, latex lstset, lstinputlisting, latex minted, minted shell-escape, latex verbatim, latex verb, lstinline, latex texttt, latex syntax highlighting, latex code style, latex python code, listings package, couldn\'t load requested language, listings utf8, listings extendedchars',
}

const faq: FaqItem[] = [
  {
    question: 'How do I put code in a LaTeX document?',
    answer:
      'Load the listings package with \\usepackage{listings} and wrap the code in \\begin{lstlisting}[language=Python] … \\end{lstlisting}. For a file on disk use \\lstinputlisting[language=Python]{script.py}, and for code inside a sentence use \\lstinline|x = 1| or \\verb|x = 1|. The verbatim environment prints code with no highlighting and needs no package.',
  },
  {
    question: 'What is the difference between listings and minted?',
    answer:
      'listings highlights code inside TeX without an external program. minted uses Pygments through an external helper. minted 3 can use restricted shell escape on up-to-date TeX Live 2024+; older minted 2 setups generally need unrestricted shell escape. Choose according to the compiler environment, not just the desired colors.',
  },
  {
    question: 'How do I add colors and line numbers to a listing?',
    answer:
      'Set them with \\lstset in the preamble, after loading xcolor: basicstyle=\\ttfamily\\small for the font, keywordstyle=\\color{blue}, commentstyle=\\color{gray}, stringstyle=\\color{red} for the colors, numbers=left with numberstyle=\\tiny for line numbers, and frame=single for a box. \\lstdefinestyle lets you name a style and apply it with style=name.',
  },
  {
    question: 'Why does minted say “You must invoke LaTeX with the -shell-escape flag”?',
    answer:
      'Check the minted version in the log first. minted 2 uses pygmentize and generally needs unrestricted shell escape; minted 3 uses latexminted and can work with restricted shell escape on current TeX Live. Check the matching helper and compiler policy. For untrusted documents or a locked-down service, use listings rather than enabling unrestricted execution.',
  },
  {
    question: 'Which languages does lstlisting support?',
    answer:
      'The listings package ships definitions for about a hundred languages, including Python, C, C++, C# ([Sharp]C), Java, R, Matlab, Octave, bash, sh, SQL, HTML, XML, XSLT, PHP, Perl, Ruby, Lua, Go, Swift, Scala, Haskell, Lisp, Prolog, Fortran, Pascal, Delphi, Ada, Cobol, Assembler, Verilog, VHDL, Gnuplot, Mathematica, make and TeX ([LaTeX]TeX). Language names are case-insensitive, and some take a dialect in brackets. JavaScript, TypeScript, Rust, Kotlin, JSON and YAML are not built in; define them with \\lstdefinelanguage or use minted.',
  },
  {
    question: 'How do I write inline code in LaTeX?',
    answer:
      'Three ways: \\texttt{name} prints monospaced text with no package but needs _ % & # $ escaped (\\_ \\%); \\verb|x_1 & $y$| prints any characters exactly as typed; and \\lstinline|print("hi")| from the listings package does the same with syntax highlighting (minted has \\mintinline{python}|...|). The delimiter after \\verb or \\lstinline can be any character that does not appear in the code. \\verb and \\lstinline cannot be used inside the argument of another command such as \\section, \\footnote or \\caption; use \\texttt there.',
  },
  {
    question: 'How do I write an underscore in \\texttt?',
    answer:
      'Escape it as \\_, for example \\texttt{my\\_var}; the same goes for \\%, \\&, \\# and \\$. A bare underscore in text gives “Missing $ inserted”. To avoid escaping altogether, use \\verb|my_var| or \\lstinline|my_var|, which print every character as typed (but not inside \\section or \\footnote).',
  },
]

export default async function LearnCodeListingsPage() {
  return (
    <div className="pt-24 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <LearnSchema
        slug={page.slug}
        title={page.title}
        description={page.description}
        dateModified={learnModified['code-listings']}
        datePublished="2026-11-09"
        faq={faq}
      />
      <div className="container">
        <div className="mb-8 max-w-4xl mx-auto">
          <Link
            href="/learn"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
          >
            ← Back to Learn
          </Link>
        </div>

        <article className="prose prose-lg dark:prose-invert max-w-4xl mx-auto">
          <h1>lstlisting in LaTeX: Code Listings with listings, minted and verbatim</h1>

          <div className="not-prose my-6 p-6 rounded-lg border bg-muted/40 break-words">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">Quick answer</p>
            <ul className="space-y-2 text-base list-disc pl-5">
              <li>
                <strong>Code block with highlighting:</strong> <code>{`\\usepackage{listings}`}</code>, then{' '}
                <code>{`\\begin{lstlisting}[language=Python]`}</code> &hellip;{' '}
                <code>{`\\end{lstlisting}`}</code>.
              </li>
              <li>
                <strong>Code from a file:</strong> <code>{`\\lstinputlisting[language=Python]{script.py}`}</code>.
              </li>
              <li>
                <strong>Styling for every listing:</strong> <code>{`\\lstset{basicstyle=\\ttfamily\\small, numbers=left, frame=single}`}</code>{' '}
                in the preamble.
              </li>
              <li>
                <strong>Better highlighting:</strong> <code>{`\\usepackage{minted}`}</code> and{' '}
                <code>{`\\begin{minted}{python}`}</code>; needs a working external helper.
                Check the minted version and shell policy below.
              </li>
              <li>
                <strong>No package, no colors:</strong> <code>{`\\begin{verbatim}`}</code> &hellip;{' '}
                <code>{`\\end{verbatim}`}</code>.
              </li>
              <li>
                <strong>Inline code:</strong> <code>{`\\verb|x = 1|`}</code> or, with listings,{' '}
                <code>{`\\lstinline|x = 1|`}</code>.
              </li>
            </ul>
            <pre className="mt-4 overflow-x-auto rounded-md bg-background p-4 text-sm"><code>{`\\documentclass{article}
\\usepackage{listings}
\\usepackage{xcolor}
\\lstset{basicstyle=\\ttfamily\\small, numbers=left, frame=single,
        keywordstyle=\\color{blue}, commentstyle=\\color{gray}}

\\begin{document}
\\begin{lstlisting}[language=Python]
def square(x):
    # return the square of x
    return x * x
\\end{lstlisting}

Inline: \\lstinline|square(3)| or \\verb|square(3)|.
\\end{document}`}</code></pre>
          </div>
          <p className="lead">
            <code>lstlisting</code> is the environment from the <code>listings</code> package that
            typesets a code block in LaTeX: a program in a thesis appendix, a snippet in a paper,
            a command in a tutorial. It highlights about a hundred languages with no outside
            help and works on every compiler. The two alternatives are <code>minted</code>, which
            gives better highlighting through the Python library Pygments, and the built-in{' '}
            <code>verbatim</code> environment, which prints code exactly as typed with no colors
            at all. This guide covers all three, the languages <code>lstlisting</code> supports, a
            Python setup, inline code with <code>\lstinline</code>, <code>\verb</code> and{' '}
            <code>\texttt</code>, styling, code from a file, captions and line numbers, and the
            errors each tool produces.
          </p>

          {/* ── Comparison ── */}
          <h2>listings vs minted vs verbatim</h2>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th><code>listings</code></th>
                  <th><code>minted</code></th>
                  <th><code>verbatim</code></th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Syntax highlighting</td><td>Keywords, comments, strings</td><td>Full, token-by-token (Pygments)</td><td>None</td></tr>
                <tr><td>Languages</td><td>About 100 built in</td><td>500+</td><td>Any (no highlighting)</td></tr>
                <tr><td>External program</td><td>No</td><td>Pygments (Python)</td><td>No</td></tr>
                <tr><td>Needs unrestricted <code>-shell-escape</code></td><td>No</td><td>Version/environment dependent</td><td>No</td></tr>
                <tr><td>Block environment</td><td><code>lstlisting</code></td><td><code>minted</code></td><td><code>verbatim</code></td></tr>
                <tr><td>From a file</td><td><code>\lstinputlisting</code></td><td><code>\inputminted</code></td><td><code>\verbatiminput</code> (verbatim package)</td></tr>
                <tr><td>Inline</td><td><code>\lstinline</code></td><td><code>\mintinline</code></td><td><code>\verb</code></td></tr>
                <tr><td>Line breaking</td><td><code>breaklines=true</code></td><td><code>breaklines</code></td><td>No</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            If you are not sure, start with <code>listings</code>: it compiles anywhere, including
            online editors and journal submission systems where you cannot pass compiler flags.
          </p>

          {/* ── listings ── */}
          <h2>LaTeX Listing with the listings Package</h2>
          <p>
            Load <code>listings</code> in the preamble and put the code between{' '}
            <code>{`\\begin{lstlisting}`}</code> and <code>{`\\end{lstlisting}`}</code>. Everything
            inside is printed as typed, including backslashes, braces and <code>%</code> signs,
            so you do not escape anything. The <code>language</code> option turns on keyword
            highlighting:
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage{listings}

\\begin{document}
\\begin{lstlisting}[language=Python]
import math

def area(r):
    """Area of a circle with radius r."""
    return math.pi * r**2  # %, \\ and {} are fine

print(area(2))
\\end{lstlisting}
\\end{document}`}</code></pre>
          <p>
            Without a style, keywords are only set in bold. The language names are
            case-insensitive; some need a dialect in square brackets.
          </p>

          <h3>Languages supported by lstlisting</h3>
          <p>
            The listings package ships keyword tables for about a hundred languages (the list is
            section 2.4 of the package manual, <code>texdoc listings</code>). The ones most people
            need, with the exact option to write:
          </p>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>Language</th>
                  <th>Option</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Python</td><td><code>language=Python</code></td></tr>
                <tr><td>C / C++</td><td><code>language=C</code>, <code>language=C++</code> (dialects <code>[ANSI]C</code>, <code>[11]C++</code>)</td></tr>
                <tr><td>C#, Objective-C</td><td><code>{`language={[Sharp]C}`}</code>, <code>{`language={[Objective]C}`}</code></td></tr>
                <tr><td>Java</td><td><code>language=Java</code></td></tr>
                <tr><td>Go, Swift, Scala</td><td><code>language=Go</code>, <code>language=Swift</code>, <code>language=Scala</code></td></tr>
                <tr><td>R, S, SAS</td><td><code>language=R</code>, <code>language=S</code>, <code>language=SAS</code></td></tr>
                <tr><td>MATLAB, Octave, Scilab</td><td><code>language=Matlab</code>, <code>language=Octave</code>, <code>language=Scilab</code></td></tr>
                <tr><td>Shell</td><td><code>language=bash</code>, <code>language=sh</code>, <code>language=csh</code>, <code>language=ksh</code></td></tr>
                <tr><td>SQL</td><td><code>language=SQL</code></td></tr>
                <tr><td>HTML, XML, XSLT</td><td><code>language=HTML</code>, <code>language=XML</code>, <code>language=XSLT</code></td></tr>
                <tr><td>PHP, Perl, Ruby, Lua, Tcl</td><td><code>language=PHP</code>, <code>language=Perl</code>, <code>language=Ruby</code>, <code>language=&#123;[5.3]Lua&#125;</code> (Lua has no default dialect), <code>language=tcl</code></td></tr>
                <tr><td>Haskell, Lisp, ML, Caml, Erlang, Prolog</td><td><code>language=Haskell</code>, <code>language=Lisp</code>, <code>language=ML</code>, <code>language=Caml</code>, <code>language=erlang</code>, <code>language=Prolog</code></td></tr>
                <tr><td>Fortran, Pascal, Delphi, Ada, Cobol, Basic</td><td><code>language=Fortran</code> (<code>[90]Fortran</code>), <code>language=Pascal</code>, <code>language=Delphi</code>, <code>language=Ada</code>, <code>language=Cobol</code>, <code>{`language={[Visual]Basic}`}</code></td></tr>
                <tr><td>Assembler, Verilog, VHDL, LLVM</td><td><code>{`language={[x86masm]Assembler}`}</code>, <code>language=Verilog</code>, <code>language=VHDL</code>, <code>language=LLVM</code></td></tr>
                <tr><td>make, CMake, Gnuplot, Mathematica, PostScript</td><td><code>language=make</code>, <code>language=CMake</code>, <code>language=Gnuplot</code>, <code>language=Mathematica</code>, <code>language=PostScript</code></td></tr>
                <tr><td>LaTeX / TeX</td><td><code>{`language={[LaTeX]TeX}`}</code>, <code>{`language={[plain]TeX}`}</code></td></tr>
                <tr><td>JavaScript, TypeScript, Rust, Kotlin, JSON, YAML</td><td>Not built in: define them with <code>\lstdefinelanguage</code> (below) or use minted</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Also built in: ABAP, Algol, Awk, Clean, Eiffel, Elan, Euphoria, GAP, IDL, Inform,
            Logo, Mercury, MetaPost, Miranda, Mizar, Modula-2, MuPAD, NASTRAN, Oberon-2, OCL, Oz,
            PL/I, POV, Promela, PSTricks, Reduce, Rexx, RSL, Simula, SPARQL, VBScript and VRML.
            A missing language is a few lines of work:
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage{listings}
\\usepackage{xcolor}
\\lstdefinelanguage{JavaScript}{
  keywords={const, let, var, function, return, if, else, for, while, class, new, import, export, async, await},
  keywordstyle=\\color{blue}\\bfseries,
  comment=[l]{//},
  morecomment=[s]{/*}{*/},
  commentstyle=\\color{gray}\\itshape,
  string=[b]',
  morestring=[b]",
  morestring=[b]\`,
  stringstyle=\\color{purple},
  sensitive=true
}

\\begin{document}
\\begin{lstlisting}[language=JavaScript]
// fetch and log
const data = await fetch('/api').then(r => r.json());
console.log(\`got \${data.length} items\`);
\\end{lstlisting}
\\end{document}`}</code></pre>

          <h3>lstlisting for Python</h3>
          <p>
            <code>language=Python</code> highlights the keywords and built-in functions; the
            dialect <code>{`language={[3]Python}`}</code> adds <code>None</code>,{' '}
            <code>True</code>, <code>False</code>, <code>async</code>, <code>await</code> and{' '}
            <code>match</code>, and drops <code>print</code> and <code>exec</code>. A few more
            options make Python look right: <code>showstringspaces=false</code> removes the
            &#9251; marks in strings, <code>morekeywords</code> adds names such as{' '}
            <code>self</code>, and <code>tabsize=4</code> matches the usual indentation.
            Triple-quoted docstrings are recognised as strings:
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage{listings}
\\usepackage{xcolor}
\\lstset{
  language={[3]Python},
  basicstyle=\\ttfamily\\small,
  keywordstyle=\\color{blue}\\bfseries,
  morekeywords={self},
  commentstyle=\\color{gray}\\itshape,
  stringstyle=\\color{purple},
  showstringspaces=false,
  numbers=left, numberstyle=\\tiny\\color{gray},
  tabsize=4, breaklines=true, frame=single
}

\\begin{document}
\\begin{lstlisting}[caption={A Python class}]
class Stack:
    """A last-in, first-out container."""

    def __init__(self):
        self.items = []

    def push(self, item):
        self.items.append(item)   # O(1)

    def pop(self):
        if not self.items:
            return None
        return self.items.pop()
\\end{lstlisting}
\\end{document}`}</code></pre>

          <h3>Captions, labels and a list of listings</h3>
          <p>
            Add <code>caption</code> and <code>label</code> as options. Listings are numbered
            separately from figures and tables, and <code>\lstlistoflistings</code> prints a
            list of them like a list of figures:
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage{listings}
\\renewcommand{\\lstlistingname}{Code}             % "Listing 1" -> "Code 1"
\\renewcommand{\\lstlistlistingname}{List of Code}

\\begin{document}
\\lstlistoflistings

\\begin{lstlisting}[language=C, caption={Hello world in C}, label={lst:hello}]
#include <stdio.h>
int main(void) { printf("Hello\\n"); return 0; }
\\end{lstlisting}

Code~\\ref{lst:hello} prints a greeting.
\\end{document}`}</code></pre>

          {/* ── lstinputlisting ── */}
          <h2>Including Code from a File with \lstinputlisting</h2>
          <p>
            For real programs, keep the source in its own file and include it, so the document
            always shows the current version. <code>firstline</code> and <code>lastline</code>{' '}
            select a range of lines:
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage{listings}
\\begin{filecontents*}[overwrite]{fib.py}
def fib(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a

print(fib(10))
\\end{filecontents*}

\\begin{document}
% the whole file
\\lstinputlisting[language=Python, caption={fib.py}]{fib.py}

% only lines 1 to 5, numbered from 1
\\lstinputlisting[language=Python, firstline=1, lastline=5,
                 numbers=left]{fib.py}
\\end{document}`}</code></pre>
          <p>
            The <code>filecontents*</code> block only creates <code>fib.py</code> so the example
            is self-contained; in your project the file already exists. Paths are relative to the
            main <code>.tex</code> file, e.g. <code>{`\\lstinputlisting{code/fib.py}`}</code>.
          </p>

          {/* ── lstset styling ── */}
          <h2>Styling Code with \lstset</h2>
          <p>
            <code>\lstset</code> in the preamble sets options for every listing. For several
            looks in one document, name each with <code>\lstdefinestyle</code> and pick one per
            listing with <code>style=</code>. A complete, readable style:
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage{listings}
\\usepackage{xcolor}

\\definecolor{codebg}{rgb}{0.96,0.96,0.96}
\\definecolor{codegreen}{rgb}{0.15,0.5,0.15}
\\definecolor{codepurple}{rgb}{0.55,0.1,0.55}

\\lstdefinestyle{mystyle}{
  backgroundcolor=\\color{codebg},
  basicstyle=\\ttfamily\\footnotesize,
  keywordstyle=\\color{blue}\\bfseries,
  commentstyle=\\color{codegreen}\\itshape,
  stringstyle=\\color{codepurple},
  numbers=left,
  numberstyle=\\tiny\\color{gray},
  numbersep=8pt,
  frame=single,
  rulecolor=\\color{gray!50},
  breaklines=true,
  showstringspaces=false,
  tabsize=4,
  captionpos=b
}
\\lstset{style=mystyle}

\\begin{document}
\\begin{lstlisting}[language=Python, caption={Counting words}]
from collections import Counter

def top_words(text, n=3):
    # split on whitespace and count each word
    counts = Counter(text.lower().split())
    return counts.most_common(n)

print(top_words("the cat and the hat and the bat"))
\\end{lstlisting}
\\end{document}`}</code></pre>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>Option</th>
                  <th>What it does</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><code>basicstyle</code></td><td>Font of all code, e.g. <code>\ttfamily\small</code></td></tr>
                <tr><td><code>keywordstyle</code>, <code>commentstyle</code>, <code>stringstyle</code></td><td>Look of keywords, comments and strings</td></tr>
                <tr><td><code>numbers=left</code></td><td>Line numbers (<code>numberstyle</code> sets their font)</td></tr>
                <tr><td><code>firstnumber=10</code></td><td>Start numbering at 10</td></tr>
                <tr><td><code>frame=single</code></td><td>Box around the code; <code>lines</code>, <code>tb</code>, <code>leftline</code> are lighter</td></tr>
                <tr><td><code>breaklines=true</code></td><td>Wrap long lines instead of running into the margin</td></tr>
                <tr><td><code>showstringspaces=false</code></td><td>Hide the &#9251; marks inside strings</td></tr>
                <tr><td><code>tabsize=4</code></td><td>Width of a tab character</td></tr>
                <tr><td><code>escapeinside=&#123;(*&#125;&#123;*)&#125;</code></td><td>Run LaTeX inside <code>(* ... *)</code> in the code, e.g. math</td></tr>
                <tr><td><code>morekeywords=&#123;self&#125;</code></td><td>Highlight extra words as keywords</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            For a framed, colored box with a title bar around the code, the{' '}
            <code>tcolorbox</code> package has a <code>listings</code> library; see the{' '}
            <Link href="/blog/colored-boxes-latex-tcolorbox-guide">tcolorbox guide</Link>. Colors
            are defined as in the <Link href="/learn/colors">colors guide</Link>.
          </p>

          {/* ── minted ── */}
          <h2>Syntax Highlighting with minted</h2>
          <p>
            <code>minted</code> uses Pygments lexers, not a compiler for the displayed language:
            highlighting does not establish that your Python program runs correctly.
            Version 3 uses <code>latexminted</code>; version 2 uses <code>pygmentize</code>.
            The helper must be installed and permitted by the TeX environment.
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage{minted}
\\setminted{fontsize=\\small, linenos, frame=lines, breaklines}

\\begin{document}
\\begin{minted}{python}
def greet(name: str) -> str:
    return f"Hello, {name}!"
\\end{minted}

Inline: \\mintinline{python}|greet("Ada")|.
\\end{document}`}</code></pre>
          <p>
            Save this as <code>main.tex</code>. On up-to-date TeX Live 2024+ with minted 3,
            the trusted <code>latexminted</code> helper can run under restricted shell escape.
            Start without granting unrestricted execution:
          </p>
          <pre><code>{`pdflatex -interaction=nonstopmode -halt-on-error main.tex
kpsewhich minted.sty
latexminted --version`}</code></pre>
          <p>
            These are local diagnostic commands, not Octree settings. Inspect
            <code> main.log</code> for the package version and first error. A missing helper,
            incompatible Python installation or disabled shell execution is different from
            malformed LaTeX. Installing Pygments alone does not supply minted 3&apos;s helper.
          </p>
          <p>
            For a trusted document using minted 2, check <code>pygmentize -V</code>;
            its legacy workflow generally requires <code>pdflatex -shell-escape main.tex</code>.
            Do not enable unrestricted execution for an unreviewed upload or weaken a hosted
            compiler&apos;s security policy. Replace the minted block with
            <code> lstlisting[language=Python]</code> when external helpers are unavailable.
            The listings example above was compiled locally without shell escape;
            minted 3 behavior here follows the maintainer&apos;s documentation, not a hosted-service test.
          </p>
          <p>
            Other useful options are <code>style=friendly</code> (any Pygments color scheme),{' '}
            <code>bgcolor</code> and <code>\inputminted&#123;python&#125;&#123;file.py&#125;</code>{' '}
            for files. Captions work by wrapping the code in{' '}
            <code>{`\\begin{listing}`}</code> with <code>\caption</code> and <code>\label</code>.
            See the <a href="https://github.com/gpoore/minted/blob/main/latex/minted/minted.pdf">minted manual</a>
            {' '}for installation and restricted-shell requirements, including MiKTeX differences.
          </p>

          {/* ── verbatim ── */}
          <h2>The verbatim Environment</h2>
          <p>
            The <code>verbatim</code> environment needs no package: it prints its contents in a
            monospaced font with every character as typed, including <code>$</code>,{' '}
            <code>%</code>, <code>&amp;</code> and braces. It has no highlighting, no line numbers
            and does not wrap long lines; the <code>fancyvrb</code> package adds frames, line
            numbers and font sizes to it with the <code>Verbatim</code> environment, and{' '}
            <code>\verbatiminput&#123;file&#125;</code> from the <code>verbatim</code> package
            prints a file.
          </p>
          <pre><code>{`\\documentclass{article}
\\begin{document}
\\begin{verbatim}
$ python3 script.py --input data.csv
  100% done, {42} rows, total = $1,024
\\end{verbatim}
\\end{document}`}</code></pre>

          {/* ── Inline code ── */}
          <h2>Inline Code in LaTeX: \lstinline, \verb and \texttt</h2>
          <p>
            Code inside a sentence, such as a variable name or a short command, has three
            options. <code>\texttt</code> is plain monospaced text and works everywhere, but the
            special characters must be escaped (<code>\_</code>, <code>\%</code>,{' '}
            <code>\&amp;</code>, <code>\#</code>, <code>\$</code>). <code>\verb</code> prints
            anything exactly as typed; the character right after <code>\verb</code> is the
            delimiter, so pick one that does not appear in the code. <code>\lstinline</code> from
            listings works like <code>\verb</code> but applies the current language style, so
            inline code matches the code blocks.
          </p>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>Command</th>
                  <th>Package</th>
                  <th>Special characters</th>
                  <th>Highlighting</th>
                  <th>Inside \section, \footnote, \caption</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><code>{`\\texttt{...}`}</code></td><td>none</td><td>Must be escaped (<code>\_ \% \&amp;</code>)</td><td>No</td><td>Yes</td></tr>
                <tr><td><code>{`\\verb|...|`}</code></td><td>none</td><td>Printed as typed</td><td>No</td><td>No</td></tr>
                <tr><td><code>{`\\lstinline|...|`}</code></td><td>listings</td><td>Printed as typed</td><td>Yes</td><td>No</td></tr>
                <tr><td><code>{`\\mintinline{lang}|...|`}</code></td><td>minted</td><td>Printed as typed</td><td>Yes (Pygments)</td><td>No</td></tr>
              </tbody>
            </table>
          </div>
          <pre><code>{`\\documentclass{article}
\\usepackage{listings}
\\lstset{basicstyle=\\ttfamily, language=Python}

\\begin{document}
Call \\texttt{np.mean()} on the array and store it in \\texttt{x\\_mean}.

Print characters exactly: \\verb|x_1 & $y$ % 100|, or \\verb+a|b+ when the
code contains a bar.

Highlighted inline code: \\lstinline|print("hello")| and \\lstinline|len(items)|.

\\section{Using \\texttt{my\\_module}}   % \\verb would fail here
\\end{document}`}</code></pre>
          <p>
            Neither <code>\verb</code> nor <code>\lstinline</code> can go inside the argument of
            another command, because LaTeX has already read that argument before the verbatim
            mechanism can change how characters are interpreted. In a section title, footnote
            or caption use <code>\texttt</code>, or save the text first with{' '}
            <code>\SaveVerb</code> from <code>fancyvrb</code>. Underscores in file and variable
            names are the usual trap: <code>{`\\texttt{my_var}`}</code> gives &ldquo;Missing $
            inserted&rdquo;, <code>{`\\texttt{my\\_var}`}</code> works.
          </p>

          {/* ── Errors ── */}
          <h2>Common Errors and Fixes</h2>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>Message or symptom</th>
                  <th>Cause</th>
                  <th>Fix</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><em>Package minted Error: You must invoke LaTeX with the -shell-escape flag</em></td>
                  <td>Legacy minted cannot launch its helper under the current policy</td>
                  <td>Check package/helper versions first; use <code>listings</code> if unrestricted execution is inappropriate</td>
                </tr>
                <tr>
                  <td><em>Package minted Error: You must have &lsquo;pygmentize&rsquo; installed</em></td>
                  <td>Pygments is missing or not on the PATH LaTeX sees</td>
                  <td><code>pip install Pygments</code>, then restart the editor</td>
                </tr>
                <tr>
                  <td><em>Package Listings Error: Couldn&apos;t load requested language</em></td>
                  <td>The language is not built in (e.g. JavaScript, Rust, Kotlin) or is misspelled, or a dialect is missing</td>
                  <td>Check the name, add the dialect (<code>{`{[Sharp]C}`}</code>), or define it with <code>\lstdefinelanguage</code></td>
                </tr>
                <tr>
                  <td>Accented letters jump to the start of a word, vanish, or give <em>Invalid UTF-8 byte sequence</em></td>
                  <td>listings reads one byte at a time under pdfLaTeX and cannot handle multi-byte UTF-8</td>
                  <td>Add <code>extendedchars=true</code> plus a <code>literate</code> mapping (below), or compile with XeLaTeX/LuaLaTeX, or use minted</td>
                </tr>
                <tr>
                  <td><em>LaTeX Error: \verb illegal in command argument</em>, or <em>Missing $ inserted</em> from code in a footnote</td>
                  <td><code>\verb</code> or a listing inside <code>\section</code>, <code>\footnote</code>, <code>\caption</code> or a macro argument</td>
                  <td>Use <code>\texttt</code> with escaped characters there, or <code>\lstinline</code> outside the argument</td>
                </tr>
                <tr>
                  <td>Code runs off the right margin</td>
                  <td>Long lines are not wrapped by default</td>
                  <td><code>breaklines=true</code> in <code>\lstset</code> (or <code>breaklines</code> for minted)</td>
                </tr>
                <tr>
                  <td>Odd &#9251; symbols in strings</td>
                  <td>listings marks spaces inside strings</td>
                  <td><code>showstringspaces=false</code></td>
                </tr>
                <tr>
                  <td>Indentation is wrong after a tab</td>
                  <td>Tabs are expanded to 8 columns</td>
                  <td><code>tabsize=4</code>, or convert tabs to spaces</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            For UTF-8 inside <code>lstlisting</code> with pdfLaTeX, map each character you use to
            a LaTeX command. The number after each replacement is its width in characters:
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage[T1]{fontenc}
\\usepackage{listings}
\\lstset{
  extendedchars=true,
  literate={á}{{\\'a}}1 {é}{{\\'e}}1 {ü}{{\\"u}}1 {ö}{{\\"o}}1 {ñ}{{\\~n}}1 {ú}{{\\'u}}1
}

\\begin{document}
\\begin{lstlisting}[language=Python]
nombre = "José Núñez"   # señal, über, schön
\\end{lstlisting}
\\end{document}`}</code></pre>
          <p>
            Only the characters listed are mapped, so add every one your code contains (an <code>Ñ</code> or{' '}
            <code>ç</code> here would still need its own entry under pdfLaTeX). With
            XeLaTeX or LuaLaTeX, or with minted, no mapping is needed.
          </p>

          {/* ── FAQ ── */}
          <h2>Frequently Asked Questions</h2>
          <h3>How do I put code in a LaTeX document?</h3>
          <p>
            Load the listings package with <code>{`\\usepackage{listings}`}</code> and wrap the
            code in <code>{`\\begin{lstlisting}[language=Python]`}</code> &hellip;{' '}
            <code>{`\\end{lstlisting}`}</code>. For a file on disk use{' '}
            <code>{`\\lstinputlisting[language=Python]{script.py}`}</code>, and for code inside a
            sentence use <code>{`\\lstinline|x = 1|`}</code> or <code>{`\\verb|x = 1|`}</code>.
            The verbatim environment prints code with no highlighting and needs no package.
          </p>
          <h3>What is the difference between listings and minted?</h3>
          <p>
            {faq[1].answer}
          </p>
          <h3>How do I add colors and line numbers to a listing?</h3>
          <p>
            Set them with <code>\lstset</code> in the preamble, after loading xcolor:{' '}
            <code>basicstyle=\ttfamily\small</code> for the font,{' '}
            <code>{`keywordstyle=\\color{blue}`}</code>, <code>{`commentstyle=\\color{gray}`}</code>,{' '}
            <code>{`stringstyle=\\color{red}`}</code> for the colors, <code>numbers=left</code>{' '}
            with <code>numberstyle=\tiny</code> for line numbers, and <code>frame=single</code>{' '}
            for a box. <code>\lstdefinestyle</code> lets you name a style and apply it with{' '}
            <code>style=name</code>.
          </p>
          <h3>Why does minted say &ldquo;You must invoke LaTeX with the -shell-escape flag&rdquo;?</h3>
          <p>
            {faq[3].answer}
          </p>
          <h3>Which languages does lstlisting support?</h3>
          <p>
            The listings package ships definitions for about a hundred languages, including
            Python, C, C++, C# (<code>[Sharp]C</code>), Java, R, Matlab, Octave, bash, sh, SQL,
            HTML, XML, XSLT, PHP, Perl, Ruby, Lua, Go, Swift, Scala, Haskell, Lisp, Prolog,
            Fortran, Pascal, Delphi, Ada, Cobol, Assembler, Verilog, VHDL, Gnuplot, Mathematica,
            make and TeX (<code>[LaTeX]TeX</code>). Language names are case-insensitive, and some
            take a dialect in brackets. JavaScript, TypeScript, Rust, Kotlin, JSON and YAML are
            not built in; define them with <code>\lstdefinelanguage</code> or use minted.
          </p>
          <h3>How do I write inline code in LaTeX?</h3>
          <p>
            Three ways: <code>{`\\texttt{name}`}</code> prints monospaced text with no package but
            needs <code>_ % &amp; # $</code> escaped (<code>\_ \%</code>);{' '}
            <code>{`\\verb|x_1 & $y$|`}</code> prints any characters exactly as typed; and{' '}
            <code>{`\\lstinline|print("hi")|`}</code> from the listings package does the same with
            syntax highlighting (minted has <code>{`\\mintinline{python}|...|`}</code>). The
            delimiter after <code>\verb</code> or <code>\lstinline</code> can be any character
            that does not appear in the code. <code>\verb</code> and <code>\lstinline</code>{' '}
            cannot be used inside the argument of another command such as <code>\section</code>,{' '}
            <code>\footnote</code> or <code>\caption</code>; use <code>\texttt</code> there.
          </p>
          <h3>How do I write an underscore in \texttt?</h3>
          <p>
            Escape it as <code>\_</code>, for example <code>{`\\texttt{my\\_var}`}</code>; the same
            goes for <code>\%</code>, <code>\&amp;</code>, <code>\#</code> and <code>\$</code>. A
            bare underscore in text gives &ldquo;Missing $ inserted&rdquo;. To avoid escaping
            altogether, use <code>{`\\verb|my_var|`}</code> or <code>{`\\lstinline|my_var|`}</code>,
            which print every character as typed (but not inside <code>\section</code> or{' '}
            <code>\footnote</code>).
          </p>

          {/* ── Next Steps ── */}
          <h2>Next Steps</h2>
          <ul>
            <li><Link href="/learn/algorithms">Algorithms in LaTeX</Link> &ndash; Pseudocode with algorithm2e and algpseudocode</li>
            <li><Link href="/learn/beamer">Beamer Tutorial</Link> &ndash; Code on slides needs a <code>[fragile]</code> frame</li>
            <li><Link href="/learn/colors">Colors in LaTeX</Link> &ndash; Defining the colors used in a code style</li>
            <li><Link href="/learn/special-characters">Special Characters</Link> &ndash; Escaping %, $, _ and &amp; outside code</li>
            <li><Link href="/learn/framebox">Boxes and Frames</Link> &ndash; Frames around text and code</li>
            <li><Link href="/learn/latex">Learn LaTeX: Tutorial for Beginners</Link> &ndash; The basics, from the first document up</li>
          </ul>

          <h2>Free LaTeX Tools</h2>
          <ul>
            <li><Link href="https://tools.useoctree.com/tools/latex-preview" target="_blank" rel="noopener noreferrer">LaTeX Preview</Link> &ndash; Try listings styles with a live PDF preview</li>
            <li><Link href="https://tools.useoctree.com/tools/ai-latex-generator" target="_blank" rel="noopener noreferrer">AI LaTeX Generator</Link> &ndash; Generate LaTeX from text descriptions</li>
            <li><Link href="https://tools.useoctree.com/symbols" target="_blank" rel="noopener noreferrer">LaTeX Symbols Reference</Link> &ndash; Browse math operators and special characters</li>
          </ul>

          <RelatedPosts searchTerm="code" title="Related Articles" />

          <div className="not-prose mt-12 p-6 bg-primary/5 rounded-lg border border-primary/10">
            <h3 className="text-lg font-semibold mb-2">Format code listings faster with AI</h3>
            <p className="text-muted-foreground mb-4">
              Octree&apos;s AI editor sets up a listings style for your language, explains
              &ldquo;Couldn&apos;t load requested language&rdquo; and UTF-8 errors, and compiles
              your document in seconds.
            </p>
            <Link
              href="https://app.useoctree.com"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants()}
            >
              Try Octree →
            </Link>
          </div>
        </article>
      </div>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return learnMetadata(page)
}
