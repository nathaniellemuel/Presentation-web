import { Brain, Briefcase, Lightbulb, Monitor, Shield } from 'lucide-react'
import DeckLogo from '../components/DeckLogo'
import VideoBackground from '../components/VideoBackground'

type CardProps = {
  icon: React.ReactNode
  title: string
  description: string
}

function AnalyticsCard({ icon, title, description }: CardProps) {
  return (
    <article className="liquid-glass min-h-[26vh] rounded-[24px]">
      <div className="relative z-10 flex h-full flex-col justify-end p-[clamp(20px,3.4vw,48px)]">
        <div className="mb-[10%] text-white">{icon}</div>
        <h3 className="text-[clamp(18px,2.3vw,36px)] leading-[1.1]">{title}</h3>
        <p className="mt-[4%] text-[clamp(12px,1.05vw,20px)] leading-[1.4] text-white/80">{description}</p>
      </div>
    </article>
  )
}

function AnalyticsSlide() {
  return (
    <section className="relative h-full w-full">
      <VideoBackground src="https://stream.mux.com/fHfa8VIbBdqZelLGg5thjsypZ101M01dbyIMLNDWQwlLA.m3u8" />

      <div className="relative z-10 flex h-full w-full flex-col px-[5.2%] pb-[3%] pt-[4%]">
        <header className="grid grid-cols-3 items-center text-[clamp(12px,1.05vw,20px)] text-white/80">
          <div className="justify-self-start">
            <DeckLogo className="h-[40px] w-[129px]" />
          </div>
          <p className="justify-self-center">Pitch Deck</p>
          <p className="justify-self-end">Page 002</p>
        </header>

        <div className="mt-[3.4%] text-center">
          <p className="text-[clamp(14px,1.35vw,24px)] text-white/90">Transforming Data into Intelligence with</p>
          <h2 className="mt-[1.2%] text-[clamp(28px,4.4vw,64px)] leading-[1.05] tracking-[-0.02em]">AI-Powered Analytics</h2>
        </div>

        <div className="mt-[3.2%] flex flex-1 flex-col gap-[clamp(10px,1.8vw,27px)]">
          <div className="grid flex-1 grid-cols-1 gap-[clamp(10px,1.8vw,27px)] lg:grid-cols-3">
            <AnalyticsCard
              icon={<Monitor size={48} strokeWidth={1.8} className="h-[clamp(32px,3vw,48px)] w-[clamp(32px,3vw,48px)]" />}
              title="Advanced Capabilities"
              description="Real-time processing, predictive analytics, and machine learning."
            />
            <AnalyticsCard
              icon={<Brain size={48} strokeWidth={1.8} className="h-[clamp(32px,3vw,48px)] w-[clamp(32px,3vw,48px)]" />}
              title="Smarter Decision-Making"
              description="Helping businesses unlock insights and optimize efficiency."
            />
            <AnalyticsCard
              icon={<Briefcase size={48} strokeWidth={1.8} className="h-[clamp(32px,3vw,48px)] w-[clamp(32px,3vw,48px)]" />}
              title="Industry Leader"
              description="Driving AI-driven data analytics innovation."
            />
          </div>

          <div className="grid flex-1 grid-cols-1 gap-[clamp(10px,1.8vw,25px)] lg:grid-cols-2">
            <AnalyticsCard
              icon={<Lightbulb size={48} strokeWidth={1.8} className="h-[clamp(32px,3vw,48px)] w-[clamp(32px,3vw,48px)]" />}
              title="Future-Ready Solutions"
              description="Empowering organizations to stay competitive in a data-driven world."
            />
            <AnalyticsCard
              icon={<Shield size={48} strokeWidth={1.8} className="h-[clamp(32px,3vw,48px)] w-[clamp(32px,3vw,48px)]" />}
              title="Scalable & Secure"
              description="Ensuring seamless AI integration with robust data protection."
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default AnalyticsSlide