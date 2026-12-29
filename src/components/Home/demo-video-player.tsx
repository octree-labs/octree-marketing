'use client'

import {
  VideoPlayer,
  VideoPlayerContent,
  VideoPlayerControlBar,
  VideoPlayerMuteButton,
  VideoPlayerPlayButton,
  VideoPlayerTimeDisplay,
  VideoPlayerTimeRange,
} from '@/components/ui/shadcn-io/video-player'

// Loaded on demand (see hero.tsx) so media-chrome stays out of the homepage's initial bundle.
export default function DemoVideoPlayer() {
  return (
    <VideoPlayer className="w-full overflow-hidden rounded-xl shadow-2xl">
      <VideoPlayerContent
        src="/video/Demo.mp4"
        playsInline
        preload="auto"
        autoPlay
        slot="media"
        className="w-full h-auto"
        style={{
          objectFit: 'cover',
          objectPosition: '50% 50%',
        }}
      />
      <VideoPlayerControlBar>
        <VideoPlayerPlayButton />
        <VideoPlayerTimeRange />
        <VideoPlayerTimeDisplay showDuration />
        <VideoPlayerMuteButton />
      </VideoPlayerControlBar>
    </VideoPlayer>
  )
}
