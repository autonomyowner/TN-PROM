import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
  }

  return (
    <section id="contact" className="section-padding gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold text-gradient text-glow mb-6">
            Contactez-nous
          </h2>
          <p className="text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed">
            Prêt à réaliser votre projet immobilier ? Contactez-nous pour une consultation gratuite
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Enhanced Contact Form */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-800/90 to-slate-700/90 backdrop-blur-xl border border-amber-400/30 shadow-2xl p-12 animate-pulse-glow">
            <h3 className="text-3xl font-bold text-gradient mb-10">
              Envoyez-nous un message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-3">Nom complet *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="Votre nom complet"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-3">Téléphone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Votre numéro de téléphone"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-3">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="votre.email@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-3">Sujet *</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="form-input"
                  data-type="select"
                >
                  <option value="">Sélectionnez un sujet</option>
                  <option value="achat">Achat immobilier</option>
                  <option value="vente">Vente immobilier</option>
                  <option value="location">Location</option>
                  <option value="gestion">Gestion immobilière</option>
                  <option value="estimation">Estimation</option>
                  <option value="autre">Autre</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-3">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="form-input resize-none"
                  placeholder="Décrivez votre projet ou votre demande..."
                />
              </div>
              
              <button type="submit" className="w-full btn-primary text-lg font-bold">
                📧 Envoyer le message
              </button>
            </form>
          </div>

          {/* Enhanced Contact Information */}
          <div className="space-y-8">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-800/90 to-slate-700/90 backdrop-blur-xl border border-amber-400/30 shadow-2xl p-12">
              <h3 className="text-3xl font-bold text-gradient mb-10">
                Informations de contact
              </h3>
              
              <div className="space-y-8">
                <div className="flex items-start group">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-amber-400/20 to-amber-500/20 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300 border border-amber-400/30">
                    <svg className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gradient mb-3 group-hover:scale-105 transition-transform duration-300">Adresse</h4>
                    <p className="text-slate-300 leading-relaxed">
                      Bir El Djir, en face du stade Miloud Hedfi<br />
                      Oran, Algeria, 31000
                    </p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-amber-400/20 to-amber-500/20 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300 border border-amber-400/30">
                    <svg className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gradient mb-3 group-hover:scale-105 transition-transform duration-300">Téléphone</h4>
                    <p className="text-slate-300 text-lg font-medium">0561 60 06 69</p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-amber-400/20 to-amber-500/20 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300 border border-amber-400/30">
                    <svg className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gradient mb-3 group-hover:scale-105 transition-transform duration-300">Email</h4>
                    <p className="text-slate-300 text-lg font-medium">tn.epi@outlook.fr</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Office Hours */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-800/90 to-slate-700/90 backdrop-blur-xl border border-amber-400/30 shadow-2xl p-12">
              <h3 className="text-3xl font-bold text-gradient mb-10">
                Horaires d'ouverture
              </h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 rounded-2xl bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm border border-amber-400/20 group hover:scale-105 transition-transform duration-300">
                  <span className="text-slate-300 font-medium">Lundi - Vendredi</span>
                  <span className="font-bold text-gradient">8:00 - 18:00</span>
                </div>
                <div className="flex justify-between items-center p-4 rounded-2xl bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm border border-amber-400/20 group hover:scale-105 transition-transform duration-300">
                  <span className="text-slate-300 font-medium">Samedi</span>
                  <span className="font-bold text-gradient">9:00 - 16:00</span>
                </div>
                <div className="flex justify-between items-center p-4 rounded-2xl bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm border border-amber-400/20 group hover:scale-105 transition-transform duration-300">
                  <span className="text-slate-300 font-medium">Dimanche</span>
                  <span className="font-bold text-gradient">Fermé</span>
                </div>
              </div>
              
              <div className="mt-8 p-6 bg-gradient-to-r from-amber-400/20 to-amber-500/20 rounded-2xl border border-amber-400/30">
                <p className="text-slate-200 font-medium">
                  💡 <strong>Conseil :</strong> Appelez-nous pour prendre rendez-vous en dehors des heures d'ouverture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact 