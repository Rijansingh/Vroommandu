import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import CarCard from './CarCard';
import { Sparkles } from 'lucide-react';
import carsData from '../../../database/cars.json';

const RecommendedCars = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        // Try to fetch from backend if it's alive, but don't log error if it fails
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 1000); // 1s timeout

        const response = await fetch('http://localhost:8080/api/recommendations', { signal: controller.signal })
          .catch(() => ({ ok: false })); // Silently catch fetch errors

        clearTimeout(timeoutId);

        if (response.ok) {
          const data = await response.json();
          setRecommendations(data);
        } else {
          // Fallback to local data
          setRecommendations(carsData.filter(car => car.availability === 'Available').slice(0, 4));
        }
      } catch (error) {
        // Silent fallback
        setRecommendations(carsData.filter(car => car.availability === 'Available').slice(0, 4));
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, []);

  if (loading) return null;
  if (recommendations.length === 0) return null;

  return (
    <section className="py-20 bg-dark-lighter relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-primary/20 p-3 rounded-2xl text-primary">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-3xl font-bold font-heading text-white">Recommended for You</h2>
            <p className="text-gray-400">Smart AI picks based on popular demand and availability.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {recommendations.map((car, index) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <CarCard car={car} index={index} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecommendedCars;
