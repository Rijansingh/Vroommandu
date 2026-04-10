import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2000&auto=format&fit=crop" 
          alt="Himalayas Road" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-dark"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-accent font-medium tracking-widest mb-4 uppercase">Modern Nepali Hospitality</h2>
          <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 leading-tight">
            Drive Nepal <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Your Way</span> 🇳🇵
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto font-body">
            Experience the freedom of the Himalayas with our premium fleet. 
            From Kathmandu streets to Mustang trails, we have the perfect ride for you.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/cars" className="btn-primary group">
              Book Your Ride
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/cars" className="btn-secondary">
              View Fleet
            </Link>
          </div>
        </motion.div>
      </div>
      
      {/* Trusted Brands Strip */}
      <div className="absolute bottom-0 w-full bg-dark/90 backdrop-blur-sm border-t border-gray-800 py-6 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-gray-500 text-sm mb-4 uppercase tracking-wider">Trusted Brands Available</p>
          <div className="flex justify-center items-center gap-8 md:gap-16 opacity-50 grayscale">
            <span className="text-xl font-bold font-heading">TOYOTA</span>
            <span className="text-xl font-bold font-heading">JEEP</span>
            <span className="text-xl font-bold font-heading">BMW</span>
            <span className="text-xl font-bold font-heading">HYUNDAI</span>
            <span className="text-xl font-bold font-heading">MAHINDRA</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
