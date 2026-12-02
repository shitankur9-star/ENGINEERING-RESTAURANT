import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const GALLERY_IMAGES = [
  {
    id: 'gallery-1',
    title: 'Restaurant Interior',
    category: 'Interior',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'gallery-2',
    title: 'Restaurant Exterior',
    category: 'Interior',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'gallery-3',
    title: 'Indian Cuisine',
    category: 'Indian Food',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'gallery-4',
    title: 'Chinese Dishes',
    category: 'Chinese Food',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'gallery-5',
    title: 'Biryani',
    category: 'Biryani',
    image: 'https://images.unsplash.com/photo-1631452180519-40d5bf9a0ff2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'gallery-6',
    title: 'Starters',
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'gallery-7',
    title: 'Desserts',
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'gallery-8',
    title: 'Beverages',
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  },
];

const CATEGORIES = ['All', 'Interior', 'Indian Food', 'Chinese Food', 'Biryani', 'Starters', 'Desserts', 'Beverages'];

const Gallery = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [category, setCategory] = useState('All');

  const filteredImages = category === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter((img) => img.category === category);

  const handlePrev = () => {
    if (selectedIndex > 0) setSelectedIndex(selectedIndex - 1);
  };

  const handleNext = () => {
    if (selectedIndex < filteredImages.length - 1) {
      setSelectedIndex(selectedIndex + 1);
    }
  };

  const handleClose = () => setSelectedIndex(null);

  const selectedImage = filteredImages[selectedIndex];

  const modal = selectedImage ? (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center"
      onClick={handleClose}
    >
      <button
        onClick={handleClose}
        className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
      >
        <X size={32} />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          handlePrev();
        }}
        disabled={selectedIndex === 0}
        className="absolute left-4 text-white/80 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronLeft size={40} />
      </button>

      <div className="max-w-4xl max-h-[90vh] mx-4" onClick={(e) => e.stopPropagation()}>
        <img
          src={selectedImage.image}
          alt={selectedImage.title}
          className="w-full max-h-[80vh] object-contain rounded-xl"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
          }}
        />
        <div className="mt-4 text-center">
          <h3 className="text-white text-xl font-bold">{selectedImage.title}</h3>
          <p className="text-white/70 text-sm">
            {selectedIndex + 1} of {filteredImages.length}
          </p>
        </div>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          handleNext();
        }}
        disabled={selectedIndex >= filteredImages.length - 1}
        className="absolute right-4 text-white/80 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronRight size={40} />
      </button>
    </div>
  ) : null;

  return (
    <main>
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center bg-charcoal overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
          alt="Restaurant gallery"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white font-serif">Our Gallery</h1>
          <p className="mt-4 text-white/80 text-lg">A visual journey through our culinary world</p>
        </div>
      </section>

      <section className="py-24">
        <div className="section-padding">
          <div className="container-custom">
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                    category === cat
                      ? 'bg-burgundy-800 text-white shadow-lg shadow-burgundy-800/30'
                      : 'bg-white text-charcoal border border-charcoal-200 hover:border-burgundy-800 hover:text-burgundy-800 hover:-translate-y-0.5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredImages.map((image, index) => (
                <div
                  key={image.id}
                  className="relative group rounded-3xl overflow-hidden cursor-pointer aspect-[4/3] animate-fade-in"
                  style={{ animationDelay: `${(index % 4) * 0.08}s` }}
                  onClick={() => setSelectedIndex(index)}
                >
                  <img
                    src={image.image}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <h3 className="text-lg font-bold text-white">{image.title}</h3>
                    <span className="text-xs text-white/70 uppercase tracking-wider">{image.category}</span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="w-14 h-14 rounded-full bg-burgundy-800 flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM9 9a3 3 0 106 0 3 3 0 00-6 0z" />
                      </svg>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {modal}
    </main>
  );
};

export default Gallery;