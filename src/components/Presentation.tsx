import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react'

type PresentationProps = {
  slides: React.ReactElement[]
}

function Presentation({ slides }: PresentationProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [controlsVisible, setControlsVisible] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const hideTimeout = useRef<number | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)

  const totalSlides = slides.length

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1))
  }, [totalSlides])

  const goPrevious = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0))
  }, [])

  const toggleFullscreen = useCallback(async () => {
    const el = containerRef.current
    if (!el) {
      return
    }

    if (!document.fullscreenElement) {
      await el.requestFullscreen().catch(() => undefined)
      return
    }

    await document.exitFullscreen().catch(() => undefined)
  }, [])

  const showControls = useCallback(() => {
    setControlsVisible(true)
    if (hideTimeout.current) {
      window.clearTimeout(hideTimeout.current)
    }
    hideTimeout.current = window.setTimeout(() => {
      setControlsVisible(false)
    }, 3000)
  }, [])

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === 'ArrowRight' ||
        event.key === 'ArrowDown' ||
        event.key === ' '
      ) {
        event.preventDefault()
        goNext()
        return
      }

      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault()
        goPrevious()
        return
      }

      if (event.key.toLowerCase() === 'f') {
        event.preventDefault()
        void toggleFullscreen()
        return
      }

      if (event.key === 'Escape' && document.fullscreenElement) {
        event.preventDefault()
        void document.exitFullscreen().catch(() => undefined)
      }
    }

    const onMouseMove = () => {
      showControls()
    }

    showControls()
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('fullscreenchange', onFullscreenChange)
    window.addEventListener('mousemove', onMouseMove)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('fullscreenchange', onFullscreenChange)
      window.removeEventListener('mousemove', onMouseMove)
      if (hideTimeout.current) {
        window.clearTimeout(hideTimeout.current)
      }
    }
  }, [goNext, goPrevious, showControls, toggleFullscreen])

  const counterText = useMemo(
    () => `${currentSlide + 1} / ${totalSlides}`,
    [currentSlide, totalSlides],
  )

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 overflow-hidden bg-black text-white"
    >
      {slides.map((slide, index) => {
        const isCurrent = index === currentSlide
        const isPast = index < currentSlide
        const scale = isCurrent ? 1 : isPast ? 0.95 : 1.05

        return (
          <div
            key={index}
            className="absolute inset-0 transition-all duration-500 ease-in-out"
            style={{
              opacity: isCurrent ? 1 : 0,
              transform: `scale(${scale})`,
              zIndex: isCurrent ? 20 : 10,
              pointerEvents: isCurrent ? 'auto' : 'none',
            }}
          >
            {slide}
          </div>
        )
      })}

      <div className="pointer-events-none absolute inset-0 z-40">
        <div
          className="absolute right-[3.2%] top-[2.5%] text-[11px] text-white/40 transition-opacity duration-300"
          style={{ opacity: controlsVisible ? 1 : 0 }}
        >
          ← → Navigate · F Fullscreen
        </div>

        <div
          className="absolute bottom-[2.8%] left-[2.8%] right-[2.8%] transition-opacity duration-300"
          style={{ opacity: controlsVisible ? 1 : 0 }}
        >
          <div className="liquid-glass pointer-events-auto flex items-center justify-between rounded-full px-[1.8%] py-[1.1%]">
            <div className="tabular text-[13px] text-white/50">{counterText}</div>

            <div className="flex items-center gap-2">
              {slides.map((_, index) => {
                const active = index === currentSlide
                return (
                  <div
                    key={index}
                    className="h-[6px] rounded-full transition-all duration-300"
                    style={{
                      width: active ? '24px' : '6px',
                      background: active
                        ? 'rgba(255,255,255,0.9)'
                        : 'rgba(255,255,255,0.3)',
                    }}
                  />
                )
              })}
            </div>

            <div className="flex items-center gap-2 text-white/50">
              <button
                className="presentation-button grid h-8 w-8 place-items-center rounded-full"
                onClick={goPrevious}
                aria-label="Previous slide"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                className="presentation-button grid h-8 w-8 place-items-center rounded-full"
                onClick={goNext}
                aria-label="Next slide"
              >
                <ChevronRight size={16} />
              </button>
              <div className="mx-1 h-5 w-px bg-white/20" />
              <button
                className="presentation-button grid h-8 w-8 place-items-center rounded-full"
                onClick={() => {
                  void toggleFullscreen()
                }}
                aria-label="Toggle fullscreen"
              >
                {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Presentation