import { MapPin, ShieldCheck, Coffee } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-pure-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <h2 className="text-sm font-bold text-brushed-gold uppercase tracking-[0.2em] mb-4">
              Notre Établissement
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-night-blue mb-8 leading-tight">
              Un Calme Olympien, <br /> Une Proximité Stratégique
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Idéalement situé à Yamoussoukro, l'Hôtel Étoile du Stade est le point de chute parfait pour la clientèle d'affaires, les délégations sportives et les touristes en quête d'excellence.
            </p>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Profitez d'un environnement serein, à quelques minutes seulement du grand stade et de la majestueuse Basilique Notre-Dame de la Paix. Notre engagement : vous offrir un service sur-mesure dans un cadre où le prestige rencontre la modernité.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="flex flex-col items-start">
                <div className="w-12 h-12 bg-night-blue-light/10 rounded-full flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-brushed-gold" />
                </div>
                <h4 className="font-serif font-bold text-night-blue text-xl mb-2">Emplacement</h4>
                <p className="text-sm text-gray-500">Au cœur de la capitale, proche du stade.</p>
              </div>
              <div className="flex flex-col items-start">
                <div className="w-12 h-12 bg-night-blue-light/10 rounded-full flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6 text-brushed-gold" />
                </div>
                <h4 className="font-serif font-bold text-night-blue text-xl mb-2">Sécurité</h4>
                <p className="text-sm text-gray-500">Un environnement sécurisé 24h/24.</p>
              </div>
              <div className="flex flex-col items-start">
                <div className="w-12 h-12 bg-night-blue-light/10 rounded-full flex items-center justify-center mb-4">
                  <Coffee className="w-6 h-6 text-brushed-gold" />
                </div>
                <h4 className="font-serif font-bold text-night-blue text-xl mb-2">Confort</h4>
                <p className="text-sm text-gray-500">Des équipements haut de gamme.</p>
              </div>
            </div>
          </div>

          {/* Image Grid */}
          <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Façade de l'hôtel"
              className="w-full h-80 object-cover rounded-sm shadow-lg transform translate-y-8"
              referrerPolicy="no-referrer"
            />
            <img
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Intérieur luxueux"
              className="w-full h-80 object-cover rounded-sm shadow-lg"
              referrerPolicy="no-referrer"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
