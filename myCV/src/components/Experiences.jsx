import { Briefcase, Calendar, Building } from 'lucide-react';

const Experiences = ({ experiences }) => {
  // Function to format date
  const formatDate = (dateString) => {
    if (!dateString) return 'Present';
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', { year: 'numeric', month: 'long' });
  };

  // Function to get experience type color
  const getTypeColor = (type) => {
    switch (type) {
      case 'internship':
        return 'bg-purple-100 text-purple-800';
      case 'organization':
        return 'bg-green-100 text-green-800';
      case 'project':
        return 'bg-blue-100 text-blue-800';
      case 'part_time':
        return 'bg-orange-100 text-orange-800';
      case 'volunteer':
        return 'bg-pink-100 text-pink-800';
      case 'competition':
        return 'bg-yellow-100 text-yellow-800';
      case 'teaching':
        return 'bg-indigo-100 text-indigo-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Function to get experience type text
  const getTypeText = (type) => {
    switch (type) {
      case 'internship':
        return 'Internship';
      case 'organization':
        return 'Organization';
      case 'project':
        return 'Project';
      case 'part_time':
        return 'Part-time';
      case 'volunteer':
        return 'Volunteer';
      case 'competition':
        return 'Competition';
      case 'teaching':
        return 'Teaching';
      default:
        return type;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
      {/* Section Header */}
      <div className="flex items-center gap-2 mb-6">
        <Briefcase className="w-6 h-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">Experiences</h2>
      </div>
      
      {/* Experiences Timeline */}
      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <div 
            key={exp.id}
            className="border-l-4 border-blue-600 pl-6 pb-6 last:pb-0 relative"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-600 rounded-full"></div>
            
            {/* Experience Header */}
            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
              <div>
                {/* Job Title */}
                <h3 className="text-xl font-semibold text-gray-800">
                  {exp.title}
                </h3>
                
                {/* Organization */}
                <div className="flex items-center gap-2 text-gray-600 mt-1">
                  <Building className="w-4 h-4" />
                  <span>{exp.organization}</span>
                </div>
              </div>
              
              {/* Experience Type Badge */}
              <span className={`text-xs px-3 py-1 rounded-full ${getTypeColor(exp.experience_type)}`}>
                {getTypeText(exp.experience_type)}
              </span>
            </div>
            
            {/* Date Range */}
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
              <Calendar className="w-4 h-4" />
              <span>
                {formatDate(exp.start_date)} - {exp.is_current ? 'Present' : formatDate(exp.end_date)}
              </span>
              {exp.is_current && (
                <span className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-full ml-2">
                  Current
                </span>
              )}
            </div>
            
            {/* Description */}
            <p className="text-gray-700 mb-3">
              {exp.description}
            </p>
            
            {/* Technologies Used */}
            {exp.technologies && exp.technologies.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech, techIndex) => (
                  <span 
                    key={techIndex}
                    className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full border border-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {/* Achievements (optional) */}
            {exp.achievements && exp.achievements.length > 0 && (
              <div className="mt-3">
                <p className="text-sm font-semibold text-gray-700 mb-1">Key Achievements:</p>
                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                  {exp.achievements.map((achievement, achIndex) => (
                    <li key={achIndex}>{achievement}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experiences;