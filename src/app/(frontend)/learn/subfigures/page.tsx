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
import { LearnSchema } from '@/components/Learn/schema'

export const dynamic = 'force-static'
export const revalidate = 3600

const breadcrumbs = getLearnBreadcrumbs('Subfigures in LaTeX', 'subfigures')
const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs)

const page = {
  slug: 'subfigures',
  title: 'Subfigures in LaTeX: Side-by-Side Figures with subcaption',
  seoTitle: 'Subfigures in LaTeX: Side-by-Side with subcaption',
  description: 'LaTeX subfigures with the subcaption package: two figures side by side, a 2×2 grid, panel captions and labels, \\ref and \\subref, legacy subfig and fixes.',
  keywords: 'subfigures in latex, latex subfigures, subfigure latex, latex subfigure, subcaption, subcaption package, begin subfigure, side by side figures latex, latex figures side by side, latex two figures side by side, latex subfigure grid, latex 2x2 figure, subref, subfig, subfloat, latex subfigure caption, latex subfigure label, environment subfigure undefined, latex minipage figures',
}

const faq: FaqItem[] = [
  {
    question: 'How do I make subfigures in LaTeX?',
    answer:
      'Load \\usepackage{subcaption} (and graphicx), then put one subfigure environment per panel inside a figure: \\begin{subfigure}[b]{0.45\\linewidth} ... \\end{subfigure}. Each subfigure gets its own \\caption and \\label, and the figure gets a main \\caption. Panels are labelled (a), (b) and so on automatically.',
  },
  {
    question: 'How do I put two figures side by side in LaTeX?',
    answer:
      'Place two subfigure environments in the same figure with widths that add up to less than the line width, for example 0.48\\linewidth each, separated by \\hfill. If both images should keep their own figure numbers instead of (a) and (b), use two minipage environments with a \\caption in each.',
  },
  {
    question: 'How do I reference a subfigure?',
    answer:
      'Put \\label after the subfigure’s \\caption, then use \\ref{fig:a}, which prints 1a, or \\subref{fig:a}, which prints only a by default. To get 1(a) from \\ref, add \\renewcommand\\thesubfigure{(\\alph{subfigure})} and \\captionsetup[sub]{labelformat=simple} to the preamble.',
  },
  {
    question: 'Should I use subfigure, subfig or subcaption?',
    answer:
      'Use subcaption for new documents whose class supports caption. The subfigure package is obsolete. Keep subfig when a publisher template requires it; some classes, including IEEEtran, prescribe their own caption setup. The packages cannot be combined: loading subcaption together with subfig or subfigure stops with an error.',
  },
  {
    question: 'Why are my subfigures stacked instead of side by side?',
    answer:
      'The widths plus the space between them are more than \\linewidth, or there is a blank line between the subfigures, which starts a new paragraph. Reduce the widths (0.48\\linewidth for two, 0.31\\linewidth for three), remove blank lines, and end lines with % or separate the panels with \\hfill.',
  },
  {
    question: 'How do I make a 2×2 grid of subfigures?',
    answer:
      'Put four subfigure environments of 0.48\\linewidth in one figure, with \\hfill between the two panels of each row and a blank line or \\par\\medskip between the rows. The blank line ends the first row, so the third and fourth panels start a new one.',
  },
]

