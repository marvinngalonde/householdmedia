import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Truck, Monitor, LayoutTemplate, BarChart3, Globe } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-jet-black text-white">
      {/* Hero Section: "DOMINATE THE SCREEN AND THE STREET" */}
      <section className="relative h-screen flex flex-col md:flex-row border-b border-gray-800">
        {/* Left Side: Digital/Mobile (Represented by clean, tech-focused imagery) */}
        <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"></div>
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center p-8">
             <h2 className="font-header text-4xl md:text-6xl font-bold uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">
               Dominate<br/>The Screen
             </h2>
          </div>
        </div>

        {/* Right Side: Physical/Street (Represented by gritty urban imagery) */}
        <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden group border-l border-gray-800">
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"></div>
           <div className="absolute inset-0 bg-black/60 flex items-center justify-center p-8">
             <h2 className="font-header text-4xl md:text-6xl font-bold uppercase tracking-tighter text-safety-yellow">
               And The<br/>Street
             </h2>
           </div>
        </div>

        {/* Overlay Center Slogan */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 w-full text-center pointer-events-none mix-blend-difference">
          <h1 className="font-header text-5xl md:text-8xl font-black uppercase tracking-tighter text-white whitespace-nowrap hidden md:block">
            We Own The Streets
          </h1>
        </div>
      </section>

      {/* "Our Playground" (The Formats) */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-800 pb-6">
          <div>
             <h2 className="font-header text-4xl md:text-5xl font-bold uppercase text-white mb-2">Our Playground</h2>
             <p className="font-body text-construction-orange text-lg uppercase tracking-widest">Real World Presence</p>
          </div>
          <Link to="/services" className="hidden md:inline-block px-8 py-3 bg-safety-yellow text-jet-black font-header font-bold uppercase hover:bg-white transition-colors">
            View All Services
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           {/* Card 1 */}
           <div className="group border border-gray-800 hover:border-safety-yellow transition-colors p-8 bg-black">
             <LayoutTemplate size={48} className="text-gray-500 group-hover:text-safety-yellow mb-6 transition-colors" />
             <h3 className="font-header text-2xl font-bold uppercase mb-2">Billboards</h3>
             <p className="font-body text-gray-400 text-sm">High-impact static and digital billboards in prime locations.</p>
           </div>
           {/* Card 2 */}
           <div className="group border border-gray-800 hover:border-safety-yellow transition-colors p-8 bg-black">
             <Truck size={48} className="text-gray-500 group-hover:text-safety-yellow mb-6 transition-colors" />
             <h3 className="font-header text-2xl font-bold uppercase mb-2">Transit Media</h3>
             <p className="font-body text-gray-400 text-sm">Bus wraps and mobile fleet advertising that moves with your audience.</p>
           </div>
           {/* Card 3 */}
           <div className="group border border-gray-800 hover:border-safety-yellow transition-colors p-8 bg-black">
             <Monitor size={48} className="text-gray-500 group-hover:text-safety-yellow mb-6 transition-colors" />
             <h3 className="font-header text-2xl font-bold uppercase mb-2">Digital OOH</h3>
             <p className="font-body text-gray-400 text-sm">Programmatic digital screens in malls, airports, and city centers.</p>
           </div>
           {/* Card 4 */}
           <div className="group border border-gray-800 hover:border-safety-yellow transition-colors p-8 bg-black">
             <MapPin size={48} className="text-gray-500 group-hover:text-safety-yellow mb-6 transition-colors" />
             <h3 className="font-header text-2xl font-bold uppercase mb-2">Hoardings</h3>
             <p className="font-body text-gray-400 text-sm">Massive construction site wraps for unmissable street-level impact.</p>
           </div>
        </div>
      </section>

      {/* The Numbers (Social Proof) - Industrial Style */}
      <section className="bg-white text-jet-black py-16">
         <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-300">
            <div className="p-4">
               <h3 className="font-header text-6xl md:text-7xl font-bold text-jet-black mb-2">1.5K+</h3>
               <p className="font-header text-xl uppercase tracking-widest text-construction-orange font-bold">Physical Locations</p>
            </div>
            <div className="p-4">
               <h3 className="font-header text-6xl md:text-7xl font-bold text-jet-black mb-2">12M+</h3>
               <p className="font-header text-xl uppercase tracking-widest text-construction-orange font-bold">Daily Impressions</p>
            </div>
            <div className="p-4">
               <h3 className="font-header text-6xl md:text-7xl font-bold text-jet-black mb-2">100%</h3>
               <p className="font-header text-xl uppercase tracking-widest text-construction-orange font-bold">Nationwide Coverage</p>
            </div>
         </div>
      </section>

      {/* Featured Campaigns Carousel (Grid for now) */}
      <section className="py-20 max-w-7xl mx-auto px-4 md:px-8">
        <h2 className="font-header text-4xl md:text-5xl font-bold uppercase text-white mb-12 text-center">Featured Campaigns</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           {/* Large Item */}
           <div className="relative h-96 group overflow-hidden border-4 border-black">
              <img src="https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Campaign 1" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                 <h3 className="font-header text-3xl text-safety-yellow uppercase">Nike: Run The City</h3>
                 <p className="font-body text-white">Harare CBD Billboard Takeover</p>
              </div>
           </div>

           <div className="grid grid-rows-2 gap-4">
              <div className="relative h-full group overflow-hidden border-4 border-black">
                 <img src="https://images.unsplash.com/photo-1558655146-d09347e0b7a9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Campaign 2" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                 <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                    <h3 className="font-header text-2xl text-safety-yellow uppercase">Econet: 5G Launch</h3>
                    <p className="font-body text-white">Nationwide Digital OOH</p>
                 </div>
              </div>
              <div className="relative h-full group overflow-hidden border-4 border-black">
                 <img src="https://images.unsplash.com/photo-1570126618953-d437176e8c79?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Campaign 3" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                 <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                    <h3 className="font-header text-2xl text-safety-yellow uppercase">Coca-Cola: Summer</h3>
                    <p className="font-body text-white">Transit Fleet Branding</p>
                 </div>
              </div>
           </div>
        </div>

        <div className="mt-12 text-center">
            <Link to="/contact" className="inline-block px-12 py-4 border-2 border-safety-yellow text-safety-yellow font-header font-bold text-xl uppercase hover:bg-safety-yellow hover:text-black transition-colors">
               Start Your Campaign
            </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
