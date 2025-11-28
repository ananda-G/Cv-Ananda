// App.jsx
import Profile from './components/Profile';
import Skills from './components/Skills';
import Experiences from './components/Experiences';
import studentData from "./data/dataMahasiswa.json";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Animated background effect */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>
      
      <div className="container mx-auto px-4 py-8 max-w-6xl relative z-10">
        {/* Header */}
        <div className="mb-8 text-center bg-slate-900/50 backdrop-blur-sm rounded-lg border border-slate-800 py-6">
          <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
            🎮 MY CV
          </h1>
          <p className="text-gray-400 text-lg">
          
          </p>
        </div>
        
        {/* Main Content */}
        <Profile profile={studentData.profile} />
        <Skills skills={studentData.skills} />
        <Experiences experiences={studentData.experiences} />
        
        {/* Footer */}
        <footer className="text-center py-6 text-gray-400 bg-slate-900/50 backdrop-blur-sm rounded-lg border border-slate-800">
          <p className="mb-2">
            Profile Completion: <span className="font-bold text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-xl">
              {studentData.statistics.profile_complete_percent}%
            </span>
          </p>
          <div className="w-64 h-2 bg-slate-800 rounded-full mx-auto mb-4 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all duration-500"
              style={{width: `${studentData.statistics.profile_complete_percent}%`}}
            ></div>
          </div>
          <p className="text-sm text-gray-500">
            © 2025 {studentData.profile.full_name}
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;