export default async function LearnSubfiguresPage() {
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
        datePublished="2026-11-09"
        dateModified={learnModified['subfigures']}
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
          <h1>Subfigures in LaTeX: Side-by-Side Figures with subcaption</h1>
          <p className="text-sm text-muted-foreground">Published November 9, 2026 · Updated December 25, 2026</p>

          <div className="not-prose my-6 p-6 rounded-lg border bg-muted/40 break-words">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">Quick answer</p>
            <ul className="space-y-2 text-base list-disc pl-5">
              <li>
                <strong>Package:</strong> <code>{`\\usepackage{subcaption}`}</code> with{' '}
                <code>graphicx</code>.
              </li>
              <li>
                <strong>One panel:</strong> <code>{`\\begin{subfigure}[b]{0.45\\linewidth}`}</code>{' '}
                &hellip; <code>{`\\end{subfigure}`}</code> inside a <code>figure</code>, with its
                own <code>\caption</code> and <code>\label</code>.
              </li>
              <li>
                <strong>Side by side:</strong> widths that sum to less than{' '}
                <code>\linewidth</code>, separated by <code>\hfill</code>.
              </li>
              <li>
                <strong>References:</strong> <code>{`\\ref{fig:a}`}</code> prints 1a,{' '}
                <code>{`\\subref{fig:a}`}</code> prints a by default.
              </li>
            </ul>
            <pre className="mt-4 overflow-x-auto rounded-md bg-background p-4 text-sm"><code>{`\\documentclass{article}
\\usepackage{graphicx}
\\usepackage{subcaption}

\\begin{document}
\\begin{figure}[htbp]
  \\centering
  \\begin{subfigure}[b]{0.45\\linewidth}
    \\rule{\\linewidth}{30mm}
    \\caption{Before}
    \\label{fig:a}
  \\end{subfigure}
  \\hfill
  \\begin{subfigure}[b]{0.45\\linewidth}
    \\rule{\\linewidth}{30mm}
    \\caption{After}
    \\label{fig:b}
  \\end{subfigure}
  \\caption{Two subfigures side by side.}
  \\label{fig:both}
\\end{figure}

Figure~\\ref{fig:both} has two panels: \\ref{fig:a} and \\ref{fig:b}.
Panel letters alone: \\subref{fig:a} and \\subref{fig:b}.
\\end{document}`}</code></pre>
          </div>
          <p className="lead">
            Subfigures are panels inside one figure, each with its own small caption, sharing
            one figure number and a main caption. The <code>subcaption</code> package is the
            modern way to make them in LaTeX. This guide covers two figures side by side, the
            options that control widths and alignment, a 2&times;2 grid, referencing single
            panels, customizing the subcaptions, the older <code>subfig</code> package and the
            errors that come up most. The first example and the grid use built-in rules as
            placeholders, so they need no image files. Other complete examples use the{' '}
            <code>example-image</code> files supplied by the <code>mwe</code> package;
            install it if those files are missing, or substitute your own images.
          </p>

          {/* ── subcaption ── */}
          <h2>Subfigures in LaTeX with subcaption</h2>
          <p>
            The <code>subfigure</code> environment works like a <code>minipage</code>: it takes
            a width, and everything inside, usually an <code>\includegraphics</code>, a{' '}
            <code>\caption</code> and a <code>\label</code>, is set in a box of that width.
            Its syntax is:
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage{graphicx}
\\usepackage{subcaption}

\\begin{document}
\\begin{figure}
  \\centering
  % \\begin{subfigure}[position]{width}
  \\begin{subfigure}[t]{0.3\\linewidth}
    \\includegraphics[width=\\linewidth]{example-image-a}
    \\caption{First}
  \\end{subfigure}
  \\begin{subfigure}[t]{0.3\\linewidth}
    \\includegraphics[width=\\linewidth]{example-image-b}
    \\caption{Second}
  \\end{subfigure}
  \\begin{subfigure}[t]{0.3\\linewidth}
    \\includegraphics[width=\\linewidth]{example-image-c}
    \\caption{Third}
  \\end{subfigure}
  \\caption{Three panels in one row.}
\\end{figure}
\\end{document}`}</code></pre>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>Part</th>
                  <th>Meaning</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><code>{`{0.45\\linewidth}`}</code></td><td>Width of the panel; the image inside should use <code>width=\linewidth</code> to fill it</td></tr>
                <tr><td><code>[b]</code></td><td>Align the bottom reference lines of the panel boxes; differing caption lengths can still shift image edges</td></tr>
                <tr><td><code>[t]</code></td><td>Align the first reference lines; an image baseline is normally at its bottom, so this is not necessarily image-top alignment</td></tr>
                <tr><td><code>[c]</code></td><td>Align at the vertical centers when explicitly selected</td></tr>
                <tr><td><code>\caption</code> inside</td><td>Subcaption labelled (a), (b), &hellip;</td></tr>
                <tr><td><code>\caption</code> outside</td><td>The main caption with the figure number</td></tr>
              </tbody>
            </table>
          </div>

          {/* ── side by side ── */}
          <h2>Side-by-Side Figures: Widths and Spacing</h2>
          <p>
            Since subcaption 1.5, omitting the alignment option selects <code>[b]</code> before
            the main caption and <code>[t]</code> after it. The examples here put the main
            caption last. Use an explicit option for reproducibility. Uppercase <code>[T]</code>
            {' '}and <code>[B]</code> align the actual box edges rather than their reference lines.
          </p>
          <p>
            The outer figure controls float placement on the page: its optional h, t, b and p letters
            request allowed locations, not exact coordinates. The optional b, t or c on a
            subfigure controls that panel box&apos;s vertical alignment beside its neighbors.
            Changing a panel to top alignment does not move the whole figure to the top of a
            page. Keep those two decisions separate when diagnosing an unexpected layout.
          </p>
          <p>
            Panels go next to each other as long as their widths, plus any space between them,
            fit in <code>\linewidth</code>. Three ways to control the gap:
          </p>
          <ul>
            <li>
              <code>\hfill</code> pushes the panels to the margins and puts all leftover space
              between them.
            </li>
            <li>
              <code>{`\\hspace{1em}`}</code> gives a fixed gap; use it with{' '}
              <code>\centering</code>.
            </li>
            <li>
              A <code>%</code> at the end of a line removes the space a line break would add,
              so two panels of <code>0.5\linewidth</code> fit exactly.
            </li>
          </ul>
          <pre><code>{`\\documentclass{article}
\\usepackage{graphicx}
\\usepackage{subcaption}

\\begin{document}
\\begin{figure}[htbp]
  \\centering
  \\begin{subfigure}[b]{0.4\\linewidth}
    \\centering
    \\includegraphics[width=\\linewidth]{example-image-a}
    \\caption{A wide image}
    \\label{fig:wide}
  \\end{subfigure}%
  \\hspace{2em}%
  \\begin{subfigure}[b]{0.25\\linewidth}
    \\centering
    \\includegraphics[width=\\linewidth]{example-image-golden-upright}
    \\caption{A tall image}
    \\label{fig:tall}
  \\end{subfigure}
  \\caption{Panels of different sizes, aligned at the bottom.}
\\end{figure}
\\end{document}`}</code></pre>
          <p>
            Common widths: <code>0.48\linewidth</code> for two panels,{' '}
            <code>0.31\linewidth</code> for three and <code>0.23\linewidth</code> for four.
            Inside a two-column document, <code>\linewidth</code> is the column width; use{' '}
            <code>figure*</code> to span both columns.
          </p>

          {/* ── grid ── */}
          <h2>Subfigure Grid: 2&times;2 Example</h2>
          <p>
            A grid is several rows of side-by-side panels. A blank line (or{' '}
            <code>\par</code>) ends a row, and <code>\medskip</code> or{' '}
            <code>{`\\vspace{...}`}</code> adds space between rows:
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage{graphicx}
\\usepackage{subcaption}

\\begin{document}
\\begin{figure}[htbp]
  \\centering
  \\begin{subfigure}[b]{0.48\\linewidth}
    \\rule{\\linewidth}{30mm}
    \\caption{Top left}
    \\label{fig:tl}
  \\end{subfigure}
  \\hfill
  \\begin{subfigure}[b]{0.48\\linewidth}
    \\rule{\\linewidth}{30mm}
    \\caption{Top right}
    \\label{fig:tr}
  \\end{subfigure}

  \\medskip
  \\begin{subfigure}[b]{0.48\\linewidth}
    \\rule{\\linewidth}{30mm}
    \\caption{Bottom left}
    \\label{fig:bl}
  \\end{subfigure}
  \\hfill
  \\begin{subfigure}[b]{0.48\\linewidth}
    \\rule{\\linewidth}{30mm}
    \\caption{Bottom right}
    \\label{fig:br}
  \\end{subfigure}
  \\caption{A 2$\\times$2 grid of subfigures.}
  \\label{fig:grid}
\\end{figure}

Panels \\subref{fig:tl} and \\subref{fig:br} of Figure~\\ref{fig:grid}.
\\end{document}`}</code></pre>
          <p>
            A grid of four large images may be taller than the page allows, in which case the
            figure moves to the end of the document. Reduce image dimensions if the float is taller than the text area; for a float that fits but needs more placement room, use{' '}
            <code>{`\\begin{figure}[p]`}</code> for a page of its own. Placement options are
            explained in the <Link href="/learn/tables">tables guide</Link>, which uses the same
            float rules.
          </p>


          {/* ── referencing ── */}
          <h2>Referencing Subfigures with \ref and \subref</h2>
          <p>
            Put each <code>\label</code> after the <code>\caption</code> it belongs to. A label
            inside a subfigure refers to the panel, a label after the main caption to the whole
            figure:
          </p>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>Command</th>
                  <th>Output</th>
                  <th>Use</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><code>{`\\ref{fig:both}`}</code></td><td>1</td><td>The whole figure</td></tr>
                <tr><td><code>{`\\ref{fig:a}`}</code></td><td>1a</td><td>A panel, in running text</td></tr>
                <tr><td><code>{`\\subref{fig:a}`}</code></td><td>a</td><td>A panel, when the figure number is already clear</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            These outputs assume the default settings and the first figure. Compile twice so
            labels resolve; a first pass may show <code>??</code>. The parentheses in a printed
            subcaption are not part of the default <code>\subref</code> output. Add{' '}
            <code>{`\\captionsetup{subrefformat=parens}`}</code> to make{' '}
            <code>\subref</code> print (a), without changing <code>\ref</code>. Then{' '}
            <code>{`Figure~\\ref{fig:both}\\subref{fig:a}`}</code> prints Figure 1(a).
          </p>
          <p>
            Many journals prefer &ldquo;Figure 1(a)&rdquo;. Changing the subfigure counter
            format gives that from <code>\ref</code>, and switching the caption label format to{' '}
            <code>simple</code> stops the parentheses from doubling in the subcaptions:
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage{graphicx}
\\usepackage{subcaption}
\\renewcommand\\thesubfigure{(\\alph{subfigure})}
\\captionsetup[sub]{labelformat=simple}

