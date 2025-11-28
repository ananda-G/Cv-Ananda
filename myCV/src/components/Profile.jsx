import { User, Code, Calendar, MapPin, ExternalLink } from 'lucide-react';

const Profile = ({ profile }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
        {/* Profile Photo */}
        <div className="relative">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 p-1">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
              {profile.photo_url ? (
                <img 
                  src={profile.photo_url} 
                  alt={profile.full_name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
              ) : null}
              <User className="w-20 h-20 text-gray-400" style={{ display: profile.photo_url ? 'none' : 'block' }} />
            </div>
          </div>
        </div>
        
        {/* Profile Info */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {profile.full_name}
          </h1>
          <p className="text-lg text-blue-600 font-medium mb-3">
            {profile.headline}
          </p>
          
          {/* Info Pills */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <User className="w-4 h-4" />
              <span>{profile.nim}</span>
            </div>
            <div className="flex items-center gap-1">
              <Code className="w-4 h-4" />
              <span>{profile.prodi}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>Angkatan {profile.angkatan}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{profile.location}</span>
            </div>
          </div>
          
          {/* Bio */}
          <p className="text-gray-700 mb-4">
            {profile.short_bio}
          </p>
          
          {/* Portfolio Button */}
          {profile.portfolio_url && (
            <a 
              href={profile.portfolio_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
            >
              <ExternalLink className="w-4 h-4" />
              Visit Portfolio
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;