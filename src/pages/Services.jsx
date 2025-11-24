import React from 'react';
import { MapPin, Printer, Video, Briefcase, Monitor, Layers, PenTool, Share2 } from 'lucide-react';

const Services = () => {
  return (
    <div className="bg-jet-black min-h-screen text-white pb-20">
      <div className="bg-white text-jet-black py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-header text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4">Our Services</h1>
          <p className="font-header text-xl md:text-2xl uppercase tracking-wide text-gray-600 max-w-2xl border-l-4 border-safety-yellow pl-6">
            Comprehensive media solutions divided into physical dominance and digital strategy.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-20 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Sector 1: OOH & Print */}
        <div>
          <div className="flex items-center gap-4 mb-10 border-b border-gray-800 pb-4">
             <div className="bg-safety-yellow p-3 text-black">
               <Layers size={32} />
             </div>
             <h2 className="font-header text-4xl font-bold uppercase text-white">OOH & Print</h2>
          </div>

          <div className="space-y-8">
            <ServiceCard
              icon={<MapPin size={32} />}
              title="Billboard Leasing"
              desc="Prime static and digital billboard locations across major highways and city centers. We handle leasing, installation, and maintenance."
            />
            <ServiceCard
              icon={<Briefcase size={32} />}
              title="Transit Media"
              desc="Turn traffic into impressions with full fleet wraps for buses, taxis, and delivery vehicles. High-visibility mobile advertising."
            />
             <ServiceCard
              icon={<Printer size={32} />}
              title="Large Format Printing"
              desc="Industrial-grade printing for building wraps, hoardings, banners, and exhibition stands. Weather-resistant and high-resolution."
            />
          </div>
        </div>

        {/* Sector 2: Digital & Creative */}
        <div>
          <div className="flex items-center gap-4 mb-10 border-b border-gray-800 pb-4">
             <div className="bg-construction-orange p-3 text-black">
               <Monitor size={32} />
             </div>
             <h2 className="font-header text-4xl font-bold uppercase text-white">Digital & Creative</h2>
          </div>

          <div className="space-y-8">
            <ServiceCard
              icon={<Video size={32} />}
              title="Programmatic DOOH"
              desc="Data-driven digital out-of-home advertising. Target specific demographics at specific times on our network of digital screens."
            />
            <ServiceCard
              icon={<Share2 size={32} />}
              title="Social Integration"
              desc="Bridge the gap between physical and digital. QR code campaigns, AR experiences, and social media amplification of OOH assets."
            />
             <ServiceCard
              icon={<PenTool size={32} />}
              title="Graphic Design"
              desc="Specialized design for large-scale formats. We ensure your creative looks crisp and impactful whether it's on a phone or a skyscraper."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const ServiceCard = ({ icon, title, desc }) => (
  <div className="group bg-gray-900 border-l-4 border-gray-700 hover:border-safety-yellow p-8 transition-all duration-300 hover:bg-gray-800">
    <div className="text-gray-400 group-hover:text-safety-yellow mb-4 transition-colors">
      {icon}
    </div>
    <h3 className="font-header text-2xl font-bold uppercase text-white mb-3 group-hover:text-safety-yellow transition-colors">{title}</h3>
    <p className="font-body text-gray-400 leading-relaxed">{desc}</p>
  </div>
);

export default Services;
