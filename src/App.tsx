import Presentation from './components/Presentation'
import AnalyticsSlide from './slides/AnalyticsSlide'
import CoverSlide from './slides/CoverSlide'
import IntroSlide from './slides/IntroSlide'
import OutroSlide from './slides/OutroSlide'
import QuoteSlide from './slides/QuoteSlide'

function App() {
  return (
    <Presentation
      slides={[
        <CoverSlide key="cover" />,
        <IntroSlide key="intro" />,
        <AnalyticsSlide key="analytics" />,
        <QuoteSlide key="quote" />,
        <OutroSlide key="outro" />,
      ]}
    />
  )
}

export default App
