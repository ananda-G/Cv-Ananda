// components/Skills.jsx

function Skills({ skills }) {
  const getLevelBadge = (level) => {
    switch(level) {
      case 'advanced': return 'bg-cyan-500/20 text-cyan-400 border-cyan-500';
      case 'intermediate': return 'bg-purple-500/20 text-purple-400 border-purple-500';
      default: return 'bg-green-500/20 text-green-400 border-green-500';
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 rounded-lg shadow-2xl p-8 mb-8 border-2 border-purple-500 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500 opacity-10 blur-3xl"></div>
      
      <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent relative z-10">
        ⚔️ Skills & Abilities
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700 hover:border-purple-500 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20"
          >
            <div className="flex items-start justify-between mb-3">
              <h4 className="text-xl font-bold text-white">{skill.name}</h4>
              {skill.is_main && (
                <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs px-2 py-1 rounded-full">
                  ⭐ Main
                </span>
              )}
            </div>
            
            <div className="mb-3">
              <span className={`text-xs px-3 py-1 rounded-full border ${getLevelBadge(skill.level)}`}>
                {skill.level.toUpperCase()}
              </span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {skill.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-slate-700 text-cyan-300 px-3 py-1 rounded-full border border-cyan-500/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;