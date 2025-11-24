import React from 'react';

const About = () => {
  return (
    <div className="bg-jet-black min-h-screen text-white pb-20">
      <div className="bg-white text-jet-black py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-header text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4">About Us</h1>
          <p className="font-header text-xl md:text-2xl uppercase tracking-wide text-gray-600 max-w-2xl border-l-4 border-safety-yellow pl-6">
            We don't just advertise. We dominate.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
           <div>
              <h2 className="font-header text-4xl text-safety-yellow uppercase mb-6 font-bold">The Agency</h2>
              <p className="font-body text-gray-400 text-lg leading-relaxed mb-6">
                 Household Media is not your typical boutique agency. We are an industrial-strength marketing force.
                 Born on the streets of Harare, we specialize in high-impact, large-format visibility that forces the market to pay attention.
              </p>
              <p className="font-body text-gray-400 text-lg leading-relaxed mb-6">
                 We believe in "Real World Presence." In an age of digital noise, we sell the undeniable reality of a 10-meter billboard
                 or a wrapped city bus. We combine this physical dominance with sharp digital strategy to ensure your brand is everywhere.
              </p>

              <div className="grid grid-cols-2 gap-6 mt-8">
                 <div className="border border-gray-800 p-6 bg-gray-900">
                    <h3 className="font-header text-2xl text-white uppercase mb-2">Mission</h3>
                    <p className="font-body text-gray-400 text-sm">To provide infrastructure-level visibility for brands that demand to be seen.</p>
                 </div>
                 <div className="border border-gray-800 p-6 bg-gray-900">
                    <h3 className="font-header text-2xl text-white uppercase mb-2">Vision</h3>
                    <p className="font-body text-gray-400 text-sm">To own every major visual touchpoint in the region.</p>
                 </div>
              </div>
           </div>

           <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-safety-yellow z-10"></div>
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Team" className="w-full grayscale hover:grayscale-0 transition-all duration-700" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-safety-yellow z-10"></div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default About;
