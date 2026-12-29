import Arrow from '@/components/icons/arrow'
import localFont from 'next/font/local'

// Only the one KaTeX glyph font the logo needs. Importing katex + its full stylesheet for a
// single word added a 25 KB render-blocking CSS file and a high-priority font to the homepage.
const katexMain = localFont({
  src: '../../../node_modules/katex/dist/fonts/KaTeX_Main-Regular.woff2',
  display: 'swap',
  preload: false,
  adjustFontFallback: 'Times New Roman',
})

/** The \LaTeX logo, with the kerning and offsets KaTeX itself uses (in em of the logo). */
function LatexLogo() {
  return (
    <span className="whitespace-nowrap">
      <span className="sr-only">LaTeX</span>
      <span aria-hidden className={katexMain.className} style={{ fontSize: '1.21em' }}>
        L
        <span
          className="relative"
          // \scriptstyle A at 0.7 size, raised 0.205em; kerns -.36em / -.15em of the parent
          style={{
            fontSize: '0.7em',
            top: `${-0.205 / 0.7}em`,
            marginLeft: `${-0.36 / 0.7}em`,
            marginRight: `${-0.15 / 0.7}em`,
          }}
        >
          A
        </span>
        T
        <span
          className="relative"
          style={{ top: '0.2155em', marginLeft: '-0.1667em', marginRight: '-0.125em' }}
        >
          E
        </span>
        X
      </span>
    </span>
  )
}

export function FeatureHeader() {
  return (
    <div className="max-w-[700px] py-8 md:py-16 text-[28px] md:text-[48px] lg:text-[56px] tracking-tight mx-auto leading-[1.125] px-4">
      Stop copying{' '}
      <span className="text-[0.85em]">
        <LatexLogo />
      </span>{' '}
      code - write and compile with AI
      <div className="bg-primary rounded-[14px] p-2 ml-2 w-10 h-10 md:w-12 md:h-12 inline-flex items-center justify-center">
        <Arrow className="text-white w-5 h-5 md:w-7 md:h-7" />
      </div>
    </div>
  )
}
