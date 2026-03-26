import React, { useState, useEffect } from 'react';
import { Send, X, Users, Baby, BedDouble } from 'lucide-react';
import { useReservation } from '../context/ReservationContext';
import { motion, AnimatePresence } from 'motion/react';

const roomDetails: Record<string, { title: string, description: string, price?: string, image?: string, amenities?: string[] }> = {
  'Chambre Standard': {
    title: 'Chambre Standard',
    description: "Confort et élégance pour vos séjours d'affaires. Un espace optimisé avec bureau et literie premium pour un repos réparateur.",
    price: '45 000 FCFA / nuit',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    amenities: ['Wifi Haut Débit', 'Écran Plat', 'Bureau', "Douche à l'italienne"]
  },
  'Chambre Deluxe': {
    title: 'Chambre Deluxe',
    description: "Un espace généreux avec vue sur la ville. Idéal pour se détendre après une longue journée avec un coin salon confortable.",
    price: '75 000 FCFA / nuit',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    amenities: ['Lit King Size', 'Mini Bar', 'Vue Panoramique', 'Baignoire']
  },
  'Suite VIP': {
    title: 'Suite VIP',
    description: "Le summum du luxe à Yamoussoukro. Salon séparé, services exclusifs et décoration raffinée pour une expérience inoubliable.",
    price: '150 000 FCFA / nuit',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    amenities: ['Salon Privé', 'Service en chambre 24/7', 'Machine à Café', 'Accès Spa']
  },
  'Restaurant': {
    title: 'Table au Restaurant',
    description: "Découvrez notre carte raffinée sublimant les produits du terroir ivoirien et les classiques internationaux dans un cadre élégant."
  },
  'Séminaire': {
    title: 'Événement & Séminaire',
    description: "Des espaces modulables et parfaitement équipés pour garantir la réussite de vos événements professionnels et privés."
  }
};

const extraOptions = [
  { id: 'breakfast', label: 'Petit-déjeuner en chambre', price: '15 000 FCFA / pers.' },
  { id: 'airport', label: 'Transfert Aéroport', price: '25 000 FCFA' },
  { id: 'spa', label: 'Accès Spa & Bien-être', price: '30 000 FCFA / pers.' },
  { id: 'champagne', label: 'Bouteille de Champagne', price: '50 000 FCFA' }
];

