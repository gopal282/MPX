import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-mpx-black text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <span className="font-display font-bold text-3xl tracking-tighter text-white">
                MP <span className="text-mpx-red">X</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              We are a global deal-making engine connecting international businesses to India for expansion, sourcing, and partnerships.
            </p>
            <a href="mailto:contact@mpx.com" className="flex items-center gap-2 text-sm font-medium hover:text-mpx-red transition-colors">
              <Mail className="w-4 h-4" />
              contact@mpx.com
            </a>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors text-sm">About Us</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors text-sm">Our Services</Link></li>
              <li><Link to="/global-presence" className="text-gray-400 hover:text-white transition-colors text-sm">Global Presence</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Services</h4>
            <ul className="space-y-4">
              <li className="text-gray-400 text-sm">Market Entry Setup</li>
              <li className="text-gray-400 text-sm">Company Formation</li>
              <li className="text-gray-400 text-sm">Partner Matchmaking</li>
              <li className="text-gray-400 text-sm">Expansion Strategy</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Global HQ</h4>
            <div className="flex items-start gap-3 text-gray-400 text-sm">
              <MapPin className="w-5 h-5 shrink-0 text-mpx-red" />
              <p>
                Suite 1402/100 William St<br />
                Woolloomooloo NSW 2011<br />
                Australia
              </p>
            </div>
            <div className="mt-6">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-mpx-red font-medium hover:text-white transition-colors"
              >
                Start Your Expansion <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} MP X. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
