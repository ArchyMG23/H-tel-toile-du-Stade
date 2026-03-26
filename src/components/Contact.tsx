import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Votre message a bien été envoyé. Notre équipe vous répondra dans les plus brefs délais.");
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-gray-50 text-night-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-brushed-gold uppercase tracking-[0.2em] text-sm font-bold mb-4 block">
            Nous Contacter
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-night-blue mb-6">
            Une question ? Un besoin spécifique ?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Notre équipe est à votre entière disposition pour répondre à toutes vos interrogations et préparer au mieux votre venue.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-sm shadow-md flex items-start">
              <div className="w-12 h-12 bg-night-blue-light/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <MapPin className="w-6 h-6 text-brushed-gold" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-xl mb-2">Adresse</h4>
                <p className="text-gray-600">Quartier du Stade<br />Yamoussoukro, Côte d'Ivoire</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-sm shadow-md flex items-start">
              <div className="w-12 h-12 bg-night-blue-light/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <Phone className="w-6 h-6 text-brushed-gold" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-xl mb-2">Téléphone</h4>
                <p className="text-gray-600">+225 00 00 00 00 00<br />Disponible 24h/24</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-sm shadow-md flex items-start">
              <div className="w-12 h-12 bg-night-blue-light/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <Mail className="w-6 h-6 text-brushed-gold" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-xl mb-2">Email</h4>
                <p className="text-gray-600">contact@etoiledustade.ci<br />reception@etoiledustade.ci</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white p-8 md:p-10 rounded-sm shadow-md">
            <h3 className="text-2xl font-serif font-bold mb-8">Envoyez-nous un message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
                    Nom Complet
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-brushed-gold focus:border-transparent transition-all"
                    placeholder="Jean Dupont"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-brushed-gold focus:border-transparent transition-all"
                    placeholder="jean@exemple.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
                  Sujet
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-brushed-gold focus:border-transparent transition-all"
                  placeholder="Demande de renseignements"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-brushed-gold focus:border-transparent transition-all resize-none"
                  placeholder="Comment pouvons-nous vous aider ?"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-night-blue hover:bg-night-blue-light text-white font-bold py-4 px-8 rounded-sm uppercase tracking-widest transition-all duration-300 flex items-center justify-center group"
              >
                <Send className="w-5 h-5 mr-3 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                Envoyer le message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
