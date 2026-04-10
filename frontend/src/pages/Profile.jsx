import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../hooks/useAuth';
import { generateAvatar, getStableFallback } from '../utils/avatar';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Shield, Car, Calendar, Settings, LogOut, ChevronRight, Phone, Save, X, LayoutDashboard, Star, Bell, CreditCard, Key, MapPin, Camera, RefreshCw } from 'lucide-react';
import CameraCapture from '../components/CameraCapture';

const Profile = () => {
  const { user, logout, updateUser } = useAuth();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialTab = queryParams.get('tab') || 'dashboard';

  const [activeTab, setActiveTab] = useState(initialTab);
  const [activeSettingsSection, setActiveSettingsSection] = useState('personal');
  const [avatarSeed, setAvatarSeed] = useState(user?.avatarSeed || 0);
  const [showCamera, setShowCamera] = useState(false);
  const [capturedAvatar, setCapturedAvatar] = useState(user?.avatar || null);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get('tab');
    if (tab) setActiveTab(tab);
  }, [location.search]);

  const [editData, setEditData] = useState({
    fullName: user?.fullName || '',
    phone: user?.phone || '9800000000',
    bio: user?.bio || 'Premium member of Vroommandu since Feb 2026.',
    address: user?.address || 'Kathmandu, Nepal',
    dob: user?.dob || '1995-01-01',
    gender: user?.gender || 'Male',
    notifications: true,
    marketing: false
  });

  if (!user) return null;

  const handleUpdate = (e) => {
    e.preventDefault();
    
    // Simple validation
    if (!editData.fullName.trim()) {
      alert('Please enter your full name');
      return;
    }

    // Update avatar using centralized logic or captured image
    const avatarUrl = capturedAvatar || generateAvatar(user.email, editData.gender, avatarSeed);
    
    updateUser({ ...editData, avatar: avatarUrl, avatarSeed });
    alert('Profile updated successfully!');
  };

  const handleCameraCapture = (image) => {
    setCapturedAvatar(image);
  };

  const resetToGeneratedAvatar = () => {
    setCapturedAvatar(null);
    const newSeed = Math.floor(Math.random() * 10000);
    setAvatarSeed(newSeed);
  };

  const roleDetails = {
    Admin: {
      description: 'System Administrator with full access to fleet management and bookings.',
      stats: [
        { label: 'Manage Cars', value: '10' },
        { label: 'Active Bookings', value: '24' },
        { label: 'System Health', value: 'Good' }
      ]
    },
    Driver: {
      description: 'Professional partner driver assigned to premium customer trips.',
      stats: [
        { label: 'Trips Completed', value: '42' },
        { label: 'Rating', value: '4.9/5' },
        { label: 'Status', value: 'On Duty' }
      ]
    },
    Customer: {
      description: 'Premium member with access to Nepal\'s finest vehicle collection.',
      stats: [
        { label: 'Total Bookings', value: '3' },
        { label: 'Vroom Points', value: '1200' },
        { label: 'Member Since', value: 'Feb 2026' }
      ]
    }
  };

  const details = roleDetails[user.role] || roleDetails.Customer;

  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      
      <div className="pt-32 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Sidebar: Profile Card */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-dark-lighter border border-white/5 rounded-[2rem] p-8 text-center relative overflow-hidden shadow-2xl"
            >
              <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-primary/20 to-transparent"></div>
              
              <div className="relative z-10">
                <div className="relative inline-block mb-6">
                  <img 
                    src={user.avatar || generateAvatar(user.email, editData.gender, avatarSeed)} 
                    alt={user.fullName} 
                    crossOrigin="anonymous"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = getStableFallback(user.fullName, editData.gender);
                    }}
                    className="w-32 h-32 rounded-[2.5rem] bg-dark border-4 border-dark-lighter shadow-2xl mx-auto object-cover" 
                  />
                  <div className="absolute -bottom-2 -right-2 bg-primary p-2 rounded-xl border-4 border-dark-lighter">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                </div>
                
                <h2 className="text-3xl font-bold font-heading mb-1">{user.fullName}</h2>
                <p className="text-primary font-bold uppercase tracking-widest text-[10px] mb-6">{user.role} Account</p>
                
                <div className="space-y-2">
                  <button 
                    onClick={() => setActiveTab('dashboard')}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all group ${
                      activeTab === 'dashboard' ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' : 'bg-dark border-white/5 text-gray-500 hover:border-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <LayoutDashboard className={`w-5 h-5 ${activeTab === 'dashboard' ? 'text-white' : 'group-hover:text-primary transition-colors'}`} />
                      <span className="text-sm font-bold uppercase tracking-widest">Dashboard</span>
                    </div>
                    {activeTab === 'dashboard' && <motion.div layoutId="active-indicator" className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </button>

                  <button 
                    onClick={() => setActiveTab('settings')}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all group ${
                      activeTab === 'settings' ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' : 'bg-dark border-white/5 text-gray-500 hover:border-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <Settings className={`w-5 h-5 ${activeTab === 'settings' ? 'text-white' : 'group-hover:text-primary transition-colors'}`} />
                      <span className="text-sm font-bold uppercase tracking-widest">Settings</span>
                    </div>
                    {activeTab === 'settings' && <motion.div layoutId="active-indicator" className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </button>

                  <div className="pt-4 mt-4 border-t border-white/5">
                    <button 
                      onClick={logout}
                      className="w-full flex items-center gap-4 p-4 rounded-2xl border border-transparent text-red-500 hover:bg-red-500/10 transition-all group"
                    >
                      <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                      <span className="text-sm font-bold uppercase tracking-widest">Sign Out</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="bg-primary/5 border border-primary/20 rounded-[2rem] p-6 flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center">
                <Star className="w-6 h-6 text-primary" fill="currentColor" />
              </div>
              <div>
                <p className="text-xs font-bold text-primary uppercase tracking-widest">Verified {user.role}</p>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Status: Active</p>
              </div>
            </div>
          </div>

          {/* Main Content: Dashboard or Settings */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatePresence mode="wait">
              {activeTab === 'dashboard' ? (
                <motion.div 
                  key="dashboard"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-dark-lighter border border-white/5 rounded-[2rem] p-10 shadow-2xl"
                >
                  <div className="mb-10 text-left">
                    <h3 className="text-4xl font-bold font-heading mb-4 text-gradient">Dashboard Overview</h3>
                    <p className="text-gray-400 leading-relaxed max-w-xl">
                      {details.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
                    {details.stats.map((stat, idx) => (
                      <div key={idx} className="bg-dark p-6 rounded-[2rem] border border-white/5 hover:border-primary/30 transition-all group">
                        <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-2 text-left">{stat.label}</p>
                        <p className="text-3xl font-bold text-white group-hover:text-primary transition-colors text-left">{stat.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-6 text-left">
                    <h4 className="text-xl font-bold font-heading flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-primary" />
                      Recent Activity
                    </h4>
                    
                    <div className="space-y-4">
                      {[1, 2].map((i) => (
                        <div key={i} className="flex items-center gap-6 p-5 bg-dark rounded-2xl border border-white/5 hover:bg-white/5 transition-all group">
                          <div className="w-14 h-14 rounded-2xl bg-dark-lighter flex items-center justify-center shrink-0 border border-white/5">
                            <Car className="w-7 h-7 text-primary" />
                          </div>
                          <div className="flex-grow">
                            <p className="font-bold text-white group-hover:text-primary transition-colors">Vroommandu Session #{1024 + i}</p>
                            <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Logged in as {user.role}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-bold text-gray-300">Today</p>
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest">11:45 AM</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-12 flex justify-end">
                    <button className="flex items-center gap-2 text-primary font-bold hover:underline group">
                      View Detailed History 
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="settings"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-dark-lighter border border-white/5 rounded-[2rem] p-10 shadow-2xl"
                >
                  <div className="mb-10 text-left">
                    <h3 className="text-4xl font-bold font-heading mb-4 text-gradient">Profile Settings</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-white/5 pb-8">
                      {[
                        { id: 'personal', label: 'Personal Info', desc: 'Name & Contact', icon: <User className="w-4 h-4" /> },
                        { id: 'security', label: 'Security', desc: 'Password & 2FA', icon: <Key className="w-4 h-4" /> },
                        { id: 'billing', label: 'Billing', desc: 'Payment Methods', icon: <CreditCard className="w-4 h-4" /> },
                        { id: 'notifications', label: 'Notifications', desc: 'Alerts & Emails', icon: <Bell className="w-4 h-4" /> }
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setActiveSettingsSection(tab.id)}
                          className={`flex items-center gap-4 p-4 rounded-2xl border transition-all text-left group ${
                            activeSettingsSection === tab.id 
                              ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' 
                              : 'bg-dark border-white/5 text-gray-500 hover:border-gray-700'
                          }`}
                        >
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            activeSettingsSection === tab.id ? 'bg-white/20' : 'bg-white/5 group-hover:bg-primary/10 group-hover:text-primary'
                          }`}>
                            {tab.icon}
                          </div>
                          <div className="flex flex-col">
                            <span className="font-bold text-[10px] uppercase tracking-widest">{tab.label}</span>
                            <span className={`text-[9px] font-medium mt-0.5 ${activeSettingsSection === tab.id ? 'text-white/60' : 'text-gray-500'}`}>
                              {tab.desc}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {activeSettingsSection === 'personal' && (
                      <motion.div 
                        key="personal-view"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-10"
                      >
                        {/* Live Avatar Preview */}
                        <div className="flex flex-col items-center gap-4 p-8 bg-dark rounded-3xl border border-white/5 relative overflow-hidden group">
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
                          <div className="relative">
                            <img 
                              src={capturedAvatar || generateAvatar(user.email, editData.gender, avatarSeed)} 
                              alt="Preview" 
                              crossOrigin="anonymous"
                              key={avatarSeed + (capturedAvatar ? '-captured' : '')} 
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = getStableFallback(user.fullName, editData.gender);
                              }}
                              className="w-24 h-24 rounded-2xl bg-dark-lighter border-2 border-primary/20 shadow-xl object-cover"
                            />
                            <div className="absolute -bottom-2 -right-2 flex flex-col gap-2">
                              <button 
                                type="button"
                                onClick={() => setShowCamera(true)}
                                title="Open Camera"
                                className="bg-primary p-2.5 rounded-xl border-4 border-dark shadow-lg hover:scale-110 active:scale-90 transition-all group/btn"
                              >
                                <Camera className="w-4 h-4 text-white group-hover/btn:rotate-12 transition-transform relative z-10" />
                              </button>
                              {!capturedAvatar && (
                                <button 
                                  type="button"
                                  onClick={resetToGeneratedAvatar}
                                  title="Randomize"
                                  className="bg-white/10 p-2.5 rounded-xl border-4 border-dark shadow-lg hover:scale-110 active:scale-90 transition-all group/btn"
                                >
                                  <RefreshCw className="w-4 h-4 text-white transition-transform" />
                                </button>
                              )}
                            </div>
                          </div>
                          <div className="text-center relative z-10">
                            <p className="text-white font-bold text-sm">Profile Picture</p>
                            <p className="text-gray-500 text-[10px] uppercase tracking-widest mt-1">
                              {capturedAvatar ? 'Using captured photo' : 'Click camera to take a photo'}
                            </p>
                            {capturedAvatar && (
                              <button 
                                onClick={() => setCapturedAvatar(null)}
                                className="mt-2 text-primary text-[9px] font-bold uppercase tracking-[0.2em] hover:underline"
                              >
                                Reset to Default
                              </button>
                            )}
                          </div>
                        </div>

                        <AnimatePresence>
                          {showCamera && (
                            <CameraCapture 
                              onCapture={handleCameraCapture} 
                              onClose={() => setShowCamera(false)} 
                            />
                          )}
                        </AnimatePresence>

                        <form onSubmit={handleUpdate} className="space-y-8 text-left">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-3">
                            <label className="text-gray-400 text-[10px] font-bold uppercase tracking-widest ml-1">Full Name</label>
                            <div className="relative">
                              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
                              <input 
                                type="text" 
                                className="w-full bg-dark border border-white/5 rounded-2xl py-4 pl-12 pr-6 focus:border-primary outline-none transition-all"
                                value={editData.fullName}
                                onChange={(e) => setEditData({...editData, fullName: e.target.value})}
                              />
                            </div>
                          </div>
                          <div className="space-y-3">
                            <label className="text-gray-400 text-[10px] font-bold uppercase tracking-widest ml-1">Phone Number</label>
                            <div className="relative">
                              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
                              <input 
                                type="tel" 
                                className="w-full bg-dark border border-white/5 rounded-2xl py-4 pl-12 pr-6 focus:border-primary outline-none transition-all"
                                value={editData.phone}
                                onChange={(e) => setEditData({...editData, phone: e.target.value})}
                              />
                            </div>
                          </div>
                          <div className="space-y-3">
                            <label className="text-gray-400 text-[10px] font-bold uppercase tracking-widest ml-1">Address</label>
                            <div className="relative">
                              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
                              <input 
                                type="text" 
                                className="w-full bg-dark border border-white/5 rounded-2xl py-4 pl-12 pr-6 focus:border-primary outline-none transition-all"
                                value={editData.address}
                                onChange={(e) => setEditData({...editData, address: e.target.value})}
                              />
                            </div>
                          </div>
                          <div className="space-y-3">
                            <label className="text-gray-400 text-[10px] font-bold uppercase tracking-widest ml-1">Date of Birth</label>
                            <div className="relative">
                              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
                              <input 
                                type="date" 
                                className="w-full bg-dark border border-white/5 rounded-2xl py-4 pl-12 pr-6 focus:border-primary outline-none transition-all"
                                value={editData.dob}
                                onChange={(e) => setEditData({...editData, dob: e.target.value})}
                              />
                            </div>
                          </div>
                          <div className="space-y-3">
                            <label className="text-gray-400 text-[10px] font-bold uppercase tracking-widest ml-1">Gender</label>
                            <div className="grid grid-cols-3 gap-3">
                              {['Male', 'Female', 'Other'].map((g) => (
                                <button
                                  key={g}
                                  type="button"
                                  onClick={() => setEditData({...editData, gender: g})}
                                  className={`flex items-center justify-center p-3 rounded-xl border transition-all ${
                                    editData.gender === g 
                                      ? 'border-primary bg-primary/5 text-primary' 
                                      : 'bg-dark border-white/5 text-gray-500 hover:border-gray-700'
                                  }`}
                                >
                                  <span className="text-[10px] font-bold uppercase">{g}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="text-gray-400 text-[10px] font-bold uppercase tracking-widest ml-1">Bio</label>
                          <textarea 
                            className="w-full bg-dark border border-white/5 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-all min-h-[120px]"
                            value={editData.bio}
                            onChange={(e) => setEditData({...editData, bio: e.target.value})}
                          />
                        </div>

                        <div className="pt-6 flex gap-4">
                          <button type="submit" className="btn-primary px-8">
                            <Save className="w-5 h-5" /> Save Changes
                          </button>
                          <button 
                            type="button"
                            onClick={() => setActiveTab('dashboard')}
                            className="bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-2xl border border-white/10 transition-all font-bold flex items-center gap-2"
                          >
                            <X className="w-5 h-5" /> Cancel
                          </button>
                        </div>
                      </form>
                    </motion.div>
                    )}

                    {activeSettingsSection === 'security' && (
                      <motion.div 
                        key="security-view"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-8 text-left"
                      >
                        <div className="grid grid-cols-1 gap-6">
                          <div className="flex items-center justify-between p-6 bg-dark rounded-2xl border border-white/5 group hover:border-primary/20 transition-all">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-all">
                                <Key className="w-6 h-6 text-primary" />
                              </div>
                              <div>
                                <p className="font-bold text-white">Change Password</p>
                                <p className="text-xs text-gray-500">Last changed 3 months ago</p>
                              </div>
                            </div>
                            <button className="text-primary font-bold text-[10px] uppercase tracking-widest hover:underline">Update</button>
                          </div>

                          <div className="flex items-center justify-between p-6 bg-dark rounded-2xl border border-white/5 group hover:border-primary/20 transition-all">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-all">
                                <Shield className="w-6 h-6 text-primary" />
                              </div>
                              <div>
                                <p className="font-bold text-white">Two-Factor Authentication</p>
                                <p className="text-xs text-gray-500">Recommended for higher security</p>
                              </div>
                            </div>
                            <div className="relative inline-flex items-center cursor-pointer">
                              <input type="checkbox" className="sr-only peer" />
                              <div className="w-11 h-6 bg-gray-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeSettingsSection === 'billing' && (
                      <motion.div 
                        key="billing-view"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-8 text-left"
                      >
                        <div className="grid grid-cols-1 gap-6">
                          <div className="p-6 bg-dark rounded-2xl border border-white/5 group hover:border-primary/20 transition-all">
                            <div className="flex items-center justify-between mb-6">
                              <h4 className="font-bold text-white flex items-center gap-2">
                                <CreditCard className="w-5 h-5 text-primary" /> Saved Methods
                              </h4>
                              <button className="text-primary font-bold text-[10px] uppercase tracking-widest hover:underline">+ Add New</button>
                            </div>
                            <div className="flex items-center gap-4 p-4 bg-dark-lighter rounded-xl border border-white/5">
                              <div className="w-12 h-8 bg-[#5C2D91] rounded flex items-center justify-center text-white font-bold text-[10px]">KHALTI</div>
                              <div className="flex-grow">
                                <p className="text-sm font-bold text-white">Khalti Wallet</p>
                                <p className="text-[10px] text-gray-500 uppercase tracking-widest">Linked: 980***1234</p>
                              </div>
                              <div className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-[8px] font-bold uppercase tracking-widest">Primary</div>
                            </div>
                          </div>

                          <div className="p-6 bg-dark rounded-2xl border border-white/5">
                            <h4 className="font-bold text-white mb-4">Billing History</h4>
                            <div className="space-y-3">
                              {[1, 2].map((i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-dark-lighter rounded-xl border border-white/5 text-sm">
                                  <div>
                                    <p className="font-bold text-white">Rental #VM-902{i}</p>
                                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">Feb {20+i}, 2026</p>
                                  </div>
                                  <p className="font-bold text-white">NPR 12,500</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeSettingsSection === 'notifications' && (
                      <motion.div 
                        key="notifications-view"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-8 text-left"
                      >
                        <div className="space-y-6">
                          {[
                            { id: 'notifications', title: 'Email Notifications', desc: 'Receive updates about your bookings and trip history' },
                            { id: 'marketing', title: 'Marketing Offers', desc: 'Get exclusive discounts and early access to new fleet arrivals' }
                          ].map((pref) => (
                            <div key={pref.id} className="flex items-center justify-between p-6 bg-dark rounded-2xl border border-white/5">
                              <div>
                                <p className="font-bold text-white">{pref.title}</p>
                                <p className="text-xs text-gray-500">{pref.desc}</p>
                              </div>
                              <div className="relative inline-flex items-center cursor-pointer">
                                <input 
                                  type="checkbox" 
                                  className="sr-only peer" 
                                  checked={editData[pref.id]}
                                  onChange={() => setEditData({...editData, [pref.id]: !editData[pref.id]})}
                                />
                                <div className="w-11 h-6 bg-gray-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Profile;
