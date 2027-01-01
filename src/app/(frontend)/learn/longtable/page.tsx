import type { Metadata } from 'next/types'
import Link from 'next/link'
import React from 'react'

import { LearnSchema } from '@/components/Learn/schema'
import { learnModified } from '@/data/learn-modified'
import { generateBreadcrumbSchema, getLearnBreadcrumbs } from '@/utilities/generateBreadcrumbs'
import { learnMetadata, type FaqItem } from '@/utilities/learnMetadata'

export const dynamic = 'force-static'
export const revalidate = 3600

const page = {
  slug: 'longtable',
  title: 'LaTeX longtable: Split a table across pages',
  description:
    'Split a LaTeX table across pages with longtable. Repeat headers, add a continued caption and keep one List of Tables entry in a tested three-page example.',
  keywords: 'latex longtable, latex table across pages, repeat table header, longtable caption',
}
const breadcrumbSchema = generateBreadcrumbSchema(getLearnBreadcrumbs(page.title, page.slug))
const manual = 'https://tug.ctan.org/macros/latex/required/tools/longtable.pdf'

const faq: FaqItem[] = [
  {
    question: 'Why does the last page still say “Continued on next page”?',
    answer:
      'Without a separate last footer, longtable reuses the ordinary footer. Put a closing rule followed by \\endlastfoot after \\endfoot, or write \\endlastfoot on its own for an empty final footer.',
  },
  {
    question: 'Can I keep two rows on the same page?',
    answer:
      'End the first row with \\\\* instead of \\\\ to prevent a break immediately after it. This is useful for a group heading and its first data row. The pair must still fit on one page.',
  },
  {
    question: 'What does “Table widths have changed” mean?',
    answer:
      'LaTeX saved new column measurements in the .aux file. Compile again until the warning clears so that the headings and data line up across pages.',
  },
]

const example = String.raw`\documentclass{article}
\usepackage{longtable,booktabs}

\begin{document}
\listoftables
See Table~\ref{tab:gates}.

\begin{longtable}{llr}
\caption{Gate counts}
\label{tab:gates}\\
\toprule
ID & Gate & Visitors \\
\midrule
\endfirsthead

\caption[]{Gate counts (continued)}\\
\toprule
ID & Gate & Visitors \\
\midrule
\endhead

\midrule
\multicolumn{3}{r}
  {Continued on next page}\\
\endfoot
\bottomrule
\endlastfoot

01 & Ridge  & 23 \\
02 & Creek  & 14 \\
\pagebreak
03 & Forest & 17 \\
04 & Falls  & 31 \\
\pagebreak
05 & Lake   &  8 \\
06 & Meadow & 20 \\
\end{longtable}
\end{document}`

