const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Vente de Propriétés',
      description: 'Nous vous accompagnons dans l\'achat et la vente de biens immobiliers avec un service personnalisé et professionnel.',
      icon: '🏠',
      features: ['Évaluation gratuite', 'Marketing personnalisé', 'Accompagnement complet']
    },
    {
      id: 2,
      title: 'Location',
      description: 'Trouvez le logement idéal ou louez votre bien avec notre expertise du marché locatif d\'Oran.',
      icon: '🔑',
      features: ['Gestion locative', 'Sélection rigoureuse', 'Suivi administratif']
    },
    {
      id: 3,
      title: 'Gestion Immobilière',
      description: 'Confiez-nous la gestion de vos biens immobiliers pour optimiser vos revenus et votre tranquillité.',
      icon: '📊',
      features: ['Gestion locataires', 'Maintenance', 'Comptabilité']
    },
    {
      id: 4,
      title: 'Investissement',
      description: 'Conseils d\'experts pour vos investissements immobiliers et optimisation de votre patrimoine.',
      icon: '📈',
      features: ['Études de marché', 'Conseils fiscaux', 'Stratégies d\'investissement']
    },
    {
      id: 5,
      title: 'Estimation & Expertise',
      description: 'Évaluations précises et expertises immobilières par nos professionnels certifiés.',
      icon: '📋',
      features: ['Expertise technique', 'Évaluation de marché', 'Rapports détaillés']
    },
    {
      id: 6,
      title: 'Conseil Personnalisé',
      description: 'Accompagnement sur mesure pour tous vos projets immobiliers, de la conception à la réalisation.',
      icon: '🤝',
      features: ['Consultation gratuite', 'Suivi personnalisé', 'Support juridique']
    }
  ]

  return (
    <section id="services" className="section-padding gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold text-gradient text-glow mb-6">
            Nos Services
          </h2>
          <p className="text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed">
            Une gamme complète de services immobiliers pour répondre à tous vos besoins
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="group">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-800/90 to-slate-700/90 backdrop-blur-xl border border-amber-400/30 shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:shadow-3xl hover:border-amber-400/50 p-8">
                <div className="text-6xl mb-8 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-gradient mb-6 group-hover:scale-105 transition-transform duration-300">
                  {service.title}
                </h3>
                
                <p className="text-slate-300 mb-8 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-4 mb-10">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-slate-300 group-hover:text-slate-200 transition-colors duration-300">
                      <div className="w-3 h-3 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full mr-4 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button className="w-full btn-secondary group-hover:scale-105 transition-transform duration-300">
                  En savoir plus
                </button>

                {/* Enhanced Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-20">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-800/90 to-slate-700/90 backdrop-blur-xl border border-amber-400/30 shadow-2xl p-12 max-w-5xl mx-auto animate-pulse-glow">
            <h3 className="text-3xl font-bold text-gradient mb-10">
              Pourquoi nous choisir ?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center group">
                <div className="text-5xl font-bold text-gradient mb-4 group-hover:scale-110 transition-transform duration-300">10+</div>
                <div className="text-slate-300 font-medium">Années d'expérience</div>
              </div>
              <div className="text-center group">
                <div className="text-5xl font-bold text-gradient mb-4 group-hover:scale-110 transition-transform duration-300">500+</div>
                <div className="text-slate-300 font-medium">Transactions réussies</div>
              </div>
              <div className="text-center group">
                <div className="text-5xl font-bold text-gradient mb-4 group-hover:scale-110 transition-transform duration-300">100%</div>
                <div className="text-slate-300 font-medium">Satisfaction client</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services 