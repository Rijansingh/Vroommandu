import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CarCard from '../components/CarCard';
import RecommendedCars from '../components/RecommendedCars';
import Footer from '../components/Footer';
import carsData from '../../../database/cars.json';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home = () => {
  // Get top featured cars (Luxury ones first)
  const featuredCars = [...carsData]
    .sort((a, b) => (b.idealUser.includes("Luxury") ? 1 : 0) - (a.idealUser.includes("Luxury") ? 1 : 0))
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      <Hero />
      
      {/* Featured Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold font-heading mb-2">Featured Vehicles</h2>
            <p className="text-gray-400">Top picks for your Kathmandu adventure</p>
          </div>
          <Link to="/cars" className="text-primary hover:text-white transition-colors flex items-center gap-2 font-medium">
            View All Cars <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCars.map((car, index) => (
            <CarCard key={car.id} car={car} index={index} />
          ))}
        </div>
      </section>

      {/* Recommendation Section */}
      <RecommendedCars />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
