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

const breadcrumbs = getLearnBreadcrumbs('Font Size in LaTeX', 'font-size')
const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs)

const page = {
  slug: 'font-size',
  title: 'Font Size in LaTeX: \\tiny to \\Huge, Document Size and Custom Sizes',
  seoTitle: 'Font Size in LaTeX: \\tiny to \\Huge and \\fontsize',
  description: 'Change LaTeX font size with class options, tiny to Huge and fontsize. Test paragraph grouping, baseline spacing and scalable fonts.',
  keywords: 'latex font size, font size latex, text size latex, latex text size, size latex font, latex font size commands, latex change font size, latex tiny, latex huge, latex large, latex small, latex normalsize, latex fontsize selectfont, fontsize latex, latex 12pt, latex 14pt, extsizes, extarticle, scrartcl fontsize, latex caption font size, latex footnote size, latex section font size, latex math font size, beamer font size, relsize, latex font shape not available',
}

/** Last content update, used for dateModified in the article schema. */
const LAST_UPDATED = '2026-12-01'

/** The ten size commands: point size and baseline skip at 10pt, 11pt and 12pt. */
const sizes: { cmd: string; pt10: string; pt11: string; pt12: string; render: number }[] = [
  { cmd: '\\tiny', pt10: '5 / 6', pt11: '6 / 7', pt12: '6 / 7', render: 5 },
  { cmd: '\\scriptsize', pt10: '7 / 8', pt11: '8 / 9.5', pt12: '8 / 9.5', render: 7 },
  { cmd: '\\footnotesize', pt10: '8 / 9.5', pt11: '9 / 11', pt12: '10 / 12', render: 8 },
  { cmd: '\\small', pt10: '9 / 11', pt11: '10 / 12', pt12: '10.95 / 13.6', render: 9 },
  { cmd: '\\normalsize', pt10: '10 / 12', pt11: '10.95 / 13.6', pt12: '12 / 14.5', render: 10 },
  { cmd: '\\large', pt10: '12 / 14', pt11: '12 / 14', pt12: '14.4 / 18', render: 12 },
  { cmd: '\\Large', pt10: '14.4 / 18', pt11: '14.4 / 18', pt12: '17.28 / 22', render: 14.4 },
  { cmd: '\\LARGE', pt10: '17.28 / 22', pt11: '17.28 / 22', pt12: '20.74 / 25', render: 17.28 },
  { cmd: '\\huge', pt10: '20.74 / 25', pt11: '20.74 / 25', pt12: '24.88 / 30', render: 20.74 },
  { cmd: '\\Huge', pt10: '24.88 / 30', pt11: '24.88 / 30', pt12: '24.88 / 30', render: 24.88 },
]

