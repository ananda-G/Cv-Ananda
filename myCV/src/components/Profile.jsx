// components/Profile.jsx

function Profile({ profile }) {
  return (
    <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 rounded-lg shadow-2xl p-8 mb-8 border-2 border-cyan-500 relative overflow-hidden">
      {/* Glowing corners effect */}
      <div className="absolute top-0 left-0 w-20 h-20 bg-cyan-500 opacity-20 blur-2xl"></div>
      <div className="absolute bottom-0 right-0 w-20 h-20 bg-purple-500 opacity-20 blur-2xl"></div>
      
      <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
          <img
            src={profile.photo_url}
            alt={profile.full_name}
            className="relative w-32 h-32 rounded-full object-cover border-4 border-slate-800"
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/150?text=No+Image";
            }}
          />
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
            {profile.full_name}
          </h2>
          <p className="text-cyan-300 font-semibold text-lg mb-1">{profile.headline}</p>
          <p className="text-gray-300 mb-3">{profile.short_bio}</p>
          
          <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm">
            <span className="bg-slate-800 text-cyan-400 px-4 py-2 rounded-full border border-cyan-500/30">
              📚 {profile.nim}
            </span>
            <span className="bg-slate-800 text-purple-400 px-4 py-2 rounded-full border border-purple-500/30">
              🎓 {profile.prodi}
            </span>
            <span className="bg-slate-800 text-pink-400 px-4 py-2 rounded-full border border-pink-500/30">
              📅 {profile.angkatan}
            </span>
            <span className="bg-slate-800 text-green-400 px-4 py-2 rounded-full border border-green-500/30">
              📍 {profile.location}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;