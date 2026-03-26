import { Users, Presentation, Wifi, Coffee } from 'lucide-react';
import { useReservation } from '../context/ReservationContext';

export default function Seminars() {
  const { openModal } = useReservation();

  return (
    <section id="seminaires" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-brushed-gold uppercase tracking-[0.2em] text-sm font-bold mb-4 block">
            Événements Professionnels
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-night-blue mb-6">
            Séminaires & Conférences
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Des espaces modulables et équipés des dernières technologies pour garantir le succès de vos événements d'entreprise à Yamoussoukro.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image */}
          <div className="order-2 lg:order-1 relative">
            <img
              src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Salle de séminaire équipée"
              className="w-full h-[400px] object-cover rounded-sm shadow-xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -right-8 bg-night-blue text-pure-white p-8 rounded-sm shadow-2xl hidden md:block">
              <p className="text-3xl font-serif font-bold text-brushed-gold mb-2">3</p>
              <p className="text-sm uppercase tracking-widest">Salles Modulables</p>
            </div>
          </div>

          {/* Features */}
          <div className="order-1 lg:order-2">
            <h3 className="text-3xl font-serif font-bold text-night-blue mb-8">
              L'Excellence pour vos Réunions
            </h3>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Que ce soit pour un comité de direction intime ou une grande conférence, nos équipes dédiées vous accompagnent dans l'organisation sur-mesure de votre événement.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
              <div className="flex items-start">
                <div className="w-10 h-10 bg-brushed-gold/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <Users className="w-5 h-5 text-brushed-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-night-blue mb-1">Capacité</h4>
                  <p className="text-sm text-gray-500">Jusqu'à 200 personnes</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-10 h-10 bg-brushed-gold/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <Presentation className="w-5 h-5 text-brushed-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-night-blue mb-1">Équipement</h4>
                  <p className="text-sm text-gray-500">Vidéoprojecteurs 4K, Sonorisation</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-10 h-10 bg-brushed-gold/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <Wifi className="w-5 h-5 text-brushed-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-night-blue mb-1">Connectivité</h4>
                  <p className="text-sm text-gray-500">Fibre optique dédiée</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-10 h-10 bg-brushed-gold/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <Coffee className="w-5 h-5 text-brushed-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-night-blue mb-1">Restauration</h4>
                  <p className="text-sm text-gray-500">Pauses café & Cocktails sur-mesure</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => openModal('Séminaire')}
              className="inline-block border-2 border-night-blue text-night-blue hover:bg-night-blue hover:text-white px-8 py-4 rounded-sm font-bold uppercase tracking-widest transition-all duration-300"
            >
              Demander un devis
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
