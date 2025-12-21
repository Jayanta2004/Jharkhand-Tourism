import React, { useState } from 'react';
import { Wand2, MapPin, Clock, Users, DollarSign, Calendar, Download, Share, AlertCircle } from 'lucide-react';
import axios from 'axios';

interface Activity {
  time: string;
  activity: string;
  location: string;
  duration: string;
  cost?: string;
}

interface Day {
  day: number;
  title: string;
  activities: Activity[];
}

interface Itinerary {
  title: string;
  totalCost: string;
  bestTime: string;
  days: Day[];
}

interface FormData {
  destination: string;
  duration: string;
  budget: string;
  interests: string[];
  travelWith: string;
  accommodation: string;
}

export default function ItineraryPage() {
  const [formData, setFormData] = useState<FormData>({
    destination: '',
    duration: '3',
    budget: 'medium',
    interests: [],
    travelWith: 'family',
    accommodation: 'hotel'
  });

  const [generatedItinerary, setGeneratedItinerary] = useState<Itinerary | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const interests = [
    'Nature & Wildlife', 'Adventure Sports', 'Cultural Sites', 'Photography',
    'Tribal Culture', 'Waterfalls', 'Trekking', 'Local Cuisine', 'Handicrafts', 'Meditation'
  ];

  const generateSampleItinerary = () => {
    const destinations = {
      ranchi: {
        name: 'Ranchi',
        attractions: ['Tribal Research Institute', 'Ranchi Lake', 'Tagore Hill', 'Hundru Falls'],
        activities: ['Cultural exploration', 'Lake boating', 'Tribal art shopping', 'Waterfall trekking']
      },
      netarhat: {
        name: 'Netarhat',
        attractions: ['Magnolia Point', 'Koel View Point', 'Sunset Point', 'Forest Rest House'],
        activities: ['Sunrise viewing', 'Nature photography', 'Forest walks', 'Hill station relaxation']
      },
      betla: {
        name: 'Betla National Park',
        attractions: ['Wildlife Safari', 'Palamau Fort', 'Betla Forest', 'Tribal Villages'],
        activities: ['Tiger spotting', 'Bird watching', 'Historical exploration', 'Tribal culture']
      },
      jamshedpur: {
        name: 'Jamshedpur',
        attractions: ['Jubilee Park', 'Tata Steel Zoological Park', 'Dimna Lake', 'Dalma Wildlife Sanctuary'],
        activities: ['City exploration', 'Wildlife viewing', 'Lake activities', 'Industrial heritage']
      },
      dhanbad: {
        name: 'Dhanbad',
        attractions: ['Maithon Dam', 'Topchanchi Lake', 'Coal Mines', 'Parasnath Hill'],
        activities: ['Dam visit', 'Lake boating', 'Industrial tour', 'Hill trekking']
      }
    };

    const selectedDest = destinations[formData.destination] || destinations.ranchi;
    const days = [];
    const duration = parseInt(formData.duration);

    for (let i = 1; i <= duration; i++) {
      const dayActivities = [];
      
      if (i === 1) {
        dayActivities.push(
          {
            time: "09:00 AM",
            activity: `Arrival at ${selectedDest.name}`,
            location: selectedDest.name,
            duration: "1 hour",
            cost: "Free"
          },
          {
            time: "10:30 AM",
            activity: `Visit ${selectedDest.attractions[0]}`,
            location: selectedDest.name,
            duration: "2 hours",
            cost: "₹200"
          },
          {
            time: "01:00 PM",
            activity: "Traditional Jharkhand lunch (Litti Chokha)",
            location: "Local Restaurant",
            duration: "1 hour",
            cost: formData.budget === 'low' ? "₹250" : formData.budget === 'medium' ? "₹400" : "₹600"
          },
          {
            time: "03:00 PM",
            activity: `Explore ${selectedDest.attractions[1] || 'Local Markets'}`,
            location: selectedDest.name,
            duration: "2 hours",
            cost: "₹300"
          },
          {
            time: "06:00 PM",
            activity: "Evening leisure and check-in",
            location: "Hotel",
            duration: "1 hour",
            cost: "Free"
          }
        );
      } else if (i === duration) {
        dayActivities.push(
          {
            time: "09:00 AM",
            activity: `Final visit to ${selectedDest.attractions[2] || 'Scenic spot'}`,
            location: selectedDest.name,
            duration: "2 hours",
            cost: "₹150"
          },
          {
            time: "12:00 PM",
            activity: "Shopping for souvenirs",
            location: "Local Market",
            duration: "1.5 hours",
            cost: "₹1000"
          },
          {
            time: "02:00 PM",
            activity: "Farewell lunch",
            location: "Restaurant",
            duration: "1 hour",
            cost: "₹500"
          },
          {
            time: "04:00 PM",
            activity: "Departure",
            location: selectedDest.name,
            duration: "1 hour",
            cost: "Free"
          }
        );
      } else {
        dayActivities.push(
          {
            time: "08:00 AM",
            activity: `${selectedDest.activities[i - 1] || 'Sightseeing'}`,
            location: selectedDest.name,
            duration: "3 hours",
            cost: "₹400"
          },
          {
            time: "12:00 PM",
            activity: "Local cuisine experience",
            location: "Traditional Restaurant",
            duration: "1 hour",
            cost: "₹350"
          },
          {
            time: "02:00 PM",
            activity: `Visit ${selectedDest.attractions[i] || 'Cultural site'}`,
            location: selectedDest.name,
            duration: "2.5 hours",
            cost: "₹250"
          },
          {
            time: "05:30 PM",
            activity: "Evening cultural program",
            location: "Cultural Center",
            duration: "1.5 hours",
            cost: "₹200"
          }
        );
      }

      days.push({
        day: i,
        title: `Day ${i} - ${selectedDest.name} ${i === 1 ? 'Arrival' : i === duration ? 'Departure' : 'Exploration'}`,
        activities: dayActivities
      });
    }

    return {
      title: `${duration}-Day ${selectedDest.name} Adventure`,
      totalCost: formData.budget === 'low' ? '₹5,000 - ₹10,000' : formData.budget === 'medium' ? '₹10,000 - ₹20,000' : '₹20,000 - ₹35,000',
      bestTime: "October to March",
      days: days
    };
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    if (name === 'interests') {
      if (checked) {
        setFormData(prev => ({
          ...prev,
          interests: [...prev.interests, value]
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          interests: prev.interests.filter(interest => interest !== value)
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const generateItinerary = async () => {
    setIsGenerating(true);
    setError('');
    
    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      
      if (!apiKey) {
        // Fallback to sample data if no API key
        await new Promise(resolve => setTimeout(resolve, 2000));
        const sampleItinerary = generateSampleItinerary();
        setGeneratedItinerary(sampleItinerary);
        setIsGenerating(false);
        return;
      }

      const prompt = `Create a detailed ${formData.duration}-day travel itinerary for ${formData.destination} in Jharkhand, India. 
      
      Preferences:
      - Budget: ${formData.budget} (low: ₹5K-10K, medium: ₹10K-20K, high: ₹20K+)
      - Interests: ${formData.interests.join(', ')}
      - Traveling with: ${formData.travelWith}
      - Accommodation: ${formData.accommodation}
      
      Please provide a JSON response with this exact structure:
      {
        "title": "Trip title",
        "totalCost": "Cost range",
        "bestTime": "Best time to visit",
        "days": [
          {
            "day": 1,
            "title": "Day title",
            "activities": [
              {
                "time": "09:00 AM",
                "activity": "Activity name",
                "location": "Location name",
                "duration": "Duration",
                "cost": "Cost (optional)"
              }
            ]
          }
        ]
      }
      
      Focus on authentic Jharkhand experiences including tribal culture, waterfalls, national parks, local cuisine, and handicrafts. Include realistic costs in Indian Rupees.`;

      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
        {
          contents: [{
            parts: [{ text: prompt }]
          }]
        },
        {
          headers: {
            'Content-Type': 'application/json'
          },
          timeout: 30000
        }
      );

      const aiResponse = response.data.candidates[0].content.parts[0].text;
      
      // Extract JSON from the response
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const itinerary = JSON.parse(jsonMatch[0]);
        setGeneratedItinerary(itinerary);
      } else {
        throw new Error('Invalid response format from AI');
      }
      
    } catch (error) {
      console.error('Error generating itinerary:', error);
      setError('Failed to generate AI itinerary. Using sample data instead.');
      
      // Fallback to sample itinerary
      await new Promise(resolve => setTimeout(resolve, 1000));
      const sampleItinerary = generateSampleItinerary();
      setGeneratedItinerary(sampleItinerary);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            AI Trip Planner ✨
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Let our AI create a personalized itinerary based on your preferences and interests
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Planning Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <Wand2 className="h-6 w-6 text-purple-600 mr-2" />
              Plan Your Journey
            </h2>

            <div className="space-y-6">
              {/* Destination */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Primary Destination
                </label>
                <select
                  name="destination"
                  value={formData.destination}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="">Select destination</option>
                  <option value="ranchi">Ranchi & Surroundings</option>
                  <option value="netarhat">Netarhat Region</option>
                  <option value="betla">Betla National Park</option>
                  <option value="jamshedpur">Jamshedpur Region</option>
                  <option value="dhanbad">Dhanbad & Coal Mines</option>
                </select>
              </div>

              {/* Duration */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Trip Duration
                </label>
                <select
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="2">2 Days</option>
                  <option value="3">3 Days</option>
                  <option value="5">5 Days</option>
                  <option value="7">1 Week</option>
                  <option value="14">2 Weeks</option>
                </select>
              </div>

              {/* Budget */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Budget Range (per person)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'low', label: 'Budget', range: '₹5K-10K' },
                    { id: 'medium', label: 'Comfort', range: '₹10K-20K' },
                    { id: 'high', label: 'Luxury', range: '₹20K+' }
                  ].map(budget => (
                    <label
                      key={budget.id}
                      className={`flex flex-col items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                        formData.budget === budget.id
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-green-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="budget"
                        value={budget.id}
                        checked={formData.budget === budget.id}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <DollarSign className="h-5 w-5 mb-1" />
                      <span className="text-sm font-medium">{budget.label}</span>
                      <span className="text-xs text-gray-500">{budget.range}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Interests */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Interests (select multiple)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {interests.map(interest => (
                    <label
                      key={interest}
                      className="flex items-center p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        name="interests"
                        value={interest}
                        checked={formData.interests.includes(interest)}
                        onChange={handleInputChange}
                        className="text-green-600 rounded focus:ring-green-500"
                      />
                      <span className="ml-2 text-sm">{interest}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Travel With */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Traveling With
                </label>
                <select
                  name="travelWith"
                  value={formData.travelWith}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="solo">Solo</option>
                  <option value="couple">Couple</option>
                  <option value="family">Family</option>
                  <option value="friends">Friends</option>
                </select>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={generateItinerary}
                  disabled={isGenerating || !formData.destination}
                  className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      {import.meta.env.VITE_GEMINI_API_KEY ? 'AI Generating Your Trip...' : 'Creating Sample Itinerary...'}
                    </>
                  ) : (
                    <>
                      <Wand2 className="h-5 w-5 mr-2" />
                      {import.meta.env.VITE_GEMINI_API_KEY ? 'Generate AI Itinerary' : 'Generate Sample Itinerary'}
                    </>
                  )}
                </button>
                
                {generatedItinerary && (
                  <button
                    onClick={() => {
                      setGeneratedItinerary(null);
                      setError('');
                    }}
                    className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Generated Itinerary */}
          <div className="space-y-6">
            {isGenerating && (
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Creating Your Itinerary</h3>
                <p className="text-gray-600">Our AI is crafting the perfect trip based on your preferences...</p>
              </div>
            )}

            {generatedItinerary && (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-6">
                  <h3 className="text-2xl font-bold mb-2">{generatedItinerary.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <span className="flex items-center">
                      <DollarSign className="h-4 w-4 mr-1" />
                      {generatedItinerary.totalCost}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      Best: {generatedItinerary.bestTime}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  {generatedItinerary.days.map(day => (
                    <div key={day.day} className="mb-8 last:mb-0">
                      <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                        <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center mr-3 font-bold">
                          {day.day}
                        </div>
                        {day.title}
                      </h4>

                      <div className="space-y-3 ml-11">
                        {day.activities.map((activity, index) => (
                          <div key={index} className="flex gap-4 p-3 bg-gray-50 rounded-lg">
                            <div className="text-sm text-green-600 font-medium min-w-[80px]">
                              {activity.time}
                            </div>
                            <div className="flex-1">
                              <h5 className="font-medium text-gray-800">{activity.activity}</h5>
                              <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                                <span className="flex items-center">
                                  <MapPin className="h-3 w-3 mr-1" />
                                  {activity.location}
                                </span>
                                <span className="flex items-center">
                                  <Clock className="h-3 w-3 mr-1" />
                                  {activity.duration}
                                </span>
                                {activity.cost && (
                                  <span className="flex items-center">
                                    <DollarSign className="h-3 w-3 mr-1" />
                                    {activity.cost}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}

                  <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
                    <button 
                      onClick={() => {
                        const element = document.createElement('a');
                        const file = new Blob([JSON.stringify(generatedItinerary, null, 2)], {type: 'application/json'});
                        element.href = URL.createObjectURL(file);
                        element.download = `${generatedItinerary.title.replace(/\s+/g, '_')}_itinerary.json`;
                        document.body.appendChild(element);
                        element.click();
                        document.body.removeChild(element);
                      }}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition-colors flex items-center justify-center"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download JSON
                    </button>
                    <button 
                      onClick={() => {
                        if (navigator.share) {
                          navigator.share({
                            title: generatedItinerary.title,
                            text: `Check out this amazing ${formData.duration}-day trip to ${formData.destination}!`,
                            url: window.location.href
                          });
                        } else {
                          navigator.clipboard.writeText(`${generatedItinerary.title}\n\nTotal Cost: ${generatedItinerary.totalCost}\nBest Time: ${generatedItinerary.bestTime}\n\nGenerated at: ${window.location.href}`);
                          alert('Itinerary details copied to clipboard!');
                        }
                      }}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors flex items-center justify-center"
                    >
                      <Share className="h-4 w-4 mr-2" />
                      Share Itinerary
                    </button>
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                <div className="flex items-center">
                  <AlertCircle className="h-5 w-5 text-yellow-600 mr-2" />
                  <p className="text-yellow-800">{error}</p>
                </div>
              </div>
            )}

            {!generatedItinerary && !isGenerating && (
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-green-100 to-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Wand2 className="h-12 w-12 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Ready to Plan?</h3>
                <p className="text-gray-600">Fill out the form to generate your personalized Jharkhand itinerary</p>
                {!import.meta.env.VITE_GEMINI_API_KEY && (
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-700">
                      💡 Add your Gemini API key to .env file for AI-powered itineraries
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}