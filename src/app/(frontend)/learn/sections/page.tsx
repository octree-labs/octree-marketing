import type { Metadata } from 'next/types'

import { learnMetadata, type FaqItem } from '@/utilities/learnMetadata'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import React from 'react'
import { generateBreadcrumbSchema, getLearnBreadcrumbs } from '@/utilities/generateBreadcrumbs'
import { LearnSchema } from '@/components/Learn/schema'

export const dynamic = 'force-static'
export const revalidate = 3600

const breadcrumbs = getLearnBreadcrumbs('Sections and Subsections in LaTeX', 'sections')
const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs)

const page = {
  slug: 'sections',
  title: 'Sections and Subsections in LaTeX: \\section, \\subsection, \\subsubsection',
  seoTitle: 'LaTeX Sections and Subsections: \\subsubsection',
  description:
    'Build LaTeX section hierarchies, control numbering and contents depth, link unnumbered headings and customize standard-class headings with tested examples.',
  keywords:
    'subsections, subsection, latex subsection, subsection of a subsection, latex subsubsection of subsection, latex section, latex subsubsection, latex unnumbered section, latex section numbering, latex paragraph heading, latex chapter, latex section without number, latex secnumdepth, latex tocdepth, latex addcontentsline, latex titlesec, latex appendix, latex section font size, latex heading levels, latex part, latex frontmatter mainmatter',
}

const LAST_UPDATED = '2026-12-04'

