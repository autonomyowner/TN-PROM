const FeaturedProperties = () => {
  const featuredProperties = [
    {
      id: 1,
      type: 'Appartement',
      location: 'Bir El Djir, Oran',
      price: '85M DA',
      beds: 3,
      baths: 2,
      area: '120m²',
      status: 'À Vendre',
      image: '/pics/inside1.jpg'
    },
    {
      id: 2,
      type: 'Villa',
      location: 'Oran Centre',
      price: '150M DA',
      beds: 4,
      baths: 3,
      area: '200m²',
      status: 'À Vendre',
      image: '/pics/inside2.jpg'
    },
    {
      id: 3,
      type: 'Appartement',
      location: 'Canastel, Oran',
      price: '65M DA',
      beds: 2,
      baths: 1,
      area: '80m²',
      status: 'À Louer',
      image: '/pics/inside3.jpg'
    },
    {
      id: 4,
      type: 'Maison',
      location: 'Es Senia, Oran',
      price: '120M DA',
      beds: 3,
      baths: 2,
      area: '150m²',
      status: 'À Vendre',
      image: '/pics/inside4.jpg'
    },
    {
      id: 5,
      type: 'Terrain',
      location: 'Bir El Djir',
      price: '45M DA',
      area: '500m²',
      status: 'À Vendre',
      image: '/pics/inside5.jpg'
    },
    {
      id: 6,
      type: 'Bureau',
      location: 'Oran Centre',
      price: '95M DA',
      area: '100m²',
      status: 'À Vendre',
      image: '/pics/inside8.jpg'
    }
  ]

  return (
    <section id="properties" className="section-padding gradient-bg-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold text-gradient text-glow mb-6">
            Propriétés en Vedette
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Découvrez notre sélection de propriétés exceptionnelles à Oran et ses environs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property) => (
            <div key={property.id} className="group">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-800/90 to-slate-700/90 backdrop-blur-xl border border-amber-400/30 shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:shadow-3xl hover:border-amber-400/50">
                {/* Enhanced Property Image */}
                <div className="h-64 relative overflow-hidden">
                  <img 
                    src={property.image} 
                    alt={property.type}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                  
                  {/* Enhanced Status Badge */}
                  <div className="absolute top-4 right-4">
                    <span className={`px-4 py-2 rounded-2xl text-sm font-bold shadow-xl backdrop-blur-xl ${
                      property.status === 'À Vendre' 
                        ? 'bg-gradient-to-r from-amber-400/90 to-amber-500/90 text-slate-900 border border-amber-300/50' 
                        : 'bg-gradient-to-r from-blue-400/90 to-blue-500/90 text-white border border-blue-300/50'
                    }`}>
                      {property.status}
                    </span>
                  </div>

                  {/* Price Overlay */}
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-gradient-to-r from-slate-900/90 to-slate-800/90 backdrop-blur-xl rounded-2xl px-4 py-2 border border-amber-400/30">
                      <div className="text-xl font-bold text-gradient">{property.price}</div>
                    </div>
                  </div>
                </div>

                {/* Enhanced Property Details */}
                <div className="p-8">
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-gradient mb-3 group-hover:scale-105 transition-transform duration-300">
                      {property.type}
                    </h3>
                    <p className="text-slate-300 mb-4 flex items-center font-medium">
                      📍 {property.location}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mb-6">
                    <div className="text-sm text-slate-400 font-medium">
                      {property.area}
                    </div>
                  </div>

                  {property.beds && (
                    <div className="flex items-center space-x-6 text-sm text-slate-300 mb-8">
                      <span className="flex items-center bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm rounded-xl px-3 py-2 border border-amber-400/20">
                        🛏️ {property.beds} chambres
                      </span>
                      <span className="flex items-center bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm rounded-xl px-3 py-2 border border-amber-400/20">
                        🚿 {property.baths} salles de bain
                      </span>
                    </div>
                  )}

                  <button className="w-full btn-secondary group-hover:scale-105 transition-transform duration-300">
                    Voir les détails
                  </button>
                </div>

                {/* Enhanced Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="btn-primary text-lg font-bold">
            Voir toutes les propriétés
          </button>
        </div>
      </div>
    </section>
  )
}

export default FeaturedProperties 