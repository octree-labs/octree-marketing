import { learnModified } from '@/data/learn-modified'
import type { Metadata } from 'next/types'

import { learnMetadata, type FaqItem } from '@/utilities/learnMetadata'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import React from 'react'
import { generateBreadcrumbSchema, getLearnBreadcrumbs } from '@/utilities/generateBreadcrumbs'
import { LearnSchema } from '@/components/Learn/schema'

export const dynamic = 'force-static'
export const revalidate = 3600

const breadcrumbs = getLearnBreadcrumbs('Using Colors', 'colors')
const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs)

const page = {
  slug: 'colors',
  title: 'Colors in LaTeX: \\colorbox, \\textcolor and xcolor',
  seoTitle: 'LaTeX Colors: colorbox, textcolor and xcolor',
  description:
    'Use xcolor for LaTeX text, hex colors, wrapping panels and table cells. Test complete examples and fix color leaks, box widths and package option clashes.',
  keywords:
    'latex color, xcolor, textcolor, colorbox, definecolor, rowcolors, pagecolor, color models, package option clash',
}

const faq: FaqItem[] = [
  {
    question: 'How do I change text color in LaTeX?',
    answer:
      'Load xcolor and use \\textcolor{blue}{text} for a short passage. For a declaration affecting a whole block, put the declaration inside its scope: {\\color{blue} text}. A color declaration outside the group can leak into following text.',
  },
  {
    question: 'How do I use a hex color?',
    answer:
      'Define a name with the HTML model, for example \\definecolor{accent}{HTML}{174A7E}. Omit the leading hash and use the defined name in textcolor or colorbox. RGB integer values and rgb fractional values use different models.',
  },
  {
    question: 'Why does my colorbox not wrap?',
    answer:
      'A colorbox is an unbreakable horizontal box. Put a parbox inside it to wrap the contents and subtract padding from the available width. A framed box also requires subtracting the frame thickness; the resulting outer box still cannot split across pages.',
  },
  {
    question: 'Why does rowcolor produce an undefined-command error?',
    answer:
      'Load xcolor with its table option, which enables the table-coloring commands through colortbl. If another package or class already loaded xcolor, arrange the options before that first load rather than loading it again with conflicting options.',
  },
]

