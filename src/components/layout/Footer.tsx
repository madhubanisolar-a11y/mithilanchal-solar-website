import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-brand-blue-dark text-white pt-16 pb-8 border-t-4 border-brand-yellow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 overflow-hidden rounded-md bg-white flex items-center justify-center shrink-0 p-1">
                <img 
                  src="/logo.png" 
                  alt="Mithilanchal Solar" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (target.src.includes('logo.png')) {
                      target.src = '/logo.jpg';
                    } else if (target.src.includes('logo.jpg')) {
                      target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%2316a34a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
                    }
                  }}
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl text-white leading-tight">
                  MITHILANCHAL SOLAR
                </span>
                <span className="text-xs text-brand-yellow font-medium tracking-wider">
                  POWER SOLUTION PVT LTD
                </span>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              We provide high-quality solar energy solutions, installations, and subsidy support across Bihar and Jharkhand. Powering the future with clean energy.
            </p>
            <div className="text-brand-yellow text-sm font-semibold tracking-wide">
              Tagline: “Save Electricity • Earn From Solar • Power Your Future”
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6 text-white border-b border-gray-700 pb-2">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'About', 'Products', 'Services', 'Pricing', 'Gallery', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`/#${link.toLowerCase().replace(' ', '-')}`} className="text-gray-300 hover:text-brand-yellow transition-colors flex items-center gap-2 text-sm">
                    <ArrowRight className="w-3 h-3" /> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6 text-white border-b border-gray-700 pb-2">Our Services</h3>
            <ul className="space-y-3">
              {[
                'Solar Panel Installation',
                'Subsidy Support (₹78,000)',
                'Residential Solar',
                'Commercial Solar',
                'Maintenance & Repair',
                'Inverter & Batteries'
              ].map((service) => (
                <li key={service} className="text-gray-300 flex items-center gap-2 text-sm">
                  <ArrowRight className="w-3 h-3 text-brand-green" /> {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6 text-white border-b border-gray-700 pb-2">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-yellow mt-0.5 shrink-0" />
                <span className="text-gray-300 text-sm leading-snug">
                  Office: Mohana road jhanjharpur, District- Madhubani, Bihar 847404<br/><br/>
                  Address: Mahrail bazaar, w-02, Karnpur, Jhanjharpur, District - Madhubani, Bihar 847404
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-yellow shrink-0" />
                <div className="text-gray-300 text-sm">
                  <p>+91 9525581770</p>
                  <p>+91 8221920340</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-yellow shrink-0" />
                <span className="text-gray-300 text-sm">madhubanisolar@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Mithilanchal Solar Power Solution Pvt. Ltd. All rights reserved.
          </p>
          <div className="mt-2 text-gray-500 text-xs flex justify-center gap-4">
             <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
             <Link to="/admin" className="hover:text-white transition-colors">Admin DB</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

