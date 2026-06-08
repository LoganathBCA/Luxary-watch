import './index.css'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import HeroCanvas from './components/HeroCanvas/HeroCanvas'
import LoadingScreen from './components/LoadingScreen/LoadingScreen'
import CollectionsSection from './components/CollectionsSection/CollectionsSection'
import ContactSection from './components/ContactSection/ContactSection'
import Footer from './components/Footer/Footer'
import { useImagePreloader } from './hooks/useImagePreloader'

function App() {
  // ── Single preloader: feeds both LoadingScreen (progress bar)
  //    and HeroCanvas (guards draw loop + supplies Image objects)
  const { images, progress, isReady } = useImagePreloader()

  return (
    <div className="app">
      {/* Overlay — fades out once all 123 frames are cached */}
      <LoadingScreen progress={progress} isReady={isReady} />

      <Navbar />

      {/* Section 1 — Hero scroll-sequence (400vh sticky canvas) */}
      <HeroCanvas images={images} isReady={isReady} />

      {/* Section 2 — Collections (video bg + 3 glassmorphism cards) */}
      <CollectionsSection />

      {/* Section 3 — Contact */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
