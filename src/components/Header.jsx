import { useState, useEffect } from 'react'

const Header = ({ isMenuOpen, setIsMenuOpen }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'header-glass-scrolled' : 'header-glass'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 lg:h-24">
          {/* Premium Logo Section */}
          <div className="flex-shrink-0 flex items-center space-x-3">
            <div className="relative">
              <img 
                src="/pics/logo.jpg" 
                alt="TN PROM Logo" 
                className="h-12 w-12 lg:h-14 lg:w-14 rounded-xl object-cover logo-glow"
              />
              <div className="logo-overlay"></div>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl lg:text-2xl font-bold text-gradient-premium text-glow-premium">
                TN PROM
              </h1>
              <p className="text-xs lg:text-sm text-slate-300 font-medium">
                Promotion Immobilière
              </p>
            </div>
          </div>

          {/* Premium Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            <a href="#home" className="nav-item">
              <span className="nav-item-text">Accueil</span>
              <span className="nav-item-underline"></span>
            </a>
            <a href="#properties" className="nav-item">
              <span className="nav-item-text">Propriétés</span>
              <span className="nav-item-underline"></span>
            </a>
            <a href="#services" className="nav-item">
              <span className="nav-item-text">Services</span>
              <span className="nav-item-underline"></span>
            </a>
            <a href="#about" className="nav-item">
              <span className="nav-item-text">À Propos</span>
              <span className="nav-item-underline"></span>
            </a>
            <a href="#notre-offre" className="nav-item">
              <span className="nav-item-text">Notre Offre</span>
              <span className="nav-item-underline"></span>
            </a>
            <a href="#contact" className="nav-item">
              <span className="nav-item-text">Contact</span>
              <span className="nav-item-underline"></span>
            </a>
          </nav>

          {/* Premium Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="relative group">
              <div className="contact-card">
                <div className="font-bold text-gradient-premium flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <span>0561 60 06 69</span>
                </div>
                <div className="text-xs text-slate-300 flex items-center space-x-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span>Bir El Djir, Oran</span>
                </div>
              </div>
              <div className="contact-card-overlay"></div>
            </div>
            <button className="btn-premium">
              Contactez-nous
            </button>
          </div>

          {/* Premium Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="mobile-menu-btn"
            >
              <div className="text-slate-200 hover:text-amber-400 transition-colors duration-300">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </div>
              <div className="mobile-menu-btn-overlay"></div>
            </button>
          </div>
        </div>

        {/* Premium Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="mobile-menu">
              <a href="#home" className="mobile-menu-item">
                <span className="flex items-center space-x-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <span>Accueil</span>
                </span>
              </a>
              <a href="#properties" className="mobile-menu-item">
                <span className="flex items-center space-x-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span>Propriétés</span>
                </span>
              </a>
              <a href="#services" className="mobile-menu-item">
                <span className="flex items-center space-x-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                  </svg>
                  <span>Services</span>
                </span>
              </a>
              <a href="#about" className="mobile-menu-item">
                <span className="flex items-center space-x-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>À Propos</span>
                </span>
              </a>
              <a href="#notre-offre" className="mobile-menu-item">
                <span className="flex items-center space-x-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                  <span>Notre Offre</span>
                </span>
              </a>
              <a href="#contact" className="mobile-menu-item">
                <span className="flex items-center space-x-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>Contact</span>
                </span>
              </a>
              
              {/* Mobile Contact Info */}
              <div className="px-4 py-4">
                <div className="contact-card">
                  <div className="font-bold text-gradient-premium flex items-center space-x-2 mb-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    <span>0561 60 06 69</span>
                  </div>
                  <div className="text-xs text-slate-300 flex items-center space-x-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    <span>Bir El Djir, Oran</span>
                  </div>
                </div>
                <button className="w-full mt-3 btn-premium">
                  Contactez-nous
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header 