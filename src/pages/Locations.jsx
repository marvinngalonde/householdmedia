import React from 'react';
import { MapPin } from 'lucide-react';

const Locations = () => {
  return (
    <div className="bg-jet-black min-h-screen text-white pb-20">
      <div className="bg-white text-jet-black py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-header text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4">Coverage</h1>
          <p className="font-header text-xl md:text-2xl uppercase tracking-wide text-gray-600 max-w-2xl border-l-4 border-safety-yellow pl-6">
            1,500+ Locations. Dominating every major artery.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-20">
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Map Placeholder */}
            <div className="lg:col-span-2 bg-gray-900 border border-gray-800 h-[600px] relative overflow-hidden group">
               {/* Stylized Map Background */}
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')] bg-cover bg-center opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700"></div>
               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

               {/* Map Pins (Dummy) */}
               <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <MapPin size={48} className="text-safety-yellow animate-bounce" />
               </div>
               <div className="absolute top-1/3 left-1/4">
                  <MapPin size={32} className="text-white hover:text-safety-yellow transition-colors cursor-pointer" />
               </div>
               <div className="absolute bottom-1/3 right-1/4">
                  <MapPin size={32} className="text-white hover:text-safety-yellow transition-colors cursor-pointer" />
               </div>
            </div>

            {/* City List */}
            <div className="bg-black border border-gray-800 p-8">
               <h3 className="font-header text-3xl text-safety-yellow mb-8 uppercase font-bold">Available Markets</h3>

               <div className="space-y-6">
                  <div>
                    <h4 className="font-header text-xl text-white uppercase mb-2 border-b border-gray-800 pb-2">Harare Province</h4>
                    <ul className="font-body text-gray-400 space-y-1 text-sm">
                       <li>CBD (High Density)</li>
                       <li>Borrowdale (Premium)</li>
                       <li>Avondale</li>
                       <li>Msasa (Industrial)</li>
                       <li>Airport Road</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-header text-xl text-white uppercase mb-2 border-b border-gray-800 pb-2">Bulawayo</h4>
                    <ul className="font-body text-gray-400 space-y-1 text-sm">
                       <li>Central Business District</li>
                       <li>Belmont</li>
                       <li>Suburbs</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-header text-xl text-white uppercase mb-2 border-b border-gray-800 pb-2">Major Highways</h4>
                    <ul className="font-body text-gray-400 space-y-1 text-sm">
                       <li>Harare - Bulawayo Road</li>
                       <li>Harare - Chirundu Road</li>
                       <li>Harare - Mutare Road</li>
                    </ul>
                  </div>
               </div>

               <div className="mt-8 pt-6 border-t border-gray-800">
                  <p className="text-construction-orange font-header uppercase tracking-wider text-sm">
                     Download Full Location Map (PDF)
                  </p>
               </div>
            </div>

         </div>
      </div>
    </div>
  );
};

export default Locations;
