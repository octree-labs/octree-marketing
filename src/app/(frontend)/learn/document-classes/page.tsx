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

const page = {
  slug: 'document-classes',
  title: '\\documentclass in LaTeX: Document Classes (article, report, book) and Options',
  seoTitle: '\\documentclass: LaTeX Document Classes and Options',
  description:
    '\\documentclass in LaTeX: every option (10pt, a4paper, twoside, twocolumn, draft, titlepage, fleqn, openright), article vs report vs book, and class errors.',
  keywords:
    'latex documentclass, documentclass, documentclass latex, \\documentclass, latex document classes, latex document class, document class latex, document classes latex, latex documentclass options, documentclass latex options, latex class options, latex report vs article, latex article vs report, article report book, latex twoside, latex oneside, latex twocolumn, latex a4paper, latex 12pt, latex titlepage option, latex openright, latex fleqn, latex leqno, latex landscape option',
}
const breadcrumbSchema = generateBreadcrumbSchema(getLearnBreadcrumbs(page.title, page.slug))
const faq: FaqItem[] = [
  {
    question: 'What does \\documentclass do in LaTeX?',
    answer:
      '\\documentclass[options]{class} is the first command of a LaTeX file. It loads the class file (article.cls, report.cls, book.cls, beamer.cls, …) that defines the sectioning commands, title layout, page style and numbering, and applies the options in the square brackets, such as 12pt, a4paper, twoside or twocolumn. Exactly one \\documentclass is allowed, and it must come before any \\usepackage.',
  },
  {
    question: 'What are the \\documentclass options?',
    answer:
      'For the standard classes: 10pt, 11pt or 12pt for the font size; a4paper or letterpaper (also a5paper, b5paper, legalpaper, executivepaper) for the paper; oneside or twoside; onecolumn or twocolumn; landscape; draft or final; titlepage or notitlepage; fleqn for left-aligned equations; leqno for equation numbers on the left; and openright or openany for chapter openings in report and book. Options are separated by commas: \\documentclass[11pt,a4paper,twoside]{report}.',
  },
  {
    question: 'What is the difference between article, report and book (report vs article)?',
    answer:
      'article uses sections without chapters, puts the title on the first text page and numbers figures 1, 2, 3. report adds \\chapter, gives the title and abstract their own pages and numbers figures per chapter (1.1, 1.2). book adds \\frontmatter, \\mainmatter and \\backmatter, has no abstract environment, defaults to two-sided layout and starts chapters on right-hand pages.',
  },
  {
    question: 'Can I use two document classes in one file?',
    answer:
      'No. Select one document class and add packages for extra functionality. If a publisher provides a class, follow its template rather than trying to combine it with article or report.',
  },
  {
    question: 'Why does 14pt not work with article?',
    answer:
      'The standard article class supports 10pt, 11pt, and 12pt. An unsupported size can produce an unused-option warning. Choose a class that supports the requested size, such as extarticle, and check the resulting layout.',
  },
  {
    question: 'Does twoside make the printer print double-sided?',
    answer:
      'No. twoside changes the document layout for odd and even pages. Duplex printing is a separate printer setting. Inspect inner margins and chapter openings before printing and binding.',
  },
]
type Table = { head: string[]; rows: string[][] }

const optionRows: Table = {
  head: ['Option', 'Default', 'Effect'],
  rows: [
    ['10pt, 11pt, 12pt', '10pt', 'Base font size; headings, footnotes and captions scale from it. Other sizes need extarticle/extreport or KOMA-Script.'],
    ['a4paper, letterpaper', 'letterpaper', 'Paper size (also a5paper, b5paper, legalpaper, executivepaper). Margins are set separately, e.g. with geometry.'],
    ['oneside, twoside', 'oneside (book: twoside)', 'twoside mirrors the margins on odd and even pages and allows different running headers; it does not switch the printer to duplex.'],
    ['onecolumn, twocolumn', 'onecolumn', 'twocolumn sets the body text in two columns; figure* and table* span both.'],
    ['landscape', 'portrait', 'Swaps the paper width and height.'],
    ['draft, final', 'final', 'draft marks overfull lines with a black bar and makes graphicx print a frame instead of each image.'],
    ['titlepage, notitlepage', 'notitlepage (report, book: titlepage)', 'titlepage puts \\maketitle (and the abstract) on a page of its own.'],
    ['fleqn', 'centered', 'Displayed equations are set flush left, indented by \\mathindent, instead of centered.'],
    ['leqno', 'right', 'Equation numbers on the left instead of the right.'],
    ['openright, openany', 'book: openright; report: openany', 'Whether a \\chapter may start on any page or only on a right-hand (odd) page. Not used by article.'],
  ],
}

