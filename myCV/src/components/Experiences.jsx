// components/Experiences.jsx

function Experiences({ experiences }) {
  const getTypeColor = (type) => {
    switch(type) {
      case 'internship': return 'bg-blue-500/20 text-blue-400 border-blue-500';
      case 'organization': return 'bg-green-500/20 text-green-400 border-green-500';
      case 'project': return 'bg-purple-500/20 text-purple-400 border-purple-500';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Present';
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', { year: 'numeric', month: 'short' });
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-cyan-900 to-slate-900 rounded-lg shadow-2xl p-8 mb-8 border-2 border-cyan-500 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500 opacity-10 blur-3xl"></div>
      
      <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent relative z-10">
        🎮 Experience Log
      </h3>
      
      <div className="space-y-6 relative z-10">
        {experiences.map((exp) => (
          <div
            key={exp.id}
            className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700 hover:border-cyan-500 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <img
                    src={exp.image_url}
                    alt={exp.title}
                    className="w-10 h-10 object-contain"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/40?text=🎯";
                    }}
                  />
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div>
                    <h4 className="text-xl font-bold text-white">{exp.title}</h4>
                    <p className="text-cyan-300">{exp.organization}</p>
                  </div>
                  
                  <div className="flex flex-col items-end gap-2">
                    <span className={`text-xs px-3 py-1 rounded-full border ${getTypeColor(exp.experience_type)}`}>
                      {exp.experience_type.toUpperCase()}
                    </span>
                    {exp.is_current && (
                      <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs px-3 py-1 rounded-full animate-pulse">
                        🟢 Active
                      </span>
                    )}
                  </div>
                </div>
                
                <p className="text-gray-300 mb-3 text-sm">{exp.description}</p>
                
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="text-sm text-gray-400">
                    📅 {formatDate(exp.start_date)} - {formatDate(exp.end_date)}
                  </span>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-slate-700 text-purple-300 px-3 py-1 rounded-full border border-purple-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Experiences;