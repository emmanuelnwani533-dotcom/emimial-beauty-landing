import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-nude-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold tracking-wider uppercase text-nude-100">Emimial</h3>
            <p className="text-nude-200 text-sm leading-relaxed">
              Reveal your glow. Experience premium beauty, luxury hair, and relaxing spa treatments in the heart of Lagos.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-nude-200 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-nude-200 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-nude-200 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-nude-100">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Services', 'Shop', 'Results', 'About'].map((link) => (
                <li key={link}>
                  <Link to={`/${link.toLowerCase() === 'home' ? '' : link.toLowerCase()}`} className="text-nude-200 hover:text-white text-sm transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-nude-100">Services</h4>
            <ul className="space-y-3">
              {['Spa Treatments', 'Facials & Skincare', 'Luxury Hairline', 'Nail Studio', 'Beauty Store'].map((service) => (
                <li key={service}>
                  <Link to="/services" className="text-nude-200 hover:text-white text-sm transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-nude-100">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm text-nude-200">
                <MapPin className="w-5 h-5 flex-shrink-0 text-nude-400" />
                <span>123 Luxury Avenue, Victoria Island, Lagos, Nigeria</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-nude-200">
                <Phone className="w-5 h-5 flex-shrink-0 text-nude-400" />
                <span>+234 800 000 0000</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-nude-200">
                <Mail className="w-5 h-5 flex-shrink-0 text-nude-400" />
                <span>hello@emimial.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-nude-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-nude-300 text-xs text-center md:text-left mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Emimial Beauty & Spa. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs text-nude-300">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
