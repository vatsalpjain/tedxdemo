import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import TalkLibrary from './pages/TalkLibrary';
import Events from './pages/Events';
import Membership from './pages/Membership';
import Partners from './pages/Partners';
import Team from './pages/Team';
import SpeakerSubmission from './pages/SpeakerSubmission';
import Contact from './pages/Contact';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/talk-library" element={<TalkLibrary />} />
          <Route path="/events" element={<Events />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/team" element={<Team />} />
          <Route path="/speaker-submission" element={<SpeakerSubmission />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
