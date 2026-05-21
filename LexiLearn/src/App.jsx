import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GameProvider } from './context/GameContext';
import Home from './pages/Home';
import LevelSelection from './pages/LevelSelection';
import Game from './pages/Game';
import Results from './pages/Results';
import Settings from './pages/Settings';
import Multiplayer from './pages/Multiplayer';
import OnlineMultiplayer from './pages/OnlineMultiplayer';
import Profile from './pages/Profile';
import GrammarLab from './pages/GrammarLab';

function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/levels" element={<LevelSelection />} />
          <Route path="/game" element={<Game />} />
          <Route path="/results" element={<Results />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/multiplayer" element={<Multiplayer />} />
          <Route path="/online-multiplayer" element={<OnlineMultiplayer />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/grammar-lab" element={<GrammarLab />} />
        </Routes>
      </BrowserRouter>
    </GameProvider>
  );
}

export default App;
