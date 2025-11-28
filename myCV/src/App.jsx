import Profile from './components/Profile';
import Skills from './components/Skills';
import Experiences from './components/Experiences';
import studentData from "./data/dataMahasiswa.json";


function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Student CV
          </h1>
          <p className="text-gray-600">
            Web Programming with Framework - Assignment 1
          </p>
        </div>
        
        {/* Main Content */}
        <Profile profile={studentData.profile} />
        <Skills skills={studentData.skills} />
        <Experiences experiences={studentData.experiences} />
        
        {/* Footer */}
        <footer className="text-center py-6 text-gray-600">
          <p className="mb-2">
            Profile Completion: <span className="font-semibold text-blue-600">
              {studentData.statistics.profile_complete_percent}%
            </span>
          </p>
          <p className="text-sm">
            © 2025 {studentData.profile.full_name}
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;