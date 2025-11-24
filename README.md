# Jharkhand Tourism Website 🌿
(It was made for the SIH)

A comprehensive tourism platform for Jharkhand state featuring local guides, destination information, trip planning tools, and immersive experiences.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🔧 Environment Setup

Create a `.env` file in the root directory:

```env
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

### Getting API Keys

**Google Maps API**: 
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Maps JavaScript API and Maps Embed API
4. Create credentials (API key)
5. Restrict the key to your domain for security

**Google Gemini AI**: 
1. Visit [Google AI Studio](https://aistudio.google.com/)
2. Sign in with your Google account
3. Generate a new API key
4. Copy the key to your `.env` file

## ✨ Features

### 🏞️ Core Features
- **Destinations**: Comprehensive info on waterfalls, national parks, hill stations
- **SafarBuddy**: Connect with verified local guides
- **Trip Planner**: AI-powered itinerary planning
- **Interactive Map**: Explore attractions with embedded Google Maps
- **Virtual Tours**: 360° immersive experiences of popular destinations
- **Smart Chatbot**: AI-powered travel assistant with local knowledge
- **Events Calendar**: Local festivals and cultural events
- **Transport Info**: Bus routes, schedules, and travel information
- **Marketplace**: Local handicrafts and souvenirs
- **Analytics Dashboard**: Tourism statistics and insights

### 🛠️ Technical Features
- **Responsive Design**: Works on all devices
- **TypeScript**: Type-safe development
- **Modern UI**: Clean, intuitive interface with Tailwind CSS
- **Fast Performance**: Optimized with Vite
- **Offline Fallbacks**: Works without API keys using local data
- **SEO Friendly**: Optimized for search engines

## 🏗️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Maps**: Google Maps API
- **AI**: Google Gemini AI
- **HTTP Client**: Axios

## 📱 Pages & Components

### Pages
- **Home**: Landing page with hero section and features overview
- **Destinations**: Browse and explore tourist attractions
- **SafarBuddy**: Find and book local guides
- **Trip Planner**: Create custom itineraries
- **Interactive Map**: Explore locations on map
- **Virtual Tours**: 360° destination experiences
- **Events**: Local festivals and cultural events
- **Marketplace**: Shop local products
- **Transport**: Travel information and routes
- **Profile**: User dashboard and settings
- **Analytics**: Tourism statistics (admin)

### Components
- **Header**: Navigation with user authentication
- **Footer**: Site links and information
- **ChatBot**: AI-powered travel assistant
- **AuthModal**: Login/signup functionality

## 🎯 Key Improvements Made

### ✅ Fixed Issues
- **TypeScript Errors**: All components now have proper type definitions
- **Chatbot**: Working AI assistant with comprehensive local knowledge
- **Interactive Map**: Functional Google Maps integration
- **Virtual Tours**: Immersive 360° experiences for each destination
- **Responsive Design**: Mobile-friendly across all pages
- **API Integration**: Proper error handling and fallbacks

### 🔧 Technical Fixes
- Fixed TypeScript type definitions across all components
- Implemented proper error boundaries and fallback UI
- Optimized API calls with timeout and retry logic
- Added comprehensive local data for offline functionality
- Improved state management and component lifecycle

## 🌐 Development

### Without API Keys
The website works perfectly without API keys by using:
- Local fallback data for chatbot responses
- Static map images and location information
- Mock data for all features

### With API Keys
Enhanced functionality includes:
- Real-time AI chatbot responses
- Interactive Google Maps with markers
- Live location data and directions

### Development Commands
```bash
# Install dependencies
npm install

# Start dev server (usually runs on http://localhost:5173)
npm run dev

# Type checking
npm run build

# Lint code
npm run lint

# Preview production build
npm run preview
```

## 🚀 Deployment

The project is configured for easy deployment on:
- **Vercel** (recommended)
- **Netlify**
- **GitHub Pages**
- Any static hosting service

## 🤝 Contributing

We welcome contributions! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🎯 Project Goals

- Promote Jharkhand tourism
- Support local guides and businesses
- Provide authentic travel experiences
- Showcase tribal culture and natural beauty
- Make travel planning easier for visitors

## 📞 Support

For issues or questions:
- Create an issue on GitHub
- Contact the development team
- Check the documentation

---

**Built with ❤️ for travelers who want to experience the real Jharkhand**

*Discover hidden gems, connect with locals, and create unforgettable memories in the heart of India.*
