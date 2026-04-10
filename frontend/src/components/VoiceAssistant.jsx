import { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, X, Volume2, Sparkles, Send, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import CameraCapture from './CameraCapture';

const VoiceAssistant = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [textInput, setTextInput] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [aiResponse, setAiResponse] = useState('');
  const [showCamera, setShowCamera] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const handleCameraCapture = (image) => {
    setAiResponse("I've captured your image! Our AI is now analyzing it for any scratches or damage. This helps us ensure the vehicle's condition is documented perfectly.");
    speak("I've captured your image! Our AI is now analyzing it for any scratches or damage.");
  };

  const speak = (text) => {
    // Cancel any current speaking to prevent repetition or overlapping
    window.speechSynthesis.cancel();
    
    const speech = new SpeechSynthesisUtterance(text);
    speech.rate = 1.1; // Slightly faster for more natural feel
    speech.pitch = 1;
    speech.volume = 1;
    window.speechSynthesis.speak(speech);
  };

  const handleCommand = (text) => {
    if (!text.trim()) return;
    const lowerText = text.toLowerCase();
    setTranscript(text);
    
    // Clear previous AI response before processing new command
    setAiResponse('');
    
    if (lowerText.includes('hello') || lowerText.includes('hi') || lowerText.includes('hey')) {
      const msg = "Namaste! Welcome to Vroommandu. I'm your AI concierge. How can I assist you with your premium rental today?";
      setAiResponse(msg);
      speak(msg);
    } else if (lowerText.includes('who are you') || lowerText.includes('what is vroommandu')) {
      const msg = "Vroommandu is Nepal's elite car rental ecosystem. We provide luxury, self-drive, and chauffeur-driven services with a curated fleet of high-end vehicles.";
      setAiResponse(msg);
      speak(msg);
    } else if (lowerText.includes('how to book') || lowerText.includes('process')) {
      const msg = "Booking is effortless! Select your car, choose between self-drive or chauffeur service, pick your dates, and pay via Khalti or Cash. We handle the rest.";
      setAiResponse(msg);
      speak(msg);
    } else if (lowerText.includes('contact') || lowerText.includes('support') || lowerText.includes('help')) {
      const msg = "You can reach our 24/7 support team via the contact page or by calling our hotline. We're always here to ensure your journey is perfect.";
      setAiResponse(msg);
      speak(msg);
    } else if (lowerText.includes('location') || lowerText.includes('where is the car') || lowerText.includes('map')) {
      const msg = "Every vehicle in our fleet is equipped with GPS tracking. You can view the live location of any car directly on its detail page!";
      setAiResponse(msg);
      speak(msg);
    } else if (lowerText.includes('cheap') || lowerText.includes('budget') || lowerText.includes('lowest')) {
      const msg = "Sure! Showing you our most affordable cars in Kathmandu.";
      setAiResponse(msg);
      speak(msg);
      setTimeout(() => {
        navigate('/cars?sort=Price: Low to High');
        setIsOpen(false);
      }, 2000);
    } else if (lowerText.includes('expensive') || lowerText.includes('high') || lowerText.includes('premium')) {
      const msg = "Showing our premium high-end collection. Experience the ultimate luxury.";
      setAiResponse(msg);
      speak(msg);
      setTimeout(() => {
        navigate('/cars?sort=Price: High to Low');
        setIsOpen(false);
      }, 2000);
    } else if (lowerText.includes('suv')) {
      const msg = "Searching for premium SUVs for your journey.";
      setAiResponse(msg);
      speak(msg);
      setTimeout(() => {
        navigate('/cars?type=SUV');
        setIsOpen(false);
      }, 2000);
    } else if (lowerText.includes('sedan')) {
      const msg = "Showing our elegant sedan collection.";
      setAiResponse(msg);
      speak(msg);
      setTimeout(() => {
        navigate('/cars?type=Sedan');
        setIsOpen(false);
      }, 2000);
    } else if (lowerText.includes('luxury') || lowerText.includes('bmw')) {
      const msg = "Elevating your experience. Showing luxury fleet.";
      setAiResponse(msg);
      speak(msg);
      setTimeout(() => {
        navigate('/cars?brand=BMW');
        setIsOpen(false);
      }, 2000);
    } else if (lowerText.includes('toyota')) {
      const msg = "Showing reliable Toyota vehicles.";
      setAiResponse(msg);
      speak(msg);
      setTimeout(() => {
        navigate('/cars?brand=Toyota');
        setIsOpen(false);
      }, 2000);
    } else if (lowerText.includes('all') || lowerText.includes('list') || lowerText.includes('show cars')) {
      const msg = "Sure, here is our full fleet.";
      setAiResponse(msg);
      speak(msg);
      setTimeout(() => {
        navigate('/cars');
        setIsOpen(false);
      }, 1000);
    } else if (lowerText.includes('home')) {
      const msg = "Going back home.";
      setAiResponse(msg);
      speak(msg);
      setTimeout(() => {
        navigate('/');
        setIsOpen(false);
      }, 1000);
    } else if (lowerText.includes('about')) {
      const msg = "Taking you to our story.";
      setAiResponse(msg);
      speak(msg);
      setTimeout(() => {
        navigate('/about');
        setIsOpen(false);
      }, 1000);
    } else {
      setAiResponse("I heard you say: " + text + ". Try asking for 'cheap cars', 'SUVs', or 'Toyota'.");
      // Only speak the helpful tip, don't repeat the user's input back to them
      speak("Try asking for cheap cars or SUVs.");
    }
  };

  const handleTextSubmit = (e) => {
    e.preventDefault();
    if (textInput.trim()) {
      handleCommand(textInput);
      setTextInput('');
    }
  };

  const startListening = () => {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    
    recognition.onresult = (event) => {
      const result = event.results[0][0].transcript;
      handleCommand(result);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      setAiResponse("Sorry, I couldn't hear you clearly. Please try again.");
      speak("Sorry, I couldn't hear you clearly. Please try again.");
    };

    recognition.start();
  };

  const handleOpenAssistant = () => {
    setIsOpen(true);
    // Don't auto-start listening, allow user to choose voice or text
  };

  return (
    <>
      {/* Floating Action Button */}
      <button 
        onClick={handleOpenAssistant}
        className={`fixed bottom-8 right-8 z-[60] p-4 rounded-full shadow-2xl transition-all active:scale-95 group ${
          isListening 
            ? 'bg-primary text-white shadow-primary/60 scale-110' 
            : 'bg-primary hover:bg-primary-hover text-white shadow-primary/40'
        }`}
      >
        {isListening && (
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 bg-primary rounded-full"
          />
        )}
        <Mic className={`w-6 h-6 relative z-10 ${isListening ? 'animate-pulse' : 'group-hover:scale-110 transition-transform'}`} />
        <span className="absolute -top-12 right-0 bg-dark-lighter border border-white/10 text-white text-[10px] px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap uppercase tracking-widest font-bold">
          {isListening ? 'AI Listening...' : 'AI Assistant'}
        </span>
      </button>

      {/* Assistant Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 right-8 z-[60] w-80 bg-dark-lighter border border-white/10 rounded-[2.5rem] p-6 shadow-2xl overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-primary/20">
              {isListening && <motion.div animate={{ x: ['-100%', '100%'] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }} className="w-1/2 h-full bg-primary" />}
            </div>

            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <div className="bg-primary/20 p-2 rounded-xl text-primary">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="font-bold text-sm">Vroom AI</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 mb-4">
              <div className="flex flex-col items-center gap-3 py-4 border-b border-white/5">
                <div className="relative">
                  <button 
                    onClick={startListening}
                    disabled={isListening}
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${
                      isListening ? 'bg-primary text-white' : 'bg-dark hover:bg-primary/10 text-primary border border-primary/20'
                    }`}
                  >
                    <Mic className={`w-8 h-8 ${isListening ? 'animate-pulse' : ''}`} />
                  </button>
                  {isListening && (
                    <motion.div 
                      animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="absolute inset-0 bg-primary rounded-2xl -z-10"
                    />
                  )}
                </div>
                <p className="text-[10px] uppercase tracking-widest font-bold text-gray-500">
                  {isListening ? 'Listening...' : 'Tap to speak'}
                </p>
              </div>

              <div className="max-h-32 overflow-y-auto space-y-3 custom-scrollbar">
                {transcript && (
                  <div className="bg-dark/50 p-3 rounded-2xl border border-white/5">
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">You said:</p>
                    <p className="text-sm text-white italic">"{transcript}"</p>
                  </div>
                )}
                
                {aiResponse && (
                  <div className="bg-primary/10 p-3 rounded-2xl border border-primary/10">
                    <p className="text-[10px] text-primary uppercase tracking-widest mb-1 font-bold">Vroom AI:</p>
                    <p className="text-sm text-white">{aiResponse}</p>
                  </div>
                )}

                {!transcript && !aiResponse && (
                  <div className="space-y-4">
                    <div className="text-center py-2">
                      <p className="text-xs text-gray-500 italic">"How can I help you today?"</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button 
                        onClick={() => handleCommand('Show me cheap cars')}
                        className="bg-dark border border-white/5 hover:border-primary/50 p-3 rounded-xl text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-primary transition-all"
                      >
                        Cheap Cars
                      </button>
                      <button 
                        onClick={() => handleCommand('Show me expensive cars')}
                        className="bg-dark border border-white/5 hover:border-primary/50 p-3 rounded-xl text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-primary transition-all"
                      >
                        Premium Cars
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Text Input for Mixing Voice/Text */}
            <form onSubmit={handleTextSubmit} className="relative mt-4 flex gap-2">
              <div className="relative flex-1">
                <input 
                  ref={inputRef}
                  type="text" 
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Type a message..."
                  className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors pr-10"
                />
                <button 
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-primary hover:text-primary-hover transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <button 
                type="button"
                onClick={() => setShowCamera(true)}
                title="Open Camera"
                className="bg-white/5 border border-white/10 p-3 rounded-xl hover:bg-primary/10 hover:border-primary/50 text-primary transition-all"
              >
                <Camera className="w-5 h-5" />
              </button>
            </form>

            <AnimatePresence>
              {showCamera && (
                <CameraCapture 
                  onCapture={handleCameraCapture} 
                  onClose={() => setShowCamera(false)} 
                />
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default VoiceAssistant;
