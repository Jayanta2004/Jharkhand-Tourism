import React, { useState } from 'react';
import { MapPin, Star, Camera, Info, AlertCircle } from 'lucide-react';

const attractions = [
  {
    id: 1,
    name: 'Betla National Park',
    type: 'Wildlife',
    rating: 4.5,
    image: '/betla.webp?auto=compress&cs=tinysrgb&w=400',
    description: 'Famous for its tigers, elephants, and rich biodiversity'
  },
  {
    id: 2,
    name: 'Hundru Falls',
    type: 'Waterfall',
    rating: 4.3,
    image: '/hundru.webp?auto=compress&cs=tinysrgb&w=400',
    description: 'Spectacular 320-foot waterfall on the Subarnarekha River'
  },
  {
    id: 3,
    name: 'Ranchi Hill',
    type: 'Hill Station',
    rating: 4.1,
    image: '/ranchi.jpg?auto=compress&cs=tinysrgb&w=400',
    description: 'Scenic hill station with panoramic city views'
  },
  {
    id: 4,
    name: 'Tagore Hill',
    type: 'Historical',
    rating: 4.0,
    image: '/tagore.jpg?auto=compress&cs=tinysrgb&w=400',
    description: 'Historical site where Rabindranath Tagore used to meditate'
  },
  {
    id: 5,
    name: 'Dassam Falls',
    type: 'Waterfall',
    rating: 4.4,
    image: '/dassam.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Beautiful cascade falling from 144 feet height'
  }
];

const InteractiveMap: React.FC = () => {
  const [selectedAttraction, setSelectedAttraction] = useState<typeof attractions[0] | null>(null);
  const [filter, setFilter] = useState('all');
  
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const filteredAttractions = filter === 'all' 
    ? attractions 
    : attractions.filter(attraction => attraction.type.toLowerCase() === filter);

  const mapSrc = apiKey && !apiKey.includes('your_') 
    ? `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=Jharkhand,India&zoom=8&maptype=roadmap`
    : null;



  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 flex items-center">
            <MapPin className="mr-3 text-green-600" size={40} />
            Interactive Map 🗺️
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Explore Jharkhand's attractions with our interactive map interface
          </p>
        </div>
        
        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-8">
          {['all', 'wildlife', 'waterfall', 'hill station', 'historical'].map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                filter === filterType
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-green-100 hover:text-green-600 shadow-md'
              }`}
            >
              {filterType === 'all' ? 'All Attractions' : filterType.charAt(0).toUpperCase() + filterType.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Interactive Map */}
          <div className="lg:col-span-2">
            <div className="rounded-xl h-96 lg:h-[500px] relative overflow-hidden shadow-lg border border-green-200">
              {mapSrc ? (
                <iframe
                  src={mapSrc}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-xl"
                />
              ) : (
                <div className="bg-gradient-to-br from-blue-100 to-green-100 h-full flex items-center justify-center">
                  <div className="text-center p-6">
                    <MapPin size={64} className="mx-auto mb-4 text-blue-600 opacity-60" />
                    <p className="text-lg font-semibold text-gray-700 mb-2">Interactive Map</p>
                    <p className="text-gray-600 text-sm mb-4">Explore Jharkhand's beautiful destinations</p>
                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-500">
                      <div>📍 Ranchi - Capital City</div>
                      <div>🏞️ Netarhat - Hill Station</div>
                      <div>💧 Hundru Falls - Waterfall</div>
                      <div>🐘 Betla - National Park</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Attractions List */}
          <div className="space-y-4 max-h-[500px] overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-900 sticky top-0 bg-green-50 py-2 rounded-lg px-3">
              Attractions ({filteredAttractions.length})
            </h3>
            {filteredAttractions.map((attraction) => (
              <div
                key={attraction.id}
                onClick={() => setSelectedAttraction(attraction)}
                className={`bg-white border rounded-xl p-4 cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  selectedAttraction?.id === attraction.id
                    ? 'border-green-500 shadow-lg ring-2 ring-green-200'
                    : 'border-gray-200 hover:border-green-300'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <img
                    src={attraction.image}
                    alt={attraction.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{attraction.name}</h4>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="px-2 py-1 bg-blue-100 text-blue-600 text-xs rounded-full">
                        {attraction.type}
                      </span>
                      <div className="flex items-center">
                        <Star size={12} className="text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600 ml-1">{attraction.rating}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{attraction.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Attraction Details */}
        {selectedAttraction && (
          <div className="mt-8 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 border border-green-200">
            <div className="flex flex-col md:flex-row md:items-start space-y-4 md:space-y-0 md:space-x-6">
              <img
                src={selectedAttraction.image}
                alt={selectedAttraction.name}
                className="w-full md:w-48 h-48 rounded-xl object-cover shadow-lg"
              />
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {selectedAttraction.name}
                </h3>
                <div className="flex items-center space-x-4 mb-4">
                  <span className="px-3 py-1 bg-blue-500 text-white text-sm rounded-full">
                    {selectedAttraction.type}
                  </span>
                  <div className="flex items-center">
                    <Star size={16} className="text-yellow-400 fill-current" />
                    <span className="text-gray-700 ml-1 font-medium">{selectedAttraction.rating}</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{selectedAttraction.description}</p>
                <div className="flex flex-wrap gap-3">
                  <button className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-300">
                    <Camera size={16} />
                    <span>View Gallery</span>
                  </button>
                  <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                    <Info size={16} />
                    <span>More Details</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InteractiveMap;