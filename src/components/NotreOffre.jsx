import { useState } from 'react'

const NotreOffre = () => {
  const [activeTab, setActiveTab] = useState('probleme')

  const tabs = [
    { id: 'probleme', label: 'Problème', icon: '🎯' },
    { id: 'solution', label: 'Solution', icon: '💡' },
    { id: 'avantages', label: 'Avantages', icon: '🚀' },
    { id: 'investissement', label: 'Investissement', icon: '💰' },
    { id: 'garanties', label: 'Garanties', icon: '🛡️' }
  ]

  return (
    <section id="notre-offre" className="section-padding gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold text-gradient-high-contrast text-glow mb-6">
            Notre Offre Exclusive
          </h2>
          <p className="text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed">
            Transformation digitale complète pour votre agence immobilière
          </p>
        </div>

        {/* Enhanced Tab Navigation */}
        <div className="flex flex-wrap justify-center mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-4 mx-2 mb-4 rounded-2xl font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-amber-400/20 to-amber-500/20 text-amber-400 border border-amber-400/50 shadow-xl scale-105'
                  : 'text-slate-300 hover:text-amber-400 hover:bg-gradient-to-r hover:from-amber-400/10 hover:to-amber-500/10 border border-transparent hover:border-amber-400/30'
              }`}
            >
              <span className="text-xl">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-800/90 to-slate-700/90 backdrop-blur-xl border border-amber-400/30 shadow-2xl p-12 animate-pulse-glow">
          
          {/* Problème Actuel */}
          {activeTab === 'probleme' && (
            <div className="space-y-8">
                             <div className="text-center mb-12">
                 <h3 className="text-4xl font-bold text-gradient-high-contrast mb-6">
                   🎯 Problème Actuel Identifié
                 </h3>
                <p className="text-xl text-slate-200 leading-relaxed">
                  Votre agence excelle dans l'immobilier traditionnel, mais votre présence digitale ne reflète pas votre expertise réelle.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-red-500/20 to-red-600/20 backdrop-blur-xl border border-red-400/30 p-8">
                  <h4 className="text-2xl font-bold text-red-400 mb-4">❌ Ce que vous perdez</h4>
                  <ul className="space-y-4 text-slate-300">
                    <li className="flex items-start">
                      <span className="text-red-400 mr-3">•</span>
                      Clients potentiels qui recherchent en ligne
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-400 mr-3">•</span>
                      Opportunités de vente 24/7
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-400 mr-3">•</span>
                      Présence digitale professionnelle
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-400 mr-3">•</span>
                      Avantage concurrentiel
                    </li>
                  </ul>
                </div>
                
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-400/20 to-amber-500/20 backdrop-blur-xl border border-amber-400/30 p-8">
                  <h4 className="text-2xl font-bold text-amber-400 mb-4">✅ Ce que vous gagnez</h4>
                  <ul className="space-y-4 text-slate-300">
                    <li className="flex items-start">
                      <span className="text-amber-400 mr-3">•</span>
                      Vendeur digital 24/7
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-400 mr-3">•</span>
                      Leads qualifiés automatiques
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-400 mr-3">•</span>
                      Présence professionnelle
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-400 mr-3">•</span>
                      Avantage concurrentiel
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Solution */}
          {activeTab === 'solution' && (
            <div className="space-y-8">
                             <div className="text-center mb-12">
                 <h3 className="text-4xl font-bold text-gradient-high-contrast mb-6">
                   💡 Solution Transformative
                 </h3>
                <p className="text-xl text-slate-200 leading-relaxed">
                  Un site web professionnel qui convertit les visiteurs en clients, 24h/24, 7j/7
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center group">
                  <div className="w-20 h-20 bg-gradient-to-br from-amber-400/20 to-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 border border-amber-400/30">
                    <span className="text-3xl">🏠</span>
                  </div>
                  <h4 className="font-bold text-gradient mb-2">Site Web Premium</h4>
                  <p className="text-slate-300 text-sm">Design moderne et professionnel</p>
                </div>
                
                <div className="text-center group">
                  <div className="w-20 h-20 bg-gradient-to-br from-amber-400/20 to-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 border border-amber-400/30">
                    <span className="text-3xl">📊</span>
                  </div>
                  <h4 className="font-bold text-gradient mb-2">Gestion Intégrée</h4>
                  <p className="text-slate-300 text-sm">Tableau de bord administrateur</p>
                </div>
                
                <div className="text-center group">
                  <div className="w-20 h-20 bg-gradient-to-br from-amber-400/20 to-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 border border-amber-400/30">
                    <span className="text-3xl">💬</span>
                  </div>
                  <h4 className="font-bold text-gradient mb-2">Chat Direct</h4>
                  <p className="text-slate-300 text-sm">Communication en temps réel</p>
                </div>
                
                <div className="text-center group">
                  <div className="w-20 h-20 bg-gradient-to-br from-amber-400/20 to-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 border border-amber-400/30">
                    <span className="text-3xl">🛡️</span>
                  </div>
                  <h4 className="font-bold text-gradient mb-2">Sécurité</h4>
                  <p className="text-slate-300 text-sm">SSL et sauvegarde automatique</p>
                </div>
              </div>
            </div>
          )}

          {/* Avantages */}
          {activeTab === 'avantages' && (
            <div className="space-y-8">
                             <div className="text-center mb-12">
                 <h3 className="text-4xl font-bold text-gradient-high-contrast mb-6">
                   🚀 Ce que vous obtenez
                 </h3>
                <p className="text-xl text-slate-200 leading-relaxed">
                  Une solution complète pour transformer votre présence digitale
                </p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                                     <h4 className="text-2xl font-bold text-gradient-high-contrast mb-6">Fonctionnalités Premium</h4>
                  <div className="space-y-4">
                    <div className="flex items-start group">
                      <div className="w-6 h-6 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full mr-4 mt-1 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                      <div>
                        <h5 className="font-bold text-slate-200 mb-1">Optimisation Mobile</h5>
                        <p className="text-slate-300 text-sm">80% des recherches en Algérie</p>
                      </div>
                    </div>
                    <div className="flex items-start group">
                      <div className="w-6 h-6 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full mr-4 mt-1 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                      <div>
                        <h5 className="font-bold text-slate-200 mb-1">Vitesse Ultra-rapide</h5>
                        <p className="text-slate-300 text-sm">Chargement en moins de 2 secondes</p>
                      </div>
                    </div>
                    <div className="flex items-start group">
                      <div className="w-6 h-6 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full mr-4 mt-1 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                      <div>
                        <h5 className="font-bold text-slate-200 mb-1">WhatsApp Business</h5>
                        <p className="text-slate-300 text-sm">Intégration directe</p>
                      </div>
                    </div>
                    <div className="flex items-start group">
                      <div className="w-6 h-6 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full mr-4 mt-1 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                      <div>
                        <h5 className="font-bold text-slate-200 mb-1">SEO Optimisé</h5>
                        <p className="text-slate-300 text-sm">Visibilité Google améliorée</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-6">
                                     <h4 className="text-2xl font-bold text-gradient-high-contrast mb-6">Bonus Inclus</h4>
                  <div className="space-y-4">
                    <div className="flex items-start group">
                      <div className="w-6 h-6 bg-gradient-to-r from-green-400 to-green-500 rounded-full mr-4 mt-1 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                      <div>
                        <h5 className="font-bold text-slate-200 mb-1">Nom de Domaine</h5>
                        <p className="text-slate-300 text-sm">Personnalisé (1 an gratuit)</p>
                      </div>
                    </div>
                    <div className="flex items-start group">
                      <div className="w-6 h-6 bg-gradient-to-r from-green-400 to-green-500 rounded-full mr-4 mt-1 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                      <div>
                        <h5 className="font-bold text-slate-200 mb-1">Email Professionnel</h5>
                        <p className="text-slate-300 text-sm">5 adresses incluses</p>
                      </div>
                    </div>
                    <div className="flex items-start group">
                      <div className="w-6 h-6 bg-gradient-to-r from-green-400 to-green-500 rounded-full mr-4 mt-1 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                      <div>
                        <h5 className="font-bold text-slate-200 mb-1">Formation Vidéo</h5>
                        <p className="text-slate-300 text-sm">Guide complet d'utilisation</p>
                      </div>
                    </div>
                    <div className="flex items-start group">
                      <div className="w-6 h-6 bg-gradient-to-r from-green-400 to-green-500 rounded-full mr-4 mt-1 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                      <div>
                        <h5 className="font-bold text-slate-200 mb-1">Support 2 Ans</h5>
                        <p className="text-slate-300 text-sm">Assistance technique complète</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Investissement */}
          {activeTab === 'investissement' && (
            <div className="space-y-8">
                             <div className="text-center mb-12">
                 <h3 className="text-4xl font-bold text-gradient-high-contrast mb-6">
                   💰 Investissement & ROI
                 </h3>
                <p className="text-xl text-slate-200 leading-relaxed">
                  Un investissement intelligent avec un retour sur investissement garanti
                </p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-400/20 to-amber-500/20 backdrop-blur-xl border border-amber-400/30 p-8">
                    <h4 className="text-3xl font-bold text-gradient-high-contrast mb-6">Prix Unique</h4>
                                         <div className="text-6xl font-bold text-gradient-high-contrast mb-4">70,000 DA</div>
                    <div className="space-y-4 text-slate-300">
                      <div className="flex justify-between">
                        <span>Acompte (20%)</span>
                        <span className="font-bold text-amber-400">14,000 DA</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Solde</span>
                        <span className="font-bold text-amber-400">56,000 DA</span>
                      </div>
                      <div className="border-t border-amber-400/30 pt-4">
                        <div className="flex justify-between">
                          <span className="font-bold">Total</span>
                          <span className="font-bold text-gradient-high-contrast">70,000 DA</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-6">
                                     <h4 className="text-2xl font-bold text-gradient-high-contrast mb-6">ROI Attendu (3 mois)</h4>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-red-500/20 to-red-600/20 border border-red-400/30">
                      <div>
                        <h5 className="font-bold text-red-400">Avant</h5>
                        <p className="text-slate-300 text-sm">10-15 clients/mois</p>
                      </div>
                      <div className="text-2xl font-bold text-red-400">→</div>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-green-500/20 to-green-600/20 border border-green-400/30">
                      <div>
                        <h5 className="font-bold text-green-400">Après</h5>
                        <p className="text-slate-300 text-sm">25-40 clients/mois</p>
                      </div>
                      <div className="text-2xl font-bold text-green-400">→</div>
                    </div>
                    
                    <div className="text-center p-6 rounded-2xl bg-gradient-to-r from-amber-400/20 to-amber-500/20 border border-amber-400/30">
                                             <div className="text-3xl font-bold text-gradient-high-contrast mb-2">+150,000 DA</div>
                      <div className="text-slate-300">Gain mensuel estimé</div>
                                             <div className="text-2xl font-bold text-gradient-high-contrast mt-2">ROI: 214%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Garanties */}
          {activeTab === 'garanties' && (
            <div className="space-y-8">
                             <div className="text-center mb-12">
                 <h3 className="text-4xl font-bold text-gradient-high-contrast mb-6">
                   🛡️ Garanties Exclusives
                 </h3>
                <p className="text-xl text-slate-200 leading-relaxed">
                  Votre tranquillité d'esprit garantie
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 backdrop-blur-xl border border-blue-400/30 p-8">
                  <h4 className="text-2xl font-bold text-blue-400 mb-6">Support Premium 2 Ans</h4>
                  <ul className="space-y-4 text-slate-300">
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-3">✓</span>
                      Assistance technique 24/7
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-3">✓</span>
                      Mises à jour gratuites
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-3">✓</span>
                      Formation de votre équipe
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-3">✓</span>
                      Optimisations continues
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-3">✓</span>
                      Support en français/arabe
                    </li>
                  </ul>
                </div>
                
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-500/20 to-green-600/20 backdrop-blur-xl border border-green-400/30 p-8">
                  <h4 className="text-2xl font-bold text-green-400 mb-6">Garantie de Satisfaction</h4>
                  <ul className="space-y-4 text-slate-300">
                    <li className="flex items-start">
                      <span className="text-green-400 mr-3">✓</span>
                      Modifications illimitées (30 jours)
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-400 mr-3">✓</span>
                      Remboursement si pas satisfait
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-400 mr-3">✓</span>
                      Formation complète incluse
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-400 mr-3">✓</span>
                      Tests de performance inclus
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-400 mr-3">✓</span>
                      Paiement sécurisé
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="text-center mt-12">
                <div className="inline-block p-6 rounded-3xl bg-gradient-to-r from-amber-400/20 to-amber-500/20 border border-amber-400/30">
                                     <h4 className="text-2xl font-bold text-gradient-high-contrast mb-4">Offre Limitée</h4>
                  <p className="text-slate-200 mb-4">Cette offre expire dans 7 jours</p>
                  <button className="btn-primary text-lg font-bold animate-pulse-glow">
                    Contactez-nous maintenant
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default NotreOffre 