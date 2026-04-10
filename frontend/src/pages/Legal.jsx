import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';

const Legal = () => {
  const { pathname } = useLocation();
  const isTerms = pathname === '/terms';

  const content = isTerms ? {
    title: 'Terms of Service',
    description: 'Please read our terms carefully before using Vroommandu.',
    sections: [
      {
        title: '1. Rental Requirements',
        text: 'All drivers must be at least 21 years of age and hold a valid Nepali or International driving license. A minimum of 2 years of driving experience is required for SUV and luxury rentals.'
      },
      {
        title: '2. Insurance Coverage',
        text: 'Our vehicles are fully insured. However, in the event of an accident caused by negligence or violation of traffic laws, the renter is liable for the insurance deductible amount and any damages not covered by the policy.'
      },
      {
        title: '3. Fuel Policy',
        text: 'All rentals are provided with a full tank and must be returned with a full tank. Failure to do so will result in a refueling charge based on current market rates.'
      }
    ]
  } : {
    title: 'Privacy Policy',
    description: 'We value your privacy and are committed to protecting your personal data.',
    sections: [
      {
        title: '1. Data Collection',
        text: 'We collect personal information such as your name, contact details, and driving license information solely for the purpose of processing your vehicle rental.'
      },
      {
        title: '2. Data Usage',
        text: 'Your data is used to verify your identity, process payments, and communicate regarding your rental. We do not sell or share your personal information with third parties for marketing purposes.'
      },
      {
        title: '3. Security',
        text: 'We implement industry-standard security measures to protect your data from unauthorized access or disclosure during the booking process.'
      }
    ]
  };

  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      
      <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-dark-lighter border border-white/5 rounded-[2rem] p-8 md:p-12 shadow-2xl"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-gradient">{content.title}</h1>
          <p className="text-gray-400 text-lg mb-12">{content.description}</p>
          
          <div className="space-y-12">
            {content.sections.map((section, idx) => (
              <div key={idx} className="space-y-4">
                <h2 className="text-xl font-bold text-primary flex items-center gap-3 uppercase tracking-widest">
                  <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-sm">{idx + 1}</span>
                  {section.title}
                </h2>
                <p className="text-gray-400 leading-relaxed pl-11">
                  {section.text}
                </p>
              </div>
            ))}
          </div>
          
          <div className="mt-16 pt-8 border-t border-gray-800 text-sm text-gray-500 italic">
            Last updated: February 26, 2026
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default Legal;
