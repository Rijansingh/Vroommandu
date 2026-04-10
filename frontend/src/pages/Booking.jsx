import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import carsData from '../../../database/cars.json';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, CreditCard, CheckCircle, ChevronRight, ChevronLeft, MapPin, Mail, Phone, Wallet, Smartphone, Banknote, ShieldCheck, Loader2 } from 'lucide-react';

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = carsData.find(c => c.id === parseInt(id));
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('unpaid');
  const [transactionId, setTransactionId] = useState('');
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    pickupLocation: 'Sankhu, Kathmandu',
    fullName: '',
    email: '',
    phone: '',
    paymentMethod: 'Khalti',
    serviceType: car?.availableServices?.includes('Self-Drive') ? 'Self-Drive' : 'Chauffeur'
  });

  if (!car) return <div className="text-white">Car not found</div>;

  const calculateDuration = () => {
    if (!formData.startDate || !formData.endDate) return 1;
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays || 1;
  };

  const duration = calculateDuration();
  const servicePremium = formData.serviceType === 'Chauffeur' ? 1500 : 0;
  const totalPrice = duration * (car.pricePerDay + servicePremium);

  const validateStep = () => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.startDate) newErrors.startDate = 'Required';
      if (!formData.endDate) newErrors.endDate = 'Required';
      if (new Date(formData.endDate) < new Date(formData.startDate)) {
        newErrors.endDate = 'Cannot be before pickup';
      }
    } else if (step === 2) {
      if (!formData.fullName) newErrors.fullName = 'Required';
      if (!formData.email) newErrors.email = 'Required';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
      if (!formData.phone) newErrors.phone = 'Required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) setStep(s => s + 1);
  };
  const handleBack = () => setStep(s => s - 1);
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Smooth transition to Success after simulation
    const simulateTime = formData.paymentMethod === 'Cash' ? 2000 : 3000;
    
    setTimeout(() => {
      setPaymentStatus(formData.paymentMethod === 'Cash' ? 'pending' : 'completed');
      setTransactionId((formData.paymentMethod === 'Cash' ? 'CASH-' : 'TXN-') + Math.random().toString(36).substr(2, 9).toUpperCase());
      setIsProcessing(false);
      setStep(4);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, simulateTime);
  };

  const steps = [
    { id: 1, title: 'Trip Details', icon: <Calendar className="w-5 h-5" /> },
    { id: 2, title: 'Personal Info', icon: <User className="w-5 h-5" /> },
    { id: 3, title: 'Payment', icon: <CreditCard className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      
      <div className="pt-24 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Stepper */}
        {step < 4 && (
          <div className="flex justify-between mb-16 relative max-w-2xl mx-auto">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-800 -translate-y-1/2 z-0"></div>
            {steps.map((s) => (
              <div key={s.id} className="relative z-10 flex flex-col items-center">
                <motion.div 
                  animate={{ 
                    scale: step === s.id ? 1.2 : 1,
                    backgroundColor: step >= s.id ? '#9B1C1C' : '#111827',
                    borderColor: step >= s.id ? '#9B1C1C' : '#374151'
                  }}
                  className="w-12 h-12 rounded-2xl flex items-center justify-center border-2 transition-all shadow-xl"
                >
                  {step > s.id ? <CheckCircle className="w-6 h-6 text-white" /> : 
                   <div className={step === s.id ? 'text-white' : 'text-gray-500'}>{s.icon}</div>}
                </motion.div>
                <span className={`mt-3 text-[10px] font-bold uppercase tracking-[0.2em] ${step >= s.id ? 'text-primary' : 'text-gray-500'}`}>
                  {s.title}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form Area */}
          <div className="lg:col-span-2">
            <div className="bg-dark-lighter border border-white/5 rounded-[2rem] overflow-hidden shadow-2xl">
                <AnimatePresence mode="wait">
                  {isProcessing ? (
                    <motion.div 
                      key="processing"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="p-12 min-h-[400px] flex flex-col items-center justify-center text-center bg-dark-lighter"
                    >
                      <div className="relative mb-8">
                        <div className="w-20 h-20 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <ShieldCheck className="w-8 h-8 text-primary animate-pulse" />
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold mb-3">
                        {formData.paymentMethod === 'Cash' ? 'Confirming Order...' : `Verifying ${formData.paymentMethod}...`}
                      </h3>
                      <p className="text-gray-400 max-w-xs mx-auto text-sm">
                        Please wait while we secure your booking. Do not refresh this page.
                      </p>
                    </motion.div>
                  ) : (
                    <>
                      {step === 1 && (
                        <motion.div 
                          key="step1"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="p-8 md:p-12"
                        >
                          <div className="mb-10">
                            <h2 className="text-3xl font-bold font-heading mb-2">Trip Details</h2>
                            <p className="text-gray-400">When and where would you like to start?</p>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest flex justify-between">
                                Pickup Date {errors.startDate && <span className="text-primary text-[10px] lowercase italic">{errors.startDate}</span>}
                              </label>
                              <div className="relative">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                                <input 
                                  type="date" 
                                  className={`w-full bg-dark border ${errors.startDate ? 'border-primary' : 'border-gray-700'} rounded-xl py-4 pl-12 pr-6 focus:border-primary focus:bg-dark-lighter outline-none transition-all`}
                                  value={formData.startDate}
                                  onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                                />
                              </div>
                            </div>
                            <div className="space-y-3">
                              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest flex justify-between">
                                Return Date {errors.endDate && <span className="text-primary text-[10px] lowercase italic">{errors.endDate}</span>}
                              </label>
                              <div className="relative">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                                <input 
                                  type="date" 
                                  className={`w-full bg-dark border ${errors.endDate ? 'border-primary' : 'border-gray-700'} rounded-xl py-4 pl-12 pr-6 focus:border-primary focus:bg-dark-lighter outline-none transition-all`}
                                  value={formData.endDate}
                                  onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                                />
                              </div>
                            </div>
                            <div className="md:col-span-2 space-y-3">
                              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest">Pickup Location</label>
                              <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                                <select 
                                  className="w-full bg-dark border border-gray-700 rounded-xl py-4 pl-12 pr-10 focus:border-primary focus:bg-dark-lighter outline-none appearance-none transition-all"
                                  value={formData.pickupLocation}
                                  onChange={(e) => setFormData({...formData, pickupLocation: e.target.value})}
                                >
                                  <option>Sankhu, Kathmandu</option>
                                  <option>Tribhuvan International Airport</option>
                                  <option>Thamel, Kathmandu</option>
                                  <option>Lazimpat, Kathmandu</option>
                                  <option>Boudha, Kathmandu</option>
                                  <option>Patan, Lalitpur</option>
                                  <option>Bhaktapur Durbar Square</option>
                                  <option>Pokhara Lakeside (Branch)</option>
                                </select>
                                <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 rotate-90 pointer-events-none" />
                              </div>
                            </div>

                            <div className="md:col-span-2 space-y-4">
                              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest">Select Service Type</label>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {car.availableServices.map((service) => (
                                  <button
                                    key={service}
                                    type="button"
                                    onClick={() => setFormData({...formData, serviceType: service})}
                                    className={`flex items-center justify-between p-5 rounded-2xl border transition-all ${
                                      formData.serviceType === service 
                                        ? 'border-primary bg-primary/5 text-white shadow-lg' 
                                        : 'border-gray-800 bg-dark text-gray-500 hover:border-gray-700'
                                    }`}
                                  >
                                    <div className="flex items-center gap-4">
                                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${formData.serviceType === service ? 'bg-primary text-white' : 'bg-gray-800 text-gray-500'}`}>
                                        {service === 'Self-Drive' ? <Smartphone className="w-5 h-5" /> : <User className="w-5 h-5" />}
                                      </div>
                                      <div className="text-left">
                                        <p className="font-bold text-sm uppercase tracking-wider">{service}</p>
                                        <p className="text-[10px] opacity-60">
                                          {service === 'Self-Drive' ? 'Drive it yourself' : 'Professional Driver (+ NPR 1500/day)'}
                                        </p>
                                      </div>
                                    </div>
                                    {formData.serviceType === service && <CheckCircle className="w-5 h-5 text-primary" />}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                          <div className="mt-12 flex justify-end">
                            <button onClick={handleNext} className="btn-primary px-12">
                              Continue <ChevronRight className="w-5 h-5" />
                            </button>
                          </div>
                        </motion.div>
                      )}

                      {step === 2 && (
                        <motion.div 
                          key="step2"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="p-8 md:p-12"
                        >
                          <div className="mb-10">
                            <h2 className="text-3xl font-bold font-heading mb-2">Personal Info</h2>
                            <p className="text-gray-400">Tell us who&apos;s driving</p>
                          </div>

                          <div className="space-y-6">
                            <div className="space-y-2">
                              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest flex justify-between">
                                Full Name {errors.fullName && <span className="text-primary text-[10px] lowercase italic">{errors.fullName}</span>}
                              </label>
                              <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                                <input 
                                  type="text" 
                                  placeholder="John Doe"
                                  className={`w-full bg-dark border ${errors.fullName ? 'border-primary' : 'border-gray-700'} rounded-xl py-4 pl-12 pr-6 focus:border-primary focus:bg-dark-lighter outline-none transition-all`}
                                  value={formData.fullName}
                                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                                />
                              </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div className="space-y-2">
                                <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest flex justify-between">
                                  Email Address {errors.email && <span className="text-primary text-[10px] lowercase italic">{errors.email}</span>}
                                </label>
                                <div className="relative">
                                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                                  <input 
                                    type="email" 
                                    placeholder="john@example.com"
                                    className={`w-full bg-dark border ${errors.email ? 'border-primary' : 'border-gray-700'} rounded-xl py-4 pl-12 pr-6 focus:border-primary focus:bg-dark-lighter outline-none transition-all`}
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                  />
                                </div>
                              </div>
                              <div className="space-y-2">
                                <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest flex justify-between">
                                  Phone Number {errors.phone && <span className="text-primary text-[10px] lowercase italic">{errors.phone}</span>}
                                </label>
                                <div className="relative">
                                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                                  <input 
                                    type="tel" 
                                    placeholder="+977"
                                    className={`w-full bg-dark border ${errors.phone ? 'border-primary' : 'border-gray-700'} rounded-xl py-4 pl-12 pr-6 focus:border-primary focus:bg-dark-lighter outline-none transition-all`}
                                    value={formData.phone}
                                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="mt-12 flex justify-between">
                            <button onClick={handleBack} className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors font-bold">
                              <ChevronLeft className="w-5 h-5" /> Back
                            </button>
                            <button onClick={handleNext} className="btn-primary px-12">
                              Continue <ChevronRight className="w-5 h-5" />
                            </button>
                          </div>
                        </motion.div>
                      )}

                      {step === 3 && (
                        <motion.div 
                          key="step3"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="p-8 md:p-12"
                        >
                          <div className="mb-10">
                            <h2 className="text-3xl font-bold font-heading mb-2">Final Step</h2>
                            <p className="text-gray-400">Choose your preferred payment method</p>
                          </div>
                          
                          <div className="space-y-8">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                              {[
                                { 
                                  name: 'Khalti', 
                                  color: 'bg-[#5C2D91]', 
                                  hoverColor: 'hover:border-[#5C2D91]/50', 
                                  icon: (
                                    <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
                                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.5 14h-2.1l-2.9-4.1V16H9.4V8h2.1v3.4L14.4 8h2.1l-3.3 4.5 3.3 3.5z"/>
                                    </svg>
                                  )
                                },
                                { 
                                  name: 'eSewa', 
                                  color: 'bg-[#60BB46]', 
                                  hoverColor: 'hover:border-[#60BB46]/50', 
                                  icon: (
                                    <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
                                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14h-2v-2h2v2zm0-4h-2V7h2v5z"/>
                                    </svg>
                                  )
                                },
                                { 
                                  name: 'Cash', 
                                  color: 'bg-primary', 
                                  hoverColor: 'hover:border-primary/50', 
                                  icon: <Banknote className="w-8 h-8" /> 
                                }
                              ].map((method) => (
                                <button 
                                  key={method.name}
                                  type="button"
                                  onClick={() => setFormData({...formData, paymentMethod: method.name})}
                                  className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 relative overflow-hidden group ${
                                    formData.paymentMethod === method.name 
                                      ? `border-primary bg-primary/10 text-white shadow-lg shadow-primary/20 scale-[1.02]` 
                                      : `border-gray-800 bg-dark text-gray-500 ${method.hoverColor} hover:bg-dark-lighter`
                                  }`}
                                >
                                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-1 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                                    formData.paymentMethod === method.name ? `${method.color} text-white shadow-xl shadow-black/40` : 'bg-gray-800/50'
                                  }`}>
                                    {method.icon}
                                  </div>
                                  <span className={`font-bold tracking-wide transition-colors ${formData.paymentMethod === method.name ? 'text-white' : 'group-hover:text-gray-300'}`}>
                                    {method.name}
                                  </span>
                                  {formData.paymentMethod === method.name && (
                                    <motion.div 
                                      layoutId="activeMethodMarker"
                                      initial={{ opacity: 0, scale: 0.5 }}
                                      animate={{ opacity: 1, scale: 1 }}
                                      className="absolute top-3 right-3"
                                    >
                                      <div className="bg-primary text-white p-1 rounded-full shadow-lg">
                                        <CheckCircle className="w-3 h-3" fill="currentColor" stroke="none" />
                                      </div>
                                    </motion.div>
                                  )}
                                  {formData.paymentMethod === method.name && (
                                    <div className={`absolute -bottom-4 -right-4 w-12 h-12 ${method.color} opacity-20 blur-2xl rounded-full`}></div>
                                  )}
                                </button>
                              ))}
                            </div>

                            <div className="bg-primary/5 border border-primary/20 p-6 rounded-2xl">
                              <div className="flex gap-4">
                                <CheckCircle className="w-6 h-6 text-primary shrink-0" />
                                <p className="text-sm text-gray-300 leading-relaxed">
                                  {formData.paymentMethod === 'Cash' 
                                    ? "You've chosen to pay on pickup. Our team will contact you shortly to confirm the details."
                                    : `You will be securely redirected for ${formData.paymentMethod} authentication.`
                                  } By confirming, you agree to Vroommandu&apos;s rental terms.
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="mt-12 flex justify-between">
                            <button 
                              onClick={handleBack} 
                              className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors font-bold"
                            >
                              <ChevronLeft className="w-5 h-5" /> Back
                            </button>
                            <button 
                              onClick={handleSubmit} 
                              className="btn-primary px-12 min-w-[200px]"
                            >
                              {formData.paymentMethod === 'Cash' ? 'Confirm Booking' : `Pay with ${formData.paymentMethod}`}
                            </button>
                          </div>
                        </motion.div>
                      )}

                      {step === 4 && (
                        <motion.div 
                          key="step4"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="p-8 md:p-12 text-center"
                        >
                          <div className="w-20 h-20 bg-primary/20 rounded-[2rem] flex items-center justify-center mx-auto mb-6 rotate-12">
                            <CheckCircle className="w-10 h-10 text-primary -rotate-12" />
                          </div>
                          <h2 className="text-4xl font-bold font-heading mb-2">Booking Confirmed!</h2>
                          <p className="text-gray-400 mb-10 max-w-sm mx-auto">
                            Thank you, <strong>{formData.fullName}</strong>. Your rental voucher has been sent to {formData.email}.
                          </p>

                          {/* Digital Receipt Card */}
                          <div className="bg-dark border border-white/5 rounded-3xl p-6 md:p-8 max-w-md mx-auto text-left shadow-2xl mb-10 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors"></div>
                            
                            <div className="flex justify-between items-start mb-8 border-b border-gray-800 pb-6">
                              <div>
                                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">Transaction ID</p>
                                <p className="text-white font-mono text-sm">{transactionId}</p>
                              </div>
                              <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                                paymentStatus === 'completed' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'
                              }`}>
                                {paymentStatus === 'completed' ? 'Payment Completed' : 'Payment Remaining'}
                              </div>
                            </div>

                            <div className="space-y-6">
                              <div className="flex gap-4">
                                <div className="w-12 h-12 bg-gray-800/50 rounded-xl flex items-center justify-center shrink-0">
                                  <MapPin className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Pickup Location</p>
                                  <p className="text-sm font-medium">{formData.pickupLocation}</p>
                                </div>
                              </div>

                              <div className="flex gap-4">
                                <div className="w-12 h-12 bg-gray-800/50 rounded-xl flex items-center justify-center shrink-0">
                                  <Calendar className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Rental Duration</p>
                                  <p className="text-sm font-medium">{formData.startDate} to {formData.endDate} ({duration} Days)</p>
                                </div>
                              </div>

                              <div className="flex gap-4">
                                <div className="w-12 h-12 bg-gray-800/50 rounded-xl flex items-center justify-center shrink-0">
                                  <ShieldCheck className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Service Type</p>
                                  <p className="text-sm font-medium">{formData.serviceType}</p>
                                </div>
                              </div>

                              <div className="flex gap-4">
                                <div className="w-12 h-12 bg-gray-800/50 rounded-xl flex items-center justify-center shrink-0">
                                  <CreditCard className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Payment Details</p>
                                  <p className="text-sm font-medium">{formData.paymentMethod} • NPR {totalPrice.toLocaleString()}</p>
                                </div>
                              </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-gray-800 flex items-center justify-between">
                              <span className="text-xs text-gray-500">Booking Status</span>
                              <span className="text-xs font-bold text-primary uppercase tracking-widest">Active</span>
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button 
                              onClick={() => navigate('/cars')}
                              className="btn-primary px-10"
                            >
                              Browse More Cars
                            </button>
                            <button 
                              onClick={() => window.print()}
                              className="btn-secondary px-10 border-gray-700 text-gray-300"
                            >
                              Download Voucher
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </>
                  )}
                </AnimatePresence>
            </div>
          </div>

          {/* Sidebar Summary */}
          {step < 4 && (
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="bg-dark-lighter border border-white/5 rounded-[2rem] p-8 shadow-2xl">
                  <h3 className="text-xl font-bold font-heading mb-6">Booking Summary</h3>
                  
                  <div className="flex items-center gap-4 mb-8">
                    <img src={car.images.front} className="w-24 h-16 object-cover rounded-xl" alt="" />
                    <div>
                      <h4 className="font-bold">{car.brand} {car.model}</h4>
                      <p className="text-xs text-gray-500 uppercase tracking-widest">{car.type}</p>
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Pickup</span>
                      <span className="text-white font-medium">{formData.pickupLocation.split(',')[0]}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Duration</span>
                      <span className="text-white font-medium">{duration} {duration === 1 ? 'Day' : 'Days'}</span>
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-gray-800 pt-6">
                    <div className="flex justify-between text-gray-400 text-sm">
                      <span>Daily Rate x {duration} {duration === 1 ? 'Day' : 'Days'}</span>
                      <span>NPR {car.pricePerDay.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-end pt-2">
                      <div className="space-y-1">
                        <span className="text-gray-500 text-sm">Total Amount</span>
                        <div className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md w-fit ${
                          formData.paymentMethod === 'Cash' ? 'bg-yellow-500/10 text-yellow-500' : 'bg-green-500/10 text-green-500'
                        }`}>
                          {formData.paymentMethod === 'Cash' ? 'Pay on Arrival' : 'Pay via Gateway'}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary leading-none">NPR {totalPrice.toLocaleString()}</p>
                        <p className="text-[10px] text-gray-500 uppercase mt-1">Inclusive of all taxes</p>
                      </div>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => window.open('https://wa.me/9779800000000', '_blank')}
                  className="w-full bg-primary/10 border border-primary/20 rounded-2xl p-4 flex items-center gap-3 hover:bg-primary/20 transition-all group"
                >
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                  <span className="text-xs font-bold text-primary uppercase tracking-widest">Live Support Available</span>
                  <ChevronRight className="w-4 h-4 text-primary ml-auto group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Booking;
