import { useReservation } from '../context/ReservationContext';

export default function Restaurant() {
  const { openModal } = useReservation();

  return (
    <section id="restaurant" className="py-24 bg-night-blue text-pure-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-brushed-gold/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brushed-gold/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image */}
          <div className="relative">
            <div className="absolute inset-0 border-2 border-brushed-gold transform translate-x-4 translate-y-4 rounded-sm"></div>
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Restaurant Gastronomique"
              className="relative z-10 w-full h-[500px] object-cover rounded-sm shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Text Content */}
          <div>
            <span className="text-brushed-gold uppercase tracking-[0.2em] text-sm font-bold mb-4 block">
              Gastronomie
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-pure-white mb-8 leading-tight">
              L'Épicurien : <br /> Saveurs Locales & Internationales
            </h2>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              Notre chef exécutif vous invite à un voyage culinaire exceptionnel. Découvrez une carte raffinée qui sublime les produits du terroir ivoirien tout en proposant les grands classiques de la gastronomie internationale.
            </p>
            <p className="text-lg text-gray-300 mb-10 leading-relaxed">
              Le bar lounge, avec son ambiance feutrée, est le lieu idéal pour déguster nos cocktails signatures après une journée de travail ou de découverte.
            </p>

            <div className="grid grid-cols-2 gap-8 mb-10">
              <div>
                <h4 className="font-serif font-bold text-brushed-gold text-xl mb-2">Petit-Déjeuner</h4>
                <p className="text-sm text-gray-400">06:30 - 10:30</p>
              </div>
              <div>
                <h4 className="font-serif font-bold text-brushed-gold text-xl mb-2">Dîner</h4>
                <p className="text-sm text-gray-400">19:00 - 23:00</p>
              </div>
            </div>

            <button
              onClick={() => openModal('Restaurant')}
              className="inline-block bg-brushed-gold hover:bg-brushed-gold-light text-night-blue px-8 py-4 rounded-sm font-bold uppercase tracking-widest transition-all duration-300"
            >
              Réserver une table
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
