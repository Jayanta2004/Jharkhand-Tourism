import React, { useState } from 'react';
import { X, RotateCcw, Maximize2, Play, Pause, Volume2 } from 'lucide-react';

interface VRExperienceProps {
  isOpen?: boolean;
  onClose?: () => void;
  attraction?: {
    name: string;
    image: string;
    description: string;
  } | null;
}

const VRExperience: React.FC<VRExperienceProps> = ({ 
  isOpen = false, 
  onClose = () => {}, 
  attraction = null 
}) => {
  const [selectedExperience, setSelectedExperience] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const vrExperiences = [
    {
      id: 1,
      name: 'Betla National Park Safari',
      type: 'Wildlife',
      duration: '8 minutes',
      image: '/betla.webp',
      description: 'Experience a virtual safari through Betla National Park and encounter tigers, elephants, and diverse wildlife.',
      features: ['360° Wildlife Views', 'Tiger Tracking', 'Elephant Encounters', 'Bird Watching']
    },
    {
      id: 2,
      name: 'Hundru Falls Adventure',
      type: 'Waterfall',
      duration: '6 minutes',
      image: '/hundru.webp',
      description: 'Feel the mist and hear the roar of the magnificent Hundru Falls in this immersive VR experience.',
      features: ['Waterfall Sounds', 'Mist Effects', 'Rock Climbing View', 'Rainbow Moments']
    },
    {
      id: 3,
      name: 'Netarhat Sunrise',
      type: 'Hill Station',
      duration: '10 minutes',
      image: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg',
      description: 'Watch the breathtaking sunrise from the Queen of Chotanagpur in this peaceful VR journey.',
      features: ['Time-lapse Sunrise', 'Panoramic Views', 'Morning Sounds', 'Cloud Formations']
    },
    {
      id: 4,
      name: 'Tribal Village Life',
      type: 'Cultural',
      duration: '12 minutes',
      image: '/netarhat.jpeg',
      description: 'Immerse yourself in authentic tribal culture, traditions, and daily life of Jharkhand communities.',
      features: ['Traditional Dance', 'Handicraft Making', 'Village Sounds', 'Cultural Stories']
    },
    {
      id: 5,
      name: 'Parasnath Hill Trek',
      type: 'Adventure',
      duration: '15 minutes',
      image: '/parasnath.jpg',
      description: 'Trek to the highest peak of Jharkhand and experience the spiritual journey to Parasnath Hill.',
      features: ['Mountain Views', 'Trekking Path', 'Temple Visits', 'Meditation Spots']
    }
  ];

  const handlePlayExperience = (experience: any) => {
    setSelectedExperience(experience);
    setIsPlaying(true);
  };

  const handleCloseExperience = () => {
    setSelectedExperience(null);
    setIsPlaying(false);
  };

  // If used as modal
  if (isOpen && attraction) {
    return (
      <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center">
        <div className="relative w-full h-full max-w-6xl max-h-[90vh] bg-black rounded-lg overflow-hidden">
          <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/80 to-transparent p-4">
            <div className="flex justify-between items-center text-white">
              <div>
                <h2 className="text-xl font-bold">{attraction.name}</h2>
                <p className="text-sm opacity-80">360° Virtual Experience</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 bg-red-500/80 rounded-lg hover:bg-red-500 transition-colors duration-300"
              >
                <X size={20} />
              </button>
            </div>
          </div>
          
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-green-900 to-blue-900">
            <div className="text-center text-white">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
              <p className="text-lg font-semibold">Loading VR Experience...</p>
              <p className="text-sm opacity-80">Preparing 360° view of {attraction.name}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main VR Experience page
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            VR Experiences 🥽
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Immerse yourself in Jharkhand's beauty through cutting-edge virtual reality experiences
          </p>
        </div>

        {/* VR Experience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {vrExperiences.map((experience) => (
            <div
              key={experience.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={experience.image}
                  alt={experience.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={() => handlePlayExperience(experience)}
                    className="bg-white/20 backdrop-blur-sm text-white p-4 rounded-full hover:bg-white/30 transition-colors"
                  >
                    <Play size={24} />
                  </button>
                </div>
                <div className="absolute top-4 left-4 bg-purple-500 text-white px-3 py-1 rounded-full text-sm">
                  {experience.type}
                </div>
                <div className="absolute top-4 right-4 bg-black/60 text-white px-2 py-1 rounded text-sm">
                  {experience.duration}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{experience.name}</h3>
                <p className="text-gray-600 mb-4">{experience.description}</p>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Features:</h4>
                  <div className="flex flex-wrap gap-1">
                    {experience.features.map((feature, index) => (
                      <span
                        key={index}
                        className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handlePlayExperience(experience)}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 font-semibold flex items-center justify-center"
                >
                  <Play size={16} className="mr-2" />
                  Start VR Experience
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* VR Player Modal */}
        {selectedExperience && (
          <div className="fixed inset-0 z-50 bg-black bg-opacity-95 flex items-center justify-center">
            <div className="relative w-full h-full max-w-6xl max-h-[90vh] bg-black rounded-lg overflow-hidden">
              {/* Header */}
              <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/80 to-transparent p-4">
                <div className="flex justify-between items-center text-white">
                  <div>
                    <h2 className="text-xl font-bold">{selectedExperience.name}</h2>
                    <p className="text-sm opacity-80">VR Experience • {selectedExperience.duration}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors">
                      <RotateCcw size={20} />
                    </button>
                    <button className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors">
                      <Maximize2 size={20} />
                    </button>
                    <button
                      onClick={handleCloseExperience}
                      className="p-2 bg-red-500/80 rounded-lg hover:bg-red-500 transition-colors"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>
              </div>

              {/* VR Content Area */}
              <div className="w-full h-full relative">
                {selectedExperience.id === 1 && (
                  <div className="w-full h-full bg-gradient-to-br from-green-900 to-brown-900 flex items-center justify-center relative overflow-hidden">
                    <img
                      src={selectedExperience.image}
                      alt={selectedExperience.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="animate-bounce mb-4">
                          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                            <Play size={40} />
                          </div>
                        </div>
                        <p className="text-xl font-semibold mb-2">360° Betla Safari Experience</p>
                        <p className="text-sm opacity-90">Virtual wildlife safari through the national park</p>
                        <div className="mt-4 flex justify-center space-x-4">
                          <div className="bg-white/20 px-3 py-1 rounded-full text-sm backdrop-blur-sm">🐅 Tigers</div>
                          <div className="bg-white/20 px-3 py-1 rounded-full text-sm backdrop-blur-sm">🐘 Elephants</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {selectedExperience.id === 2 && (
                  <div className="w-full h-full bg-gradient-to-br from-blue-900 to-green-900 flex items-center justify-center relative overflow-hidden">
                    <img
                      src={selectedExperience.image}
                      alt={selectedExperience.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="animate-bounce mb-4">
                          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                            <Play size={40} />
                          </div>
                        </div>
                        <p className="text-xl font-semibold mb-2">360° Hundru Falls Experience</p>
                        <p className="text-sm opacity-90">Feel the mist and hear the roar of the waterfall</p>
                        <div className="mt-4 flex justify-center space-x-4">
                          <div className="bg-white/20 px-3 py-1 rounded-full text-sm backdrop-blur-sm">🌊 Water Sounds</div>
                          <div className="bg-white/20 px-3 py-1 rounded-full text-sm backdrop-blur-sm">🌈 Rainbow Views</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {selectedExperience.id === 3 && (
                  <div className="w-full h-full bg-gradient-to-br from-orange-900 to-yellow-900 flex items-center justify-center relative overflow-hidden">
                    <img
                      src="https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg"
                      alt="Netarhat Sunrise"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="animate-pulse mb-4">
                          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                            <Play size={40} />
                          </div>
                        </div>
                        <p className="text-xl font-semibold mb-2">Netarhat Sunrise Experience</p>
                        <p className="text-sm opacity-90">Watch the sun rise over the Queen of Chotanagpur</p>
                        <div className="mt-4 flex justify-center space-x-4">
                          <div className="bg-white/20 px-3 py-1 rounded-full text-sm backdrop-blur-sm">🌅 Time-lapse</div>
                          <div className="bg-white/20 px-3 py-1 rounded-full text-sm backdrop-blur-sm">🏔️ Panoramic</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {selectedExperience.id === 4 && (
                  <div className="w-full h-full bg-gradient-to-br from-green-900 to-brown-900 flex items-center justify-center relative overflow-hidden">
                    <img
                      src="/tribal.jpeg"
                      alt="Tribal Village"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="animate-spin mb-4">
                          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                            <Play size={40} />
                          </div>
                        </div>
                        <p className="text-xl font-semibold mb-2">Tribal Village Life</p>
                        <p className="text-sm opacity-90">Experience authentic tribal culture and traditions</p>
                        <div className="mt-4 flex justify-center space-x-4">
                          <div className="bg-white/20 px-3 py-1 rounded-full text-sm backdrop-blur-sm">🎭 Dances</div>
                          <div className="bg-white/20 px-3 py-1 rounded-full text-sm backdrop-blur-sm">🏺 Crafts</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {selectedExperience.id === 5 && (
                  <div className="w-full h-full bg-gradient-to-br from-purple-900 to-blue-900 flex items-center justify-center relative overflow-hidden">
                    <img
                      src={selectedExperience.image}
                      alt={selectedExperience.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="animate-bounce mb-4">
                          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                            <Play size={40} />
                          </div>
                        </div>
                        <p className="text-xl font-semibold mb-2">Parasnath Hill Trek</p>
                        <p className="text-sm opacity-90">Journey to Jharkhand's highest peak</p>
                        <div className="mt-4 flex justify-center space-x-4">
                          <div className="bg-white/20 px-3 py-1 rounded-full text-sm backdrop-blur-sm">⛰️ Summit Views</div>
                          <div className="bg-white/20 px-3 py-1 rounded-full text-sm backdrop-blur-sm">🙏 Temples</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black/80 to-transparent p-4">
                <div className="flex items-center justify-center space-x-4 text-white">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                  >
                    {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                  </button>
                  <button className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                    <Volume2 size={20} />
                  </button>
                  <div className="flex-1 max-w-md">
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '30%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Info Section */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Experience Jharkhand Like Never Before</h2>
          <p className="text-lg mb-6 text-purple-100">
            Our virtual tours bring you closer to Jharkhand's natural beauty and cultural heritage
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold">360°</div>
              <div className="text-purple-200">Immersive Views</div>
            </div>
            <div>
              <div className="text-2xl font-bold">HD</div>
              <div className="text-purple-200">High Quality</div>
            </div>
            <div>
              <div className="text-2xl font-bold">5+</div>
              <div className="text-purple-200">Destinations</div>
            </div>
            <div>
              <div className="text-2xl font-bold">Free</div>
              <div className="text-purple-200">No Cost</div>
            </div>
          </div>
          <div className="mt-6 text-sm text-purple-200">
            💡 Tip: Use fullscreen mode for the best virtual tour experience!
          </div>
        </div>
      </div>
    </div>
  );
};

export default VRExperience;