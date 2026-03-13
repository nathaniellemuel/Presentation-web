import VideoBackground from '../components/VideoBackground'

function QuoteSlide() {
  return (
    <section className="relative h-full w-full">
      <VideoBackground src="https://stream.mux.com/4IMYGcL01xjs7ek5ANO17JC4VQVUTsojZlnw4fXzwSxc.m3u8" />

      <div className="relative z-10 grid h-full w-full place-items-center px-[5.2%]">
        <div className="flex max-w-[70%] flex-col items-center gap-[12px] text-center">
          <p className="text-[clamp(14px,1.15vw,20px)] text-white/90">Andrew Ng</p>
          <blockquote className="text-[clamp(28px,4.4vw,64px)] leading-[1.15] tracking-[-0.02em]">
            “Artificial Intelligence is the new electricity.”
          </blockquote>
        </div>
      </div>
    </section>
  )
}

export default QuoteSlide