\\begin{document}
\\begin{figure}[htbp]
  \\centering
  \\begin{subfigure}[b]{0.45\\linewidth}
    \\includegraphics[width=\\linewidth]{example-image-a}
    \\caption{Left}
    \\label{fig:left}
  \\end{subfigure}
  \\hfill
  \\begin{subfigure}[b]{0.45\\linewidth}
    \\includegraphics[width=\\linewidth]{example-image-b}
    \\caption{Right}
    \\label{fig:right}
  \\end{subfigure}
  \\caption{Panels referenced as 1(a) and 1(b).}
\\end{figure}

See Figure~\\ref{fig:left} and Figure~\\ref{fig:right}.
\\end{document}`}</code></pre>
          <p>
            With <code>hyperref</code> loaded, references become links. The landing point
            depends on the caption anchor settings; <code>{`\\captionsetup[sub]{hypcap=true}`}</code>
            requests an anchor at the start of each panel. Test the PDF links rather than
            assuming they jump to the image; see <Link href="/learn/hyperlinks">hyperlinks in LaTeX</Link>.
          </p>

          {/* ── customizing ── */}
          <h2>Customizing Subcaptions</h2>
          <p>
            <code>subcaption</code> is part of the <code>caption</code> bundle, so{' '}
            <code>\captionsetup</code> controls the subcaptions with the <code>sub</code>{' '}
            (or <code>subfigure</code>) key:
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage{graphicx}
\\usepackage{subcaption}
\\captionsetup[sub]{font=footnotesize, labelfont=bf, justification=centering}
\\renewcommand\\thesubfigure{\\Alph{subfigure}}   % (A), (B) instead of (a), (b)

\\begin{document}
\\begin{figure}[htbp]
  \\centering
  \\begin{subfigure}[b]{0.45\\linewidth}
    \\includegraphics[width=\\linewidth]{example-image-a}
    \\caption{Bold labels, small text}
  \\end{subfigure}
  \\hfill
  \\begin{subfigure}[b]{0.45\\linewidth}
    \\includegraphics[width=\\linewidth]{example-image-b}
    \\caption{}   % label only, no text
  \\end{subfigure}
  \\caption{Customized subcaptions.}
\\end{figure}
\\end{document}`}</code></pre>
          <p>
            An empty <code>{`\\caption{}`}</code> prints just the label, such as (B). Leave out{' '}
            <code>\caption</code> entirely for a panel without a label.
          </p>

          {/* ── minipage ── */}
          <h2>Side-by-Side Figures with Separate Numbers (minipage)</h2>
          <p>
            When two images are separate figures that should simply sit next to each other,
            with &ldquo;Figure 1&rdquo; and &ldquo;Figure 2&rdquo; rather than (a) and (b),
            use two <code>minipage</code> environments in one <code>figure</code>. No extra
            package is needed:
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage{graphicx}

