import DeckLogo from '../components/DeckLogo'
import VideoBackground from '../components/VideoBackground'

function IntroSlide() {
  return (
    <section className="relative h-full w-full">
      <VideoBackground src="https://stream.mux.com/Kec29dVyJgiPdtWaQtPuEiiGHkJIYQAVUJcNiIHUYeo.m3u8" />

      <div className="relative z-10 flex h-full w-full flex-col px-[5.2%] pb-[3%] pt-[4%]">
        <header className="grid grid-cols-3 items-center text-[clamp(12px,1.05vw,20px)] text-white/80">
          <div className="justify-self-start">
            <DeckLogo className="h-[40px] w-[129px]" />
          </div>
          <p className="justify-self-center">Pitch Deck</p>
          <p className="justify-self-end">Page 001</p>
        </header>

        <div className="mt-[5.2%]">
          <h2 className="text-[clamp(28px,4.4vw,64px)] leading-[1.05] tracking-[-0.02em]">
            The Rise of AI /
            <br />
            in Data Analytics
          </h2>

          <div className="mt-[3.5%] flex gap-[4%]">
            <div className="flex basis-[22%] flex-col">
              <p className="text-[clamp(13px,1.05vw,20px)] leading-[1.55] text-white/90">
                The AI analytics market is projected to double, growing from $150B to over $300B as companies seek faster,
                smarter insights.
              </p>
              <div className="mt-[6%] flex items-end gap-2">
                <span className="text-[clamp(28px,4.4vw,64px)] leading-none">$300</span>
                <span className="pb-[2%] text-[clamp(13px,1.05vw,20px)] text-white/80">2027</span>
              </div>
            </div>

            <div className="basis-[38%]">
              <p className="text-[clamp(13px,1.05vw,20px)] leading-[1.5] text-white/90">
                Businesses across sectors are rapidly adopting AI-driven analysis to uncover hidden patterns, forecast market
                shifts, and make better operational decisions. From finance to healthcare to logistics, organizations now rely
                on intelligent data platforms to translate massive datasets into strategic action while reducing manual effort,
                improving precision, and accelerating innovation.
              </p>
            </div>

            <div className="flex basis-[20%] flex-col">
              <p className="text-[clamp(28px,4.4vw,64px)] leading-none">25-40%</p>
              <p className="mt-[4%] text-[clamp(13px,1.05vw,20px)] leading-[1.4] text-white/80">
                Typical efficiency and decision-speed gains reported by early AI analytics adopters.
              </p>

              <svg
                viewBox="0 0 320 120"
                className="mt-auto h-[120px] w-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="riseFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D2FF55" stopOpacity="0.75" />
                    <stop offset="100%" stopColor="#D2FF55" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M20 95 C90 82, 130 48, 190 50 C230 51, 260 62, 300 28 L300 120 L20 120 Z" fill="url(#riseFill)" />
                <path d="M20 95 C90 82, 130 48, 190 50 C230 51, 260 62, 300 28" stroke="white" strokeWidth="3" />
                <circle cx="20" cy="95" r="7" fill="#B750B2" stroke="white" strokeWidth="2" />
                <circle cx="300" cy="28" r="7" fill="#B750B2" stroke="white" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>

        <footer className="mt-auto text-right text-[clamp(12px,1.05vw,20px)] text-white/60">The Rise of AI</footer>
      </div>
    </section>
  )
}

export default IntroSlide