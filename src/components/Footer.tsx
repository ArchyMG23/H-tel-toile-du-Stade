import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useReservation } from '../context/ReservationContext';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { openModal } = useReservation();

  return (
    <footer className="bg-night-blue text-pure-white pt-16 pb-8 border-t border-brushed-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-serif font-bold text-brushed-gold mb-6">
              Hôtel Étoile du Stade
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
              L'excellence de l'hébergement à Yamoussoukro. Un havre de paix alliant prestige, confort et proximité avec les infrastructures majeures de la capitale.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-night-blue-light flex items-center justify-center hover:bg-brushed-gold transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-night-blue-light flex items-center justify-center hover:bg-brushed-gold transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-serif font-semibold mb-6 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-brushed-gold mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-300">Quartier du Stade, Yamoussoukro, Côte d'Ivoire</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-brushed-gold mr-3 flex-shrink-0" />
                <span className="text-gray-300">+225 00 00 00 00 00</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-brushed-gold mr-3 flex-shrink-0" />
                <span className="text-gray-300">contact@etoiledustade.ci</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-semibold mb-6 uppercase tracking-wider">Liens Rapides</h4>
            <ul className="space-y-3">
              <li><a href="#chambres" className="text-gray-300 hover:text-brushed-gold transition-colors">Nos Chambres</a></li>
              <li><a href="#restaurant" className="text-gray-300 hover:text-brushed-gold transition-colors">Restaurant & Bar</a></li>
              <li><a href="#seminaires" className="text-gray-300 hover:text-brushed-gold transition-colors">Séminaires</a></li>
              <li><button onClick={() => openModal()} className="text-gray-300 hover:text-brushed-gold transition-colors">Réservation</button></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-night-blue-light pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>
            <Link to="/admin" className="hover:text-brushed-gold transition-colors" title="Accès Réservé">©</Link> {currentYear} Hôtel Étoile du Stade. Tous droits réservés.
          </p>
          <p className="mt-4 md:mt-0">
            Design & Développement par Victor Yombi
          </p>
        </div>
      </div>
    </footer>
  );
}
