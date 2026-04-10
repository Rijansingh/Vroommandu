import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CarListing from './pages/CarListing';
import About from './pages/About';
import CarDetail from './pages/CarDetail';
import Booking from './pages/Booking';
import Legal from './pages/Legal';
import Register from './pages/Register';
import Profile from './pages/Profile';
import VoiceAssistant from './components/VoiceAssistant';

function App() {
  return (
    <Router>
      <div className="bg-dark min-h-screen text-white relative">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cars" element={<CarListing />} />
          <Route path="/cars/:id" element={<CarDetail />} />
          <Route path="/book/:id" element={<Booking />} />
          <Route path="/about" element={<About />} />
          <Route path="/terms" element={<Legal />} />
          <Route path="/privacy" element={<Legal />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
        <VoiceAssistant />
      </div>
    </Router>
  );
}

export default App;