export default function LongtablePage() {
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
        dateModified={learnModified.longtable}
        faq={faq}
      />
      <div className="container">
        <div className="mb-8 max-w-4xl mx-auto">
          <Link href="/learn" className="text-sm text-muted-foreground hover:text-foreground">
            ← Back to Learn
          </Link>
        </div>

        <article className="prose prose-lg dark:prose-invert max-w-4xl mx-auto break-words">
          <h1>{page.title}</h1>
          <p className="lead">
            Add <code>{String.raw`\usepackage{longtable}`}</code> to the preamble. Replace the{' '}
            <Link href="/learn/tables">table float and its tabular grid</Link> with one{' '}
            <code>longtable</code>. LaTeX now splits the table between rows as each page fills.
          </p>
          <div className="not-prose my-6 rounded-lg border bg-muted/40 p-6">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Quick answer
            </p>
            <ul className="list-disc space-y-2 pl-5 text-base">
              <li>
                <strong>Same header on every page:</strong> write the column headings once, followed
                by <code>\endhead</code>.
              </li>
              <li>
                <strong>Different first page:</strong> put the caption, label and headings before{' '}
                <code>\endfirsthead</code>. Repeat the headings between <code>\endfirsthead</code>{' '}
                and <code>\endhead</code>.
              </li>
              <li>
                <strong>One List of Tables entry:</strong> use <code>\caption</code> on the first
                page and <code>\caption[]</code> for the continuation.
              </li>
            </ul>
          </div>

          <h2 id="example">How can I test a repeating header with just six rows?</h2>
          <p>
            The two{' '}
            <a href={`${manual}#page=10`}>
              <code>\pagebreak</code> commands
            </a>{' '}
            force breaks after rows 02 and 04. That gives you a first, middle and last page to
            check. For your own table, remove both commands and put your data after{' '}
            <code>\endlastfoot</code>.
          </p>
          <pre className="whitespace-pre-wrap px-4 text-sm sm:whitespace-pre sm:px-6 sm:text-base">
            <code>{example}</code>
          </pre>
          <p>
            Recompile until the <Link href="/learn/cross-referencing">reference</Link> reads “See
            Table 1” and the width warnings disappear. Check <strong>page 2</strong> first. It’s the
            only page with both “Table 1: Gate counts (continued)” above the column headings and
            “Continued on next page” below the data.
          </p>
          <p>
            The <a href={`${manual}#page=4`}>footer</a> between <code>\endhead</code> and{' '}
            <code>\endfoot</code> prints that note on pages 1 and 2. On page 3, the block ending in{' '}
            <code>\endlastfoot</code> replaces it with a{' '}
            <Link href="/learn/horizontal-lines">booktabs rule</Link> below row 06.
          </p>
          <p>
            <strong>Test automatic breaks:</strong> delete both <code>\pagebreak</code> lines. The
            six rows fit on one page, with no continuation text. Now repeat just the six data rows
            until you have 60. The header should repeat again without a manual break.
          </p>

          <h2 id="captions">Why is my table listed more than once?</h2>
          <p>
            A plain <code>\caption</code> in the repeating header adds an entry to the{' '}
            <Link href="/learn/table-of-contents#lists">List of Tables</Link> each time that header
            prints. Use <code>\caption[]</code> instead. The{' '}
            <a href={`${manual}#page=5`}>empty brackets</a> keep the number but suppress the extra
            entries. Leave <code>\label</code> with the first caption only.
          </p>
          <p>
            In the original three-page example, change only the second caption command. Keep its
            text and the final <code>{String.raw`\\`}</code> unless you remove the whole line.
            Recompile until the list updates.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Second caption</th>
                <th scope="col">Caption on pages 2 and 3</th>
                <th scope="col">Total list entries</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>\caption[]</code>
                </td>
                <td>Table 1: Gate counts (continued)</td>
                <td>1</td>
              </tr>
              <tr>
                <td>
                  <code>\caption</code>
                </td>
                <td>Table 1: Gate counts (continued)</td>
                <td>3</td>
              </tr>
              <tr>
                <td>
                  <code>\caption*</code>
                </td>
                <td>Gate counts (continued)</td>
                <td>1</td>
              </tr>
              <tr>
                <td>Remove the line</td>
                <td>No caption</td>
                <td>1</td>
              </tr>
            </tbody>
          </table>
          <p className="text-sm text-muted-foreground">
            Tested January 1, 2027 with pdfLaTeX (TeX Live 2023). Each version took three runs
            starting with no auxiliary files. The counts include the first caption.
          </p>

          <h2 id="troubleshooting">Why won’t my longtable break across pages?</h2>
          <ul>
            <li>
              <strong>The whole table runs off the page.</strong> Remove any enclosing{' '}
              <code>table</code>, <code>minipage</code> or <code>\resizebox</code>. Each keeps its
              contents in one piece. Put the caption inside <code>longtable</code> and end its row
              with <code>{String.raw`\\`}</code>.
            </li>
            <li>
              <strong>One tall row leaves a large gap.</strong> A <code>{'p{5cm}'}</code> column
              wraps text, but <a href={`${manual}#page=3`}>a row cannot split across pages</a>.
              Divide the text into several rows and repeat the ID so a reader can follow it across
              the break.
            </li>
            <li>
              <strong>“longtable not in 1-column mode”.</strong> The{' '}
              <a href="https://ctan.org/pkg/longtable">package requires one-column layout</a>. Move
              the table outside <code>multicols</code>. In a standard{' '}
              <Link href="/learn/multiple-columns">two-column document</Link>, if the publisher
              permits it, switch to <code>\onecolumn</code> before the table and back to{' '}
              <code>\twocolumn</code> afterwards. Each switch starts a new page.
            </li>
          </ul>

          <h2>Frequently asked questions</h2>
          {faq.map(({ question, answer }) => (
            <section key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </section>
          ))}
        </article>
      </div>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return learnMetadata(page)
}
