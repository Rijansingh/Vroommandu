import { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import CarCard from '../components/CarCard';
import Footer from '../components/Footer';
import carsData from '../../../database/cars.json';
import { Filter } from 'lucide-react';

const CarListing = () => {
  const location = useLocation();
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [sortBy, setSortBy] = useState('Default');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const brand = params.get('brand');
    const type = params.get('type');
    const sort = params.get('sort');

    if (brand) setSelectedBrand(brand);
    if (type) setSelectedType(type);
    if (sort) setSortBy(sort);
  }, [location.search]);

  const brands = ['All', ...new Set(carsData.map(car => car.brand))];
  const types = ['All', ...new Set(carsData.map(car => car.type))];

  const filteredCars = useMemo(() => {
    let result = carsData
      .filter(car => {
        const brandMatch = selectedBrand === 'All' || car.brand === selectedBrand;
        const typeMatch = selectedType === 'All' || car.type === selectedType;
        return brandMatch && typeMatch;
      });

    if (sortBy === 'Price: Low to High') {
      result.sort((a, b) => a.pricePerDay - b.pricePerDay);
    } else if (sortBy === 'Price: High to Low') {
      result.sort((a, b) => b.pricePerDay - a.pricePerDay);
    } else {
      // Default: Show available cars first, then sort by ID
      result.sort((a, b) => {
        if (a.availability === 'Available' && b.availability !== 'Available') return -1;
        if (a.availability !== 'Available' && b.availability === 'Available') return 1;
        return a.id - b.id;
      });
    }
    
    return result;
  }, [selectedBrand, selectedType, sortBy]);

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      
      <div className="pt-24 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
          <div>
            <h1 className="text-4xl font-bold font-heading mb-2">Our Premium Fleet</h1>
            <p className="text-gray-400">Choose the perfect ride for your Nepal journey</p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 items-center bg-dark-lighter p-2 rounded-2xl border border-white/5">
            <div className="flex items-center gap-2 text-primary font-bold px-4 py-2 uppercase text-[10px] tracking-widest">
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </div>
            
            <div className="relative">
              <select 
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="bg-dark border border-gray-800 text-white rounded-xl px-4 py-2.5 pr-10 focus:outline-none focus:border-primary transition-all appearance-none text-sm font-medium"
              >
                {brands.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
              </div>
            </div>

            <div className="relative">
              <select 
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="bg-dark border border-gray-800 text-white rounded-xl px-4 py-2.5 pr-10 focus:outline-none focus:border-primary transition-all appearance-none text-sm font-medium"
              >
                {types.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
              </div>
            </div>

            <div className="h-6 w-px bg-gray-800 hidden sm:block mx-2"></div>

            <div className="relative">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-dark border border-gray-800 text-white rounded-xl px-4 py-2.5 pr-10 focus:outline-none focus:border-primary transition-all appearance-none text-sm font-medium"
              >
                <option>Default</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
              </div>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCars.map((car, index) => (
            <CarCard key={car.id} car={car} index={index} />
          ))}
        </div>

        {filteredCars.length === 0 && (
          <div className="text-center py-32 bg-dark-lighter rounded-[2rem] border border-white/5">
            <div className="w-20 h-20 bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Filter className="w-10 h-10 text-gray-500" />
            </div>
            <h3 className="text-2xl font-bold mb-2">No cars found</h3>
            <p className="text-gray-500 mb-8">Try adjusting your filters to find your perfect ride.</p>
            <button 
              onClick={() => {setSelectedBrand('All'); setSelectedType('All')}}
              className="btn-secondary mx-auto"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default CarListing;