const classRows: Table = {
  head: ['', 'article', 'report', 'book'],
  rows: [
    ['Top level of the hierarchy', '\\section', '\\chapter', '\\chapter (and \\part)'],
    ['Section numbers', '1, 1.1', '1.1, 1.1.1 (chapter first)', '1.1, 1.1.1 (chapter first)'],
    ['Figure and equation numbers', '1, 2, 3', '1.1, 1.2 per chapter', '1.1, 1.2 per chapter'],
    ['Title', 'On the first text page', 'Own title page', 'Own title page'],
    ['abstract environment', 'Yes', 'Yes (own page)', 'No'],
    ['Default sides', 'oneside', 'oneside', 'twoside'],
    ['Chapter openings', '—', 'openany', 'openright'],
    ['\\frontmatter, \\mainmatter, \\backmatter', 'No', 'No', 'Yes'],
    ['Typical use', 'Papers, assignments, short reports', 'Theses, long reports', 'Books, monographs'],
  ],
}

const sections: { title: string; paragraphs: string[]; code?: string; table?: Table }[] = [
  {
    title: 'What the document class controls',
    paragraphs: [
      'A document class defines the broad structure and default appearance of a LaTeX document. It supplies sectioning commands, title formatting, page styles, numbering conventions, and default dimensions. Packages then add features or change selected settings. You load exactly one class with \\documentclass; loading several classes is not a way to combine their features.',
      'The class declaration comes before package loading and before \\begin{document}. Put optional settings in square brackets, separated by commas, and the class name in braces without the .cls extension. The document environment contains the material to typeset. Settings and definitions between the declaration and that environment form the preamble.',
      'Start with the simplest class that supports your structure. A ten-page report can be an article if sections are sufficient; page count does not determine the class. Conversely, a short sample of a thesis may need report because its chapter headings, figure numbers, and contents entries must match the eventual long document.',
    ],
    code: '\\documentclass[12pt,a4paper]{article}\n\\title{A Short Research Note}\n\\author{Ada Lovelace}\n\\date{}\n\\begin{document}\n\\maketitle\n\\begin{abstract}\nA brief summary of the research question and result.\n\\end{abstract}\n\\section{Introduction}\nAn article begins its main hierarchy with sections.\n\\subsection{Scope}\nThis example needs no additional packages.\n\\end{document}',
  },
  {
    title: 'article vs report vs book',
    table: classRows,
    paragraphs: [
      'The standard article class has sections but no \\chapter command. Its title normally shares a page with the text, and it supplies an abstract environment. This makes it a useful starting point for assignments, short technical reports, and papers without a required publisher template. Its default layout is one-sided.',
      'The standard report class adds chapters and normally gives the title its own page. It also supplies an abstract environment. Chapters may begin on the next available page by default, rather than always on a right-hand page. Use it for structured reports or a thesis when your institution does not require a particular class.',
      "The standard book class is two-sided by default and normally opens chapters on right-hand pages. It supplies \\frontmatter, \\mainmatter, and \\backmatter for book divisions. It does not supply the standard abstract environment: use an appropriate chapter heading if you need an abstract, or follow the publisher's template.",
      'Other classes solve different problems. beamer builds slides using frames; letter provides letter-specific structure; standalone can create cropped figures. These are not interchangeable skins for an article. A conference class such as IEEEtran may impose its own title, author, and bibliography interfaces, so read the supplied sample before migrating content.',
    ],
  },
  {
    title: '\\documentclass options: font size, paper, sides, columns and more',
    table: optionRows,
    paragraphs: [
      'The options go in the square brackets of \\documentclass, separated by commas, and the standard classes accept the ones in this table. Any option the class does not know is passed on to the packages (see the global options section below); if nothing uses it you get an Unused global option warning.',
      'The standard article, report, and book classes support 10pt, 11pt, and 12pt base font sizes, with 10pt the default. The option changes the base size and related dimensions, not every printed character to an identical size. Headings, footnotes, and captions still use their own size rules.',
      'Use a4paper or letterpaper to select the intended sheet size explicitly. The standard classes default to letterpaper, so a document intended for A4 should say so. Paper size and margins are separate decisions: the geometry package is a convenient way to request exact margins rather than changing internal lengths by hand.',
      'twocolumn requests two-column text in the standard classes. It affects line width, float behavior, and the space available for equations; it does not turn every object into a full-width object. Test a representative equation and table before committing to the layout. For publisher submissions, let the class handle columns rather than reproducing its appearance manually.',
      'Other useful options include titlepage, notitlepage, draft, and final. draft marks overfull text lines with black bars and can make packages such as graphicx substitute boxes for images. Remove it for delivery. An option can be recognized by a package even if the class itself does not use it.',
    ],
    code: '\\documentclass[11pt,a4paper,twocolumn]{article}\n\\usepackage[margin=25mm]{geometry}\n\\title{A Two-Column Note}\n\\author{Ada Lovelace}\n\\date{}\n\\begin{document}\n\\maketitle\n\\section{Results}\nShort paragraphs fit within the narrower text column.\n\\[\n  E = mc^2\n\\]\n\\end{document}',
  },
  {
    title: 'Understand oneside, twoside, and blank pages',
    paragraphs: [
      'oneside uses the same layout on successive pages. twoside distinguishes odd right-hand pages from even left-hand pages, allowing mirrored margins and different running headers. It does not instruct a printer to use duplex mode. You still choose double-sided printing in the print dialog.',
      "Do not assume twoside automatically creates a generous binding margin. The standard class layout and a geometry configuration can have different inner-to-outer margin ratios. If binding needs extra space, request inner and outer margins explicitly, and consider geometry's bindingoffset when your printing requirements call for it.",
      'openright and openany control chapter openings in chapter-based standard classes. book defaults to openright; report defaults to openany. A blank page before a new book chapter is often intentional. Choose openany if chapters may start on either side, rather than deleting blank pages from the finished PDF.',
      "Inspect facing pages, not just page one. Chapter-opening pages often use a different page style from ordinary pages, so a header missing on a chapter's first page may be correct. For an online-only document, oneside can avoid the alternating text-block position that readers notice in single-page PDF view.",
    ],
    code: '\\documentclass[12pt,a4paper,twoside,openany]{report}\n\\usepackage[inner=30mm,outer=22mm,top=25mm,bottom=25mm]{geometry}\n\\begin{document}\n\\chapter{Introduction}\nThis is an odd page with the inner margin on the left.\n\\newpage\nThis is an even page with the inner margin on the right.\n\\chapter{Methods}\nThis chapter starts on the next available page.\n\\end{document}',
  },
  {
    title: 'Use front matter and chapter structure in a book',
    paragraphs: [
      'In book, \\frontmatter switches to lowercase Roman page numbers and suppresses chapter numbering while retaining chapter headings. \\mainmatter starts Arabic page numbering and numbered chapters. \\backmatter suppresses chapter numbering again without restarting the page counter. These commands are not standard article or report features.',
      'Compile the example twice so the table of contents receives its entries and page numbers. A larger book may need another pass after pagination changes. Check the title of each division, the printed page numbers, and the contents together; a successful compiler run alone does not establish that the structure matches your submission requirements.',
    ],
    code: '\\documentclass[openany]{book}\n\\begin{document}\n\\frontmatter\n\\tableofcontents\n\\chapter{Preface}\nWhy this book was written.\n\\mainmatter\n\\chapter{Foundations}\n\\section{First principles}\nThe main argument begins here.\n\\backmatter\n\\chapter{Afterword}\nClosing observations.\n\\end{document}',
  },
  {
    title: 'When to choose KOMA-Script or memoir',
    paragraphs: [
      'KOMA-Script offers scrartcl, scrreprt, and scrbook as alternatives with extensive typography and layout controls. Its option syntax includes settings such as fontsize=11pt and parskip=half. memoir provides a broad book-oriented feature set, including chapter styles and page-layout commands. Both can reduce the need for separate customization packages.',
      'Treat a class change as a migration, not a guaranteed drop-in replacement. Check package compatibility, headings, title pages, captions, and the table of contents. Avoid loading a package merely because an old template used it: the new class may already provide that feature or recommend a different interface.',
      'Use the required institutional or publisher class when one exists. Keep its .cls file and required supporting files with the project, subject to their license. Do not edit the installed class to make a local change; use documented options or a separate customization file so updates remain manageable.',
    ],
  },
  {
    title: 'Trace global options before fixing an option clash',
    paragraphs: [
      'Options on documentclass are global: packages can inspect them as well as the class. Options on usepackage are local to that package. Consequently, the absence of an unused-option warning does not prove the class understood a setting. Another loaded package may have consumed it. The draft option is a common example of a setting whose effects extend beyond the class.',
      'In this complete example, article does not define the dvipsnames color set, but xcolor sees the global option and enables those named colors. The sentence prints in ForestGreen without an unused-global-option warning. The explicit geometry margin remains a package-local setting. Inspect the PDF and log together rather than inferring layout from the preamble alone.',
      'An Option clash for package error is different from an unused global option. It commonly occurs when a class or earlier package already loaded a package, then a later usepackage call asks for an option that was not part of its original option set. Search the log for the first load and inspect the class documentation before moving package lines at random.',
      'For a required load-time option, PassOptionsToPackage before documentclass can supply it before a class loads the package. If a package provides a runtime configuration command, such as hypersetup, use that for settings it supports instead. Passing options does not load the package, and it cannot reconcile contradictory settings. Keep one authoritative configuration location.',
      'To isolate a template failure, retain the required class, one representative heading, and one equation; remove unrelated packages in a scratch copy. Add them back in groups until the warning or clash returns. Keep the original class file unchanged. A clean minimal article proves the engine works, but does not establish compatibility with a publisher class.',
    ],
    code: '\\documentclass[11pt,a4paper,dvipsnames]{article}\n\\usepackage{xcolor}\n\\usepackage[margin=25mm]{geometry}\n\\begin{document}\n\\section{Option propagation}\n\\textcolor{ForestGreen}{The package consumed the global color option.}\n\\end{document}',
  },
  {
    title: 'Diagnose class errors before adjusting the layout',
    paragraphs: [
      'An Unused global option warning means no loaded class or package consumed the option. Check spelling first: a4 is not the standard a4paper option, and article does not support 14pt. Use a suitable extended-size class if that size is genuinely required, rather than assuming LaTeX accepted the request.',
      'If \\chapter is undefined, verify that the selected class supports chapters. If a .cls file is missing, check the class name and project files before installing unrelated packages. When abstract is undefined in book, choose a chapter-based abstract or another appropriate class instead of copying an environment definition blindly.',
      'After any class change, rebuild and inspect a representative title page, section, equation, figure, table, and bibliography. Check warnings as well as errors. A document can compile while using an ignored option or producing unexpected blank pages, so compare the PDF against the actual formatting requirements.',
    ],
  },
]