export default function Reservation() {
  const { isOpen, closeModal, selectedRoom } = useReservation();
  const [formData, setFormData] = useState({
    name: '',
    roomType: 'Chambre Standard',
    checkIn: '',
    checkOut: '',
    adults: 1,
    children: 0,
    roomsCount: 1,
    message: '',
    options: [] as string[]
  });

  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({ ...prev, roomType: selectedRoom, options: [] }));
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen, selectedRoom]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOptionChange = (optionId: string) => {
    setFormData(prev => {
      const options = prev.options.includes(optionId)
        ? prev.options.filter(id => id !== optionId)
        : [...prev.options, optionId];
      return { ...prev, options };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const isRoom = ['Chambre Standard', 'Chambre Deluxe', 'Suite VIP'].includes(formData.roomType);
    const detailsText = isRoom 
      ? `*Chambres :* ${formData.roomsCount}%0A*Adultes :* ${formData.adults}%0A*Enfants :* ${formData.children}`
      : `*Nombre de personnes :* ${formData.adults}`;

    const optionsText = formData.options.length > 0 
      ? `%0A*Options supplémentaires :* ${formData.options.map(optId => extraOptions.find(o => o.id === optId)?.label).join(', ')}`
      : '';

    const text = `Bonjour Hôtel Étoile du Stade,%0A%0AJe souhaite effectuer une réservation :%0A%0A*Nom :* ${formData.name}%0A*Type/Service :* ${formData.roomType}%0A${detailsText}%0A*Arrivée :* ${formData.checkIn}%0A*Départ :* ${formData.checkOut}${optionsText}%0A%0A*Message supplémentaire :* ${formData.message}%0A%0AMerci de me confirmer la disponibilité.`;
    const phoneNumber = '2250000000000';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;
    
    window.open(whatsappUrl, '_blank');
    closeModal();
  };

  const isRoom = ['Chambre Standard', 'Chambre Deluxe', 'Suite VIP'].includes(formData.roomType);
  const currentDetails = roomDetails[formData.roomType] || roomDetails['Chambre Standard'];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-night-blue/80 backdrop-blur-sm z-[1000]" 
            onClick={closeModal}
          ></motion.div>
          
          {/* Modal Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ 
              type: "spring", 
              damping: 25, 
              stiffness: 300,
              mass: 0.8,
              opacity: { duration: 0.2 }
            }}
            className="relative z-[1001] bg-white w-full max-w-4xl rounded-sm shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 z-[1002] p-2 bg-gray-100 hover:bg-brushed-gold hover:text-white rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex flex-col lg:flex-row overflow-y-auto">
              {/* Info Sidebar */}
              <div className="bg-night-blue text-pure-white p-8 lg:w-2/5 flex flex-col justify-center">
                {isRoom && currentDetails.image && (
                  <div className="mb-6 rounded-sm overflow-hidden h-48 relative shadow-lg">
                    <img src={currentDetails.image} alt={currentDetails.title} className="w-full h-full object-cover" />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-night-blue to-transparent p-4">
                      <span className="text-brushed-gold font-bold text-lg">{currentDetails.price}</span>
                    </div>
                  </div>
                )}
                <span className="text-brushed-gold uppercase tracking-[0.2em] text-sm font-bold mb-4 block">
                  {isRoom ? 'Votre Hébergement' : 'Votre Réservation'}
                </span>
                <h2 className="text-3xl font-serif font-bold mb-4 leading-tight">
                  {currentDetails.title}
                </h2>
                <p className="text-gray-300 mb-6 leading-relaxed text-sm">
                  {currentDetails.description}
                </p>
                
                {isRoom && currentDetails.amenities && (
                  <div className="mb-6">
                    <h4 className="text-xs font-bold text-brushed-gold mb-3 uppercase tracking-wider">Équipements inclus</h4>
                    <ul className="grid grid-cols-2 gap-2 text-xs text-gray-300">
                      {currentDetails.amenities.map((amenity, idx) => (
                        <li key={idx} className="flex items-center">
                          <div className="w-1.5 h-1.5 bg-brushed-gold rounded-full mr-2 flex-shrink-0"></div>
                          {amenity}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="h-px w-12 bg-brushed-gold/50 mb-6"></div>
                <ul className="space-y-4 text-gray-300 text-sm">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-brushed-gold rounded-full mr-3"></div>
                    Meilleur tarif garanti
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-brushed-gold rounded-full mr-3"></div>
                    Traitement prioritaire
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-brushed-gold rounded-full mr-3"></div>
                    Assistance immédiate
                  </li>
                </ul>
              </div>

              {/* Form */}
              <div className="p-8 lg:w-3/5 bg-white">
                <h3 className="text-2xl font-serif font-bold mb-6 text-night-blue">Détails de votre séjour</h3>
                
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">Nom Complet</label>
                    <input 
                      type="text" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleChange} 
                      required 
                      className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-brushed-gold focus:border-transparent transition-all" 
                      placeholder="Jean Dupont" 
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">Type de Réservation</label>
                    <select 
                      name="roomType" 
                      value={formData.roomType} 
                      onChange={handleChange} 
                      className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-brushed-gold focus:border-transparent transition-all bg-white"
                    >
                      <option value="Chambre Standard">Chambre Standard</option>
                      <option value="Chambre Deluxe">Chambre Deluxe</option>
                      <option value="Suite VIP">Suite VIP</option>
                      <option value="Restaurant">Table au Restaurant</option>
                      <option value="Séminaire">Événement / Séminaire</option>
                    </select>
                  </div>

                  {isRoom ? (
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide flex items-center">
                          <BedDouble className="w-3 h-3 mr-1" /> Chambres
                        </label>
                        <input 
                          type="number" 
                          min="1"
                          name="roomsCount" 
                          value={formData.roomsCount} 
                          onChange={handleChange} 
                          required 
                          className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-brushed-gold focus:border-transparent transition-all" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide flex items-center">
                          <Users className="w-3 h-3 mr-1" /> Adultes
                        </label>
                        <input 
                          type="number" 
                          min="1"
                          name="adults" 
                          value={formData.adults} 
                          onChange={handleChange} 
                          required 
                          className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-brushed-gold focus:border-transparent transition-all" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide flex items-center">
                          <Baby className="w-3 h-3 mr-1" /> Enfants
                        </label>
                        <input 
                          type="number" 
                          min="0"
                          name="children" 
                          value={formData.children} 
                          onChange={handleChange} 
                          required 
                          className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-brushed-gold focus:border-transparent transition-all" 
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide flex items-center">
                        <Users className="w-3 h-3 mr-1" /> Nombre de personnes
                      </label>
                      <input 
                        type="number" 
                        min="1"
                        name="adults" 
                        value={formData.adults} 
                        onChange={handleChange} 
                        required 
                        className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-brushed-gold focus:border-transparent transition-all" 
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">
                        {isRoom ? "Date d'arrivée" : "Date de réservation"}
                      </label>
                      <input 
                        type="date" 
                        name="checkIn" 
                        value={formData.checkIn} 
                        onChange={handleChange} 
                        required 
                        className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-brushed-gold focus:border-transparent transition-all" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">
                        {isRoom ? "Date de départ" : "Date de fin (optionnel)"}
                      </label>
                      <input 
                        type="date" 
                        name="checkOut" 
                        value={formData.checkOut} 
                        onChange={handleChange} 
                        required={isRoom}
                        className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-brushed-gold focus:border-transparent transition-all" 
                      />
                    </div>
                  </div>

                  {isRoom && (
                    <div className="pt-2">
                      <label className="block text-xs font-bold text-gray-700 mb-3 uppercase tracking-wide">Options Supplémentaires</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {extraOptions.map(option => (
                          <label key={option.id} className={`flex items-start p-3 border rounded-sm cursor-pointer transition-colors ${formData.options.includes(option.id) ? 'border-brushed-gold bg-brushed-gold/5' : 'border-gray-200 hover:border-brushed-gold/50'}`}>
                            <div className="flex items-center h-5 mt-0.5">
                              <input 
                                type="checkbox" 
                                className="w-4 h-4 text-brushed-gold border-gray-300 rounded focus:ring-brushed-gold"
                                checked={formData.options.includes(option.id)}
                                onChange={() => handleOptionChange(option.id)}
                              />
                            </div>
                            <div className="ml-3 text-sm">
                              <span className="block font-medium text-night-blue leading-tight">{option.label}</span>
                              <span className="block text-xs text-gray-500 mt-1">{option.price}</span>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">Demandes Spéciales</label>
                    <textarea 
                      name="message" 
                      value={formData.message} 
                      onChange={handleChange} 
                      rows={3} 
                      className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-brushed-gold focus:border-transparent transition-all resize-none" 
                      placeholder="Heure d'arrivée prévue, allergies, etc."
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-brushed-gold hover:bg-brushed-gold-light text-night-blue font-bold py-3 px-8 rounded-sm uppercase tracking-widest transition-all duration-300 flex items-center justify-center group mt-4"
                  >
                    <Send className="w-5 h-5 mr-3 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                    Envoyer via WhatsApp
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
