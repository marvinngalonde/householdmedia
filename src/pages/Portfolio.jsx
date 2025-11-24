import React from 'react';

const Portfolio = () => {
  const projects = [
    { id: 1, title: 'Nike: Air Max', category: 'Outdoor', image: 'https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80', size: 'large' },
    { id: 2, title: 'Spotify: Wrapped', category: 'Digital', image: 'https://images.unsplash.com/photo-1558655146-d09347e0b7a9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80', size: 'small' },
    { id: 3, title: 'Samsung: Galaxy S24', category: 'Hoarding', image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80', size: 'small' },
    { id: 4, title: 'Coca-Cola: Refresh', category: 'Transit', image: 'https://images.unsplash.com/photo-1570126618953-d437176e8c79?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80', size: 'wide' },
    { id: 5, title: 'Uber: Go Anywhere', category: 'Outdoor', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80', size: 'small' },
    { id: 6, title: 'Netflix: Stranger Things', category: 'Activation', image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80', size: 'large' },
    { id: 7, title: 'Apple: Shot on iPhone', category: 'Digital', image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80', size: 'small' },
    { id: 8, title: 'McDonalds: Late Night', category: 'Outdoor', image: 'https://images.unsplash.com/photo-1542038784456-1ea0e93ca64b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80', size: 'wide' },
  ];

  return (
    <div className="bg-jet-black min-h-screen text-white pb-20">
      <div className="bg-safety-yellow text-jet-black py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-header text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4">In Situ</h1>
          <p className="font-header text-xl md:text-2xl uppercase tracking-wide text-black max-w-2xl border-l-4 border-black pl-6">
            Real world impact. No flat mockups.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-12">
        {/* Filters (Visual only for now) */}
        <div className="flex flex-wrap gap-4 mb-12">
           {['All', 'Outdoor', 'Transit', 'Digital', 'Activations'].map(filter => (
             <button key={filter} className="px-6 py-2 border border-gray-700 font-header uppercase hover:bg-white hover:text-black transition-colors text-sm">
               {filter}
             </button>
           ))}
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[200px]">
           {projects.map((project, idx) => (
             <div
                key={project.id}
                className={`group relative overflow-hidden border border-gray-800 bg-gray-900 ${
                  project.size === 'large' ? 'md:row-span-2' :
                  project.size === 'wide' ? 'md:col-span-2' : ''
                }`}
             >
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                   <span className="text-safety-yellow font-header text-sm uppercase tracking-wider mb-1">{project.category}</span>
                   <h3 className="text-white font-header text-2xl font-bold uppercase">{project.title}</h3>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
