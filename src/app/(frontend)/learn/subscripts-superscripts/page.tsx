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

const breadcrumbs = getLearnBreadcrumbs('Subscripts & Superscripts', 'subscripts-superscripts')
const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs)

const page = {
  slug: 'subscripts-superscripts',
  title: 'Subscript and Superscript in LaTeX: _, ^, \\textsubscript and Exponents',
  seoTitle: 'Subscript and Superscript in LaTeX (_ and ^)',
  description:
    'Write LaTeX superscripts and subscripts with correct grouping, text labels, operator limits, units and chemistry. Compile examples and diagnose script errors.',
  keywords:
    'latex superscript, latex subscript, textsuperscript, textsubscript, exponent grouping, prescript, squared and cubed units, double superscript error',
}

const faq: FaqItem[] = [
  {
    question: 'How do I write a superscript or subscript in LaTeX?',
    answer:
      'Inside math mode, use ^ for superscripts and _ for subscripts. Write $x^{10}$ or $x_{i+1}$ with braces around the entire script. In ordinary text, use \\textsuperscript or \\textsubscript instead.',
  },
  {
    question: 'Why does x^10 raise only one digit?',
    answer:
      'A script takes one token unless you group its contents. The input x^10 raises the digit 1 and leaves 0 on the baseline. Use x^{10} inside math mode; successful compilation does not detect this notation mistake.',
  },
  {
    question: 'How do I combine upper and lower scripts?',
    answer:
      'Write x_{i}^{2} inside math mode. Both scripts attach to x, and their order in the source does not matter. Grouping an already subscripted expression changes the base and can change the placement.',
  },
  {
    question: 'What causes a double superscript error?',
    answer:
      'Two separate upper scripts were attached to the same base. Decide whether the expression needs one combined exponent, a nested exponent, or parentheses around an already raised base; do not remove a caret without checking the intended mathematics.',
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
        dateModified={learnModified['subscripts-superscripts']}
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
            {'Use '}
            <code>{'^'}</code>
            {' for a superscript and '}
            <code>{'_'}</code>
            {' for a subscript inside math mode: '}
            <code>{'$x^{2}$'}</code>
            {', '}
            <code>{'$x_{i}$'}</code>
            {', and '}
            <code>{'$x_{i}^{2}$'}</code>
            {
              '. Group a multi-character script in braces. For raised or lowered words in ordinary text, use '
            }
            <code>{'\\textsuperscript{st}'}</code>
            {' or '}
            <code>{'\\textsubscript{2}'}</code>
            {
              ' instead. These commands solve different problems: mathematical scripts attach to a mathematical base, while text scripts preserve text typography.'
            }
          </p>
          <h2>{'Choose the mode before choosing the command'}</h2>
          <p>
            {
              'An exponent belongs in mathematics even when the equation sits inside a sentence. Write '
            }
            <code>{'$10^{-3}$'}</code>
            {
              ' rather than putting only the minus sign into a text superscript. Conversely, an ordinal in a sentence need not become a mathematical variable: '
            }
            <code>{'21\\textsuperscript{st}'}</code>
            {
              ' keeps the letters in the surrounding text font. Neither the basic math operators nor the text commands require a package in current LaTeX.'
            }
          </p>
          <p>
            {
              'The distinction also affects spaces and letters. Math ignores ordinary source spaces and treats consecutive letters as separate variables. A subscript that names a measurement, such as the word “initial”, should therefore be upright. With amsmath, '
            }
            <code>{'v_{\\text{initial}}'}</code>
            {' supports words and spaces; '}
            <code>{'v_{\\mathrm{rms}}'}</code>
            {
              ' suits a short upright abbreviation. Use an italic index when it really is a variable, as in '
            }
            <code>{'v_{i}'}</code>
            {'. Do not globally force all subscripts upright just to fix one descriptive label.'}
          </p>
          <h2>{'A complete example: indexed measurements and powers'}</h2>
          <p>
            {'Save the following as '}
            <code>{'scripts.tex'}</code>
            {
              ' and compile with pdfLaTeX. It deliberately uses only amsmath beyond the article class, so you can separate script syntax from specialist unit or chemistry packages. The inline measurement, displayed calculation, and sentence at the end demonstrate three different uses rather than three spellings of the same thing.'
            }
          </p>
          <pre>
            <code>
              {
                '\\documentclass{article}\n\\usepackage{amsmath}\n\\begin{document}\nThe initial speed is $v_{\\text{initial}}=3\\,\\mathrm{m}\\,\\mathrm{s}^{-1}$.\nFor samples $x_{i}$, define\n\\[\n  E_{n}=\\sum_{i=1}^{n} x_{i}^{2},\n  \\qquad x_{i}=2^{i-1}.\n\\]\nThus $E_{3}=1^{2}+2^{2}+4^{2}=21$.\nCompare $2^{10}=1024$ with $2^{1}0$.\nThe 21\\textsuperscript{st} sample contains H\\textsubscript{2}O.\n\\end{document}'
              }
            </code>
          </pre>
          <p>
            {
              'The output should show both scripts attached to the same x in the summation, an upright “initial” below v, and the entire negative one above the unit s. The second comparison intentionally prints a baseline zero after a raised one; it is legal input but not ten as an exponent. This is a useful regression check because an incorrect expression can compile without any warning.'
            }
          </p>
          <p>
            {
              'The numerical check is independent of typography: the first three samples are one, two, and four, and their squared sum is twenty-one. LaTeX does not evaluate this calculation. If you change the sample definition, you must change the printed result yourself. Treat the PDF as typeset notation, not a symbolic algebra verification.'
            }
          </p>
          <h2>{'Braces control how much belongs to the script'}</h2>
          <p>
            {
              'After a caret or underscore, TeX consumes one token or one braced group. A digit is one token; a command such as '
            }
            <code>{'\\alpha'}</code>
            {' is also one token. Thus '}
            <code>{'x^\\alpha'}</code>
            {' works, but '}
            <code>{'x^10'}</code>
            {' raises only the one. The same mistake occurs with signs: '}
            <code>{'e^-x'}</code>
            {' raises the minus sign alone, whereas '}
            <code>{'e^{-x}'}</code>
            {
              ' raises the complete negative exponent. These are math fragments, to be placed between math delimiters, not standalone documents.'
            }
          </p>
          <p>
            {'Brace every script when editing formulas that will evolve. Changing '}
            <code>{'x^{2}'}</code>
            {' to '}
            <code>{'x^{2n+1}'}</code>
            {
              ' cannot accidentally leave characters on the baseline. Nested braces preserve the mathematical tree: '
            }
            <code>{'a^{b^{c}}'}</code>
            {' means a raised to the power b-to-the-c, whereas '}
            <code>{'(a^{b})^{c}'}</code>
            {
              ' explicitly raises the entire first power. The parentheses in the latter expression are meaningful notation; invisible braces alone do not explain your intended algebra to the reader.'
            }
          </p>
          <p>
            {
              'TeX reduces first-level scripts to script size and second-level scripts to scriptscript size. Further nesting does not keep shrinking indefinitely. A deeply nested expression can therefore become crowded even though its braces are correct. For a long exponent, consider '
            }
            <code>{'\\exp\\left(-x^{2}/(2\\sigma^{2})\\right)'}</code>
            {
              ' in math mode. That changes the presentation, not the function, and is often easier to read in a narrow column.'
            }
          </p>
          <h2>{'Combined scripts, primes, and the actual base'}</h2>
          <p>
            {'The inputs '}
            <code>{'x_i^2'}</code>
            {' and '}
            <code>{'x^2_i'}</code>
            {' attach the same two scripts to x. By contrast, '}
            <code>{'{x_i}^{2}'}</code>
            {
              ' attaches the superscript to a grouped expression containing the subscript, which can move it farther right. Use '
            }
            <code>{'(x_i)^{2}'}</code>
            {
              ' when you need the grouping to be visible. For tensors, intentional staggering such as '
            }
            <code>{'T^{\\mu}{}_{\\nu}'}</code>
            {
              ' can preserve index order; do not apply it indiscriminately to ordinary indexed variables.'
            }
          </p>
          <p>
            {'A prime is already special superscript notation. The fragment '}
            <code>{"f'_i"}</code>
            {
              ' combines a prime and a subscript naturally, but attaching another superscript after a prime can produce a double-superscript error. To combine a prime with another upper annotation, collect the content in one script, for example '
            }
            <code>{'f^{\\prime\\prime}'}</code>
            {'. If the annotation is a derivative order rather than two primes, '}
            <code>{'f^{(2)}'}</code>
            {' may express the meaning more clearly.'}
          </p>
          <h2>{'Operator limits are a separate placement rule'}</h2>
          <p>
            {
              'Sums and products normally place bounds above and below in a displayed equation and beside the symbol inline. Integrals normally retain side bounds even in display math. The script syntax is the same; the operator and current math style decide where it appears. This is why copying a sum from a display into a sentence can change its shape without changing any braces.'
            }
          </p>
          <p>
            {'Use '}
            <code>{'\\sum\\limits_{i=1}^{n}'}</code>
            {' to request stacked bounds or '}
            <code>{'\\sum\\nolimits_{i=1}^{n}'}</code>
            {
              ' to request side bounds. These are fragments for math mode. The placement command belongs immediately after the operator. It is not a general-purpose instruction for moving scripts on x. Forcing a tall sum into a paragraph can enlarge the line spacing, so inspect the surrounding paragraph rather than judging an isolated formula.'
            }
          </p>
          <h2>{'Units and chemistry: keep the semantic distinction'}</h2>
          <p>
            {
              'The first example sets units upright manually and inserts a thin space after the number. For a document with many measurements, siunitx can apply one unit policy throughout. Chemistry has additional conventions for charges, isotopes, and reactions; mhchem interprets chemical input rather than treating each letter as an independent variable. The next complete example requires both packages, using siunitx version three syntax.'
            }
          </p>
          <pre>
            <code>
              {
                '\\documentclass{article}\n\\usepackage{siunitx}\n\\usepackage[version=4]{mhchem}\n\\begin{document}\nThe area is \\qty{5}{\\metre\\squared}.\nThe acceleration is \\qty{9.81}{\\metre\\per\\second\\squared}.\nWater is \\ce{H2O}; sulfate is \\ce{SO4^2-}.\nThe isotope is \\ce{^{14}_{6}C}.\n\\end{document}'
              }
            </code>
          </pre>
          <p>
            {
              'Expect the sulfate charge to be raised as a unit and the isotope numbers to appear on the left of C. The area exponent belongs to the metre, not to the number five. If an older installation reports an undefined '
            }
            <code>{'\\qty'}</code>
            {
              ', check its siunitx version before rewriting the formula; version two examples commonly use '
            }
            <code>{'\\SI'}</code>
            {
              '. A missing package file is an installation problem, not a reason to remove braces from the input.'
            }
          </p>
          <h2>{'Diagnose the first error, then inspect the result'}</h2>
          <p>
            {
              '“Missing $ inserted” usually means a math-only operator appeared in text. A filename such as '
            }
            <code>{'sample_1'}</code>
            {' needs a literal escaped underscore, '}
            <code>{'sample\\_1'}</code>
            {
              ', rather than a mathematical subscript. Do not surround an entire filename with dollar signs: that changes fonts and discards spaces while hiding the original category error.'
            }
          </p>
          <p>
            {
              '“Double superscript” or “Double subscript” means the same base received two separate scripts of the same kind. The intentional-error fragments '
            }
            <code>{'x^a^b'}</code>
            {' and '}
            <code>{'x_i_j'}</code>
            {
              ' are not runnable examples. Decide whether you mean a combined script, a nested script, or a visibly grouped base, then write that structure explicitly. After fixing the first error, recompile before chasing later messages, which may simply be recovery artifacts. Finally check multi-digit indices and minus signs in the PDF: successful compilation alone cannot detect the legal but wrong '
            }
            <code>{'x^10'}</code>
            {' case.'}
          </p>
          <h2>Quick reference: powers, annotations, and left scripts</h2>
          <p>
            Superscript position alone does not specify an operation. A raised T commonly denotes
            transpose, a raised c can denote a set complement, and a raised number can denote a
            power. Define the convention in the surrounding text rather than assuming all upper
            annotations mean exponentiation. The table entries below are math fragments; wrap them
            in math delimiters when inserting them into prose.
          </p>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>Meaning</th>
                  <th>Math fragment</th>
                  <th>Check</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Squared or cubed variable</td>
                  <td>
                    <code>{'x^{2}, x^{3}'}</code>
                  </td>
                  <td>The entire exponent attaches to x.</td>
                </tr>
                <tr>
                  <td>Square or cubic metres</td>
                  <td>
                    <code>{'5\\,\\mathrm{m}^{2}, 8\\,\\mathrm{m}^{3}'}</code>
                  </td>
                  <td>The unit, not the quantity, is raised.</td>
                </tr>
                <tr>
                  <td>Matrix transpose</td>
                  <td>
                    <code>{'A^{\\mathsf{T}}, A^{\\top}'}</code>
                  </td>
                  <td>Choose one convention consistently.</td>
                </tr>
                <tr>
                  <td>Set complement</td>
                  <td>
                    <code>{'S^{\\mathrm{c}}'}</code>
                  </td>
                  <td>State the ambient universal set.</td>
                </tr>
                <tr>
                  <td>Left isotope scripts</td>
                  <td>
                    <code>{'{}^{14}_{6}\\mathrm{C}'}</code>
                  </td>
                  <td>An empty base places scripts before C.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            The empty-base construction needs no package, but mathtools provides a dedicated
            prescript command with upper, lower, and base arguments. This complete example compares
            both forms. For chemical notation throughout a document, prefer the earlier mhchem
            example, which also handles chemical charges and formulas.
          </p>
          <pre>
            <code>{`\\documentclass{article}
\\usepackage{mathtools}
\\begin{document}
\\[
{}^{14}_{6}\\mathrm{C}
\\qquad
\\prescript{14}{6}{\\mathrm{C}}
\\]
The volume is $8\\,\\mathrm{m}^{3}$, not $(8\\,\\mathrm{m})^{3}$.
\\end{document}`}</code>
          </pre>
          <p>
            The last sentence distinguishes eight cubic metres from cubing a length of eight metres.
            Correct placement is necessary but does not make those quantities equal. For siunitx,
            the corresponding volume command is <code>{'\\qty{8}{\\metre\\cubed}'}</code> in a
            document that loads the package.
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
                amsmath user guide, sections 6 and 7: text and script placement
              </a>
            </li>
            <li>
              <a href="https://ctan.org/pkg/siunitx" target="_blank" rel="noopener noreferrer">
                siunitx documentation: quantities and unit powers
              </a>
            </li>
            <li>
              <a href="https://ctan.org/pkg/mhchem" target="_blank" rel="noopener noreferrer">
                mhchem documentation: charges and isotopes
              </a>
            </li>
            <li>
              <a href="https://ctan.org/pkg/mathtools" target="_blank" rel="noopener noreferrer">
                mathtools documentation: prescripts and mathematical extensions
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
              <Link href="/learn/mathematical-expressions">
                Mathematical expressions: fractions and roots
              </Link>
            </li>
            <li>
              <Link href="/learn/integrals-sums-limits">
                Integrals, sums and limits: operator placement
              </Link>
            </li>
            <li>
              <Link href="/learn/matrices">Matrices: indices, transposes and inverses</Link>
            </li>
          </ul>
          <div className="not-prose mt-12 p-6 bg-primary/5 rounded-lg border border-primary/10">
            <h2 className="text-lg font-semibold mb-2">Test the complete example</h2>
            <p className="text-muted-foreground mb-4">
              {
                'Compare the indexed measurement and chemistry examples in LaTeX Preview, or open a project in Octree to test the same notation in your document.'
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
