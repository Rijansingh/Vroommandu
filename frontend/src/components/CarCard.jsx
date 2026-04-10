import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Users, Fuel, Settings, ArrowRight } from 'lucide-react';

const CarCard = ({ car, index }) => {
  const fallbackImage = "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1000&auto=format&fit=crop";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="group premium-card flex flex-col h-full"
    >
      {/* Image Container */}
      <Link to={`/cars/${car.id}`} className="relative h-64 block overflow-hidden">
        <img 
          src={car.images.front} 
          alt={`${car.brand} ${car.model}`} 
          crossOrigin="anonymous"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = fallbackImage;
          }}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-dark/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
        <div className="absolute bottom-4 left-4">
          <span className="text-white/60 text-[10px] font-bold uppercase tracking-widest">{car.type}</span>
        </div>
      </Link>
      
      {/* Badges */}
      <div className="absolute top-4 right-4 bg-accent text-dark font-bold px-3 py-1 rounded-full text-xs shadow-lg">
        NPR {car.pricePerDay.toLocaleString()}/day
      </div>
      
      {car.idealUser.includes("Luxury") && (
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-bold border border-white/20 flex items-center gap-1 uppercase tracking-wider">
          <Star className="w-3 h-3 text-accent" fill="#F59E0B" /> Premium
        </div>
      )}

      {/* Hover View Details Button */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="bg-primary text-white px-6 py-2 rounded-xl font-bold text-sm shadow-xl flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          View Details <ArrowRight className="w-4 h-4" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-4">
          <div className="flex justify-between items-start">
            <Link to={`/cars/${car.id}`}>
              <h3 className="text-2xl font-bold font-heading text-white group-hover:text-primary transition-colors">{car.brand} {car.model}</h3>
            </Link>
          </div>
          <div className="flex items-center justify-between mt-1">
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">{car.type}</p>
            <p className="text-[10px] text-primary font-black uppercase tracking-widest italic">{car.provider}</p>
          </div>
        </div>
        
        {/* Key Specs - Meeting the detail page info */}
        <div className="grid grid-cols-3 gap-2 py-4 border-y border-white/5 mb-6">
          <div className="flex flex-col items-center gap-1">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-[10px] text-gray-400 font-bold uppercase">{car.seatingCapacity} Seats</span>
          </div>
          <div className="flex flex-col items-center gap-1 border-x border-white/5">
            <Fuel className="w-4 h-4 text-primary" />
            <span className="text-[10px] text-gray-400 font-bold uppercase">{car.fuelType}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Settings className="w-4 h-4 text-primary" />
            <span className="text-[10px] text-gray-400 font-bold uppercase">{car.transmission === 'Automatic' ? 'Auto' : 'Manual'}</span>
          </div>
        </div>

        <div className="mt-auto">
          <Link to={`/book/${car.id}`} className="btn-primary w-full py-3.5 text-sm">
            Book This Ride
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default CarCard;
