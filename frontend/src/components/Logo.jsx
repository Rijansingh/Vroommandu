import { motion } from 'framer-motion';

const Logo = ({ className = "h-8" }) => {
  return (
    <div className={`flex items-center gap-3 group ${className}`}>
      <div className="relative">
        {/* Animated Background Glow */}
        <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full group-hover:bg-primary/40 transition-all duration-500"></div>
        
        {/* Custom SVG Logo Mark */}
        <svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10 relative z-10 drop-shadow-2xl"
        >
          {/* Main "V" shape styled like a road/hood */}
          <motion.path
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            d="M20 30L50 80L80 30"
            stroke="url(#logo-gradient)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* Speed lines */}
          <motion.path
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            d="M15 45H35"
            stroke="#9B1C1C"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <motion.path
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            d="M10 60H30"
            stroke="#9B1C1C"
            strokeWidth="6"
            strokeLinecap="round"
          />

          <defs>
            <linearGradient id="logo-gradient" x1="20" y1="30" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop stopColor="#9B1C1C" />
              <stop offset="1" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span className="font-heading font-black text-2xl tracking-tighter text-white group-hover:text-primary transition-colors">
          VROOM<span className="text-primary group-hover:text-white transition-colors">MANDU</span>
        </span>
        <span className="text-[8px] uppercase tracking-[0.4em] font-bold text-gray-500 mt-0.5">
          Drive Nepal Your Way
        </span>
      </div>
    </div>
  );
};

export default Logo;
