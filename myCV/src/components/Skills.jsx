import { Code } from 'lucide-react';

const Skills = ({ skills }) => {
  // Function to get level color
  const getLevelColor = (level) => {
    switch (level) {
      case 'advanced':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'intermediate':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'beginner':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  // Function to get level text
  const getLevelText = (level) => {
    switch (level) {
      case 'advanced':
        return 'Advanced';
      case 'intermediate':
        return 'Intermediate';
      case 'beginner':
        return 'Beginner';
      default:
        return level;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
      {/* Section Header */}
      <div className="flex items-center gap-2 mb-6">
        <Code className="w-6 h-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">Skills & Technologies</h2>
      </div>
      
      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((skill) => (
          <div 
            key={skill.id}
            className={`border-2 rounded-lg p-5 transition duration-300 hover:shadow-md ${
              skill.is_main ? 'border-blue-300 bg-blue-50' : 'border-gray-200'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                {/* Skill Name */}
                <h3 className="font-semibold text-gray-800 mb-2 text-lg">
                  {skill.name}
                </h3>
                
                {/* Level Badge */}
                <span className={`text-xs px-2 py-1 rounded-full border ${getLevelColor(skill.level)}`}>
                  {getLevelText(skill.level)}
                </span>
              </div>
              
              {/* Main Badge */}
              {skill.is_main && (
                <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                  Main
                </span>
              )}
            </div>
            
            {/* Technologies List */}
            {skill.technologies && skill.technologies.length > 0 && (
              <div className="mt-3">
                <p className="text-xs font-semibold text-gray-600 mb-2">Technologies:</p>
                <div className="flex flex-wrap gap-1">
                  {skill.technologies.map((tech, index) => (
                    <span 
                      key={index}
                      className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded border border-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Years of Experience (optional) */}
            {skill.years_of_experience && (
              <p className="text-sm text-gray-600 mt-3">
                {skill.years_of_experience} year{skill.years_of_experience > 1 ? 's' : ''} experience
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;