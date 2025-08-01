const About = () => {
  return (
    <section id="about" className="section-padding gradient-bg-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Enhanced Content */}
          <div>
            <h2 className="text-5xl font-bold text-gradient text-glow mb-8">
              À Propos de Promotion Immobilière TN PROM
            </h2>
            
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Depuis plus de 10 ans, nous sommes votre partenaire de confiance dans l'immobilier à Oran et ses environs. 
              Notre expertise locale et notre engagement envers l'excellence nous permettent d'offrir un service 
              personnalisé et professionnel à tous nos clients.
            </p>
            
            <p className="text-lg text-slate-300 mb-10 leading-relaxed">
              Spécialisés dans la vente, l'achat et la location de biens immobiliers, nous accompagnons 
              particuliers et investisseurs dans leurs projets immobiliers avec transparence et efficacité.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="flex items-start group">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-amber-400/20 to-amber-500/20 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300 border border-amber-400/30">
                  <svg className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gradient mb-3 group-hover:scale-105 transition-transform duration-300">Expertise Locale</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">Connaissance approfondie du marché d'Oran</p>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-amber-400/20 to-amber-500/20 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300 border border-amber-400/30">
                  <svg className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gradient mb-3 group-hover:scale-105 transition-transform duration-300">Service Personnalisé</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">Accompagnement sur mesure pour chaque client</p>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-amber-400/20 to-amber-500/20 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300 border border-amber-400/30">
                  <svg className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gradient mb-3 group-hover:scale-105 transition-transform duration-300">Confiance & Transparence</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">Relations durables basées sur la confiance</p>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-amber-400/20 to-amber-500/20 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300 border border-amber-400/30">
                  <svg className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gradient mb-3 group-hover:scale-105 transition-transform duration-300">Résultats Garantis</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">Plus de 500 transactions réussies</p>
                </div>
              </div>
            </div>

            <button className="btn-primary text-lg font-bold">
              En savoir plus sur nous
            </button>
          </div>

          {/* Enhanced Image/Stats */}
          <div className="space-y-8">
            {/* Enhanced Company Image */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-800/90 to-slate-700/90 backdrop-blur-xl border border-amber-400/30 shadow-2xl h-96 group">
              <img 
                src="/pics/logo.jpg" 
                alt="Promotion Immobilière TN PROM"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
              
              {/* Enhanced Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            {/* Enhanced Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center group">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/90 to-slate-700/90 backdrop-blur-xl border border-amber-400/30 shadow-xl p-6 group-hover:scale-105 transition-transform duration-300">
                  <div className="text-4xl font-bold text-gradient mb-3 group-hover:scale-110 transition-transform duration-300">10+</div>
                  <div className="text-sm text-slate-300 font-medium">Années d'expérience</div>
                </div>
              </div>
              <div className="text-center group">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/90 to-slate-700/90 backdrop-blur-xl border border-amber-400/30 shadow-xl p-6 group-hover:scale-105 transition-transform duration-300">
                  <div className="text-4xl font-bold text-gradient mb-3 group-hover:scale-110 transition-transform duration-300">500+</div>
                  <div className="text-sm text-slate-300 font-medium">Propriétés vendues</div>
                </div>
              </div>
              <div className="text-center group">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/90 to-slate-700/90 backdrop-blur-xl border border-amber-400/30 shadow-xl p-6 group-hover:scale-105 transition-transform duration-300">
                  <div className="text-4xl font-bold text-gradient mb-3 group-hover:scale-110 transition-transform duration-300">1000+</div>
                  <div className="text-sm text-slate-300 font-medium">Clients satisfaits</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About 