\\begin{document}
\\begin{figure}[htbp]
  \\begin{minipage}[b]{0.48\\linewidth}
    \\centering
    \\includegraphics[width=\\linewidth]{example-image-a}
    \\caption{The first figure.}
    \\label{fig:first}
  \\end{minipage}
  \\hfill
  \\begin{minipage}[b]{0.48\\linewidth}
    \\centering
    \\includegraphics[width=\\linewidth]{example-image-b}
    \\caption{The second figure.}
    \\label{fig:second}
  \\end{minipage}
\\end{figure}
\\end{document}`}</code></pre>
          <p>
            The same trick puts a figure next to a table: use <code>\captionof</code> from the{' '}
            <code>caption</code> package inside the minipage, for example{' '}
            <code>{`\\captionof{table}{...}`}</code>, to give each its own counter.
          </p>

          {/* ── subfig ── */}
          <h2>The Legacy subfig Package and \subfloat</h2>
          <p>
            Older templates use <code>subfig</code> and its <code>\subfloat</code> command,
            which takes the caption as an optional argument. It still works, but{' '}
            <code>subcaption</code> is the maintained choice for new documents, and the two
            cannot be loaded together. The even older <code>subfigure</code> package is
            obsolete. The environment named <code>subfigure</code> used throughout this guide
            belongs to <code>subcaption</code>; it is not a reason to load that obsolete package.
            For publisher templates, check the class instructions first. IEEEtran commonly uses{' '}
            <code>subfig</code> with <code>caption=false</code> to preserve its caption formatting.
            Do not replace a template&apos;s caption system just to modernize the package name.
          </p>
          <pre><code>{`\\documentclass{article}
