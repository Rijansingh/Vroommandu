import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CarCard from '../components/CarCard';
import carsData from '../../../database/cars.json';
import { motion } from 'framer-motion';
import { Users, Fuel, Settings, Star, ChevronLeft, Shield, Zap, Wind, Radio, MapPin, Navigation, Info, CheckCircle2 } from 'lucide-react';

const CarDetail = () => {
  const { id } = useParams();
  const car = carsData.find(c => c.id === parseInt(id));
  const fallbackImage = "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1000&auto=format&fit=crop";

  // Mock Map Component
  const CarLocationMap = ({ location }) => (
    <div className="relative w-full h-64 rounded-3xl overflow-hidden border border-white/10 group">
      <div className="absolute inset-0 bg-dark-lighter flex items-center justify-center">
        {/* Simple Mock Map Visual */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#9B1C1C_1px,transparent_1px)] [background-size:20px_20px]"></div>
        <div className="relative flex flex-col items-center">
          <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center animate-pulse mb-4">
            <div className="w-4 h-4 bg-primary rounded-full"></div>
          </div>
          <div className="bg-dark/80 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 shadow-2xl">
            <p className="text-white font-bold text-xs flex items-center gap-2">
              <Navigation className="w-3 h-3 text-primary" /> {location.name}
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-4 left-4 right-4 bg-dark/60 backdrop-blur-md p-3 rounded-2xl border border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
            <MapPin className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Live Location</p>
            <p className="text-xs text-white font-medium">{location.lat.toFixed(4)}, {location.lng.toFixed(4)}</p>
          </div>
        </div>
        <button className="text-[10px] font-black uppercase tracking-widest text-primary hover:text-white transition-colors">Track Car</button>
      </div>
    </div>
  );

  // Find similar cars (same type or brand, excluding current car)
  const similarCars = carsData
    .filter(c => (c.type === car?.type || c.brand === car?.brand) && c.id !== car?.id)
    .slice(0, 3);

  if (!car) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center text-white">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Car not found</h2>
          <Link to="/cars" className="text-primary hover:underline">Back to Fleet</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      
      <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/cars" className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
          <ChevronLeft className="w-5 h-5" /> Back to Fleet
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Images */}
          <div className="space-y-6 sticky top-24">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl group"
            >
              <img 
                src={car.images.front} 
                alt={car.model} 
                crossOrigin="anonymous"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = fallbackImage;
                }}
                className="w-full h-[450px] object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent opacity-80"></div>
              <div className="absolute bottom-6 left-8">
                <div className="bg-primary/90 text-white text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full w-fit mb-2 shadow-lg">Featured Vehicle</div>
                <h1 className="text-4xl font-bold text-white drop-shadow-2xl">{car.brand} {car.model}</h1>
              </div>
            </motion.div>
          </div>

          {/* Right: Info */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  {car.type}
                </span>
                {car.idealUser.includes("Luxury") && (
                  <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-1">
                    <Star className="w-3 h-3" fill="currentColor" /> Premium
                  </span>
                )}
              </div>
              <h1 className="text-5xl font-bold font-heading mb-4">{car.brand} {car.model}</h1>
              <p className="text-gray-400 text-lg leading-relaxed">{car.description}</p>
            </div>

            {/* Price Card */}
            <div className="bg-dark-lighter border border-gray-800 p-6 rounded-3xl space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500 text-sm uppercase tracking-wider">Rental Price</p>
                  <p className="text-3xl font-bold text-white">NPR {car.pricePerDay.toLocaleString()}<span className="text-lg text-gray-500 font-normal">/day</span></p>
                </div>
                <div className={`px-4 py-2 rounded-full text-sm font-bold ${car.availability === 'Available' ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'}`}>
                  {car.availability}
                </div>
              </div>

              {/* Service Options */}
              <div className="pt-4 border-t border-white/5">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-3">Available Services</p>
                <div className="flex flex-wrap gap-3">
                  {car.availableServices.map(service => (
                    <div key={service} className="flex items-center gap-2 bg-primary/10 border border-primary/20 px-3 py-2 rounded-xl">
                      <CheckCircle2 className="w-3 h-3 text-primary" />
                      <span className="text-xs font-bold text-white">{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Service Provider</p>
                  <Info className="w-3 h-3 text-gray-500 cursor-help" />
                </div>
                <p className="text-sm font-bold text-primary italic">"{car.provider}"</p>
              </div>

              <Link 
                to={`/book/${car.id}`}
                className="btn-primary w-full"
              >
                Book This Ride
              </Link>
            </div>

            {/* Live Location Map */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-heading flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" /> Vehicle Location
              </h3>
              <CarLocationMap location={car.location} />
            </div>

            {/* Specifications */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center p-4 bg-dark-lighter border border-gray-800 rounded-2xl">
                <Users className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-white font-bold">{car.seatingCapacity}</p>
                <p className="text-gray-500 text-xs uppercase">Seats</p>
              </div>
              <div className="text-center p-4 bg-dark-lighter border border-gray-800 rounded-2xl">
                <Fuel className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-white font-bold">{car.fuelType}</p>
                <p className="text-gray-500 text-xs uppercase">Fuel</p>
              </div>
              <div className="text-center p-4 bg-dark-lighter border border-gray-800 rounded-2xl">
                <Settings className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-white font-bold">{car.transmission}</p>
                <p className="text-gray-500 text-xs uppercase">Gearbox</p>
              </div>
            </div>

            {/* Features/Inclusions */}
            <div className="space-y-6 pt-4">
              <h3 className="text-xl font-bold font-heading">Rental Includes:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 text-gray-400 bg-dark-lighter p-3 rounded-xl border border-white/5">
                  <Shield className="w-5 h-5 text-primary" /> 
                  <span className="text-sm">Comprehensive Insurance</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400 bg-dark-lighter p-3 rounded-xl border border-white/5">
                  <Zap className="w-5 h-5 text-primary" /> 
                  <span className="text-sm">24/7 Roadside Support</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400 bg-dark-lighter p-3 rounded-xl border border-white/5">
                  <Wind className="w-5 h-5 text-primary" /> 
                  <span className="text-sm">Climate Control</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400 bg-dark-lighter p-3 rounded-xl border border-white/5">
                  <Radio className="w-5 h-5 text-primary" /> 
                  <span className="text-sm">Premium Audio System</span>
                </div>
              </div>
            </div>

            {/* Technical Specifications Table */}
            <div className="space-y-6 pt-8 border-t border-gray-800">
              <h3 className="text-xl font-bold font-heading">Technical Specs</h3>
              <div className="grid grid-cols-2 gap-y-4 text-sm">
                <div className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Manufacturer</div>
                <div className="text-white font-medium text-right">{car.brand}</div>
                
                <div className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Model Year</div>
                <div className="text-white font-medium text-right">{car.year || '2023/24'}</div>
                
                <div className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Engine</div>
                <div className="text-white font-medium text-right">{car.engine || '1.5L Turbocharged'}</div>
                
                <div className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Drivetrain</div>
                <div className="text-white font-medium text-right">{car.drivetrain || 'Front-Wheel Drive'}</div>

                <div className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Safety Rating</div>
                <div className="text-white font-medium text-right flex items-center justify-end gap-1">
                  <Star className="w-3 h-3 text-accent" fill="currentColor" />
                  <Star className="w-3 h-3 text-accent" fill="currentColor" />
                  <Star className="w-3 h-3 text-accent" fill="currentColor" />
                  <Star className="w-3 h-3 text-accent" fill="currentColor" />
                  <Star className="w-3 h-3 text-accent" fill="currentColor" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Vehicles Section */}
        {similarCars.length > 0 && (
          <div className="mt-32">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-4xl font-bold font-heading mb-4">Similar Vehicles</h2>
                <p className="text-gray-500 max-w-xl">Explore other premium rides in our fleet that match your current selection.</p>
              </div>
              <Link to="/cars" className="text-primary font-bold hover:underline mb-2">View All Fleet</Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {similarCars.map((similarCar, index) => (
                <CarCard key={similarCar.id} car={similarCar} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default CarDetail;
