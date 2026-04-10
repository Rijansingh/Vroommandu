import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, Lock, ChevronRight, ArrowLeft, ShieldCheck, Car, Briefcase, UserCheck, Camera } from 'lucide-react';
import Logo from '../components/Logo';
import { useAuth } from '../hooks/useAuth';
import { generateAvatar, getStableFallback } from '../utils/avatar';

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(false);
  const [avatarSeed, setAvatarSeed] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    role: 'Customer',
    gender: 'Male' // Default gender
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Use centralized avatar generation logic with seed
    const avatarUrl = generateAvatar(formData.email, formData.gender, avatarSeed);

    // Simulate API registration/login
    const userData = {
      id: Date.now(),
      fullName: formData.fullName || (formData.email.split('@')[0]),
      email: formData.email,
      role: formData.role,
      gender: formData.gender,
      avatar: avatarUrl,
      avatarSeed: avatarSeed
    };

    login(userData);
    alert(isLogin ? `Welcome back, ${userData.fullName}!` : `Account created as ${formData.role}!`);
    navigate('/cars');
  };

  const randomizeAvatar = () => {
    const newSeed = Math.floor(Math.random() * 10000);
    setAvatarSeed(newSeed);
  };

  return (
    <div className="min-h-screen bg-dark flex flex-col lg:flex-row overflow-hidden">
      {/* Left: Brand & Image Section */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-dark-lighter items-center justify-center p-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000&auto=format&fit=crop" 
            alt="Luxury Car" 
            className="w-full h-full object-cover opacity-20 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-dark"></div>
        </div>

        <div className="relative z-10 max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Logo className="mb-12 scale-150 origin-left" />
            <h1 className="text-6xl font-black font-heading leading-tight mb-6 text-gradient">
              {isLogin ? "Welcome Back to the Elite Fleet." : "Join the Elite Fleet in Nepal."}
            </h1>
            <p className="text-gray-400 text-xl leading-relaxed mb-12">
              {isLogin 
                ? "Your next adventure is just a login away. Access your premium dashboard and book your dream ride." 
                : "Experience the ultimate freedom on Nepali roads. Register today to access our exclusive collection of premium vehicles."}
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-[2rem]">
                <ShieldCheck className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-bold text-white mb-1">Secure</h3>
                <p className="text-gray-500 text-xs uppercase tracking-widest">End-to-end Encrypted</p>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-[2rem]">
                <Car className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-bold text-white mb-1">Premium</h3>
                <p className="text-gray-500 text-xs uppercase tracking-widest">Luxury Experience</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right: Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 lg:p-24 relative">
        {/* Mobile Logo */}
        <div className="absolute top-8 left-8 lg:hidden">
          <Logo />
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-10">
            <h2 className="text-4xl font-bold font-heading mb-2">
              {isLogin ? "Login" : "Create Account"}
            </h2>
            <p className="text-gray-500">
              {isLogin ? "Enter your credentials to continue" : "Join Vroommandu and start your journey"}
            </p>
          </div>

          {!isLogin && (
            <div className="mb-8 p-6 bg-dark-lighter border border-white/5 rounded-3xl flex items-center gap-6">
              <div className="relative">
                <img 
                  src={generateAvatar(formData.email || 'guest', formData.gender, avatarSeed)} 
                  alt="Avatar Preview" 
                  crossOrigin="anonymous"
                  key={avatarSeed}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = getStableFallback(formData.fullName || 'Guest', formData.gender);
                  }}
                  className="w-16 h-16 rounded-2xl bg-dark border-2 border-primary/20 shadow-lg object-cover"
                />
                <button 
                  type="button"
                  onClick={randomizeAvatar}
                  title="Change Look"
                  className="absolute -bottom-1 -right-1 bg-primary p-1 rounded-md border-2 border-dark-lighter hover:scale-110 active:scale-95 transition-all group/btn"
                >
                  <Camera className="w-2.5 h-2.5 text-white group-hover/btn:rotate-12 transition-transform" />
                </button>
              </div>
              <div>
                <p className="text-white font-bold text-sm">Avatar Preview</p>
                <p className="text-gray-500 text-[9px] uppercase tracking-widest mt-0.5">Click camera to randomize</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div
                  key="register-fields"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <label className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] ml-1">Full Name</label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
                      <input 
                        type="text" 
                        placeholder="John Doe"
                        required={!isLogin}
                        className="w-full bg-dark-lighter border border-gray-800 rounded-2xl py-4 pl-12 pr-6 focus:border-primary outline-none transition-all focus:bg-dark-lighter/50"
                        value={formData.fullName}
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] ml-1">Phone Number</label>
                    <div className="relative group">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
                      <input 
                        type="tel" 
                        placeholder="+977"
                        required={!isLogin}
                        className="w-full bg-dark-lighter border border-gray-800 rounded-2xl py-4 pl-12 pr-6 focus:border-primary outline-none transition-all focus:bg-dark-lighter/50"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                  </div>
                   <div className="space-y-2">
                    <label className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] ml-1">Gender</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['Male', 'Female', 'Other'].map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setFormData({...formData, gender: g})}
                          className={`flex items-center justify-center p-3 rounded-xl border transition-all ${
                            formData.gender === g 
                              ? 'border-primary bg-primary/5 text-primary' 
                              : 'border-gray-800 bg-dark-lighter text-gray-500 hover:border-gray-700'
                          }`}
                        >
                          <span className="text-[10px] font-bold uppercase">{g}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] ml-1">Account Type</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { id: 'Customer', icon: <UserCheck className="w-4 h-4" /> },
                        { id: 'Driver', icon: <Briefcase className="w-4 h-4" /> },
                        { id: 'Admin', icon: <ShieldCheck className="w-4 h-4" /> }
                      ].map((role) => (
                        <button
                          key={role.id}
                          type="button"
                          onClick={() => setFormData({...formData, role: role.id})}
                          className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${
                            formData.role === role.id 
                              ? 'border-primary bg-primary/5 text-primary' 
                              : 'border-gray-800 bg-dark-lighter text-gray-500 hover:border-gray-700'
                          }`}
                        >
                          {role.icon}
                          <span className="text-[10px] font-bold uppercase">{role.id}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <label className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  required
                  className="w-full bg-dark-lighter border border-gray-800 rounded-2xl py-4 pl-12 pr-6 focus:border-primary outline-none transition-all focus:bg-dark-lighter/50"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em]">Password</label>
                {isLogin && (
                  <button type="button" className="text-primary text-[10px] font-bold uppercase tracking-widest hover:underline">Forgot?</button>
                )}
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  required
                  className="w-full bg-dark-lighter border border-gray-800 rounded-2xl py-4 pl-12 pr-6 focus:border-primary outline-none transition-all focus:bg-dark-lighter/50"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            <button type="submit" className="btn-primary w-full py-5 text-base shadow-2xl shadow-primary/20">
              {isLogin ? "Sign In" : "Create Account"}
              <ChevronRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-12 text-center">
            <p className="text-gray-500 text-sm">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-primary font-bold ml-2 hover:underline transition-all"
              >
                {isLogin ? "Register Now" : "Sign In"}
              </button>
            </p>
          </div>

          <Link 
            to="/" 
            className="mt-12 flex items-center justify-center gap-2 text-gray-600 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
