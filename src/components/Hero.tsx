import { ArrowRight } from 'lucide-react';
import { useReservation } from '../context/ReservationContext';

export default function Hero() {
  const { openModal } = useReservation();

  return (
    <section id="accueil" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Hôtel de luxe à Yamoussoukro"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-night-blue/60 mix-blend-multiply"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
        <span className="text-brushed-gold uppercase tracking-[0.3em] text-sm font-bold mb-6 block">
          Yamoussoukro, Côte d'Ivoire
        </span>
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-pure-white mb-8 leading-tight">
          L'Élégance au Cœur de la <br className="hidden md:block" /> Capitale Politique
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
          Découvrez l'Hôtel Étoile du Stade. Un sanctuaire de prestige alliant confort moderne et proximité immédiate avec les infrastructures sportives et la Basilique.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button
            onClick={() => openModal()}
            className="bg-brushed-gold hover:bg-brushed-gold-light text-night-blue px-8 py-4 rounded-sm font-bold uppercase tracking-widest transition-all duration-300 flex items-center group"
          >
            Réserver votre séjour
            <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="#chambres"
            className="border border-pure-white hover:bg-pure-white hover:text-night-blue text-pure-white px-8 py-4 rounded-sm font-bold uppercase tracking-widest transition-all duration-300"
          >
            Découvrir nos chambres
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <a href="#about" className="text-pure-white/70 hover:text-brushed-gold transition-colors">
          <div className="w-[30px] h-[50px] rounded-full border-2 border-current flex justify-center p-2">
            <div className="w-1 h-3 bg-current rounded-full animate-pulse"></div>
          </div>
        </a>
      </div>
    </section>
  );
}