const faq: FaqItem[] = [
  {
    "question": "How do I change the font size in LaTeX?",
    "answer": "Use a class option such as \\documentclass[12pt]{article} for the document, {\\large text} for a passage, or \\fontsize{14}{19}\\selectfont for a custom size with a scalable font."
  },
  {
    "question": "Why does large text affect the following paragraph?",
    "answer": "Size commands are declarations. Write {\\large text}, not \\large{text}, so the declaration is inside the group. End a resized paragraph with \\par before closing that group."
  },
  {
    "question": "Why does a custom size have the wrong line spacing?",
    "answer": "The paragraph may end after its size group closes, or an existing line-spread multiplier may change the effective baseline. Test a wrapping paragraph, not just a single word, in the final template."
  },
  {
    "question": "Can the standard article class use 14pt as its base size?",
    "answer": "Its standard base options are 10pt, 11pt and 12pt. Use extarticle for its supported larger sizes or a class such as scrartcl with a fontsize option; follow publisher restrictions before switching classes."
  }
]
export default async function LaTeXFontSizePage() {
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
          <h1>Font Size in LaTeX: \tiny to \Huge, Document Size and Custom Sizes</h1>
          <p className="text-sm text-muted-foreground">Updated December 1, 2026</p>

          <div className="not-prose my-6 p-6 rounded-lg border bg-muted/40 break-words">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">Quick answer</p>
            <ul className="space-y-2 text-base list-disc pl-5">
              <li>
                <strong>Whole document:</strong> <code>{`\\documentclass[12pt]{article}`}</code>{' '}
                (standard classes: 10pt, 11pt or 12pt).
              </li>
              <li>
                <strong>A passage:</strong> <code>{`{\\large text}`}</code>, with the command inside
                the braces. The ten sizes are <code>\tiny</code>, <code>\scriptsize</code>,{' '}
                <code>\footnotesize</code>, <code>\small</code>, <code>\normalsize</code>,{' '}
                <code>\large</code>, <code>\Large</code>, <code>\LARGE</code>, <code>\huge</code>,{' '}
                <code>\Huge</code>.
              </li>
              <li>
                <strong>An exact size:</strong> <code>{`{\\fontsize{14}{17}\\selectfont text}`}</code>{' '}
                with <code>{`\\usepackage{lmodern}`}</code>.
              </li>
              <li>
                <strong>14pt and up:</strong> <code>{`\\documentclass[14pt]{extarticle}`}</code>{' '}
                (8&ndash;20pt), or <code>{`\\documentclass[fontsize=13pt]{scrartcl}`}</code> for any size.
              </li>
            </ul>
          </div>
          <p className="lead">
            Use a class option for the document, a grouped size declaration for a passage,
            and <code>\fontsize</code> for an exact size. Start with the command table, then
            copy a complete example to check the result in a PDF. Keep a publisher&apos;s
            class settings unless its instructions explicitly allow changes.
          </p>

          <h2>Text Size in LaTeX: The Ten Size Commands</h2>
          <p>
            To change text size in LaTeX, use one of the ten size commands. They are{' '}
            <em>declarations</em>, not commands with an argument: each one switches the size for
            everything that follows until the end of the current group, so you put the command
            inside braces together with the text.
          </p>
          <pre><code>{`\\documentclass{article}
\\begin{document}

{\\tiny tiny} {\\scriptsize scriptsize} {\\footnotesize footnotesize}
{\\small small} {\\normalsize normalsize} {\\large large}
{\\Large Large} {\\LARGE LARGE} {\\huge huge} {\\Huge Huge}

\\end{document}`}</code></pre>
          <p>
            The commands are relative: <code>\large</code> means one step above the body size, so
            its point size depends on the class option. The table shows each size rendered at its
            10pt value using your browser font, not a LaTeX rendering. The numeric columns give
            the standard class definitions for <code>article</code>,{' '}
            <code>report</code> and <code>book</code>. The second number in each cell is the baseline
            skip, the distance from one line to the next.
          </p>
          <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Command</th>
                <th>Browser approximation</th>
                <th>10pt (default)</th>
                <th>11pt</th>
                <th>12pt</th>
              </tr>
            </thead>
            <tbody>
              {sizes.map((row) => (
                <tr key={row.cmd}>
                  <td><code>{row.cmd}</code></td>
                  <td style={{ fontSize: `${row.render}pt`, lineHeight: 1.2, whiteSpace: 'nowrap' }}>Sample text</td>
                  <td>{row.pt10}</td>
                  <td>{row.pt11}</td>
                  <td>{row.pt12}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          <p>
            The odd-looking numbers (10.95, 14.4, 17.28, 20.74, 24.88) are powers of 1.2 times
            10pt (10.95 is the half step, 1.2<sup>0.5</sup>). They are the sizes Donald Knuth prepared for Computer Modern, and the standard
            classes stick to them so that every size has a real font behind it. Note that at
            12pt, <code>\huge</code> and <code>\Huge</code> are the same size: the scale tops out
            at 24.88pt.
          </p>

          <h2>LaTeX Font Size for the Whole Document: Class Options</h2>
          <p>
            The document font size is a class option. The standard classes accept{' '}
            <code>10pt</code> (the default), <code>11pt</code> and <code>12pt</code>:
          </p>
          <pre><code>{`\\documentclass[12pt]{article}
% or: \\documentclass[11pt, a4paper]{report}
% or: \\documentclass[10pt, twocolumn]{book}
\\begin{document}
Body text is 12pt; headings and footnotes scale with it.
\\end{document}`}</code></pre>
          <p>
            Changing this option updates the class-defined sizes for body text, headings,
            footnotes and captions, although some large sizes stay unchanged. For most documents this is the only
            font-size setting that needs to change. Anything other than those three values is
            ignored by the standard classes with only an <em>Unused global option(s)</em> warning, which is the source of many &ldquo;why is my
            14pt option not working&rdquo; questions.
          </p>

          <h2>Font Size Above 12pt: extarticle and scrartcl</h2>
          <p>
            For a base size outside 10&ndash;12pt, the <code>extsizes</code> bundle provides
            drop-in replacements for the standard classes: <code>extarticle</code>,{' '}
            <code>extreport</code>, <code>extbook</code> and <code>extletter</code>. They accept{' '}
            <code>8pt</code>, <code>9pt</code>, <code>10pt</code>, <code>11pt</code>,{' '}
            <code>12pt</code>, <code>14pt</code>, <code>17pt</code> and <code>20pt</code>:
          </p>
          <pre><code>{`\\documentclass[14pt]{extarticle}
\\begin{document}
Body text is now 14pt. {\\large This passage is larger.}
\\end{document}`}</code></pre>
          <p>
            The KOMA-Script classes (<code>scrartcl</code>, <code>scrreprt</code>,{' '}
            <code>scrbook</code>) accept any size through the <code>fontsize=</code> option, not
            just fixed steps:
          </p>
          <pre><code>{`\\RequirePackage{fix-cm}
\\documentclass[fontsize=13pt,DIV=12]{scrartcl}
\\usepackage{lmodern}
\\begin{document}
Body text is 13pt. {\\small This passage uses the smaller size.}
\\end{document}`}</code></pre>
          <p>
            The <code>memoir</code> class provides additional size options, with its larger sizes
            requiring the <code>extrafontsizes</code> option. If you
            already use KOMA-Script or memoir, prefer their option over <code>extsizes</code>.
          </p>

          <h2>Scoping a Size Change: Braces vs Environments</h2>
          <p>
            Because the size commands are declarations, how far they reach depends on where you put
            them. There are three patterns:
          </p>
          <pre><code>{`% 1. Braces: the change ends at the closing brace
This is normal, {\\large this is large}, and this is normal again.

% 2. Environment form: the same, but clearer for multi-paragraph blocks
\\begin{small}
A long quotation or note set in small type. Several paragraphs
can go here.
\\end{small}

% 3. Bare declaration: lasts until the end of the enclosing group,
%    e.g. the rest of a table cell, a footnote, or the whole document
\\small
Everything from here on is small...
\\normalsize
...until it is explicitly reset.`}</code></pre>
          <p>
            A very common mistake is to write <code>{`\\large{text}`}</code> as if{' '}
            <code>\large</code> took an argument. It compiles, but the braces only group the word{' '}
            <em>text</em>; the <code>\large</code> itself was issued <em>outside</em> them and
            stays active for the rest of the paragraph or group. Always put the command{' '}
            <em>inside</em> the braces: <code>{`{\\large text}`}</code>.
          </p>
          <p>
            One more subtlety: line spacing is decided when a paragraph ends. If you enlarge only
            part of a paragraph, the lines keep the normal baseline skip and the large text may
            collide with the line above. For a whole paragraph in a different size, end the
            paragraph inside the group with <code>\par</code> or a blank line. The environment
            form does not do this for you either, so leave a blank line before{' '}
            <code>\end</code>:
          </p>
          <pre><code>{`{\\Large A heading-like paragraph in Large type.\\par}

\\begin{Large}
The environment form needs the blank line too.

\\end{Large}`}</code></pre>

          <h2>Custom Size of the LaTeX Font: \fontsize and \selectfont</h2>
          <p>
            When you need a size that is not on the ten-step scale, use{' '}
            <code>{`\\fontsize{size}{baselineskip}\\selectfont`}</code>. The first argument is the
            font size, the second the distance between baselines; a baseline skip of about
            1.2&times; the size matches LaTeX&apos;s own defaults. Nothing happens until{' '}
            <code>\selectfont</code> is called:
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage{lmodern}   % scalable fonts: any size works
\\begin{document}

{\\fontsize{14}{17}\\selectfont This is exactly 14pt text on a 17pt
baseline, and it wraps correctly across lines.\\par}

{\\fontsize{40}{48}\\selectfont Poster}

\\end{document}`}</code></pre>
          <p>
            Units are optional and default to points; <code>{`\\fontsize{14pt}{17pt}`}</code> is the
            same as <code>{`\\fontsize{14}{17}`}</code>. The <code>lmodern</code> line matters: the
            default Computer Modern fonts exist only at fixed sizes, so a request for 15pt gets
            substituted with 14.4pt and a warning (see <em>Common Errors</em> below; 14pt is close
            enough to 14.4pt that LaTeX substitutes it silently). Latin Modern
            is the same design in a scalable format.
          </p>

          <h3>Verify the baseline, not just the letter height</h3>
          <p>
            A size change has two independent results: glyph size and baseline spacing.
            A short sample on one line cannot show whether the second is correct. Test a
            wrapping paragraph inside a narrow box, ending it before the size group closes.
            The following example deliberately produces several lines without manual line breaks.
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage{lmodern}
\\begin{document}
\\noindent\\begin{minipage}{0.55\\linewidth}
{\\fontsize{14}{19}\\selectfont
This paragraph is deliberately long enough to wrap. Its baseline spacing
is selected while the paragraph ends, so the lines retain the intended
nineteen-point baseline distance inside this narrow panel.\\par}
Normal text resumes at the class size after the group.
\\end{minipage}
\\end{document}`}</code></pre>
          <p>
            Move the closing brace after <code>\par</code>, not before it. A declaration
            outside the group can leak into later text; a paragraph ended outside the group
            can instead use the restored spacing. These are different bugs with different
            fixes. Tall inline material can still increase individual line distances, so
            baseline spacing is not a promise that every possible formula fits unchanged.
          </p>
          <p>
            Existing line-spread settings also matter: <code>\linespread</code> supplies a
            multiplier applied when a font is selected. Test custom sizes in the final
            template rather than assuming the second <code>\fontsize</code> argument is the
            final measured separation under every spacing package. For a required double-spaced
            manuscript, use the template&apos;s spacing controls instead of shrinking the font
            to force a page limit.
          </p>

          <h2>Font Size for Specific Elements</h2>
          <p>
            Most parts of a document have a size baked into the class. Each one has a clean way to
            override it.
          </p>

          <h3>Captions</h3>
          <p>
            Load the <code>caption</code> package and pass the size as an option. Separate
            settings exist for the label (&ldquo;Figure 1:&rdquo;) and the text. This complete
            example uses a rectangle, so no image file is needed:
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage[font=small, labelfont=bf]{caption}
\\begin{document}
\\begin{figure}[htbp]
\\centering
\\rule{4cm}{1cm}
\\caption{A small caption with a bold label.}
\\end{figure}
\\end{document}`}</code></pre>

          <h3>Footnotes</h3>
          <p>
            Footnotes are set in <code>\footnotesize</code>. To make every footnote larger or
            smaller, redefine that command once in the preamble:
          </p>
          <pre><code>{`\\renewcommand{\\footnotesize}{\\small}   % larger footnotes
\\renewcommand{\\footnotesize}{\\scriptsize}  % smaller footnotes`}</code></pre>
          <p>
            Be aware that <code>\footnotesize</code> is also used elsewhere by some classes and
            packages, so this change may reach further than
            the footnotes. See <Link href="/learn/footnotes">LaTeX Footnotes</Link> for the other
            footnote settings.
          </p>

          <h3>Headers and footers</h3>
          <p>
            With <code>fancyhdr</code>, the header and footer fields are ordinary text, so a size
            declaration at the start of each field is all it takes:
          </p>
          <pre><code>{`\\usepackage{fancyhdr}
\\pagestyle{fancy}
\\fancyhf{}
\\fancyhead[L]{\\small\\itshape Font Sizes in LaTeX}
\\fancyhead[R]{\\small\\thepage}
\\fancyfoot[C]{\\footnotesize Draft -- do not distribute}`}</code></pre>

          <h3>Section titles</h3>
          <p>
            The <code>titlesec</code> package changes heading formats. Its starred form keeps the
            standard layout and only swaps the font:
          </p>
          <pre><code>{`\\usepackage{titlesec}
\\titleformat*{\\section}{\\large\\bfseries}
\\titleformat*{\\subsection}{\\normalsize\\bfseries}
\\titleformat*{\\subsubsection}{\\normalsize\\itshape}

% Full control, including an exact size via \\fontsize:
\\titleformat{\\section}
  {\\fontsize{16}{19}\\selectfont\\bfseries}{\\thesection}{1em}{}`}</code></pre>
          <p>
            The <code>sectsty</code> package does the same job with{' '}
            <code>{`\\sectionfont{\\large}`}</code>, and KOMA-Script classes have{' '}
            <code>{`\\setkomafont{section}{\\large\\bfseries}`}</code> built in. Do not load{' '}
            <code>titlesec</code> with KOMA or <code>memoir</code>; use their own mechanisms.
          </p>

          <h3>Title, author and date</h3>
          <p>
            The arguments of <code>\title</code> and <code>\author</code> accept size commands
            directly: <code>{`\\title{\\Huge A Big Title}`}</code> or{' '}
            <code>{`\\author{\\large Ada Lovelace}`}</code>. The <code>titling</code> package offers
            a tidier hook, <code>{`\\pretitle{\\begin{center}\\LARGE}`}</code>.
          </p>

          <h2>Font Size in Math Mode</h2>
          <p>
            Math has its own size system. Every math expression is set in one of four styles:{' '}
            <code>\displaystyle</code> (displayed equations), <code>\textstyle</code> (inline
            math), <code>\scriptstyle</code> (first-level subscripts and superscripts) and{' '}
            <code>\scriptscriptstyle</code> (nested scripts). You can force any of them:
          </p>
          <pre><code>{`$\\displaystyle \\sum_{i=1}^{n} x_i$   % inline math with display-size limits
$\\textstyle \\frac{a}{b}$            % a small fraction in a display
$\\scriptstyle x + y$                % script-size math`}</code></pre>
          <p>
            The text size commands do <strong>not</strong> work inside math mode:{' '}
            <code>{`$\\small x$`}</code> produces the warning <em>Command \small invalid in math
            mode</em> and changes nothing. Apply the size command <em>around</em> the math
            instead; the math fonts follow the surrounding text size:
          </p>
          <pre><code>{`{\\small $E = mc^2$}            % small math, inline
{\\footnotesize \\[ E = mc^2 \\]}  % small displayed equation`}</code></pre>
          <p>
            To change the script sizes globally, use <code>\DeclareMathSizes</code> in the
            preamble. It takes the text size it applies to, then the sizes for text, script and
            scriptscript style. The defaults for a 10pt document are 10/10/7/5:
          </p>
          <pre><code>{`% For 10pt body text, use 7.5pt scripts and 6pt nested scripts
\\DeclareMathSizes{10}{10}{7.5}{6}

% Must be declared for each body size you use, e.g. in a 12pt document:
\\DeclareMathSizes{12}{12}{8}{6}`}</code></pre>

          <h2>Common Errors</h2>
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
                <td><em>Font shape `OT1/cmr/m/n&apos; in size &lt;15&gt; not available, size &lt;14.4&gt; substituted</em></td>
                <td>Computer Modern is only available at fixed sizes; <code>\fontsize</code> asked for one in between</td>
                <td>Load <code>{`\\usepackage{lmodern}`}</code>, or put <code>{`\\RequirePackage{fix-cm}`}</code> before <code>\documentclass</code>, or use <code>anyfontsize</code></td>
              </tr>
              <tr>
                <td><em>Command \small invalid in math mode</em></td>
                <td>A text size command inside <code>$...$</code> or a display</td>
                <td>Move it outside: <code>{`{\\small $x$}`}</code>, or use <code>\scriptstyle</code> for the math itself</td>
              </tr>
              <tr>
                <td><code>14pt</code> class option has no effect</td>
                <td>The standard classes only know 10pt, 11pt and 12pt</td>
                <td>Use <code>extarticle</code>, a KOMA class with <code>fontsize=14pt</code>, or <code>memoir</code></td>
              </tr>
              <tr>
                <td>Text stays large after <code>{`\\large{word}`}</code></td>
                <td>The command is outside the braces, so it applies to the rest of the group</td>
                <td>Write <code>{`{\\large word}`}</code></td>
              </tr>
              <tr>
                <td><code>\fontsize</code> changes nothing</td>
                <td>Missing <code>\selectfont</code></td>
                <td><code>{`\\fontsize{14}{17}\\selectfont`}</code></td>
              </tr>
              <tr>
                <td>Enlarged words overlap the line above</td>
                <td>Baseline skip is fixed per paragraph, and the paragraph ended outside the group</td>
                <td>Put <code>\par</code> or a blank line inside the group (also in the environment form)</td>
              </tr>
              <tr>
                <td><code>\huge</code> and <code>\Huge</code> look the same</td>
                <td>At 12pt both map to 24.88pt, the top of the scale</td>
                <td>Use <code>\fontsize</code> with <code>lmodern</code> for anything larger</td>
              </tr>
            </tbody>
          </table>
          </div>

          <h2>Complete Example</h2>
          <pre><code>{`\\documentclass[12pt]{article}
\\usepackage{lmodern}
\\usepackage[font=small, labelfont=bf]{caption}
\\usepackage{fancyhdr}
\\setlength{\\headheight}{14pt}
\\usepackage{titlesec}
\\usepackage{relsize}

% Headings one step larger than the body, in bold
\\titleformat*{\\section}{\\Large\\bfseries}
\\titleformat*{\\subsection}{\\large\\bfseries}

% Small running header, footnote-size page number
\\pagestyle{fancy}
\\fancyhf{}
\\fancyhead[L]{\\small\\itshape Font sizes in LaTeX}
\\fancyfoot[C]{\\footnotesize\\thepage}

% Slightly larger math scripts for a 12pt body
\\DeclareMathSizes{12}{12}{9}{7}

\\title{\\Huge Font Sizes}
\\author{\\large Ada Lovelace}
\\date{\\normalsize \\today}

\\begin{document}
\\maketitle

\\section{Relative sizes}
The body is 12pt. {\\small This sentence is small,} {\\large this one is
large,} and this one is back to normal. A footnote keeps its own
size.\\footnote{Set in the footnotesize setting, 10pt here.}

\\begin{footnotesize}
A whole paragraph in footnote size, with the matching line spacing,
because the blank line ends the paragraph inside the group.

\\end{footnotesize}

\\section{Exact sizes}
{\\fontsize{15}{18}\\selectfont This paragraph is exactly 15pt on an
18pt baseline, which is not one of the ten standard steps.\\par}

\\subsection{Relative to the current size}
Prices: 10\\,{\\smaller EUR} and {\\Large 10\\,{\\smaller EUR}} scale together.

\\subsection{Math}
Inline $E = mc^2$, then {\\small $E = mc^2$} in small, and
$\\displaystyle \\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}$ with display-size limits.

\\begin{table}[htbp]
  \\centering
  \\caption{The caption is small and its label bold, via the caption package.}
  \\begin{tabular}{lr}
    Size & Points \\\\
    \\hline
    \\verb|\\small| & 10.95 \\\\
    \\verb|\\large| & 14.4 \\\\
  \\end{tabular}
\\end{table}

\\end{document}`}</code></pre>


          <h2>Frequently Asked Questions</h2>
          {faq.map(({ question, answer }) => (
            <section key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </section>
          ))}

          <h2>Next Steps</h2>
          <p>For baseline spacing, see <Link href="/learn/spacing">spacing in LaTeX</Link>.
            Continue with these related typography settings:</p>
          <ul>
            <li><Link href="/learn/bold-italics-underline">Bold, Italics &amp; Underline</Link> &ndash; Font weight and shape commands that combine with the size commands</li>
            <li><Link href="/learn/page-size-margins">Page Size &amp; Margins</Link> &ndash; Paper size and margins with the geometry package</li>
            <li><Link href="/learn/footnotes">LaTeX Footnotes</Link> &ndash; Footnote numbering, placement and spacing</li>
          </ul>

          <h2>Documentation and a place to test</h2>
          <p>
            Consult the <a href="https://www.latex-project.org/help/documentation/fntguide.pdf">LaTeX font selection guide documentation</a> and{' '}
            <a href="https://ctan.org/pkg/extsizes">extsizes documentation</a> for supported options.
            Test a complete example in <a href="https://tools.useoctree.com/tools/latex-preview">LaTeX Preview</a>,
            then check the PDF with your final document class.
          </p>

          <div className="not-prose mt-12 p-6 bg-primary/5 rounded-lg border border-primary/10">
            <h3 className="text-lg font-semibold mb-2">Try your font size settings in Octree</h3>
            <p className="text-muted-foreground mb-4">
              Try these complete examples in Octree, then compare the compiled PDF before and
              after changing the class option or a local size declaration.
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