export default function LearnPage() {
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
        datePublished="2026-02-24"
        dateModified={learnModified['colors']}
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
          <h1>{page.title}</h1>
          <p className="text-sm text-muted-foreground">Updated December 4, 2026</p>
          <p>
            {'Load xcolor and use '}
            <code>{'\\textcolor{blue}{text}'}</code>
            {' to color a short passage. Use '}
            <code>{'\\colorbox{yellow}{text}'}</code>
            {' for a background or '}
            <code>{'\\fcolorbox{blue}{white}{text}'}</code>
            {' for a framed box. Define a reusable hex color with '}
            <code>{'\\definecolor{accent}{HTML}{174A7E}'}</code>
            {
              ': the HTML value has six hexadecimal digits and no leading hash. Color declarations need careful grouping, and colored boxes need explicit width planning.'
            }
          </p>
          <h2>{'Choose a color model and name the purpose'}</h2>
          <p>
            {
              'The xcolor package accepts several models that look similar but interpret numbers differently. Lowercase '
            }
            <code>{'rgb'}</code>
            {' uses components between zero and one; uppercase '}
            <code>{'RGB'}</code>
            {' uses integers between zero and 255. '}
            <code>{'HTML'}</code>
            {
              ' uses hexadecimal digits. Mixing these conventions is a common reason a color looks wrong even though the document compiles. If the source color is a web hex value, keep it in the HTML model rather than manually converting it.'
            }
          </p>
          <p>
            {
              'Give reusable colors semantic names such as “accent”, “warning”, and “panel”. That lets you change a palette in one place without searching every paragraph for a particular blue. It also makes a later grayscale version easier to maintain. A name is case-sensitive: '
            }
            <code>{'Accent'}</code>
            {' and '}
            <code>{'accent'}</code>
            {
              ' are different identifiers. Avoid redefining a standard name such as blue unless you deliberately want every use, including package-generated material, to change.'
            }
          </p>
          <p>
            {'The expression '}
            <code>{'accent!15'}</code>
            {' mixes fifteen percent accent with white. The expression '}
            <code>{'accent!70!black'}</code>
            {
              ' mixes seventy percent accent with black. These are mixtures, not opacity settings: background objects do not show through as they would with transparency. Test the actual PDF on a white page and in print rather than inferring contrast from the percentage alone.'
            }
          </p>
          <h2>{'A complete scoped text and panel example'}</h2>
          <p>
            {
              'This article uses one custom color for text, one pale mixture for a panel, and a local group around a color declaration. Save it as '
            }
            <code>{'colors.tex'}</code>
            {
              ' and compile with pdfLaTeX. The framed panel includes a paragraph box so its text can wrap; the width calculation accounts for both padding and frame thickness.'
            }
          </p>
          <pre>
            <code>
              {
                '\\documentclass{article}\n\\usepackage{xcolor}\n\\definecolor{accent}{HTML}{174A7E}\n\\begin{document}\nNormal text. \\textcolor{accent}{A short colored phrase.}\n\n{\\color{accent}\nThis entire paragraph uses the accent color. It ends before the\ngroup closes, so the following paragraph returns to normal.\\par}\n\nThis paragraph is black again.\n\n\\noindent\\fcolorbox{accent}{accent!10}{%\n  \\parbox{\\dimexpr\\linewidth-2\\fboxsep-2\\fboxrule\\relax}{%\n    \\textbf{Result: accepted.} The label communicates the outcome\n    even when the page is printed without color. This longer\n    explanation wraps within the available text width.\n  }%\n}\n\\end{document}'
              }
            </code>
          </pre>
          <p>
            {
              'The output should contain a blue phrase, a blue paragraph, then a black paragraph. The pale panel should fit within the text block, with a visible border and a wrapping explanation. If the paragraph after the group is still colored, check whether you moved the declaration outside the opening brace. The syntax '
            }
            <code>{'\\color{accent}{text}'}</code>
            {
              ' does not create a scope around the declaration; the second group contains text but does not undo the earlier color switch.'
            }
          </p>
          <p>
            {'The paragraph ends with '}
            <code>{'\\par'}</code>
            {
              ' inside the group intentionally. More generally, finish a locally formatted paragraph before restoring paragraph-sensitive settings. For only a few words, prefer textcolor’s explicit argument because it is easier to review and less likely to leak when surrounding prose is edited. Use a declaration when the scope itself is meaningful, such as an entire environment or local block.'
            }
          </p>
          <h2>{'Why a colorbox runs into the margin'}</h2>
          <p>
            {
              'A basic colorbox is an unbreakable horizontal box. Giving it a long sentence does not make that sentence wrap automatically. A parbox inside it creates internal line breaking, but the outer colorbox still cannot split across pages. For a warning longer than a page, choose a dedicated breakable-box package or normal paragraphs instead of increasing the box height and hoping the page builder can divide it.'
            }
          </p>
          <p>
            {
              'The visible width includes the contents plus padding on both sides. A frame adds its own thickness on both sides too. That is why a parbox of exactly '
            }
            <code>{'\\linewidth'}</code>
            {' inside a framed box is too wide. Subtract twice '}
            <code>{'\\fboxsep'}</code>
            {' and twice '}
            <code>{'\\fboxrule'}</code>
            {
              ' for fcolorbox; a borderless colorbox needs only the padding subtraction. Use the local linewidth rather than textwidth when the panel may sit inside a list or narrow column.'
            }
          </p>
          <p>
            {
              'The percent signs after opening braces in the example suppress source whitespace at sensitive box boundaries. They are not decorative comments: accidental spaces beside the contents can make an otherwise exact-width construction wider. If a border protrudes slightly, inspect whitespace and padding before applying a negative horizontal space. Negative spacing can hide the symptom while leaving the underlying measurement wrong.'
            }
          </p>
          <h2>{'Table colors require the table option'}</h2>
          <p>
            {
              'Load xcolor with its table option to enable row and cell coloring through colortbl. The following complete example shades a header and marks one cell. It keeps a textual status in the cell, so the distinction survives grayscale printing or a reader who cannot distinguish the hues. The table remains an ordinary tabular; the coloring commands do not change the number of columns.'
            }
          </p>
          <pre>
            <code>
              {
                '\\documentclass{article}\n\\usepackage[table]{xcolor}\n\\definecolor{accent}{HTML}{174A7E}\n\\begin{document}\n\\begin{tabular}{llr}\n\\rowcolor{accent!15}\nSample & Status & Score \\\\\nA & Accepted & 92 \\\\\nB & \\cellcolor{yellow!25}Review needed & 61 \\\\\nC & Accepted & 88\n\\end{tabular}\n\\end{document}'
              }
            </code>
          </pre>
          <p>
            {
              'Expect the first row to have a pale blue background and only the middle cell of row B to be yellow. Put rowcolor at the beginning of the row, before its first cell’s text. A misplaced row command can produce an alignment error, which should be fixed structurally rather than by adding extra row breaks. If cellcolor is undefined, verify that the table option was supplied when xcolor first loaded.'
            }
          </p>
          <p>
            {'For alternating rows, '}
            <code>{'\\rowcolors{2}{white}{gray!15}'}</code>
            {
              ' starts applying the scheme at row two; the second and third arguments specify the odd-row and even-row colors. Header placement and skipped rows affect which visible rows receive each shade, so inspect the rendered result. Confine the setting to a group when only one table should use it, and prefer explicit row colors for small tables whose exceptions matter more than a repeating pattern.'
            }
          </p>
          <h2>{'Package options and template compatibility'}</h2>
          <p>
            {
              'The base color names include red, blue, black, white, gray, and several others. Extended sets require options such as dvipsnames or svgnames, with names like ForestGreen or SteelBlue. Use the documentation’s exact spelling. A familiar CSS color name is not necessarily available in the option set currently loaded, and adding several name sets unnecessarily can make their overlapping definitions harder to reason about.'
            }
          </p>
          <p>
            {
              'An “Option clash for package xcolor” means the package was already loaded without the options you are now requesting. This frequently happens in presentation classes or templates that load graphics packages on your behalf. Inspect the class and preamble first. If you control the document entry point, pass required options before the class loads the package using '
            }
            <code>{'\\PassOptionsToPackage{table}{xcolor}'}</code>
            {
              ' before documentclass; do not simply load xcolor a second time with different options.'
            }
          </p>
          <p>
            {
              'The exact solution depends on the class. A publisher may expose a supported option or restrict additional packages. Test a minimal file using that same class, then restore the rest of the preamble. A generic article example proves the color command, but it does not prove compatibility with every conference template, PDF workflow, or package order.'
            }
          </p>
          <h2>{'Color in equations, links, and final output'}</h2>
          <p>
            {
              'Use color inside math without converting the mathematics into plain text. For example, the math fragment '
            }
            <code>{'{\\color{red}x^{2}}+y^{2}'}</code>
            {
              ' colors only the first term; put it inside math delimiters in a document that loads xcolor. Preserve the formula’s structure and check the spacing around relations if you introduce additional groups. Color should annotate meaning, not replace the symbols that carry it.'
            }
          </p>
          <p>
            {
              'Link colors are controlled by hyperref settings rather than by wrapping every link in textcolor. Page backgrounds use pagecolor and have different scope from a text panel. Keep those tasks separate while debugging: first establish that a short phrase uses the desired color, then test the specific link, table, or background mechanism. Finally verify that important distinctions remain legible without color and that the exported PDF matches the publication’s requirements.'
            }
          </p>
          <h2>Reference palette, alternating rows, and page backgrounds</h2>
          <p>
            Keep model ranges and name sets separate. A model describes a color value; an option
            supplies additional predefined names. The following compact reference complements the
            scoped panel rather than introducing another box package.
          </p>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>Input</th>
                  <th>Example value or name</th>
                  <th>Requirement</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>HTML</td>
                  <td>
                    <code>174A7E</code>
                  </td>
                  <td>Six hex digits, no hash.</td>
                </tr>
                <tr>
                  <td>RGB</td>
                  <td>
                    <code>23,74,126</code>
                  </td>
                  <td>Three integers from zero to 255.</td>
                </tr>
                <tr>
                  <td>rgb</td>
                  <td>
                    <code>0.1,0.3,0.5</code>
                  </td>
                  <td>Three components from zero to one.</td>
                </tr>
                <tr>
                  <td>gray</td>
                  <td>
                    <code>0.8</code>
                  </td>
                  <td>Zero is black; one is white.</td>
                </tr>
                <tr>
                  <td>dvipsnames</td>
                  <td>
                    <code>ForestGreen</code>
                  </td>
                  <td>Load the option; preserve capitalization.</td>
                </tr>
                <tr>
                  <td>svgnames</td>
                  <td>
                    <code>SteelBlue</code>
                  </td>
                  <td>A separate optional name set.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            This complete example colors the first page, then explicitly resets the background for
            the next page. The table starts its alternating scheme at row two, so B is white and A
            and C are pale gray. Grouping confines the row-color policy to this table; page
            backgrounds should instead be changed deliberately at page boundaries.
          </p>
          <pre>
            <code>{`\\documentclass{article}
\\usepackage[table,dvipsnames]{xcolor}
\\begin{document}
\\pagecolor{yellow!10}
\\textcolor{ForestGreen}{Results on a pale page.}
\\par
{\\rowcolors{2}{white}{gray!15}
\\begin{tabular}{lr}
Sample & Score\\\\
A & 92\\\\
B & 61\\\\
C & 88
\\end{tabular}\\par}
\\clearpage
\\nopagecolor
This page has no explicit background color.
\\end{document}`}</code>
          </pre>
          <p>
            Page color applies to the page background, not just the text block. It does not
            automatically choose a contrasting foreground, and it may be unsuitable for a submission
            or a print workflow. Always test the exported PDF and keep status labels meaningful when
            color is unavailable.
          </p>
          <h2>Documentation and scope</h2>
          <p>
            Every displayed code block above is a complete document. Inline snippets are fragments
            to use in the stated context; examples explicitly described as errors are diagnostic
            illustrations, not runnable documents. Consult the package authors’ documentation for
            version-specific behavior:
          </p>
          <ul>
            <li>
              <a href="https://ctan.org/pkg/xcolor" target="_blank" rel="noopener noreferrer">
                xcolor manual: models, expressions, boxes and table options
              </a>
            </li>
            <li>
              <a href="https://ctan.org/pkg/colortbl" target="_blank" rel="noopener noreferrer">
                colortbl documentation: row, column and cell backgrounds
              </a>
            </li>
          </ul>
          <h2>Frequently asked questions</h2>
          {faq.map(({ question, answer }) => (
            <React.Fragment key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </React.Fragment>
          ))}
          <h2>Related guides</h2>
          <ul>
            <li>
              <Link href="/learn/tables">Tables: column structure and alignment</Link>
            </li>
            <li>
              <Link href="/learn/hyperlinks">Hyperlinks: link appearance and destinations</Link>
            </li>
            <li>
              <Link href="/learn/sections">Sections: heading formatting and structure</Link>
            </li>
          </ul>
          <div className="not-prose mt-12 p-6 bg-primary/5 rounded-lg border border-primary/10">
            <h2 className="text-lg font-semibold mb-2">Test the complete example</h2>
            <p className="text-muted-foreground mb-4">
              {
                'Compile the panel and table examples in LaTeX Preview, then compare the PDF with your document’s actual page width. Open Octree for project-level palette changes.'
              }
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              New accounts may need a paid plan during onboarding before entering the editor. Check
              the access and export options shown for your account.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="https://tools.useoctree.com/tools/latex-preview"
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: 'outline' })}
              >
                Open LaTeX Preview
              </Link>
              <Link
                href="https://app.useoctree.com"
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants()}
              >
                Open Octree
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return learnMetadata(page)
}