export default async function LearnPage() {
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
        dateModified={learnModified['document-classes']}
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
          <p className="lead">
            {
              '\\documentclass is the first line of every LaTeX file: it names the document class and, in square brackets, its options. Choose article for a paper without chapters, report for a longer document with chapters, and book for a book with front matter and two-sided layout, then add options such as 12pt, a4paper, twoside or twocolumn: \\documentclass[12pt,a4paper]{article}. If a publisher or university supplies a template, use its class instead of choosing your own.'
            }
          </p>
          <p className="text-sm text-muted-foreground">Updated December 25, 2026</p>
          {sections.map(({ title, paragraphs, code, table }) => (
            <section key={title}>
              <h2>{title}</h2>
              {table && (
                <div className="overflow-x-auto">
                  <table>
                    <thead>
                      <tr>
                        {table.head.map((cell, i) => (
                          <th key={i}>{cell}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {table.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, i) => (
                            <td key={i}>{i === 0 && table !== classRows ? <code>{cell}</code> : cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {code && (
                <pre>
                  <code>{code}</code>
                </pre>
              )}
            </section>
          ))}
          <h2>Frequently asked questions</h2>
          {faq.map(({ question, answer }) => (
            <section key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </section>
          ))}
          <h2>Primary references</h2>
          <p>
            The{' '}
            <a href="https://www.latex-project.org/help/documentation/classes.pdf">
              standard classes source documentation
            </a>{' '}
            specifies class defaults. The{' '}
            <a href="https://www.latex-project.org/help/documentation/clsguide.pdf">
              class and package author guide
            </a>{' '}
            explains option processing and forwarding; use the documentation for your specific class
            before overriding its choices.
          </p>
          <h2>Related guides</h2>
          <ul>
            <li>
              <Link href="/learn/sections">Sections and chapters</Link>
            </li>
            <li>
              <Link href="/learn/page-size-margins">Page size and margins</Link>
            </li>
            <li>
              <Link href="/learn/page-numbering">Page numbering</Link>
            </li>
          </ul>
          <div className="not-prose mt-12 p-6 bg-primary/5 rounded-lg border border-primary/10">
            <h2 className="text-lg font-semibold mb-2">Test the example in your own document</h2>
            <p className="text-muted-foreground mb-4">
              Open a small project in Octree, paste a complete example, and compile it before moving
              the changes into your main document. Check the PDF as well as the error log.
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              For a single-file check, use the{' '}
              <Link href="https://tools.useoctree.com/tools/latex-preview">LaTeX preview tool</Link>
              . New Octree accounts may need a paid plan during onboarding; check your
              account&apos;s access and export options.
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
