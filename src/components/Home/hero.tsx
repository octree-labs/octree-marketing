'use client'

import React, { useState } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { PrimaryButton } from '@/components/Home/primary-button'
import { Play } from 'lucide-react'
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from '@/components/ui/dialog'

// The player (media-chrome) is only needed once the dialog opens.
const loadDemoVideoPlayer = () => import('./demo-video-player')
const DemoVideoPlayer = dynamic(loadDemoVideoPlayer, { ssr: false })

// Entrance animation runs in CSS from first paint, so the hero is visible
// immediately instead of sitting at opacity 0 until JS hydrates.
const fadeIn = 'animate-fade-in-blur motion-reduce:animate-none'
const delay = (ms: number): React.CSSProperties => ({ animationDelay: `${ms}ms` })

export function HeroSection() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative overflow-hidden">
      <section>
        <div className="relative pt-16 pb-8 md:pt-20 z-10">
          <div className="relative z-10 text-center px-4">
            <div className="mb-6">
              <div className="max-w-5xl mx-auto">
                <h1 className="text-[32px] md:text-[48px] lg:text-[56px] text-black leading-[1.05] tracking-tight font-heading">
                  <span className={`inline-block ${fadeIn}`}>Write research documents with AI</span>
                  <br />
                  <span className={`inline-block text-primary ${fadeIn}`} style={delay(80)}>
                    The modern Overleaf alternative
                  </span>
                </h1>
              </div>
            </div>

            <div className="mb-8">
              <p
                className={`max-w-3xl mx-auto text-lg md:text-xl font-medium text-[#636363] tracking-[-0.03] ${fadeIn}`}
                style={delay(160)}
              >
                Go from idea to publication-ready LaTeX documents in minutes. Generate TikZ
                diagrams, structure your sections, and refine with AI. No syntax, no setup.
              </p>
            </div>

            <div
              className={`mb-16 flex flex-col items-center gap-3 ${fadeIn}`}
              style={delay(240)}
            >
              <PrimaryButton
                location="hero"
                className="text-base md:text-lg px-4 py-2 md:px-5 md:py-2.5 h-auto"
              >
                Try Octree
              </PrimaryButton>
            </div>
          </div>

          <div className={fadeIn} style={delay(300)}>
            <div className="max-w-6xl mx-auto px-4">
              <div className="relative">
                {/* Soft glow sitting behind the CTA button, fading down behind the video top */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 -top-16 z-0 h-48 blur-[55px]"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(199, 219, 255, 0.7) 0%, rgba(228, 241, 254, 0.12) 55%, rgba(255, 255, 255, 0) 100%)',
                  }}
                />
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                  <DialogTrigger asChild>
                    <button
                      className="relative w-full group cursor-pointer focus:outline-none border-0 p-0 bg-transparent"
                      aria-label="Play product demo video"
                      // Start fetching the player code as soon as the user shows intent.
                      onPointerEnter={loadDemoVideoPlayer}
                      onFocus={loadDemoVideoPlayer}
                    >
                      {/* Video thumbnail: an optimized still, not a <video>, so the demo
                          is only downloaded when someone actually opens it. */}
                      <div className="relative overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-800">
                        <Image
                          src="/images/overlay.png"
                          alt="Octree editor with the AI assistant writing a LaTeX document"
                          width={2880}
                          height={1800}
                          priority
                          sizes="(min-width: 1152px) 1120px, calc(100vw - 2rem)"
                          className="w-full h-auto block border-0 -mt-[2px] -mb-[2px]"
                        />
                        {/* Overlay - only on hover */}
                        <div className="absolute inset-0 bg-transparent group-hover:bg-black/10 transition-colors duration-300" />

                        {/* Play Button */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="relative">
                            {/* Outer ring animation */}
                            <div
                              className="absolute inset-0 rounded-full bg-primary/30 animate-ping"
                              style={{ animationDuration: '2s' }}
                            />
                            {/* Play button */}
                            <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 group-hover:shadow-primary/40 group-hover:shadow-2xl">
                              <Play className="w-8 h-8 md:w-10 md:h-10 text-white fill-white ml-1" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </button>
                  </DialogTrigger>

                  {/* Video Modal */}
                  <DialogContent className="max-w-5xl w-[95vw]">
                    <DialogTitle className="sr-only">Product Demo Video</DialogTitle>
                    <DemoVideoPlayer />
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
