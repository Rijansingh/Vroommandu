import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { Heart, Shield, Users, MapPin, Globe, Award, Sparkles, Building2 } from 'lucide-react';

const About = () => {
  const providers = [
    { name: "Himalayan Drives", desc: "Specializing in rugged terrain and off-road expeditions across Mustang and Manang." },
    { name: "Vajra Fleet", desc: "Luxury city cruisers and executive sedans for the modern Kathmandu traveler." },
    { name: "Zenith Car Rentals", desc: "Eco-friendly hybrids and reliable family SUVs for suburban comfort." },
    { name: "Durbar Car Services", desc: "Premium chauffeur-driven experiences for diplomats and high-profile events." }
  ];

  const stats = [
    { icon: <Users className="w-8 h-8 text-primary" />, label: "Happy Travelers", value: "10,000+" },
    { icon: <Shield className="w-8 h-8 text-primary" />, label: "Safety Rating", value: "100%" },
    { icon: <MapPin className="w-8 h-8 text-primary" />, label: "Locations", value: "50+" },
    { icon: <Heart className="w-8 h-8 text-primary" />, label: "Years Experience", value: "15+" },
  ];

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold font-heading mb-6"
          >
            About <span className="text-primary">Vroommandu</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-3xl mx-auto"
          >
            Redefining premium vehicle rentals in the heart of the Himalayas. We blend 
            unrivaled luxury with the timeless warmth of Nepali hospitality.
          </motion.p>
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-0"></div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-gray-800 bg-dark-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl border border-gray-800 bg-dark hover:border-primary/30 transition-colors"
              >
                <div className="flex justify-center mb-4">{stat.icon}</div>
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-500 text-sm uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold font-heading mb-6">Our Legacy</h2>
            <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
              <p>
                From our humble beginnings with a handful of SUVs in Kathmandu, Vroommandu has 
                evolved into the pinnacle of high-end vehicle rentals in Nepal. We recognized 
                that the journey across our majestic mountain roads is more than just transit—it is 
                a story in the making.
              </p>
              <p>
                Our core mission is to empower every traveler with the safest, most opulent, 
                and highly reliable vehicles to witness the awe-inspiring beauty of the 
                Himalayan range. Whether it's a sleek sedan for city elegance or a powerful 
                4x4 for the Mustang trail, we guarantee an exceptional experience at every turn.
              </p>
            </div>
          </div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl group">
              <img 
                src="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1000&auto=format&fit=crop" 
                alt="Himalayan Journey" 
                crossOrigin="anonymous"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 pt-20 bg-gradient-to-t from-dark to-transparent">
                <p className="text-white/60 text-[10px] font-bold uppercase tracking-[0.3em]">The Vroommandu Experience</p>
              </div>
            </div>
            
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-0 animate-pulse"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl -z-0 animate-pulse delay-700"></div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-primary p-8 rounded-3xl shadow-2xl z-20 hidden md:block border border-white/10"
            >
              <p className="text-white font-bold text-3xl font-heading leading-none">15+</p>
              <p className="text-white/80 text-[10px] uppercase tracking-widest font-bold mt-1">Years of</p>
              <p className="text-white/80 text-[10px] uppercase tracking-widest font-bold">Excellence</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Service Network Section */}
      <section className="py-24 bg-dark-lighter border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6"
            >
              <Globe className="w-3 h-3" /> Global Standards, Local Expertise
            </motion.div>
            <h2 className="text-4xl font-bold font-heading mb-4 text-white">Our Service Network</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Vroommandu collaborates with specialized local providers to bring you the highest 
              standard of vehicle rentals across Nepal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {providers.map((provider, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-[2rem] bg-dark border border-white/5 hover:border-primary/30 transition-all hover:shadow-2xl hover:shadow-primary/5"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{provider.name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-6">{provider.desc}</p>
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary/60 group-hover:text-primary transition-colors">
                  Official Partner <Award className="w-3 h-3" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default About;
