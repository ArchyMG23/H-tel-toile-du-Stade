import { Wifi, Tv, Coffee, Bath } from 'lucide-react';
import { useReservation } from '../context/ReservationContext';

const rooms = [
  {
    id: 'standard',
    name: 'Chambre Standard',
    description: "Confort et élégance pour vos séjours d'affaires. Un espace optimisé avec bureau et literie premium.",
    price: '45 000',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    amenities: ['Wifi Haut Débit', 'Écran Plat', 'Bureau', "Douche à l'italienne"],
  },
  {
    id: 'deluxe',
    name: 'Chambre Deluxe',
    description: 'Un espace généreux avec vue sur la ville. Idéal pour se détendre après une longue journée de réunions.',
    price: '75 000',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    amenities: ['Lit King Size', 'Mini Bar', 'Vue Panoramique', 'Baignoire'],
  },
  {
    id: 'suite',
    name: 'Suite VIP',
    description: 'Le summum du luxe à Yamoussoukro. Salon séparé, services exclusifs et décoration raffinée pour une expérience inoubliable.',
    price: '150 000',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    amenities: ['Salon Privé', 'Service en chambre 24/7', 'Machine à Café', 'Accès Spa'],
  },
];

export default function Rooms() {
  const { openModal } = useReservation();

  return (
    <section id="chambres" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-brushed-gold uppercase tracking-[0.2em] text-sm font-bold mb-4 block">
            Hébergement
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-night-blue mb-6">
            Nos Chambres & Suites
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez nos espaces pensés pour votre confort absolu. Chaque détail a été soigneusement sélectionné pour vous offrir un séjour d'exception.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {rooms.map((room) => (
            <div key={room.id} className="bg-white rounded-sm overflow-hidden shadow-lg group hover:-translate-y-2 transition-transform duration-300">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-night-blue text-brushed-gold px-4 py-2 text-sm font-bold rounded-sm">
                  {room.price} FCFA / nuit
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif font-bold text-night-blue mb-4">{room.name}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed h-24">
                  {room.description}
                </p>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {room.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-brushed-gold mr-2"></div>
                      {amenity}
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => openModal(room.name)}
                  className="block w-full text-center border border-night-blue text-night-blue hover:bg-night-blue hover:text-white py-3 font-bold uppercase tracking-widest text-sm transition-colors duration-300"
                >
                  Réserver
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
