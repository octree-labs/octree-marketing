import type { Metadata } from 'next/types'

import { learnMetadata, type FaqItem } from '@/utilities/learnMetadata'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import React from 'react'
import {
  generateBreadcrumbSchema,
  getLearnBreadcrumbs,
} from '@/utilities/generateBreadcrumbs'
import { LearnSchema } from '@/components/Learn/schema'

export const dynamic = 'force-static'
export const revalidate = 3600

const breadcrumbs = getLearnBreadcrumbs('Links in LaTeX', 'hyperlinks')
const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs)

const page = {
  slug: 'hyperlinks',
  title: 'Links in LaTeX: hyperref, \\href, \\url and Clickable References',
  seoTitle: 'Links in LaTeX: hyperref, \\href and \\url',
  description: 'Create LaTeX hyperlinks with hyperref, href and url. Handle URL characters, PDF bookmarks, moving arguments and clickable references.',
  keywords: 'links latex, latex links, link latex, latex link, how to add link in latex, latex hyperlink, hyperref latex, latex url, latex link, latex href, latex clickable link, latex hyperlink color, latex remove link box, latex link to section, latex email link, hidelinks, colorlinks, hypersetup, latex autoref, latex nameref, latex break long url',
}

/** Last content update, used for dateModified in the article schema. */
const LAST_UPDATED = '2026-12-01'