\\usepackage{graphicx}
\\usepackage{subfig}   % legacy: do not combine with subcaption

\\begin{document}
\\begin{figure}[htbp]
  \\centering
  \\subfloat[Left panel\\label{fig:sf-a}]{%
    \\includegraphics[width=0.45\\linewidth]{example-image-a}}
  \\hfill
  \\subfloat[Right panel\\label{fig:sf-b}]{%
    \\includegraphics[width=0.45\\linewidth]{example-image-b}}
  \\caption{Two panels with subfig.}
\\end{figure}
\\end{document}`}</code></pre>
          <p>
            <code>subcaption</code> has a <code>\subcaptionbox</code> command that takes the
            same two pieces, caption and content. Check optional arguments and caption settings
            when replacing an old <code>\subfloat</code> call:{' '}
            <code>{`\\subcaptionbox{Left panel\\label{fig:a}}{\\includegraphics[width=0.45\\linewidth]{img}}`}</code>.
          </p>

          <h2>Replace placeholders without changing the layout contract</h2>
          <p>
            The rule rectangles in the first example and grid deliberately avoid external files.
            Once the layout works, replace each rule with an includegraphics command whose width
            is the local line width. Inside a panel, that width refers to the panel, not the full
            page. Keep the outer subfigure width unchanged while testing images so that an image
            replacement does not silently change the row geometry.
          </p>
          <p>
            Two images with equal widths may have different heights because their aspect ratios
            differ. If the comparison requires equal heights, set an image height deliberately and
            check that neither resulting width exceeds its panel. Do not specify both dimensions
            without preserving the aspect ratio unless distortion is intentional. White margins
            embedded in an image also affect apparent alignment; crop the source or use graphicx
            trimming options rather than compensating with unexplained negative spacing.
          </p>
          <p>
            Read the captions at the final printed size. A panel should explain what differs
            from its neighbor, while the main caption should state the shared context. Refer to
            panels by their labels in the prose instead of hard-coding letters that will become
            wrong when panels are reordered. After moving a panel, compile twice and inspect
            both the printed reference and its hyperlink destination.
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
                  <td><em>LaTeX Error: Environment subfigure undefined</em></td>
                  <td><code>subcaption</code> is not loaded</td>
                  <td><code>{`\\usepackage{subcaption}`}</code> in the preamble</td>
                </tr>
                <tr>
                  <td><em>Package subcaption Error: This package can&apos;t be used in cooperation with the subfig package</em> (or <em>subfigure package</em>)</td>
                  <td><code>subcaption</code> together with <code>subfig</code> or <code>subfigure</code>, often from a template</td>
                  <td>Keep one package; convert <code>\subfloat</code> to <code>\subcaptionbox</code></td>
                </tr>
                <tr>
                  <td>Panels stacked vertically instead of side by side</td>
                  <td>Widths plus spaces exceed <code>\linewidth</code>, or a blank line between panels</td>
                  <td>Smaller widths (<code>0.48\linewidth</code>), <code>\hfill</code> between panels, <code>%</code> at line ends, no blank lines inside a row</td>
                </tr>
                <tr>
                  <td><em>Overfull \hbox</em>, image sticks out of its panel</td>
                  <td>Image wider than the subfigure, e.g. <code>width=1.2\linewidth</code> inside the panel</td>
                  <td>Use <code>width=\linewidth</code> inside the subfigure; it refers to the panel width</td>
                </tr>
                <tr>
                  <td><code>\ref</code> prints a wrong number (the section or an earlier figure), not the panel</td>
                  <td><code>\label</code> before the subfigure&apos;s <code>\caption</code></td>
                  <td>Put <code>\label</code> after <code>\caption</code> inside the subfigure</td>
                </tr>
                <tr>
                  <td>First caption lines do not align</td>
                  <td>Different caption heights or panel reference lines</td>
                  <td>Use matching caption geometry or <code>\subcaptionbox</code>; <code>[b]</code> alone does not align first lines of unequal captions</td>
                </tr>
                <tr>
                  <td><em>File `image.png&apos; not found</em></td>
                  <td>Image not uploaded or name differs in case or extension</td>
                  <td>Check the file name, or set <code>{`\\graphicspath{{figures/}}`}</code></td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Frequently Asked Questions</h2>
          {faq.map(({ question, answer }) => (
            <section key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </section>
          ))}

          {/* ── Next Steps ── */}
          <h2>Next Steps</h2>
          <ul>
            <li><Link href="/learn/tables">Tables in LaTeX</Link> &ndash; Floats, captions and placement for tables</li>
            <li><Link href="/learn/tikz">TikZ in LaTeX</Link> &ndash; Draw the diagrams that go into your panels</li>
            <li><Link href="/learn/images">\includegraphics in LaTeX: Insert Images and Figures</Link> &ndash; Image formats, sizing options, [htbp] placement and placeholder figures</li>
            <li><Link href="/learn/hyperlinks">Hyperlinks in LaTeX</Link> &ndash; Clickable references with hyperref</li>
          </ul>

          <h2>Package documentation and a preview tool</h2>
          <p>
            The <a href="https://ctan.org/pkg/subcaption">subcaption manual on CTAN</a>
            {' '}is the primary reference for panel environments, subcaptionbox, reference formats
            and hyperlink anchors. Its companion <a href="https://ctan.org/pkg/caption">caption manual</a>
            {' '}covers caption options and class compatibility. Follow the publisher template when
            it prescribes a different caption package or configuration.
          </p>
          <p>
            Use <a href="https://tools.useoctree.com/tools/latex-preview">LaTeX Preview</a>
            {' '}to check a complete layout, then test your actual images in the final document.
          </p>


          <div className="not-prose mt-12 p-6 bg-primary/5 rounded-lg border border-primary/10">
            <h2 className="text-lg font-semibold mb-2">Check the example in your document</h2>
            <p className="text-muted-foreground mb-4">
              Open a project in Octree to edit LaTeX and compile a PDF. Check the result with
              your actual document class, packages and column width before using it in a paper.
            </p>
            <Link href="https://app.useoctree.com" target="_blank" rel="noopener noreferrer" className={buttonVariants()}>
              Open Octree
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
