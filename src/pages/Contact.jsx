import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-jet-black min-h-screen text-white pb-20">
      <div className="bg-white text-jet-black py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-header text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4">Get In Touch</h1>
          <p className="font-header text-xl md:text-2xl uppercase tracking-wide text-gray-600 max-w-2xl border-l-4 border-safety-yellow pl-6">
            Ready to dominate? Start your campaign today.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-20 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <div>
           <div className="bg-gray-900 border border-gray-800 p-8 mb-8">
              <h3 className="font-header text-2xl text-white uppercase mb-6">Headquarters</h3>
              <div className="flex items-start gap-4 mb-6">
                 <MapPin className="text-safety-yellow shrink-0 mt-1" />
                 <div>
                    <p className="font-header text-xl text-white">8 Donald McDonald, Eastlea</p>
                    <p className="font-body text-gray-400">Harare, Zimbabwe</p>
                 </div>
              </div>
              <div className="flex items-center gap-4 mb-6">
                 <Phone className="text-safety-yellow shrink-0" />
                 <p className="font-header text-xl text-white">071 944 4497</p>
              </div>
              <div className="flex items-center gap-4">
                 <Mail className="text-safety-yellow shrink-0" />
                 <p className="font-header text-xl text-white">sales@household.co.zw</p>
              </div>
           </div>

           <div className="bg-safety-yellow p-8">
              <h3 className="font-header text-2xl text-black uppercase mb-2 font-bold">Urgent Inquiry?</h3>
              <p className="font-body text-black mb-4">
                 Our sales team is available 24/7 for high-priority campaigns.
              </p>
              <button className="bg-black text-white px-6 py-3 font-header uppercase font-bold hover:bg-white hover:text-black transition-colors w-full">
                 Call Now
              </button>
           </div>
        </div>

        {/* Form */}
        <div className="bg-black border border-gray-800 p-8">
           <h2 className="font-header text-3xl text-white uppercase mb-8">Project Inquiry</h2>
           <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label className="block font-header uppercase text-sm text-gray-400 mb-2">Name</label>
                    <input type="text" className="w-full bg-gray-900 border-b-2 border-gray-700 text-white p-3 focus:outline-none focus:border-safety-yellow transition-colors" placeholder="John Doe" />
                 </div>
                 <div>
                    <label className="block font-header uppercase text-sm text-gray-400 mb-2">Company</label>
                    <input type="text" className="w-full bg-gray-900 border-b-2 border-gray-700 text-white p-3 focus:outline-none focus:border-safety-yellow transition-colors" placeholder="Your Brand" />
                 </div>
              </div>

              <div>
                  <label className="block font-header uppercase text-sm text-gray-400 mb-2">Email Address</label>
                  <input type="email" className="w-full bg-gray-900 border-b-2 border-gray-700 text-white p-3 focus:outline-none focus:border-safety-yellow transition-colors" placeholder="john@example.com" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label className="block font-header uppercase text-sm text-gray-400 mb-2">Region</label>
                    <select className="w-full bg-gray-900 border-b-2 border-gray-700 text-white p-3 focus:outline-none focus:border-safety-yellow transition-colors appearance-none">
                       <option>Harare</option>
                       <option>Bulawayo</option>
                       <option>Mutare</option>
                       <option>Nationwide</option>
                       <option>Other</option>
                    </select>
                 </div>
                 <div>
                    <label className="block font-header uppercase text-sm text-gray-400 mb-2">Inquiry Type</label>
                    <select className="w-full bg-gray-900 border-b-2 border-gray-700 text-white p-3 focus:outline-none focus:border-safety-yellow transition-colors appearance-none">
                       <option>Lease a Billboard</option>
                       <option>Full Creative Campaign</option>
                       <option>Digital OOH</option>
                       <option>Print Services</option>
                       <option>Other</option>
                    </select>
                 </div>
              </div>

              <div>
                  <label className="block font-header uppercase text-sm text-gray-400 mb-2">Message</label>
                  <textarea rows="4" className="w-full bg-gray-900 border-b-2 border-gray-700 text-white p-3 focus:outline-none focus:border-safety-yellow transition-colors" placeholder="Tell us about your campaign goals..."></textarea>
              </div>

              <button type="submit" className="w-full bg-safety-yellow text-jet-black font-header font-bold uppercase text-lg py-4 hover:bg-white transition-colors">
                 Submit Inquiry
              </button>
           </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
