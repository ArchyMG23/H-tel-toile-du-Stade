export default function Gallery() {
  const images = [
    {
      src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Façade',
      span: 'md:col-span-2 md:row-span-2'
    },
    {
      src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Chambre',
      span: 'md:col-span-1 md:row-span-1'
    },
    {
      src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Restaurant',
      span: 'md:col-span-1 md:row-span-1'
    },
    {
      src: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Séminaire',
      span: 'md:col-span-1 md:row-span-1'
    },
    {
      src: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Suite',
      span: 'md:col-span-1 md:row-span-1'
    }
  ];

  return (
    <section id="galerie" className="py-24 bg-pure-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-brushed-gold uppercase tracking-[0.2em] text-sm font-bold mb-4 block">
            En Images
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-night-blue mb-6">
            Galerie
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[600px]">
          {images.map((image, index) => (
            <div key={index} className={`relative overflow-hidden group rounded-sm ${image.span} h-64 md:h-auto`}>
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-night-blue/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-pure-white font-serif text-xl font-bold tracking-wider uppercase">
                  {image.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
