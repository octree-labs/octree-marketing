import type { Metadata } from 'next/types'

import { learnMetadata, type FaqItem } from '@/utilities/learnMetadata'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import React from 'react'
import { generateBreadcrumbSchema, getLearnBreadcrumbs } from '@/utilities/generateBreadcrumbs'
import { LearnSchema } from '@/components/Learn/schema'

export const dynamic = 'force-static'
export const revalidate = 3600

const breadcrumbs = getLearnBreadcrumbs('Spacing in LaTeX', 'spacing')
const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs)

const page = {
  slug: 'spacing',
  title: 'Spacing in LaTeX: Horizontal, Vertical and Math Mode Spacing',
  seoTitle: 'Spacing in LaTeX: Horizontal, Vertical and Math',
  description:
    'Choose LaTeX text, math, line and paragraph spacing correctly. Compile setspace and parskip examples and debug lengths, discarded gaps and forced breaks.',
  keywords:
    'spacing latex, spacing in latex, spaces latex, latex space, latex hspace, latex vspace, latex quad, latex qquad, latex math spacing, latex thin space, latex negative space, latex line spacing, latex double spacing, latex setspace, latex linespread, latex parskip, latex paragraph spacing, latex smallskip medskip bigskip, latex vertical space, latex horizontal space, latex hfill, latex vfill, latex space between lines, latex missing number treated as zero, latex vspace star',
}

const LAST_UPDATED = '2026-12-04'

