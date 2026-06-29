// To our previous code in App.js, we include few details regarding the utility (soundManager.js)

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Main from './pages/Main';
import Game from './pages/Game';
import HowToPlay from './pages/HowToPlay';
import Credits from './pages/Credits';
import Settings from './pages/Settings';
import { sounds } from './utils/soundManager'; // importing the utility

function App() {
  useEffect(() => { // Automatically attempts to play background music on mount and falls back to a one-time user interaction listener if browser autoplay policies block it.

    let hasInteracted = false;

    const initAudio = () => {
      if (hasInteracted) return;
      hasInteracted = true;
      
      if (!sounds.bgMusic.playing()) {
        sounds.bgMusic.play();
      }

      document.removeEventListener('click', initAudio);
      document.removeEventListener('keydown', initAudio);
    };

    if (!sounds.bgMusic.playing()) {
      sounds.bgMusic.play();
    }

    document.addEventListener('click', initAudio);
    document.addEventListener('keydown', initAudio);

    return () => {
      document.removeEventListener('click', initAudio);
      document.removeEventListener('keydown', initAudio);
    };
  }, []);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/game" element={<Game />} />
          <Route path="/how-to-play" element={<HowToPlay />} />
          <Route path="/credits" element={<Credits />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
