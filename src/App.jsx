import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import FeaturedProperties from './components/FeaturedProperties'
import Services from './components/Services'
import About from './components/About'
import NotreOffre from './components/NotreOffre'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="App">
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <Hero />
      <FeaturedProperties />
      <Services />
      <About />
      <NotreOffre />
      <Contact />
      <Footer />
    </div>
  )
}

export default App 