const faq: FaqItem[] = [
  {
    question: 'How do I add horizontal space in LaTeX?',
    answer:
      'Use a normal source space between words, ~ when the space must not break, or \\hspace{1em} for an explicit width. Math mode ignores ordinary source spaces; use mathematical structure and small explicit spaces where the notation needs them.',
  },
  {
    question: 'How do I get double or one-and-a-half spacing?',
    answer:
      'Load setspace and use \\doublespacing or \\onehalfspacing. These named settings are not aliases for literal baseline multipliers. Test wrapping paragraphs, footnotes and captions in the final class rather than judging a single line.',
  },
  {
    question: 'Why does vertical space disappear at the top of a page?',
    answer:
      'Ordinary vertical glue can be discarded at a page break. Use \\vspace* when the space must survive there. The starred form changes break behavior, not the requested length; do not use it to work around an unrelated float-placement problem.',
  },
  {
    question: 'Why do I get “There’s no line here to end”?',
    answer:
      'A forced line break was used where no line exists, often after a blank source line. Remove it and choose paragraph spacing or vertical space instead. Repeated forced breaks are not a reliable way to create paragraph gaps.',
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
        datePublished="2026-11-09"
        dateModified={LAST_UPDATED}
        faq={faq}
      />
      <div className="container">
        <div className="mb-8 max-w-4xl mx-auto">
          <Link href="/learn">← Back to Learn</Link>
        </div>
        <article className="prose prose-lg dark:prose-invert max-w-4xl mx-auto">
          <h1>{page.title}</h1>
          <p className="text-sm text-muted-foreground">Updated December 4, 2026</p>
          <p>
            {
              'Choose the spacing command by what you are separating. In text, ordinary source spaces collapse to one space; use '
            }
            <code>{'~'}</code>
            {' for an unbreakable space or '}
            <code>{'\\hspace{1em}'}</code>
            {
              ' for an explicit width. In math, use semantic operators first and small adjustments such as '
            }
            <code>{'\\,'}</code>
            {
              ' only when needed. Between paragraphs use paragraph spacing or vertical glue, not repeated forced line breaks. For body line spacing, use setspace’s named settings.'
            }
          </p>
          <h2>{'First identify the kind of gap'}</h2>
          <p>
            {
              'Horizontal spacing, baseline spacing, and paragraph spacing are independent. Increasing the distance between paragraphs does not double the spacing between lines within a paragraph. Similarly, increasing a font size may change its normal baseline distance without changing the paragraph skip. Before editing a template, decide whether the problem occurs inside a line, between wrapped lines, between paragraphs, or around a structural object such as a heading.'
            }
          </p>
          <p>
            {
              'In ordinary prose, a single newline behaves much like a space; a blank line starts a new paragraph. Multiple spaces do not make an alignment grid. A backslash command consisting of letters consumes following source spaces, so '
            }
            <code>{'\\LaTeX{} is'}</code>
            {' preserves the intended gap after the logo. A nonbreaking space in '}
            <code>{'Section~3'}</code>
            {
              ' keeps the label and number together, but excessive nonbreaking spaces can make a narrow line impossible to fit.'
            }
          </p>
          <p>
            {
              'For columns of information, use a table or an alignment environment rather than counting spaces. The correct distance depends on font metrics and line breaking, so a sequence that looks aligned in a monospace editor will not align the printed text. Solve the document structure before tuning the dimensions; this usually removes more spacing problems than a collection of local corrections.'
            }
          </p>
          <h2>{'A complete text and math spacing comparison'}</h2>
          <p>
            {
              'Compile this file with pdfLaTeX. It shows ordinary text spacing, a nonbreaking reference, a fixed horizontal gap, and mathematical spacing with an upright operator. The equation is deliberately simple enough that you can inspect the gaps rather than decipher the algebra. The two inline formulas should have the same mathematical spacing despite different spaces in their source.'
            }
          </p>
          <pre>
            <code>
              {
                '\\documentclass{article}\n\\usepackage{amsmath}\n\\begin{document}\nSeveral     source spaces become one printed space.\nSee Section~3. \\LaTeX{} keeps this word separate.\n\nLeft\\hspace{1cm}right.\n\nCompare $a+b=c$ with $a + b = c$.\n\\[\n  \\int_{0}^{1} x^{2}\\,\\mathrm{d}x=\\frac{1}{3},\n  \\qquad \\operatorname{Var}(X)=\\sigma^{2}.\n\\]\n\\noindent Name:\\hfill Date:\n\\end{document}'
              }
            </code>
          </pre>
          <p>
            {
              'The fixed gap is one centimetre, while the stretchable hfill pushes the date label toward the right margin on its line. In the display, LaTeX supplies spacing around equality signs and the binary plus sign automatically. The thin space before the differential separates it from the integrand; the upright d is a typography choice often required by a house style, not a numerical operation.'
            }
          </p>
          <p>
            {'The expression '}
            <code>{'\\operatorname{Var}'}</code>
            {' makes a named operator with operator spacing. Typing '}
            <code>{'Var'}</code>
            {
              ' directly in math would create three italic variables; manually adding spaces around those letters does not fix their role. The same principle applies to built-in functions such as sine and logarithm. Use their commands instead of rebuilding the appearance with isolated letters and glue.'
            }
          </p>
          <h2>{'Math spaces are adjustments, not a layout engine'}</h2>
          <p>
            {'The common explicit math spaces are a thin space, '}
            <code>{'\\,'}</code>
            {'; a medium space, '}
            <code>{'\\:'}</code>
            {'; a thick space, '}
            <code>{'\\;'}</code>
            {'; and a negative thin space, '}
            <code>{'\\!'}</code>
            {
              '. Their nominal widths are three, four, five, and negative three mu respectively. A mu is based on the current math symbol font quad, so it is not a fixed physical millimetre measurement. Some spacing behavior also depends on math style and package definitions; inspect scripts instead of assuming a display adjustment transfers unchanged.'
            }
          </p>
          <p>
            {
              'The commands quad and qquad provide larger separations of one and two em. They are useful between related expressions in a display, but not for lining up equal signs across multiple rows. Use an amsmath alignment environment for that. Negative spacing can improve a specific symbol combination, yet a formula full of negative spaces often signals that the wrong operator or delimiter construction was chosen upstream.'
            }
          </p>
          <h2>{'Baseline spacing with setspace'}</h2>
          <p>
            {
              'The named commands onehalfspacing and doublespacing are tuned settings, not literal multipliers of one and a half or two applied indiscriminately. The normal baseline already exceeds the font’s nominal point size. A custom setstretch factor multiplies the baseline mechanism, so '
            }
            <code>{'\\setstretch{1.5}'}</code>
            {' is not simply another spelling of '}
            <code>{'\\onehalfspacing'}</code>
            {
              '. Use the name your institution requests, then inspect the final class and font combination.'
            }
          </p>
          <pre>
            <code>
              {
                "\\documentclass[12pt]{article}\n\\usepackage{setspace}\n\\onehalfspacing\n\\begin{document}\nThis paragraph contains enough text to wrap across several lines.\nIts baseline spacing follows the named one-and-a-half setting.\nCompare the distance between its lines with the local passage below,\nnot merely the gap before the next paragraph.\n\\footnote{An ordinary footnote uses the package's single-spacing reset.}\n\n\\begin{singlespace}\nThis local passage returns to single spacing. It also contains enough\ntext to wrap, so the baseline distance is visible without relying on\na one-line sample that cannot demonstrate interline spacing.\n\\end{singlespace}\n\nThe body setting resumes after the environment.\n\\end{document}"
              }
            </code>
          </pre>
          <p>
            {
              'Expect the main paragraph to have more space between its baselines than the local passage. Setspace normally resets footnotes and ordinary figure or table floats to single spacing. That is not a promise about every caption mechanism, standalone tabular, or custom environment. If a thesis specification has separate caption and footnote rules, test those structures explicitly in the real template rather than assuming the body setting covers them.'
            }
          </p>
          <h2>{'Paragraph spacing without manual blank lines'}</h2>
          <p>
            {
              'A blank source line begins a paragraph; it does not request an arbitrary vertical distance. The class decides the indentation and paragraph skip. For a block-paragraph style, parskip coordinates paragraph spacing with lists and contents structures more carefully than setting a large parskip length alone. Do not add forced line breaks at every paragraph boundary to simulate that style.'
            }
          </p>
          <pre>
            <code>
              {
                "\\documentclass{article}\n\\usepackage{parskip}\n\\begin{document}\nThe first paragraph uses the package's block-paragraph style.\nIt can wrap naturally without manual line breaks.\n\nThe second paragraph is separated by vertical space rather than\nan initial indentation.\n\n\\begin{itemize}\n\\item List spacing is a separate structural concern.\n\\item Inspect it when changing the paragraph style.\n\\end{itemize}\n\\end{document}"
              }
            </code>
          </pre>
          <p>
            {
              'The output should have unindented paragraphs separated by a visible gap. If you need exact lengths instead, set parindent and parskip deliberately and inspect lists, headings, and the table of contents afterward. Paragraph skip is glue and can include stretch and shrink components, allowing the page builder to distribute space. A rigid length can be appropriate, but it removes flexibility that the original class may rely on.'
            }
          </p>
          <h2>{'Vertical gaps and page boundaries'}</h2>
          <p>
            {'Use '}
            <code>{'\\vspace{1cm}'}</code>
            {
              ' between paragraphs for a deliberate vertical gap. Ordinary vertical space may disappear at a page boundary; the starred form preserves requested space there. Similarly, the starred horizontal-space command preserves space that would otherwise be discarded at a line boundary. The star is not a stronger spacing amount: it changes whether the space survives a break.'
            }
          </p>
          <p>
            {
              'The commands smallskip, medskip, and bigskip use predefined vertical glue, whose exact values and flexibility should not be treated as universal across classes. Vfill distributes available vertical space rather than allocating a fixed gap. Avoid using either fixed or stretchable skips to place a figure that belongs in a float: float placement and page construction have their own rules, and a local gap can become wrong when the preceding text changes.'
            }
          </p>
          <h2>{'Read the error as a clue to the expected input'}</h2>
          <p>
            {
              '“Missing number, treated as zero” means a numeric value was expected. “Illegal unit of measure” often means you supplied a number without its unit. The intentional-error fragment '
            }
            <code>{'\\vspace{2}'}</code>
            {' needs a length such as '}
            <code>{'\\vspace{2em}'}</code>
            {
              '. These fragments illustrate diagnostics; they are not complete runnable documents. A length argument cannot be replaced with a word such as “large”.'
            }
          </p>
          <p>
            {
              'A subtler case occurs when a line after a forced break begins with an opening square bracket. LaTeX may read that bracketed text as the break command’s optional extra-spacing argument. Place '
            }
            <code>{'\\relax'}</code>
            {
              ' after the break to stop that interpretation, or group the literal opening bracket. “There’s no line here to end” instead means a forced break was used where no current line exists, often after a blank line. Remove the unnecessary break and use paragraph or vertical spacing according to the actual intent.'
            }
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
              <a
                href="https://www.latex-project.org/help/documentation/amsldoc.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                amsmath user guide, section 4.2: math spacing commands
              </a>
            </li>
            <li>
              <a href="https://ctan.org/pkg/setspace" target="_blank" rel="noopener noreferrer">
                setspace documentation: named and custom line spacing
              </a>
            </li>
            <li>
              <a href="https://ctan.org/pkg/parskip" target="_blank" rel="noopener noreferrer">
                parskip documentation: paragraph spacing and surrounding structures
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
              <Link href="/learn/font-size">Font size: baseline distance and local grouping</Link>
            </li>
            <li>
              <Link href="/learn/multiline-equations">
                Multiline equations: alignment instead of manual gaps
              </Link>
            </li>
            <li>
              <Link href="/learn/lists">Lists: item spacing and indentation</Link>
            </li>
          </ul>
          <div className="not-prose mt-12 p-6 bg-primary/5 rounded-lg border border-primary/10">
            <h2 className="text-lg font-semibold mb-2">Test the complete example</h2>
            <p className="text-muted-foreground mb-4">
              {
                'Compare the wrapping paragraphs in LaTeX Preview before changing your template. Open an Octree project to check the same settings with your real headings, lists and captions.'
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
