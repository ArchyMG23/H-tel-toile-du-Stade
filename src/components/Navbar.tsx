import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { useReservation } from '../context/ReservationContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openModal } = useReservation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#accueil' },
    { name: 'Chambres', href: '#chambres' },
    { name: 'Restaurant', href: '#restaurant' },
    { name: 'Séminaires', href: '#seminaires' },
    { name: 'Galerie', href: '#galerie' },
  ];

  return (
    <nav
      className={`fixed w-full z-40 transition-all duration-300 ${
        isScrolled ? 'bg-night-blue shadow-lg py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <a href="#accueil" className="text-2xl font-serif font-bold text-brushed-gold tracking-wider">
              ÉTOILE DU STADE
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-pure-white hover:text-brushed-gold transition-colors text-sm uppercase tracking-widest font-medium"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={() => openModal()}
              className="bg-brushed-gold hover:bg-brushed-gold-light text-night-blue px-6 py-2 rounded-sm font-bold transition-colors flex items-center"
            >
              <Phone className="w-4 h-4 mr-2" />
              Réserver
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-brushed-gold hover:text-white focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-night-blue absolute w-full shadow-2xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-4 text-center text-pure-white hover:text-brushed-gold uppercase tracking-widest text-sm border-b border-night-blue-light"
              >
                {link.name}
              </a>
            ))}
            <div className="px-3 pt-4 pb-4">
              <button
                onClick={() => {
                  openModal();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full bg-brushed-gold hover:bg-brushed-gold-light text-night-blue px-6 py-3 rounded-sm font-bold flex items-center justify-center transition-colors"
              >
                <Phone className="w-4 h-4 mr-2" />
                Réserver
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
