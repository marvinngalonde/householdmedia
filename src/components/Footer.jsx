import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-jet-black text-white">
      {/* Hazard Tape Divider */}
      <div className="h-4 bg-hazard-tape w-full"></div>

      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-header font-bold text-safety-yellow mb-4 uppercase tracking-tighter">
            Household Media
          </h2>
          <h3 className="text-xl font-header text-white mb-6 uppercase">
            Making your brand <span className="text-construction-orange">impossible to ignore</span>.
          </h3>
          <p className="font-body text-gray-400 max-w-md">
            We own the streets. Delivering massive physical visibility and strategic digital dominance.
          </p>
        </div>

        <div>
          <h4 className="text-lg font-header font-bold text-safety-yellow mb-4 uppercase tracking-wide">
            Headquarters
          </h4>
          <div className="font-body text-gray-300 space-y-2">
            <p>8 Donald McDonald, Eastlea</p>
            <p>Harare, Zimbabwe</p>
            <div className="pt-4">
              <p className="font-bold text-white">071 944 4497</p>
              <p className="text-construction-orange hover:text-safety-yellow transition-colors cursor-pointer">
                sales@household.co.zw
              </p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-header font-bold text-safety-yellow mb-4 uppercase tracking-wide">
            Sitemap
          </h4>
          <ul className="font-body text-gray-300 space-y-2">
            <li><a href="/services" className="hover:text-white transition-colors">Services</a></li>
            <li><a href="/portfolio" className="hover:text-white transition-colors">Our Work</a></li>
            <li><a href="/locations" className="hover:text-white transition-colors">Coverage</a></li>
            <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 bg-black py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 font-body text-sm">
            &copy; {new Date().getFullYear()} Household Media. All rights reserved.
          </p>
          <p className="text-gray-600 font-body text-xs mt-2 md:mt-0 uppercase tracking-widest">
            Dominating the Streets
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
