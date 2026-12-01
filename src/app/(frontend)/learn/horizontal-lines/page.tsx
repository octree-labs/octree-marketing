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

const breadcrumbs = getLearnBreadcrumbs('Horizontal Line in LaTeX', 'horizontal-lines')
const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs)

const page = {
  slug: 'horizontal-lines',
  title: 'Horizontal Line in LaTeX: \\hrule, \\rule, \\hrulefill and \\noindent',
  seoTitle: 'Horizontal Line in LaTeX: \\hrule, \\rule, \\hrulefill',
  description: 'Draw a LaTeX horizontal line with rule, hrule or hrulefill. Fix list widths, table rules and dividers stranded at page breaks.',
  keywords: 'horizontal line latex, latex horizontal line, horizontal line in latex, horizontal line in text latex, latex horizontal line in text, latex line in text, latex noindent rule, latex rule linewidth, latex horizontal rule, latex hrule, latex rule, latex hrulefill, latex line across page, latex draw line, latex dashed line, latex colored line, latex hline, booktabs toprule midrule bottomrule, latex signature line, latex headrulewidth, misplaced noalign, latex vertical line',
}

/** Last content update, used for dateModified in the article schema. */
const LAST_UPDATED = '2026-12-01'

const faq: FaqItem[] = [
  {
    "question": "How do I draw a full-width horizontal line in LaTeX?",
    "answer": "Use \\par\\noindent\\rule{\\linewidth}{0.4pt}\\par. It needs no package, respects the current line width, and ends the paragraph so following text cannot overflow beside the rule."
  },
  {
    "question": "Why does my horizontal line overflow a list or panel?",
    "answer": "Use \\linewidth, not the outer \\textwidth, and remove paragraph indentation with \\noindent. A list inside a minipage narrows the available line width again."
  },
  {
    "question": "How do I keep a divider with the next paragraph?",
    "answer": "Reserve space with \\Needspace from needspace before the divider, then use \\nopagebreak after its paragraph. Test near a page boundary; an unbreakable minipage needs a different layout."
  },
  {
    "question": "Can I use hline outside a table?",
    "answer": "No. Use \\rule or \\hrule for text dividers. Use \\hline at a row boundary in tabular, or booktabs rules for a table with deliberate spacing."
  }
]
export default async function LaTeXHorizontalLinesPage() {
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
          <h1>Horizontal Line in LaTeX: \hrule, \rule, \hrulefill and \noindent</h1>
          <p className="text-sm text-muted-foreground">Updated December 1, 2026</p>

          <div className="not-prose my-6 p-6 rounded-lg border bg-muted/40 break-words">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">Quick answer</p>
            <ul className="space-y-2 text-base list-disc pl-5">
              <li>
                <strong>Full-width line:</strong> <code>{`\\noindent\\rule{\\linewidth}{0.4pt}`}</code>{' '}
                on its own line between paragraphs. No package needed.
              </li>
              <li>
                <strong>Quickest divider:</strong> <code>\hrule</code>, a TeX primitive that only works
                between paragraphs.
              </li>
              <li>
                <strong>Line in text:</strong> <code>{`\\rule{3cm}{0.4pt}`}</code> for a fixed length, or{' '}
                <code>\hrulefill</code> (<code>\dotfill</code> for dots) to fill the rest of the line.
              </li>
              <li>
                <strong>Tables:</strong> <code>\hline</code> and <code>{`\\cline{2-3}`}</code>, or{' '}
                <code>\toprule</code>, <code>\midrule</code>, <code>\bottomrule</code> with{' '}
                <code>{`\\usepackage{booktabs}`}</code>.
              </li>
              <li>
                <strong>Why <code>\noindent</code>:</strong> without it the paragraph indent pushes a
                full-width rule into the right margin (<em>Overfull \hbox</em>).
              </li>
            </ul>
          </div>


          {/* ── Three commands ── */}
          <h2>LaTeX Horizontal Line: \hrule, \rule and \hrulefill</h2>
          <p>
            These three commands differ in their allowed contexts and how they set the line length:
          </p>
          <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Command</th>
                <th>Where it works</th>
                <th>Length</th>
                <th>Thickness</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>\hrule</code></td><td>Between paragraphs only</td><td>Full width, or <code>width 5cm</code></td><td><code>height 1pt</code> (default 0.4pt)</td></tr>
              <tr><td><code>{`\\rule{w}{t}`}</code></td><td>Anywhere, like a word</td><td>First argument</td><td>Second argument</td></tr>
              <tr><td><code>\hrulefill</code></td><td>Inside a line of text</td><td>Whatever space is left</td><td>Fixed at 0.4pt</td></tr>
            </tbody>
          </table>
          </div>

          <h3>\hrule: a line between paragraphs</h3>
          <p>
            <code>\hrule</code> is a TeX primitive. It takes no braces; its dimensions are given
            as optional keywords, and it only works in <em>vertical mode</em>, i.e. between
            paragraphs. If you type it in the middle of a sentence TeX ends the paragraph first,
            which is why it sometimes appears to add a blank line:
          </p>
          <pre><code>{`Some text before the line.

\\hrule                         % 0.4pt thick, full column width
\\hrule height 1pt              % thicker
\\hrule height 0.4pt width 5cm  % shorter (left aligned)

Some text after the line.`}</code></pre>
          <p>
            Because <code>\hrule</code> lives outside paragraphs, it cannot be centred and does
            not respond to <code>\centering</code>. For anything but a quick full-width divider,
            use <code>\rule</code>.
          </p>

          <h3>\rule: a line inside text</h3>
          <p>
            <code>{`\\rule[raise]{width}{thickness}`}</code> is the LaTeX command. It produces
            a box, so it behaves like a word: it sits on the baseline, it can be centred, colored
            and placed inside a table cell. A full-width line needs <code>\noindent</code>,
            otherwise the paragraph indent pushes it past the margin and you get an{' '}
            <em>Overfull \hbox</em> warning:
          </p>
          <pre><code>{`\\noindent\\rule{\\linewidth}{0.4pt}   % full width, standard thickness
\\noindent\\rule{\\textwidth}{1pt}      % thicker
\\rule{3cm}{0.4pt}                    % short, inline
\\rule[0.5ex]{2cm}{0.4pt}             % raised half an x-height`}</code></pre>
          <p>
            <code>\linewidth</code> is the width of the current line, which shrinks inside lists,
            quotes and minipages; <code>\textwidth</code> stays at the document text width inside
            a list, but is reset to the local width inside a minipage. In a
            two-column document, <code>\columnwidth</code> is the width of one column. The
            optional first argument raises the rule above the baseline (negative values lower
            it).
          </p>

          <h3>\hrulefill and \dotfill: fill the rest of the line</h3>
          <p>
            <code>\hrulefill</code> is stretchable glue drawn as a line. It fills whatever space is
            left on the line, which makes it the right tool for forms, tables of contents and
            &ldquo;Name: ____&rdquo; fields. <code>\dotfill</code> does the same with dots:
          </p>
          <pre><code>{`Name: \\hrulefill

Date: \\hrulefill\\quad Signature: \\hrulefill

Chapter One \\dotfill 1

\\noindent\\hrulefill            % equivalent to a full-width rule`}</code></pre>
          <p>
            <code>\hrulefill</code> is always 0.4pt thick. For a thicker fill define a variant
            with <code>\leaders</code>:
          </p>
          <pre><code>{`\\newcommand{\\thickhrulefill}{%
  \\leavevmode\\leaders\\hrule height 1pt\\hfill\\kern0pt
}

Total: \\thickhrulefill`}</code></pre>

          {/* ── noindent ── */}
          <h2>\noindent and Full-Width Lines</h2>
          <p>
            A full-width rule is exactly as wide as the line, so any indent makes it too wide.
            Every new paragraph is indented by <code>\parindent</code> (about 15pt in the
            standard classes), which is why a bare <code>{`\\rule{\\linewidth}{0.4pt}`}</code>{' '}
            ends up shifted right and overflowing the margin. <code>\noindent</code> at the start
            of the paragraph cancels the indent:
          </p>
          <pre><code>{`\\documentclass{article}
\\begin{document}

Text before.

\\rule{\\linewidth}{0.4pt}            % wrong: indented, runs into the margin

\\noindent\\rule{\\linewidth}{0.4pt}   % right: starts at the left margin

\\begin{itemize}
  \\item An item with a line that respects the list indent:\\par
  \\noindent\\rule{\\linewidth}{0.4pt}
\\end{itemize}

\\end{document}`}</code></pre>
          <p>
            Use <code>\linewidth</code> rather than <code>\textwidth</code> for the width.
            Inside a list or quote, <code>\linewidth</code> shrinks to the current
            line while <code>\textwidth</code> stays at the document text width, so a{' '}
            <code>\textwidth</code> rule pokes out on the right. A minipage resets both widths;
            a list nested inside that minipage narrows only <code>\linewidth</code> again.
            <code>\hrule</code> is not affected by the paragraph indent,
            but <code>\hrulefill</code> at the start of a paragraph begins after it, so a
            full-width fill also needs <code>\noindent</code>.
          </p>

          {/* ── In text ── */}
          <h3>A divider inside a narrow panel</h3>
          <p>
            Use the same command at each nesting level rather than hard-coding the outer
            page width. This complete example draws one divider across the panel and another
            across the narrower list item. End the rule paragraph explicitly so the following
            text cannot join it and overflow the line.
          </p>
          <pre><code>{`\\documentclass{article}
\\begin{document}
\\noindent\\begin{minipage}{0.6\\linewidth}
Panel heading
\\par\\noindent\\rule{\\linewidth}{0.4pt}\\par
\\begin{itemize}
  \\item A narrower divider follows this item.
  \\par\\noindent\\rule{\\linewidth}{0.4pt}\\par
  Text below the divider stays inside the item.
\\end{itemize}
\\end{minipage}
\\end{document}`}</code></pre>

          <h2>Horizontal Line in Text</h2>
          <p>
            For a horizontal line in text, inside a sentence rather than between paragraphs, use{' '}
            <code>\rule</code> or <code>\hrulefill</code>. Both stay in the paragraph. The
            optional first argument of <code>\rule</code> raises it from the baseline, which is
            how you draw a line at the height of a dash or through the middle of the letters:
          </p>
          <pre><code>{`\\documentclass{article}
\\begin{document}

Fill in the blank: the capital of France is \\rule{3cm}{0.4pt}.

A line at mid-height \\rule[0.5ex]{2cm}{0.4pt} between two words.

Name: \\hrulefill

Total \\dotfill 42

% a line that fills a fixed-width gap
Answer: \\makebox[4cm]{\\hrulefill} (in words)

\\end{document}`}</code></pre>
          <p>
            Do not use <code>\hrule</code> here. It is a vertical-mode command, so TeX ends the
            current paragraph, draws the line on its own and starts a new paragraph after it.
            That is the usual cause of a &ldquo;line that jumps to the next line&rdquo;.
          </p>

          {/* ── Partial / centred ── */}
          <h2>Partial-Width and Centred Lines</h2>
          <p>
            A line that spans half the text width is just <code>\rule</code> with a fraction. To
            centre it, put it in a <code>center</code> environment or use{' '}
            <code>\centerline</code>, which adds no vertical space (it must sit between
            paragraphs, so leave a blank line before it):
          </p>
          <pre><code>{`\\begin{center}
  \\rule{0.5\\linewidth}{0.4pt}
\\end{center}

% or, with no extra space above and below:
\\centerline{\\rule{0.5\\linewidth}{0.4pt}}

% right-aligned
\\begin{flushright}
  \\rule{4cm}{0.4pt}
\\end{flushright}`}</code></pre>
          <p>
            A short centred rule is the traditional way to mark a scene break in fiction; a
            common definition is:
          </p>
          <pre><code>{`\\newcommand{\\scenebreak}{%
  \\par\\medskip\\centerline{\\rule{0.3\\linewidth}{0.4pt}}\\medskip
}

The door closed behind her.
\\scenebreak
Three weeks later, the letter arrived.`}</code></pre>

          {/* ── Spacing ── */}
          <h2>Space Above and Below a Line</h2>
          <p>
            A rule in its own paragraph picks up the normal paragraph spacing, which is often not
            what you want. Control it explicitly with <code>\vspace</code> or the skip commands:
          </p>
          <pre><code>{`\\vspace{1em}
\\noindent\\rule{\\linewidth}{0.4pt}
\\vspace{1em}

% compact form with explicit paragraph boundaries
\\par\\medskip\\noindent\\rule{\\linewidth}{0.4pt}\\par\\medskip`}</code></pre>
          <p>
            <code>\smallskip</code>, <code>\medskip</code> and <code>\bigskip</code> insert
            roughly 3pt, 6pt and 12pt of stretchable space. For a reusable divider, wrap the
            whole thing in a <code>\newcommand</code> so every instance is spaced identically.
            These skips still interact with <code>\parskip</code> and normal line spacing;
            they are not a promise of an exact gap. Unstarred <code>\vspace</code> can also
            disappear at a page boundary. Use <code>\vspace*</code> only when that space must
            remain at the top of a page.
          </p>

          {/* ── Colored ── */}
          <h2>Colored Lines</h2>
          <p>
            A <code>\rule</code> is drawn in the current text color, so any{' '}
            <code>xcolor</code> command works. Keep the color change inside a group so it does
            not leak into the following text:
          </p>
          <pre><code>{`\\usepackage{xcolor}

\\noindent{\\color{gray}\\rule{\\linewidth}{0.4pt}}
\\noindent\\textcolor{blue!60}{\\rule{\\linewidth}{1pt}}
Total: {\\color{red}\\hrulefill}        % \\hrulefill takes the color too`}</code></pre>

          {/* ── Dashed ── */}
          <h2>Horizontal Lines in Tables: \hline and \midrule</h2>
          <p>
            Inside <code>tabular</code>, horizontal lines are not drawn with <code>\rule</code>{' '}
            but with dedicated row commands. The standard ones are <code>\hline</code> for a
            line across the whole table and <code>{`\\cline{i-j}`}</code> for a line under
            columns <em>i</em> to <em>j</em>. Both must appear at the start of a row, i.e. right
            after <code>\\</code> or immediately after <code>{`\\begin{tabular}{...}`}</code>:
          </p>
          <pre><code>{`\\begin{tabular}{lcc}
  \\hline\\hline               % double line
  Item  & 2025 & 2026 \\\\
  \\hline
  Apples & 12 & 15 \\\\
  Pears  &  8 & 11 \\\\
  \\cline{2-3}                % line under the two number columns only
  Total  & 20 & 26 \\\\
  \\hline
\\end{tabular}`}</code></pre>
          <p>
            The thickness of every <code>\hline</code> is the length <code>\arrayrulewidth</code>{' '}
            (default 0.4pt): <code>{`\\setlength{\\arrayrulewidth}{1pt}`}</code> makes them all
            heavier.
          </p>

          <h3>booktabs: \toprule, \midrule, \bottomrule</h3>
          <p>
            For publication tables load <code>booktabs</code>. Its three rules have different
            thicknesses and, more importantly, built-in vertical padding, which is what makes a
            table look professionally typeset:
          </p>
          <pre><code>{`\\usepackage{booktabs}

\\begin{tabular}{lrr}
  \\toprule
  Method   & Accuracy & Time (s) \\\\
  \\midrule
  Baseline & 91.2 & 14 \\\\
  Ours     & 94.7 &  9 \\\\
  \\cmidrule(lr){2-3}          % partial rule, trimmed on both sides
  Mean     & 93.0 & 11.5 \\\\
  \\bottomrule
\\end{tabular}`}</code></pre>
          <p>
            Do not mix <code>\hline</code> into a booktabs table. <code>\hline</code> has no
            padding, so the text sits directly on the line and the spacing becomes uneven
            compared with the booktabs rules around it; the package documentation also advises
            against vertical lines and double rules for the same reason. If you need a rule with
            custom thickness and spacing, use{' '}
            <code>{`\\specialrule{thickness}{space above}{space below}`}</code>, and use{' '}
            <code>\addlinespace</code> for a little extra air between rows without a line. The
            thicknesses are the lengths <code>\heavyrulewidth</code> (0.08em) and{' '}
            <code>\lightrulewidth</code> (0.05em).
          </p>

          {/* ── Headers and footers ── */}
          <h2>Lines in Headers and Footers</h2>
          <p>
            With <code>fancyhdr</code> the header rule is on by default and the footer rule is
            off. Both are controlled by two commands (not lengths, so use{' '}
            <code>\renewcommand</code>):
          </p>
          <pre><code>{`\\usepackage{fancyhdr}
\\pagestyle{fancy}
\\fancyhf{}
\\fancyhead[L]{\\leftmark}
\\fancyfoot[C]{\\thepage}
\\renewcommand{\\headrulewidth}{0.4pt}   % 0pt removes the header rule
\\renewcommand{\\footrulewidth}{0.4pt}   % add a footer rule

% colored header rule
\\usepackage{xcolor}
\\renewcommand{\\headrule}{{\\color{gray}%
  \\hrule height\\headrulewidth width\\headwidth \\vskip-\\headrulewidth}}`}</code></pre>

          {/* ── Section titles ── */}
          <h2>Signature and Form Lines</h2>
          <p>
            A signature line is a rule of fixed width with a label underneath. Leave room above
            it for the pen, and use a <code>tabular</code> to keep several lines aligned:
          </p>
          <pre><code>{`\\vspace{2cm}
\\noindent\\rule{6cm}{0.4pt}\\\\
Signature

% two signature lines side by side with labels
\\vspace{2cm}
\\noindent
\\begin{tabular}{@{}p{6cm}@{\\hspace{1.5cm}}p{4cm}@{}}
  \\rule{6cm}{0.4pt} & \\rule{4cm}{0.4pt} \\\\
  Signature         & Date
\\end{tabular}

% a line that fills a fixed-width box
Name: \\makebox[6cm]{\\hrulefill}`}</code></pre>

          {/* ── Vertical ── */}
          <h2>Keep a divider with the text it introduces</h2>
          <p>
            A rule is not a heading: LaTeX does not automatically keep it beside the next
            paragraph. At a page boundary, a divider can remain at the bottom while its
            explanation moves to the next page. Reserve space before the divider with{' '}
            <code>\Needspace</code>, then prohibit the immediate break after it. This is
            preferable to adding a manual page break, which becomes wrong as earlier text changes.
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage{needspace}
\\begin{document}
Text before the next topic.\\par
\\Needspace{4\\baselineskip}
\\noindent\\rule{\\linewidth}{0.4pt}\\par
\\nopagebreak
\\noindent The next topic begins here and stays with its divider.
The reserved space allows room for several lines of explanation.
\\end{document}`}</code></pre>
          <p>
            The reservation is a minimum, not a fixed-height box. Increase it if the following
            heading or opening paragraph needs more room. Keep this pattern in normal document
            flow: a minipage cannot split across pages, so a page-space check inside one does
            not solve an oversized panel. For repeated section dividers, configure the heading
            style instead of inserting unrelated rules throughout the document.
          </p>
          <p>
            Test both a short page and a nearly full page. If the line belongs to the text above,
            rather than the text below, the break constraint belongs before the rule instead.
            Placement is a semantic choice: a signature rule, a section separator and a table
            rule may look similar but should not share one layout recipe.
          </p>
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
                <td><em>Misplaced \noalign</em></td>
                <td><code>\hline</code>, <code>\cline</code> or <code>\midrule</code> in the middle of a row (after a cell, or before the <code>\\</code> that ends the previous row)</td>
                <td>End the row with <code>\\</code> first; the rule command must be the very first thing in a row</td>
              </tr>
              <tr>
                <td>Line sticks out into the right margin, <em>Overfull \hbox</em></td>
                <td><code>{`\\rule{\\linewidth}{...}`}</code> after a paragraph indent</td>
                <td>Add <code>\noindent</code> before the rule</td>
              </tr>
              <tr>
                <td>Line appears on its own line although it was meant inline</td>
                <td><code>\hrule</code> used inside a paragraph</td>
                <td>Use <code>\rule</code> or <code>\hrulefill</code> in running text</td>
              </tr>
              <tr>
                <td>Uneven spacing around rules in a booktabs table</td>
                <td><code>\hline</code> mixed with <code>\toprule</code>/<code>\midrule</code></td>
                <td>Use only the booktabs rules, <code>\cmidrule</code> and <code>\specialrule</code></td>
              </tr>
              <tr>
                <td>Line is too long inside a list or quote</td>
                <td>Width given as <code>\textwidth</code></td>
                <td>Use <code>\linewidth</code>, which follows the current indentation</td>
              </tr>
              <tr>
                <td><code>\hrule</code> stays left-aligned inside <code>center</code></td>
                <td><code>\hrule</code> is not a box, so alignment environments do not affect it</td>
                <td>Use <code>{`\\centerline{\\rule{0.5\\linewidth}{0.4pt}}`}</code></td>
              </tr>
              <tr>
                <td><em>Undefined control sequence \toprule</em></td>
                <td><code>booktabs</code> not loaded</td>
                <td><code>{`\\usepackage{booktabs}`}</code></td>
              </tr>
            </tbody>
          </table>
          </div>

          {/* ── Complete example ── */}
          <h2>Complete Example</h2>
          <pre><code>{`\\documentclass{article}
\\usepackage[margin=2.5cm, headheight=15pt]{geometry}
\\usepackage{xcolor}
\\usepackage{booktabs}
\\usepackage{dashrule}
\\usepackage{fancyhdr}
\\usepackage{titlesec}

% header rule only, in gray
\\pagestyle{fancy}
\\fancyhf{}
\\fancyhead[L]{Horizontal Lines}
\\fancyfoot[C]{\\thepage}
\\renewcommand{\\headrulewidth}{0.4pt}
\\renewcommand{\\headrule}{{\\color{gray}%
  \\hrule height\\headrulewidth width\\headwidth \\vskip-\\headrulewidth}}

% rule under every section title
\\titleformat{\\section}{\\normalfont\\Large\\bfseries}{\\thesection}{1em}{}[\\titlerule]

% reusable divider with fixed spacing
\\newcommand{\\divider}{\\par\\medskip\\noindent\\rule{\\linewidth}{0.4pt}\\par\\medskip}

\\begin{document}

\\section{Rules in Text}
A full-width line separates this paragraph from the next.
\\divider
A short centred rule marks a scene break.

\\centerline{\\rule{0.3\\linewidth}{0.4pt}}
A colored dashed rule:
\\par\\noindent{\\color{blue!60}\\hdashrule{\\linewidth}{0.6pt}{3mm 1mm}}

\\section{Rules in a Table}
\\begin{center}
\\begin{tabular}{lrr}
  \\toprule
  Method   & Accuracy & Time (s) \\\\
  \\midrule
  Baseline & 91.2 & 14 \\\\
  Ours     & 94.7 &  9 \\\\
  \\cmidrule(lr){2-3}
  Mean     & 93.0 & 11.5 \\\\
  \\bottomrule
\\end{tabular}
\\end{center}

\\section{Signature}
\\vspace{1.5cm}
\\noindent
\\begin{tabular}{@{}p{6cm}@{\\hspace{1.5cm}}p{4cm}@{}}
  \\rule{6cm}{0.4pt} & \\rule{4cm}{0.4pt} \\\\
  Signature         & Date
\\end{tabular}

\\end{document}`}</code></pre>


          {/* ── FAQ ── */}
          <h2>Frequently Asked Questions</h2>
          {faq.map(({ question, answer }) => (
            <section key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </section>
          ))}

          <h2>Next Steps</h2>
          <p>Lines in place? These guides pick up where this one stops:</p>
          <ul>
            <li><Link href="/learn/tables">LaTeX Tables</Link> &ndash; booktabs, multicolumn, multirow, longtable and colored tables</li>
            <li><Link href="/blog/latex-blank-spaces-line-breaks-guide">Blank Spaces and Line Breaks in LaTeX</Link> &ndash; <code>\vspace</code>, <code>\\</code>, <code>\newline</code> and the spacing around your rules</li>
            <li><Link href="/learn/page-numbering">LaTeX Page Numbering</Link> &ndash; fancyhdr headers and footers, page styles and numbering</li>
            <li><Link href="/learn/colors">Using Colors in LaTeX</Link> &ndash; The xcolor names and mixes used for colored rules</li>
          </ul>

          {/* ── Free LaTeX Tools ── */}
          <h2>Documentation and a place to test</h2>
          <p>
            Consult the <a href="https://ctan.org/pkg/needspace">needspace documentation</a> and{' '}
            <a href="https://ctan.org/pkg/booktabs">booktabs documentation</a> for supported options.
            Test a complete example in <a href="https://tools.useoctree.com/tools/latex-preview">LaTeX Preview</a>,
            then check the PDF with your final document class.
          </p>

          <div className="not-prose mt-12 p-6 bg-primary/5 rounded-lg border border-primary/10">
            <h3 className="text-lg font-semibold mb-2">Fix layout problems faster with AI</h3>
            <p className="text-muted-foreground mb-4">
              Open the complete example in Octree, change a rule&apos;s width, and compare the
              PDF. If your own layout overflows, ask the AI assistant to explain the warning
              before applying a fix.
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
