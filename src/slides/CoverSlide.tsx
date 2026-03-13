import DeckLogo from '../components/DeckLogo'
import VideoBackground from '../components/VideoBackground'

function CoverSlide() {
  return (
    <section className="relative h-full w-full">
      <VideoBackground src="https://stream.mux.com/JNJEOYI6B3EffB9f5ZhpGbuxzc6gSyJcXaCBbCgZKRg.m3u8" />

      <div className="relative z-10 flex h-full w-full flex-col px-[5.2%] pb-[3%] pt-[4%]">
        <header className="flex items-center justify-between">
          <DeckLogo className="h-[40px] w-[129px]" />
          <p className="text-[clamp(12px,1.05vw,20px)] text-white/80">Pitch Deck</p>
        </header>

        <div className="flex flex-1 items-center justify-center" style={{ transform: 'translateY(-3%)' }}>
          <div className="text-center">
            <h1 className="text-[clamp(32px,5.2vw,96px)] leading-[1.05] tracking-[-0.02em]">
              AI-Powered Data Analytics
            </h1>
            <p className="mt-[1.5%] text-[clamp(20px,3.1vw,48px)] text-white/90">
              Unlocking Business Potential
            </p>
            <p className="mt-[2%] text-[clamp(14px,1.35vw,24px)] text-white/75">By John Doe</p>
          </div>
        </div>

        <footer className="text-center text-[clamp(12px,1.05vw,20px)] text-white/60">2024</footer>
      </div>
    </section>
  )
}

export default CoverSlide