const faq: FaqItem[] = [
  {
    "question": "How do I create a clickable link in LaTeX?",
    "answer": "Load hyperref, then use \\href{https://example.org}{descriptive text} for a named link or \\url{https://example.org} for a printed address. Check the PDF annotation as well as the visible text."
  },
  {
    "question": "How do I remove colored boxes without disabling links?",
    "answer": "Load hyperref with hidelinks or set \\hypersetup{hidelinks}. This hides the visible link decoration while retaining clickable PDF links."
  },
  {
    "question": "How do I use a URL containing percent signs in a footnote?",
    "answer": "Define it outside the footnote with \\urldef{\\dataseturl}\\url{...}, then use \\dataseturl inside the note. The address is read safely before the surrounding argument can interpret percent as a comment."
  },
  {
    "question": "Why is math missing from a PDF bookmark?",
    "answer": "Bookmarks use PDF strings rather than typeset mathematics. Use \\texorpdfstring{typeset version}{plain-text version} in the heading and inspect the bookmark panel after compiling twice."
  }
]
export default async function LaTeXHyperlinksPage() {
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
        datePublished="2026-10-17"
        dateModified={LAST_UPDATED}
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
          <h1>Links in LaTeX: hyperref, \href, \url and Clickable References</h1>
          <p className="text-sm text-muted-foreground">Updated December 1, 2026</p>

          <div className="not-prose my-6 p-6 rounded-lg border bg-muted/40 break-words">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">Quick answer</p>
            <ul className="space-y-2 text-base list-disc pl-5">
              <li>
                <strong>Package:</strong> <code>{`\\usepackage{hyperref}`}</code>, near the end of the
                preamble, but before <code>cleveref</code> or <code>bookmark</code>.
              </li>
              <li>
                <strong>Link with your own text:</strong>{' '}
                <code>{`\\href{https://example.org}{link text}`}</code>. Show the address itself:{' '}
                <code>{`\\url{https://example.org}`}</code>.
              </li>
              <li>
                <strong>Link inside the document:</strong>{' '}
                <code>{`\\hyperref[sec:intro]{link text}`}</code>, or{' '}
                <code>{`\\autoref{sec:intro}`}</code> for &ldquo;section 1&rdquo;.
              </li>
              <li>
                <strong>Colours instead of boxes:</strong>{' '}
                <code>{`\\hypersetup{colorlinks=true, linkcolor=blue, urlcolor=blue}`}</code>; no
                boxes and no colour: <code>{`\\usepackage[hidelinks]{hyperref}`}</code>.
              </li>
              <li>
                <strong>URL font and line breaks:</strong> <code>{`\\urlstyle{same}`}</code> for the
                text font, <code>{`\\usepackage{xurl}`}</code> after hyperref for long URLs.
              </li>
            </ul>
          </div>
          <p className="lead">
            Start with the complete example, then adjust package order and link appearance for
            your document class.
          </p>

          {/* ── Loading hyperref ── */}
          <h2>LaTeX hyperref Package Order: Near the End, Not Always Last</h2>
          <p>
            <strong>Load hyperref after most packages, then its extensions.</strong> Put options
            in square brackets or a <code>\hypersetup</code> call:
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage{graphicx}
\\usepackage{amsmath}
\\usepackage{booktabs}
% ... all other packages ...
\\usepackage{hyperref}
\\hypersetup{
  colorlinks=true,
  linkcolor=blue,
  citecolor=blue,
  urlcolor=blue,
}`}</code></pre>
          <p>
            Packages loaded <em>after</em> hyperref include <code>cleveref</code>, <code>glossaries</code>,{' '}
            <code>bookmark</code>, <code>hypcap</code> and <code>algorithm</code> (from the{' '}
            <code>algorithms</code> bundle). Check the package and class documentation for exceptions.
          </p>

          {/* ── url / href / nolinkurl ── */}
          <h2>LaTeX Links to Websites: \href, \url and \nolinkurl</h2>
          <p>The three commands for external links differ in what they print and whether it is clickable:</p>
          <pre><code>{`% Print the address and link it
\\url{https://www.useoctree.com/learn}

% Link arbitrary text to an address
\\href{https://www.useoctree.com/learn}{the Octree learning hub}

% Print the address in URL style, but do not make it a link
\\nolinkurl{https://www.useoctree.com/learn}`}</code></pre>
          <ul>
            <li><code>{`\\url{...}`}</code> typesets the address verbatim in a monospaced font and links it. Special characters such as <code>%</code>, <code>#</code>, <code>~</code>, <code>&amp;</code> and <code>_</code> can be typed directly.</li>
            <li><code>{`\\href{URL}{text}`}</code> shows <em>text</em> and links to <em>URL</em>. The text is ordinary LaTeX, so it can contain formatting, math or an image.</li>
            <li><code>{`\\nolinkurl{...}`}</code> is <code>\url</code> without the link, useful for printed documents or for showing an address inside <code>\href</code>: <code>{`\\href{https://example.org}{\\nolinkurl{example.org}}`}</code>.</li>
          </ul>
          <p>
            Without hyperref, the <code>url</code> package alone provides <code>\url</code> (no
            link, just correct typesetting). hyperref loads <code>url</code> for you.
          </p>

          <h3>Links to local files and relative addresses</h3>
          <p>
            <code>\href</code> is not limited to the web. A <code>file:</code> address opens
            another document, and <code>run:</code> asks the viewer to launch a file with its
            default application. Whether these work depends on the PDF viewer and its security
            settings, so use them only for documents that stay on one machine or intranet:
          </p>
          <pre><code>{`\\href{file:./appendix.pdf}{the appendix}
\\href{run:./analysis.xlsx}{the spreadsheet}

% A target without a scheme is treated as a local file, not a web URL
\\href{appendix.pdf}{the appendix}   % same as file:appendix.pdf`}</code></pre>
          <p>
            For a document you will email or upload, prefer a full <code>https://</code> address.
          </p>

          {/* ── Line breaking ── */}
          <h2>Line-Breaking Long URLs</h2>
          <p>
            Default URL breaks exclude hyphens and long alphanumeric runs, which can cause
            overfull lines. Three fixes:
          </p>
          <pre><code>{`% 1. Allow breaks at hyphens: pass the option to url BEFORE hyperref
\\usepackage[hyphens]{url}
\\usepackage{hyperref}

% 2. Add extra break points yourself (after loading hyperref)
\\makeatletter
\\g@addto@macro{\\UrlBreaks}{\\UrlOrds}   % also allow breaks after - * ~ ' \"
\\makeatother

% 3. Let URLs break anywhere: load xurl after hyperref
\\usepackage{hyperref}
\\usepackage{xurl}`}</code></pre>
          <p>
            <code>xurl</code> is the simplest modern answer and works with pdfLaTeX, XeLaTeX and
            LuaLaTeX. The older <code>breakurl</code> package is only needed for the{' '}
            <code>latex</code> &rarr; <code>dvips</code> &rarr; <code>ps2pdf</code> route, where
            links otherwise cannot span a line break; do not load it with pdfLaTeX.
          </p>

          <h3>URL font</h3>
          <p>
            <code>\url</code> uses a typewriter font. Change it for the whole document with{' '}
            <code>\urlstyle</code>:
          </p>
          <pre><code>{`\\urlstyle{same}  % same font as the surrounding text
\\urlstyle{tt}    % typewriter (default)
\\urlstyle{rm}    % roman
\\urlstyle{sf}    % sans-serif`}</code></pre>

          {/* ── Internal links ── */}
          <h2>Link to a Section, Figure or Equation: \hyperref, \autoref and \nameref</h2>
          <p>
            With hyperref loaded, every <code>\ref</code> and <code>\pageref</code> becomes a link
            to the corresponding <code>\label</code>. hyperref adds three more commands, and{' '}
            <code>cleveref</code> adds <code>\cref</code>:
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage{hyperref}
\\usepackage{cleveref}
\\begin{document}
\\section{Introduction}
\\section{Method}\\label{sec:method}

See Section~\\ref{sec:method}.            % "Section 2" - only the number is a link
See \\autoref{sec:method}.               % "section 2" - name + number, all linked
See \\nameref{sec:method}.               % "Method" - the section title, linked
See \\hyperref[sec:method]{the method}.  % your own link text

See \\cref{sec:method}.                  % "section 2"
See \\Cref{sec:method}.                  % "Section 2"
\\end{document}`}</code></pre>
          <p>
            <code>\autoref</code> takes its words from macros such as{' '}
            <code>\sectionautorefname</code> and <code>\figureautorefname</code>. The default for
            sections is lowercase; to get &ldquo;Section 2&rdquo; add{' '}
            <code>{`\\renewcommand{\\sectionautorefname}{Section}`}</code> after loading hyperref.{' '}
            <code>cleveref</code> is more flexible (ranges, lists, capitalisation) and is the better
            choice for a new document.
          </p>

          <h3>Anchors for unnumbered sections: \phantomsection</h3>
          <p>
            With standard classes, hyperref creates an anchor for <code>\section*</code>, but
            no section number. Put <code>\addcontentsline</code> after the heading so it uses
            that target. Use <code>\nameref</code> or custom link text instead of expecting a
            numbered <code>\ref</code>. For a custom heading that does not create an anchor,
            insert <code>\phantomsection</code> at the intended destination before adding the
            contents entry:
          </p>
          <pre><code>{`\\clearpage
\\section*{Acknowledgements}\\label{sec:ack}
\\addcontentsline{toc}{section}{Acknowledgements}
See \\hyperref[sec:ack]{the acknowledgements}.`}</code></pre>

          <h3>Arbitrary targets: \hypertarget and \hyperlink</h3>
          <p>
            To link to a spot that has no counter at all, place a named target and link to it by
            name:
          </p>
          <pre><code>{`\\hypertarget{data-note}{The raw data were collected in 2025.}
...
As noted \\hyperlink{data-note}{earlier}, the data are recent.`}</code></pre>

          <h3>Links in the table of contents</h3>
          <p>
            In the table of contents only the section title is linked by default. Make the page
            number clickable too with <code>linktoc=all</code>, or only the page number with{' '}
            <code>linktoc=page</code>:
          </p>
          <pre><code>{`\\hypersetup{linktoc=all}`}</code></pre>

          {/* ── Colors and boxes ── */}
          <h2>Link Colours: colorlinks, hidelinks and Removing the Boxes</h2>
          <p>
            Out of the box hyperref draws a colored rectangle around every link: red for internal
            links, green for citations, cyan for URLs. The boxes are PDF annotations &ndash; they
            show up in viewers but <strong>are never printed</strong>. Still, most people want them
            gone. Pick one of the following:
          </p>
          <pre><code>{`% Option A: no boxes, no colors - links are invisible but still clickable
\\usepackage[hidelinks]{hyperref}

% Option B: colored link text instead of boxes (this color DOES print)
\\usepackage{xcolor}
\\usepackage{hyperref}
\\hypersetup{
  colorlinks=true,
  linkcolor=blue,       % internal links: \\ref, ToC, footnotes
  citecolor=teal,       % \\cite
  urlcolor=magenta,     % \\url and \\href
  filecolor=magenta,    % links to local files
}

% Option C: keep boxes but make them invisible
\\hypersetup{pdfborder={0 0 0}}

% Option D: black link text both on screen and in print
\\hypersetup{colorlinks=true, allcolors=black}`}</code></pre>
          <p>
            A fourth style, common in theses, is an underline instead of a box or a color:{' '}
            <code>{`\\hypersetup{pdfborderstyle={/S/U/W 1}}`}</code> draws a one-point line under
            each link. Like the boxes, it is an annotation and does not print.
          </p>
          <p>
            <code>allcolors</code> sets every link type at once. For a document that will be
            printed, the usual choice is <code>colorlinks=true</code> with dark, readable colors,
            or <code>hidelinks</code> if the links should not be visible on paper at all. Colors
            can be any <code>xcolor</code> name or definition, e.g.{' '}
            <code>{`\\definecolor{linkblue}{RGB}{0,51,153}`}</code>.
          </p>

          {/* ── Metadata ── */}
          <h2>PDF Metadata and Bookmarks with \hypersetup</h2>
          <p>
            hyperref also writes the PDF&apos;s document properties and the bookmark panel. Set
            them once in the preamble:
          </p>
          <pre><code>{`\\hypersetup{
  pdftitle={Fast Hyperlinks in LaTeX},
  pdfauthor={Ada Lovelace},
  pdfsubject={A guide to the hyperref package},
  pdfkeywords={LaTeX, hyperref, PDF},
  pdfpagemode=UseOutlines,   % open with the bookmark panel visible
  bookmarks=true,
  bookmarksopen=true,        % expand the bookmark tree
  bookmarksnumbered=true,    % show section numbers in bookmarks
  unicode=true,              % allow non-ASCII characters in metadata
}`}</code></pre>
          <p>
            If you would rather reuse <code>\title</code> and <code>\author</code>, load hyperref
            with the <code>pdfusetitle</code> option. Other useful values for{' '}
            <code>pdfpagemode</code> are <code>UseNone</code>, <code>UseThumbs</code> and{' '}
            <code>FullScreen</code>. The bookmark tree is built from the <code>.out</code> file,
            so it needs two compilation runs to be complete.
          </p>

          {/* ── Email ── */}
          <h2>Email Links</h2>
          <p>
            An email address is just a URL with the <code>mailto:</code> scheme. Use{' '}
            <code>\href</code> for the link and, if you want the address in the URL font,{' '}
            <code>\nolinkurl</code> for the visible text:
          </p>
          <pre><code>{`\\href{mailto:ada@example.edu}{ada@example.edu}
\\href{mailto:ada@example.edu}{\\nolinkurl{ada@example.edu}}
\\href{mailto:ada@example.edu?subject=Question%20about%20the%20paper}{Email the author}`}</code></pre>

          {/* ── Fragile contexts ── */}
          <h2>Separate printed headings, contents entries and bookmarks</h2>
          <p>
            A heading can have three outputs: typeset text, a table-of-contents entry and a PDF
            bookmark. A short optional title controls the contents and running headings;{' '}
            <code>\texorpdfstring</code> supplies a plain-text alternative for a PDF string.
            Neither is a general escape mechanism for arbitrary URLs. Keep a destination with
            percent signs outside moving arguments by defining it first.
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage[hidelinks]{hyperref}
\\urldef{\\dataseturl}\\url{https://example.org/data_v2.csv?name=a%20b#results}
\\begin{document}
\\tableofcontents
\\section{Results for \\texorpdfstring{$\\alpha>1$}{alpha greater than 1}}
\\label{sec:results}
Download the data.\\footnote{Source: \\dataseturl.}
\\begin{figure}[htbp]
\\centering
\\rule{3cm}{1cm}
\\caption[Dataset overview]{Dataset overview; source: \\dataseturl.}
\\label{fig:data}
\\end{figure}
See \\autoref{fig:data} in \\autoref{sec:results}.
\\end{document}`}</code></pre>
          <p>
            The percent sign in this pre-defined address is part of the URL, not a source
            comment swallowed while reading a footnote argument. The short caption keeps the
            address out of the list of figures. Ordinary figure captions do not automatically
            become PDF bookmarks; section headings normally do. Avoid assuming the contents,
            list of figures and bookmark tree are interchangeable.
          </p>
          <p>
            Compile twice, open the bookmark panel, and click the figure reference and the
            footnote URL. A clean compile proves the syntax, not that the remote resource
            exists. Check that the link annotation preserves the query and fragment as well
            as the visible label. If the viewer refuses an external link, try its permission
            settings or another viewer before rewriting working LaTeX.
          </p>
          <h2 id="special-characters">Special Characters in URLs: % and #</h2>
          <p>
            Typed directly in the body of the document, <code>\url</code> and the first argument
            of <code>\href</code> both accept <code>%</code>, <code>#</code>, <code>~</code>,{' '}
            <code>&amp;</code> and <code>_</code> as they are. The exception is when the command
            sits inside the argument of another command (a <code>\footnote</code>, a{' '}
            <code>\newcommand</code> definition, a <code>\multicolumn</code> or <code>tabularx</code> cell). There the characters are read by
            TeX before <code>\url</code> sees them. For <code>\href</code> the fix is simple:
            hyperref accepts the escaped forms <code>\%</code>, <code>\#</code>,{' '}
            <code>\&amp;</code>, <code>\_</code> and <code>\~</code> in the URL argument. For{' '}
            <code>\url</code> in such a place, define the address once with{' '}
            <code>\urldef</code> and use the resulting command:
          </p>
          <pre><code>{`% Fine in running text:
\\url{https://example.org/~ada/report_v2.pdf#page=3}
\\href{https://example.org/search?q=latex&lang=en}{search}

% Inside another command's argument, escape in \\href:
\\newcommand{\\homepage}{\\href{https://example.org/\\~ada/a\\_b.html\\#top}{home}}
Data at 100\\% quality.\\footnote{\\href{https://example.org/?x=1\\&y=2}{source}}

% For \\url, pre-define the address with \\urldef (in the preamble or body)
\\urldef{\\datalink}\\url{https://example.org/~ada/report_v2.pdf#page=3}
\\footnote{See \\datalink.}`}</code></pre>

          {/* ── beamer ── */}
          <h2>Common Errors</h2>
          <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Message</th>
                <th>Cause</th>
                <th>Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><em>Package cleveref Error: cleveref must be loaded after hyperref!</em></td>
                <td>Load order: <code>cleveref</code> came first</td>
                <td>Move <code>{`\\usepackage{cleveref}`}</code> below <code>{`\\usepackage{hyperref}`}</code></td>
              </tr>
              <tr>
                <td>Links missing or <code>\autoref</code> names wrong after adding a package</td>
                <td>A package loaded after hyperref redefined <code>\section</code>, <code>\caption</code> or <code>\footnote</code></td>
                <td>Load hyperref last (except cleveref, glossaries, bookmark, hypcap, algorithm)</td>
              </tr>
              <tr>
                <td><em>Illegal parameter number in definition of \Hy@tempa</em></td>
                <td><code>#</code> in a <code>\url</code> inside <code>\footnote</code> or another command&apos;s argument</td>
                <td>Use <code>{`\\href{...\\#...}{text}`}</code> or <code>\urldef</code> (see <a href="#special-characters">special characters</a>)</td>
              </tr>
              <tr>
                <td><em>File ended while scanning use of \@footnotetext</em></td>
                <td><code>%</code> in a URL inside a footnote starts a comment and swallows the closing brace</td>
                <td>Escape it as <code>\%</code> in <code>\href</code>, or <code>\urldef</code> the address</td>
              </tr>
              <tr>
                <td>Overfull <code>\hbox</code>, URL sticks into the margin</td>
                <td>The URL has no allowed break point</td>
                <td><code>{`\\usepackage{xurl}`}</code> after hyperref</td>
              </tr>
              <tr>
                <td><em>Token not allowed in a PDF string (Unicode): removing `math shift&apos;</em></td>
                <td>Math or a command in a section title that goes into the bookmarks</td>
                <td>Wrap it in <code>{`\\texorpdfstring{TeX}{plain text}`}</code></td>
              </tr>
              <tr>
                <td><em>destination with the same identifier (name{'{'}page.1{'}'}) has been already used, duplicate ignored</em></td>
                <td>Two pages share the same number, e.g. the title page and the first page of the body</td>
                <td>Use <code>\pagenumbering</code> to switch styles (roman front matter, arabic body), or <code>{`\\hypersetup{pageanchor=false}`}</code> around the unnumbered pages</td>
              </tr>
              <tr>
                <td><em>Option clash for package hyperref</em></td>
                <td>hyperref already loaded by the class or another package with different options</td>
                <td>Remove the options from <code>\usepackage</code> and use <code>\hypersetup</code>, or <code>\PassOptionsToPackage</code> before <code>\documentclass</code></td>
              </tr>
              <tr>
                <td><em>Rerun to get /PageLabels entry</em> or <em>outlines (.out) file has changed</em></td>
                <td>Links and bookmarks need a second pass</td>
                <td>Compile again</td>
              </tr>
              <tr>
                <td>Links jump to the wrong place</td>
                <td>Missing anchor, often an unnumbered section or a float</td>
                <td>Add <code>\phantomsection</code>; put <code>\label</code> after <code>\caption</code></td>
              </tr>
              <tr>
                <td>Link text is cut off at a line break</td>
                <td>Using <code>latex</code> + <code>dvips</code></td>
                <td>Load <code>breakurl</code> after hyperref, or switch to pdfLaTeX</td>
              </tr>
            </tbody>
          </table>
          </div>

          {/* ── Complete example ── */}
          <h2>Complete Example</h2>
          <pre><code>{`\\documentclass{article}
\\usepackage[hyphens]{url}
\\usepackage{xcolor}
\\usepackage{hyperref}
\\usepackage{cleveref}

\\hypersetup{
  colorlinks=true,
  linkcolor=blue!60!black,
  citecolor=green!50!black,
  urlcolor=magenta!70!black,
  linktoc=all,
  pdftitle={Hyperlinks in LaTeX},
  pdfauthor={Ada Lovelace},
  pdfkeywords={LaTeX, hyperref},
  bookmarksnumbered=true,
}
\\renewcommand{\\sectionautorefname}{Section}
\\urlstyle{same}

\\title{Hyperlinks in LaTeX}
\\author{Ada Lovelace\\\\ \\href{mailto:ada@example.edu}{\\nolinkurl{ada@example.edu}}}

\\begin{document}
\\maketitle
\\tableofcontents

\\section{Introduction}\\label{sec:intro}
The \\texttt{hyperref} manual lives on
\\href{https://ctan.org/pkg/hyperref}{CTAN}; the plain address is
\\url{https://ctan.org/pkg/hyperref}. Results follow in \\cref{sec:results}.

\\section{Results}\\label{sec:results}
As promised in \\autoref{sec:intro}, see \\nameref{sec:intro} and
\\hyperref[sec:intro]{the opening section}.

\\clearpage
\\section*{Acknowledgements}
\\label{sec:ack}
\\addcontentsline{toc}{section}{Acknowledgements}
Thanks to everyone who reads the manual before asking.
See \\hyperref[sec:ack]{the acknowledgements}.
\\end{document}`}</code></pre>
          <p>
            Compile twice, then test the contents and &ldquo;Results&rdquo; links in a PDF viewer.
            Compilation does not check external websites. Unresolved references need consistent
            labels and the auxiliary files from the previous run.
          </p>

          {/* ── Quick reference ── */}
          <h2>Frequently Asked Questions</h2>
          {faq.map(({ question, answer }) => (
            <section key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </section>
          ))}

          <h2>Next Steps</h2>
          <ul>
            <li><Link href="/learn/table-of-contents">Table of Contents in LaTeX</Link> &ndash; A clickable contents with <code>linktoc</code>, <code>\phantomsection</code> and <code>\texorpdfstring</code></li>
            <li><Link href="/learn/footnotes">LaTeX Footnotes</Link> &ndash; Footnotes in tables, headings and captions, including the <code>hyperfootnotes</code> option</li>
            <li><Link href="/learn/comments">LaTeX Comments</Link> &ndash; Single-line, multi-line and block comments, plus todo notes</li>
            <li><Link href="/learn/colors">Using Colors in LaTeX</Link> &ndash; Define the xcolor names you use for <code>linkcolor</code> and <code>urlcolor</code></li>
          </ul>

          {/* ── Free LaTeX Tools ── */}
          <h2>Documentation and a place to test</h2>
          <p>
            Consult the <a href="https://ctan.org/pkg/hyperref">hyperref documentation</a> and{' '}
            <a href="https://ctan.org/pkg/url">url documentation</a> for supported options.
            Test a complete example in <a href="https://tools.useoctree.com/tools/latex-preview">LaTeX Preview</a>,
            then check the PDF with your final document class.
          </p>

          <div className="not-prose mt-12 p-6 bg-primary/5 rounded-lg border border-primary/10">
            <h3 className="text-lg font-semibold mb-2">Fix hyperref problems faster with AI</h3>
            <p className="text-muted-foreground mb-4">
              Open the example in Octree, compile it, and use AI chat to ask about package order
              or a warning from your document. Check the resulting PDF links before sharing it.
            </p>
            <Link
              href="https://app.useoctree.com"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants()}
            >
              Open Octree →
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
