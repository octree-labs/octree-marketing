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

const breadcrumbs = getLearnBreadcrumbs('Matrices', 'matrices')
const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs)

const page = {
  slug: 'matrices',
  title: 'Matrices in LaTeX: pmatrix, bmatrix, Matrix Brackets and Determinants',
  seoTitle: 'LaTeX Matrices: pmatrix, bmatrix and Brackets',
  description:
    'Build LaTeX matrices with amsmath: brackets, products, determinants, symbolic patterns and augmented arrays, with complete examples and column-error fixes.',
  keywords:
    'latex matrix, amsmath, pmatrix, bmatrix, determinant, augmented matrix, block matrix, hdotsfor, MaxMatrixCols',
}

const faq: FaqItem[] = [
  {
    question: 'How do I write a matrix in LaTeX?',
    answer:
      'Load amsmath and put a matrix environment inside math mode. Use & between columns and \\\\ between rows. Choose pmatrix for parentheses or bmatrix for square brackets; the entry syntax stays the same.',
  },
  {
    question: 'How do I write a three-by-three or four-by-four matrix?',
    answer:
      'Use the same matrix environment with three or four entries in each row and three or four rows. Count the cells rather than source newlines: only the row-break command starts a new printed row.',
  },
  {
    question: 'How do I add a vertical line in an augmented matrix?',
    answer:
      'Use array with an explicit column specification such as rr|r, and add outer delimiters yourself. The vertical bar divides coefficient columns from the constants; the r letters right-align the three columns.',
  },
  {
    question: 'Why does a matrix report an extra alignment tab?',
    answer:
      'Check for a stray ampersand or a row that exceeds the declared array columns. An amsmath matrix also has a default ten-column limit. Increase MaxMatrixCols only when the intended matrix really needs more columns.',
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
        dateModified={learnModified['matrices']}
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
            {
              'To write a matrix in LaTeX, load amsmath and put a matrix environment inside math mode. Separate columns with '
            }
            <code>{'&'}</code>
            {' and rows with '}
            <code>{'\\\\'}</code>
            {'. Choose '}
            <code>{'pmatrix'}</code>
            {' for parentheses, '}
            <code>{'bmatrix'}</code>
            {' for square brackets, or '}
            <code>{'vmatrix'}</code>
            {
              ' for determinant bars. The entries use the same syntax in every variant; changing the environment changes the delimiters, not the mathematical operation.'
            }
          </p>
          <h2>{'Start with a complete matrix calculation'}</h2>
          <p>
            {
              'This complete article prints a two-by-two coefficient matrix, a column vector, and their product. Save it as '
            }
            <code>{'matrix.tex'}</code>
            {
              ' and compile with pdfLaTeX. The amsmath package supplies both the matrix environments and the aligned display. Keeping the entire equality inside one display lets LaTeX align the mathematical objects without manually spacing individual rows.'
            }
          </p>
          <pre>
            <code>
              {
                '\\documentclass{article}\n\\usepackage{amsmath}\n\\begin{document}\n\\[\n  A=\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix},\n  \\qquad\n  x=\\begin{bmatrix}5\\\\6\\end{bmatrix}.\n\\]\n\\begin{align*}\n  Ax&=\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}\n      \\begin{bmatrix}5\\\\6\\end{bmatrix}\n     =\\begin{bmatrix}17\\\\39\\end{bmatrix},\\\\\n  \\det(A)&=\\begin{vmatrix}1&2\\\\3&4\\end{vmatrix}\n          =1\\cdot4-2\\cdot3=-2.\n\\end{align*}\n\\end{document}'
              }
            </code>
          </pre>
          <p>
            {
              'The PDF should show two entries across each row of A and one entry per row of x. Check the arithmetic separately: the first output is one times five plus two times six; the second is three times five plus four times six. LaTeX only typesets the result. It will happily print an incorrect product or a determinant for a nonsquare array if you ask it to.'
            }
          </p>
          <p>
            {
              'An ampersand separates cells; it is not a visible multiplication symbol. A row containing three entries needs two ampersands. A column vector needs no ampersands at all. Source newlines merely improve readability: the doubled backslash, not pressing Enter in your editor, starts the next matrix row. Avoid an unnecessary final row break while debugging because it can obscure whether you intended another row.'
            }
          </p>
          <h2>{'Select brackets by meaning, not decoration'}</h2>
          <p>
            {'The unadorned '}
            <code>{'matrix'}</code>
            {' environment has no delimiters. Lowercase '}
            <code>{'pmatrix'}</code>
            {' adds parentheses and '}
            <code>{'bmatrix'}</code>
            {' adds square brackets. Uppercase '}
            <code>{'Bmatrix'}</code>
            {' uses braces, lowercase '}
            <code>{'vmatrix'}</code>
            {' uses single vertical bars, and uppercase '}
            <code>{'Vmatrix'}</code>
            {
              ' uses double bars. The capitalization is significant. If the environment is undefined, first check both its spelling and whether amsmath actually loaded.'
            }
          </p>
          <p>
            {
              'Single bars usually communicate a determinant when enclosing a square matrix. Double bars generally indicate a norm, but a norm may also need a subscript specifying which norm you mean. Neither environment performs a computation or validates your convention. For a named determinant, '
            }
            <code>{'\\det(A)'}</code>
            {
              ' supplies an upright operator with appropriate mathematical spacing, unlike typing the three letters “det” as variables.'
            }
          </p>
          <p>
            {
              'A transpose or inverse is a superscript on the matrix name or on the whole displayed matrix. The fragments '
            }
            <code>{'A^{\\mathsf{T}}'}</code>
            {', '}
            <code>{'A^{\\top}'}</code>
            {', and '}
            <code>{'A^{-1}'}</code>
            {
              ' belong in math mode. Choose one transpose convention consistently. A negative-one superscript asserts an inverse; it does not prove that the matrix is invertible. Here the nonzero determinant justifies the inverse, but a singular matrix would require a different mathematical statement.'
            }
          </p>
          <h2>{'Three-by-three, four-by-four, and symbolic patterns'}</h2>
          <p>
            {
              'To extend a matrix, keep the same number of cells in every row. A three-by-three matrix needs three rows of three entries; a four-by-four matrix needs four rows of four. Empty cells are allowed and can silently conceal a missing value, so count entries when a column looks shifted. The following complete example contrasts an explicit identity matrix with a symbolic pattern rather than listing many near-identical numeric matrices.'
            }
          </p>
          <pre>
            <code>
              {
                '\\documentclass{article}\n\\usepackage{amsmath}\n\\begin{document}\n\\[\nI_4=\\begin{bmatrix}\n1&0&0&0\\\\\n0&1&0&0\\\\\n0&0&1&0\\\\\n0&0&0&1\n\\end{bmatrix},\\qquad\nA=\\begin{pmatrix}\na_{11}&\\cdots&a_{1n}\\\\\n\\vdots&\\ddots&\\vdots\\\\\na_{m1}&\\cdots&a_{mn}\n\\end{pmatrix}.\n\\]\n\\end{document}'
              }
            </code>
          </pre>
          <p>
            {
              'The identity has ones on its diagonal and zeros elsewhere. The symbolic array uses centered horizontal dots across rows, vertical dots down columns, and diagonal dots through the middle. Those dots are printed symbols, not instructions to generate omitted entries. Keep enough corner entries to make the indexing rule unambiguous. If your pattern has a special first or last row, display it explicitly rather than relying on a decorative diagonal.'
            }
          </p>
          <h2>{'Augmented matrices need an explicit column specification'}</h2>
          <p>
            {'Use '}
            <code>{'array'}</code>
            {
              ' when you need a vertical separator or nondefault column alignment. Unlike an amsmath matrix, array takes a column specification: '
            }
            <code>{'rr|r'}</code>
            {
              ' means three right-aligned columns with a rule before the last. Add outer delimiters yourself with a matched left/right pair. The following system has the solution x equals two and y equals one; the printed transformation is supplied by the author, not calculated by LaTeX.'
            }
          </p>
          <pre>
            <code>
              {
                '\\documentclass{article}\n\\usepackage{amsmath}\n\\begin{document}\n\\[\n\\left[\\begin{array}{rr|r}\n1&2&4\\\\\n3&4&10\n\\end{array}\\right]\n\\quad\\longrightarrow\\quad\n\\left[\\begin{array}{rr|r}\n1&0&2\\\\\n0&1&1\n\\end{array}\\right].\n\\]\n\\end{document}'
              }
            </code>
          </pre>
          <p>
            {
              'Expect a rule separating the constants from the coefficient columns in both arrays. Right alignment helps compare signed integers of different lengths. It is not decimal alignment: decimal points will not necessarily line up when fractional lengths differ. Avoid borrowing a text-table environment merely to get a rule; array keeps each entry in math mode and preserves the surrounding equation’s baseline behavior.'
            }
          </p>
          <p>
            {
              'For a block matrix, entries can themselves be symbols representing matrices. Start with '
            }
            <code>{'A'}</code>
            {', '}
            <code>{'B'}</code>
            {', '}
            <code>{'C'}</code>
            {', and '}
            <code>{'D'}</code>
            {
              ' as four cells and explain their dimensions in prose. Nesting large literal matrices inside every cell often creates an unreadable display. If actual internal structure is essential, verify the outer row heights and bracket sizes after compilation rather than assuming each block will be equally tall.'
            }
          </p>
          <h2>Worked 3×3 determinant and structured matrices</h2>
          <p>
            A three-by-three determinant uses the same row syntax as the two-by-two example. Expand
            along a row with zeros to simplify the arithmetic. Here the third row leaves only its
            final entry: the determinant is five times the upper-left two-by-two determinant, giving
            negative ten. The second display contrasts zero, diagonal, and upper-triangular
            matrices. All entries below the triangular matrix’s diagonal are zero; its determinant
            is the product of the diagonal entries.
          </p>
          <pre>
            <code>{`\\documentclass{article}
\\usepackage{amsmath}
\\begin{document}
\\[
\\begin{vmatrix}
1&2&0\\\\3&4&0\\\\0&0&5
\\end{vmatrix}
=5\\begin{vmatrix}1&2\\\\3&4\\end{vmatrix}
=5(4-6)=-10.
\\]
\\[
O=\\begin{bmatrix}0&0\\\\0&0\\end{bmatrix},\\qquad
D=\\begin{bmatrix}2&0&0\\\\0&3&0\\\\0&0&4\\end{bmatrix},\\qquad
U=\\begin{bmatrix}2&1&7\\\\0&3&5\\\\0&0&4\\end{bmatrix}.
\\]
The determinants of $D$ and $U$ are both $2\\cdot3\\cdot4=24$.
\\end{document}`}</code>
          </pre>
          <p>
            Diagonal means every off-diagonal entry is zero, not just the entries below the
            diagonal. A lower-triangular matrix instead has zeros above its diagonal. These
            structures affect the algebra, but LaTeX does not infer them from a name such as D or U:
            the explicit entries must match the definition.
          </p>
          <h2>Systems, block dimensions, and dotted rows</h2>
          <p>
            The augmented example represents two equations, not a three-variable system: its last
            column holds the right-hand side. The following complete document makes that
            correspondence explicit. It also prints a four-by-four block matrix with two-by-two
            blocks. Both block rows must have compatible heights and both block columns compatible
            widths; a compact block notation cannot repair inconsistent dimensions.
          </p>
          <pre>
            <code>{`\\documentclass{article}
\\usepackage{amsmath}
\\begin{document}
\\[
\\begin{aligned}
x+2y&=4\\\\
3x+4y&=10
\\end{aligned}
\\quad\\Longleftrightarrow\\quad
\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}
\\begin{bmatrix}x\\\\y\\end{bmatrix}
=\\begin{bmatrix}4\\\\10\\end{bmatrix}.
\\]
Here $A$ is two by two and $I_2$ is the identity of that size:
\\[
A=\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix},\\qquad
M=\\begin{bmatrix}A&I_2\\\\0&A\\end{bmatrix}
=\\left[\\begin{array}{cc|cc}
1&2&1&0\\\\3&4&0&1\\\\\\hline
0&0&1&2\\\\0&0&3&4
\\end{array}\\right].
\\]
\\[
\\begin{pmatrix}
a_{11}&a_{12}&a_{13}\\\\
\\hdotsfor{3}\\\\
a_{n1}&a_{n2}&a_{n3}
\\end{pmatrix}.
\\]
\\end{document}`}</code>
          </pre>
          <p>
            The zero in the lower-left block denotes a two-by-two zero block, not one scalar cell in
            the expanded matrix. The final display uses <code>{'\\hdotsfor{3}'}</code> to span all
            three columns with a dotted row. Its argument counts columns, not dots; do not add
            ampersands for cells already occupied by that span. Use ordinary horizontal or vertical
            dots when only one cell should contain the omission.
          </p>
          <h2>{'Inline matrices and local spacing'}</h2>
          <p>
            {'An ordinary matrix inside a sentence can stretch the line spacing. Use amsmath’s '}
            <code>{'smallmatrix'}</code>
            {' for a small inline object, with delimiters around it. The fragment '}
            <code>{'$\\left(\\begin{smallmatrix}a&b\\\\c&d\\end{smallmatrix}\\right)$'}</code>
            {
              ' belongs inside a paragraph, not inside another math environment. For a matrix readers need to inspect closely, a displayed equation is usually preferable to shrinking it into the line.'
            }
          </p>
          <p>
            {'The horizontal separation of columns comes from array-related spacing, while '}
            <code>{'\\arraystretch'}</code>
            {
              ' influences row struts. Put any adjustment inside a local group so later tables do not inherit it. Tall fractions may still determine the row height even when the strut is smaller. An optional length after a row break adds space after that row; it is useful for an exceptional row, not a substitute for consistent document-wide notation.'
            }
          </p>
          <h2>{'Debug column errors before changing the layout'}</h2>
          <p>
            {
              '“Extra alignment tab has been changed to \\cr” usually means too many ampersands for the available columns. For array, compare the row against its explicit column specification. For amsmath matrices, the default maximum is ten columns; raise '
            }
            <code>{'MaxMatrixCols'}</code>
            {
              ' in the preamble only when the matrix genuinely needs more. Increasing the limit will not repair a stray separator in an otherwise small matrix.'
            }
          </p>
          <p>
            {
              '“Misplaced alignment tab character &” often means the environment was closed early or an ampersand appears in ordinary prose. A literal ampersand outside alignment syntax must be escaped. “Missing $ inserted” suggests that the matrix was placed outside math mode. Begin with the first compiler error and check its surrounding delimiters before moving columns around.'
            }
          </p>
          <p>
            {
              'If a wide matrix exceeds the page, do not immediately scale the entire formula into illegibility. Check whether symbolic blocks, a defined pattern, or a separate displayed equation communicates the same structure. If every entry really must appear, use a layout appropriate to the final publication. More columns can be legal input while still producing a poor page; compilation success does not establish readable mathematical typography.'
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
                amsmath user guide, section 4.1: matrices and column limits
              </a>
            </li>
            <li>
              <a href="https://ctan.org/pkg/array" target="_blank" rel="noopener noreferrer">
                array documentation: column specifications and alignment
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
              <Link href="/learn/brackets">Brackets: delimiter sizing and pairing</Link>
            </li>
            <li>
              <Link href="/learn/multiline-equations">
                Multiline equations: align related calculations
              </Link>
            </li>
            <li>
              <Link href="/learn/subscripts-superscripts">
                Subscripts and superscripts: indices and powers
              </Link>
            </li>
          </ul>
          <div className="not-prose mt-12 p-6 bg-primary/5 rounded-lg border border-primary/10">
            <h2 className="text-lg font-semibold mb-2">Test the complete example</h2>
            <p className="text-muted-foreground mb-4">
              {
                'Paste a complete matrix example into LaTeX Preview and compare the brackets and row alignment. Use an Octree project when the calculation belongs in a larger paper.'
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
