import "./App.css";
import data from "./dataMahasiswa.json";

import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import { Skills } from "./components/Skills";
import { Experiences } from "./components/Experiences";
import { GameStats } from "./components/GameStats";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-700 via-purple-800 to-purple-900 text-white">

      {/* Navbar */}
      <Navbar />

      {/* Container utama */}
      <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">

        {/* Profile */}
        <Profile profile={data.profile} />

        {/* Skills */}
        <Skills skills={data.skills} />

        {/* Game Stats */}
        <GameStats statistics={data.statistics} />

        {/* Experiences */}
        <Experiences experiences={data.experiences} />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