const faq: FaqItem[] = [
  {
    question: 'How do I create a subsection of a subsection?',
    answer:
      'Use \\subsubsection beneath \\subsection. In standard article it is normally numbered at level three. Deeper standard commands are \\paragraph and \\subparagraph; there is no standard \\subsubsubsection command.',
  },
  {
    question: 'How do I include an unnumbered section in the contents?',
    answer:
      'Use a starred heading and add a manual contents entry with \\addcontentsline. With hyperref, ensure the entry has a destination at the intended heading, compile again, and click the resulting PDF link to verify its target.',
  },
  {
    question: 'Why is a numbered heading missing from the contents?',
    answer:
      'Numbering depth and contents depth are separate. secnumdepth controls which heading levels receive numbers; tocdepth controls which levels are displayed in the contents. Check both values and recompile to refresh the generated contents file.',
  },
  {
    question: 'Why does a section reference show the previous number?',
    answer:
      'The label may occur before the heading updates the counter, or after a starred heading that does not create a new number. Put labels after numbered headings, keep label names unique, and do not use a numeric reference to invent numbering for an unnumbered section.',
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
        datePublished="2026-10-18"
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
            {'Use '}
            <code>{'\\section{Title}'}</code>
            {', then '}
            <code>{'\\subsection{Title}'}</code>
            {', then '}
            <code>{'\\subsubsection{Title}'}</code>
            {
              ' to build a LaTeX heading hierarchy. In the standard article class these levels normally print numbers such as 1, 1.1, and 1.1.1. A starred command such as '
            }
            <code>{'\\section*{Acknowledgements}'}</code>
            {
              ' suppresses the number and the automatic contents entry. Numbering depth, contents depth, and heading appearance are separate controls; changing one does not necessarily change the others.'
            }
          </p>
          <h2>{'Match the hierarchy to the document class'}</h2>
          <p>
            {
              'Article provides sections but no chapter command. Report and book add chapters above sections, so a section number usually includes the current chapter number. Using a chapter command in article produces an undefined-control-sequence error; using sections before the first chapter in report can produce a zero chapter prefix. Neither problem should be repaired by typing a desired number into the heading title.'
            }
          </p>
          <p>
            {
              'The standard hierarchy continues below subsubsection with paragraph and subparagraph. These are heading commands, not commands for beginning ordinary paragraphs. In standard classes they normally create run-in headings, with the following prose continuing on the same line. A blank source line is the normal way to begin a paragraph of prose. There is no standard subsubsubsection command, so avoid inventing one merely to reproduce an excessively deep outline.'
            }
          </p>
          <p>
            {
              'Keep levels consecutive when the document’s structure permits it. Jumping from section straight to subsubsection can give confusing numbers and an outline that is difficult to navigate. A short document may need only sections. Choose a deeper level because it represents a genuine subdivision, not because its default font happens to be smaller. Formatting and structure should remain independently adjustable.'
            }
          </p>
          <h2>{'Complete article: numbered headings, contents, and references'}</h2>
          <p>
            {'Save this file as '}
            <code>{'sections.tex'}</code>
            {
              ' and run pdfLaTeX twice. The first run writes the contents and label information; the second reads it back. The document sets both depths explicitly so the example’s intent is visible instead of depending on remembered class defaults. It also demonstrates the optional short title used for a contents entry.'
            }
          </p>
          <pre>
            <code>
              {
                '\\documentclass{article}\n\\usepackage[hidelinks]{hyperref}\n\\setcounter{secnumdepth}{3}\n\\setcounter{tocdepth}{2}\n\\begin{document}\n\\tableofcontents\n\\section{Experiment}\\label{sec:experiment}\nThe procedure appears in Section~\\ref{sec:procedure}.\n\\subsection[Procedure]{Procedure for the controlled comparison}\n\\label{sec:procedure}\nWe hold the input conditions constant.\n\\subsubsection{Calibration}\\label{sec:calibration}\nCalibration is numbered but omitted from this contents list.\n\\paragraph{Acceptance rule}\nRepeat the measurement if the control fails.\n\\section{Results}\\label{sec:results}\nCompare with Section~\\ref{sec:experiment}.\n\\end{document}'
              }
            </code>
          </pre>
          <p>
            {
              'After the second run, the contents should list Experiment, Procedure, and Results, but not Calibration. Calibration still has a three-level number because numbering goes deeper than the contents. The printed Procedure heading uses the long title, while its contents entry uses the short title. The acceptance rule should be a run-in heading rather than a new numbered section at these settings.'
            }
          </p>
          <p>
            {
              'The reference to Procedure should resolve to 1.1. A label belongs after the heading that updates the counter; placing it before the heading can capture the previous value. Give labels meaningful prefixes and unique names. The prefix is only an authoring convention, not a command that changes the reference type. A duplicate label can silently point readers to the wrong section, so treat the corresponding compiler warning as a document defect.'
            }
          </p>
          <h2>{'Numbering depth and contents depth are independent'}</h2>
          <p>
            {
              'In the standard classes, section is level one, subsection level two, subsubsection level three, paragraph level four, and subparagraph level five. Chapter is level zero where available. The secnumdepth counter determines which levels receive numbers. The tocdepth counter determines which entries are displayed by the table of contents. A document can therefore show numbered subsubsections while listing only sections and subsections in its contents.'
            }
          </p>
          <p>
            {
              'Standard article numbers through subsubsection by default; standard report and book normally stop at subsection. Custom classes may change those defaults or even implement headings differently, so the numeric examples here describe the standard hierarchy rather than every class in existence. If a template ignores a setting, read its documented sectioning interface before adding a package that overrides its internals.'
            }
          </p>
          <p>
            {
              'Raising secnumdepth does not transform a run-in paragraph heading into a displayed heading. Likewise, hiding an entry with tocdepth does not make its heading unnumbered. Test these dimensions separately: first establish the correct hierarchy, then the numbering policy, then the contents policy, and only afterward the visual spacing. That order makes regressions much easier to isolate.'
            }
          </p>
          <h2>{'Unnumbered headings with working contents links'}</h2>
          <p>
            {
              'A starred heading does not automatically create the normal numbered contents entry. When an unnumbered heading should appear in the contents, add an entry explicitly. With hyperref, provide a deliberate destination for that manual entry. This complete example starts the unnumbered material on a new page and puts the destination immediately before its heading, so the contents link goes to the start of that material rather than a previous section.'
            }
          </p>
          <pre>
            <code>
              {
                '\\documentclass{article}\n\\usepackage[hidelinks]{hyperref}\n\\begin{document}\n\\tableofcontents\n\\section{Main discussion}\nThe main text is numbered normally.\n\\clearpage\n\\phantomsection\n\\addcontentsline{toc}{section}{Acknowledgements}\n\\section*{Acknowledgements}\nThanks to the laboratory team.\n\\end{document}'
              }
            </code>
          </pre>
          <p>
            {
              'Compile twice, then click the Acknowledgements entry in the PDF. Check the destination, not just the printed page number. A manual contents entry can look correct while linking to an older anchor. In other layouts, especially custom classes that add their own anchors, test the documented arrangement rather than assuming the same sequence always applies. Avoid adding duplicate manual entries when the class already inserts one.'
            }
          </p>
          <p>
            {
              'A label after a starred heading does not create a new section number. A normal numeric reference may therefore reuse the previous counter value, which is misleading. Refer to the heading by its name or use an explicit hyperlink with descriptive text when appropriate. Do not assign a fake number merely to make a numeric reference look populated; the absence of numbering is part of the structural decision.'
            }
          </p>
          <h2>{'Number representations, appendices, and counters'}</h2>
          <p>
            {
              'The stored counter value and its printed representation are separate. Redefining thesection to use Roman numerals changes how the current section counter is printed; it does not reset the counter or alter the meaning of the hierarchy. Subordinate representations often include their parent representation, but custom classes can define them differently. Inspect both headings and cross-references after a representation change.'
            }
          </p>
          <p>
            {
              'For a normal appendix transition, use the class’s appendix command instead of manually resetting section counters and typing letters. In article it switches section-level appendices to lettered numbering; in report and book it operates at chapter level. Keep detailed appendix layout decisions in the appendix workflow, rather than mixing them into every section heading. Manual resets can also interact with hyperlink destinations, so a correct-looking printed number alone is not sufficient validation.'
            }
          </p>
          <h2>{'Change heading appearance only after structure works'}</h2>
          <p>
            {
              'For standard article-based documents, titlesec offers a public interface for heading font and spacing changes. The next complete example changes section formatting without replacing the section command itself. The format argument contains font declarations, the label argument prints the counter, and the separation length controls the gap between the number and title.'
            }
          </p>
          <pre>
            <code>
              {
                '\\documentclass{article}\n\\usepackage{xcolor}\n\\usepackage{titlesec}\n\\titleformat{\\section}\n  {\\normalfont\\Large\\bfseries\\color{blue}}\n  {\\thesection}{1em}{}\n\\titlespacing*{\\section}{0pt}{2ex plus 1ex minus .2ex}{1ex}\n\\begin{document}\n\\section{Method}\nThis paragraph follows a blue, bold section heading.\n\\subsection{Inputs}\nSubsections retain their class formatting.\n\\section{Results}\nThe second section uses the same declared style.\n\\end{document}'
              }
            </code>
          </pre>
          <p>
            {
              'Expect only section headings to change; the subsection keeps its default appearance. The starred spacing command suppresses indentation of the paragraph following that heading. The before-spacing argument includes stretch and shrink, allowing the page builder some flexibility. Test headings near page boundaries and titles long enough to wrap, not only short headings in the middle of an otherwise empty page.'
            }
          </p>
          <p>
            {
              'Do not assume titlesec is the right interface for KOMA-Script, memoir, or a publisher-controlled class. Those classes may provide their own mechanisms and compatibility constraints. Preserve a required template unless its documentation permits the change. If customization breaks bookmarks, numbering, or spacing, reduce the test to one heading with the real class before changing unrelated packages.'
            }
          </p>
          <h2>{'Debug stale references and unexpected output'}</h2>
          <p>
            {
              'Question marks usually mean a label has not been resolved yet, but repeated runs cannot repair a misspelled label or a duplicate name. Confirm that the main file being compiled actually includes the section source. After large structural changes, generated auxiliary files can become stale; rebuild them locally when needed, without deleting source files. Read the log for rerun requests and multiply defined labels, then verify the resulting contents and clickable references in the PDF.'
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
                href="https://mirrors.ctan.org/macros/latex/base/classes.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Standard LaTeX classes documentation: sectioning and contents
              </a>
            </li>
            <li>
              <a
                href="https://ctan.org/pkg/hyperref"
                target="_blank"
                rel="noopener noreferrer"
              >
                hyperref manual: destinations and manual contents links
              </a>
            </li>
            <li>
              <a
                href="https://mirrors.ctan.org/macros/latex/contrib/titlesec/titlesec.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                titlesec manual: heading formats, spacing and compatibility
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
              <Link href="/learn/table-of-contents">Table of contents: entries and depth</Link>
            </li>
            <li>
              <Link href="/learn/cross-referencing">
                Cross-references: labels, numbers and reruns
              </Link>
            </li>
            <li>
              <Link href="/learn/appendix">Appendices: lettered structural transitions</Link>
            </li>
          </ul>
          <div className="not-prose mt-12 p-6 bg-primary/5 rounded-lg border border-primary/10">
            <h2 className="text-lg font-semibold mb-2">Test the complete example</h2>
            <p className="text-muted-foreground mb-4">
              {
                'Open an Octree project to compile the complete heading examples and inspect their contents links in the PDF. Recompile after changing labels or the outline.'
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
