import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Send, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Logo from './Logo';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Our Fleet', path: '/cars' },
    { name: 'About Us', path: '/about' },
    { name: 'Terms of Service', path: '/terms' },
    { name: 'Privacy Policy', path: '/privacy' }
  ];

  return (
    <footer className="bg-dark-lighter border-t border-gray-800 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="space-y-6">
            <Link to="/">
              <Logo />
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Nepal&apos;s premier vehicle rental service. From city explorations to Himalayan adventures, 
              we provide the perfect ride for your journey.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: <Facebook />, url: 'https://facebook.com/vroommandu' },
                { icon: <Instagram />, url: 'https://instagram.com/vroommandu' },
                { icon: <Twitter />, url: 'https://twitter.com/vroommandu' }
              ].map((social, idx) => (
                <motion.a 
                  key={idx}
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-full bg-dark flex items-center justify-center border border-gray-800 hover:border-primary hover:text-primary transition-all shadow-lg"
                >
                  {React.cloneElement(social.icon, { className: "w-5 h-5" })}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-[0.2em] text-xs">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <motion.li key={link.name} whileHover={{ x: 4 }}>
                  <Link 
                    to={link.path} 
                    className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2 group text-sm font-medium"
                  >
                    <ChevronRight className="w-3 h-3 text-primary opacity-0 group-hover:opacity-100 transition-all -ml-5 group-hover:ml-0" />
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-[0.2em] text-xs">Contact Us</h4>
            <ul className="space-y-4">
              <motion.li whileHover={{ x: 4 }} className="flex items-start space-x-3 text-gray-400 group">
                <div className="w-8 h-8 rounded-lg bg-dark border border-gray-800 flex items-center justify-center shrink-0 group-hover:border-primary group-hover:text-primary transition-colors">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-sm leading-relaxed pt-1">Sankhu, Kathmandu, Nepal</span>
              </motion.li>
              
              <motion.li whileHover={{ x: 4 }} className="flex items-center space-x-3 text-gray-400 group">
                <a href="tel:+97714412345" className="flex items-center space-x-3 hover:text-primary transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-dark border border-gray-800 flex items-center justify-center shrink-0 group-hover:border-primary group-hover:text-primary transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium">+977 1 4412345</span>
                </a>
              </motion.li>

              <motion.li whileHover={{ x: 4 }} className="flex items-center space-x-3 text-gray-400 group">
                <a href="mailto:info@vroommandu.com" className="flex items-center space-x-3 hover:text-primary transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-dark border border-gray-800 flex items-center justify-center shrink-0 group-hover:border-primary group-hover:text-primary transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium">info@vroommandu.com</span>
                </a>
              </motion.li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-[0.2em] text-xs">Newsletter</h4>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">Subscribe for travel tips and exclusive offers.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); }} className="relative group">
              <input 
                type="email" 
                placeholder="Your email" 
                required
                className="w-full bg-dark border border-gray-800 rounded-2xl py-4 px-5 text-sm text-white focus:outline-none focus:border-primary transition-all group-hover:border-gray-700"
              />
              <button type="submit" className="absolute right-2 top-2 bg-primary hover:bg-primary-hover p-2 rounded-xl transition-all shadow-lg shadow-primary/20 active:scale-95">
                <Send className="w-5 h-5 text-white" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em]">
          <p>© 2026 Vroommandu. Made with ❤️ in Nepal.</p>
          <div className="mt-4 md:mt-0 flex space-x-8">
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse"></span> System Online</span>
            <span>Version 1.0.5</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
