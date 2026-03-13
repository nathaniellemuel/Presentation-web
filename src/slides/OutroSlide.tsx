import { Mail, MapPin, Phone } from 'lucide-react'
import DeckLogo from '../components/DeckLogo'
import VideoBackground from '../components/VideoBackground'

type ContactItemProps = {
  icon: React.ReactNode
  text: string
}

function ContactItem({ icon, text }: ContactItemProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="text-white">{icon}</div>
      <p className="text-[clamp(13px,1.05vw,20px)] text-white/90">{text}</p>
    </div>
  )
}

function InstagramIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[clamp(24px,2.1vw,32px)] w-[clamp(24px,2.1vw,32px)]"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="white" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="1.8" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="white" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[clamp(24px,2.1vw,32px)] w-[clamp(24px,2.1vw,32px)]"
    >
      <path d="M14.2 8.1H16V5.2H13.8C11.2 5.2 9.6 6.8 9.6 9.6V11H7V13.8H9.6V19H12.6V13.8H15.5L16 11H12.6V9.9C12.6 8.8 13.1 8.1 14.2 8.1Z" fill="white" />
    </svg>
  )
}

function OutroSlide() {
  return (
    <section className="relative h-full w-full">
      <VideoBackground src="https://stream.mux.com/00qQnfNo7sSpn3pB1hYKkyeSDvxs01NxiQ3sr29uL3e028.m3u8" />

      <div className="relative z-10 flex h-full w-full flex-col px-[5.2%] pb-[3%] pt-[4%]">
        <header className="grid grid-cols-3 items-center text-[clamp(12px,1.05vw,20px)] text-white/80">
          <div className="justify-self-start">
            <DeckLogo className="h-[40px] w-[129px]" />
          </div>
          <p className="justify-self-center">Pitch Deck</p>
          <p className="justify-self-end">Page 020</p>
        </header>

        <div className="flex flex-1 items-center">
          <div className="w-full text-left">
            <h2 className="text-[clamp(28px,4.4vw,64px)] leading-[1.05] tracking-[-0.02em]">
              Contact Information & /
              <br />
              Final Call to Action
            </h2>

            <p className="mt-[3%] max-w-[38%] text-[clamp(13px,1.05vw,20px)] leading-[1.5] text-white/90">
              Partner with us to turn your data into strategic advantage. Reach out to begin transforming analytics into measurable business impact.
            </p>

            <div className="mt-[3%] flex flex-col gap-[clamp(12px,1.4vw,19px)]">
              <ContactItem icon={<InstagramIcon />} text="http://Instagram.com/grapho" />
              <ContactItem icon={<FacebookIcon />} text="http://Facebook.com/grapho" />
              <ContactItem
                icon={<Phone strokeWidth={1.8} className="h-[clamp(24px,2.1vw,32px)] w-[clamp(24px,2.1vw,32px)]" />}
                text="+1 (415) 987-6543"
              />
              <ContactItem
                icon={<Mail strokeWidth={1.8} className="h-[clamp(24px,2.1vw,32px)] w-[clamp(24px,2.1vw,32px)]" />}
                text="contact@optimalai.com"
              />
              <ContactItem
                icon={<MapPin strokeWidth={1.8} className="h-[clamp(24px,2.1vw,32px)] w-[clamp(24px,2.1vw,32px)]" />}
                text="Headquarters: San Francisco, CA, USA"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OutroSlide