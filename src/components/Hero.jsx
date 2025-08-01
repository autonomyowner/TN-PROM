import { useState, useEffect } from 'react'

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  const backgroundImages = [
    '/pics/votre project.jpg',
    '/pics/face stade.jpg', 
    '/pics/high queality equipments.jpg'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Rotating Background Images */}
      {backgroundImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={image}
            alt={`Background ${index + 1}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-slate-900/50 to-slate-900/70"></div>
        </div>
      ))}
      
      {/* Enhanced background overlay */}
      <div className="absolute inset-0 gradient-overlay"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/4 w-48 h-48 bg-amber-400/8 rounded-full blur-2xl animate-float" style={{animationDelay: '4s'}}></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-gradient text-glow mb-8 animate-float">
            Trouvez Votre Maison de Rêve
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 mb-12 leading-relaxed">
            Promotion Immobilière TN PROM - Votre partenaire de confiance pour l'immobilier en Algérie
          </p>
          
          {/* Enhanced Search Section */}
          <div className="gradient-card rounded-3xl p-8 md:p-10 shadow-2xl max-w-5xl mx-auto border border-amber-400/30 animate-pulse-glow">
            <h2 className="text-3xl font-bold text-gradient mb-8">
              Recherchez votre propriété
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-semibold text-amber-400 mb-3">Type</label>
                <select className="form-input" data-type="select">
                  <option>Tous les types</option>
                  <option>Appartement</option>
                  <option>Villa</option>
                  <option>Maison</option>
                  <option>Terrain</option>
                  <option>Bureau</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-amber-400 mb-3">Localisation</label>
                <input 
                  type="text" 
                  placeholder="Oran, Bir El Djir..."
                  className="form-input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-amber-400 mb-3">Prix</label>
                <select className="form-input" data-type="select">
                  <option>Tous les prix</option>
                  <option>0 - 50M DA</option>
                  <option>50M - 100M DA</option>
                  <option>100M - 200M DA</option>
                  <option>200M+ DA</option>
                </select>
              </div>
              
              <div className="flex items-end">
                <button className="w-full btn-primary text-lg font-bold">
                  🔍 Rechercher
                </button>
              </div>
            </div>
          </div>
          
          {/* Enhanced Quick Stats */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="text-4xl font-bold text-gradient mb-3 group-hover:scale-110 transition-transform duration-300">500+</div>
              <div className="text-slate-300 font-medium">Propriétés Vendues</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-bold text-gradient mb-3 group-hover:scale-110 transition-transform duration-300">10+</div>
              <div className="text-slate-300 font-medium">Années d'Expérience</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-bold text-gradient mb-3 group-hover:scale-110 transition-transform duration-300">1000+</div>
              <div className="text-slate-300 font-medium">Clients Satisfaits</div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Navigation Dots */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {backgroundImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentImageIndex 
                ? 'bg-amber-400 scale-125' 
                : 'bg-slate-400/50 hover:bg-slate-300'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero 