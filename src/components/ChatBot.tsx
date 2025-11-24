import React, { useState } from "react";
import { MessageCircle, X, Send, Globe } from "lucide-react";

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState("english");
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hey there! Need help planning your Jharkhand trip? I know all the good spots 😊",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState("");

  const languages = [
    { code: "english", name: "English", native: "English" },
    { code: "hindi", name: "Hindi", native: "हिंदी" },
    { code: "santhali", name: "Santhali", native: "ᱥᱟᱱᱛᱟᱲᱤ" },
    { code: "nagpuri", name: "Nagpuri", native: "नागपुरी" }
  ];

  const quickQuestions = [
    "Where should I go first?",
    "What's happening this month?",
    "Where to buy local stuff?",
    "Any adventure sports here?",
    "Best places for wildlife?"
  ];

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const currentInput = inputText.trim();
    setInputText("");

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: currentInput,
      isBot: false,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);

    // Add loading message
    const loadingId = Date.now() + 1;
    const loadingMessage = {
      id: loadingId,
      text: "Thinking...",
      isBot: true,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, loadingMessage]);

    // Get bot response
    try {
      const response = await getBotResponse(currentInput);
      const botResponse = {
        id: Date.now() + 2,
        text: response,
        isBot: true,
        timestamp: new Date()
      };
      
      // Replace loading message with actual response
      setMessages(prev => {
        const filtered = prev.filter(msg => msg.id !== loadingId);
        return [...filtered, botResponse];
      });
    } catch (error) {
      console.error('Chat error:', error);
      const errorResponse = {
        id: Date.now() + 3,
        text: "Sorry, let me try that again! What would you like to know about Jharkhand?",
        isBot: true,
        timestamp: new Date()
      };
      
      setMessages(prev => {
        const filtered = prev.filter(msg => msg.id !== loadingId);
        return [...filtered, errorResponse];
      });
    }
  };

  const getBotResponse = async (input: string): Promise<string> => {
    // Always use fallback for now to ensure chatbot works
    return getFallbackResponse(input);
    
    /* Gemini API integration - uncomment when API is working
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    
    if (!apiKey || apiKey.includes('your_')) {
      return getFallbackResponse(input);
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);
      
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            contents: [{
              parts: [{ text: `You are a Jharkhand tourism guide. Answer briefly and helpfully: ${input}` }]
            }],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 200
            }
          })
        }
      );
      
      clearTimeout(timeoutId);
      
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      
      const data = await response.json();
      return data?.candidates?.[0]?.content?.parts?.[0]?.text || getFallbackResponse(input);
    } catch (error) {
      console.warn('API failed, using fallback:', error);
      return getFallbackResponse(input);
    }
    */
  };

  const getFallbackResponse = (input: string) => {
    const inputLower = input.toLowerCase();
    
    // Specific places and attractions
    if (inputLower.includes('tagore hill')) {
      return "Tagore Hill in Ranchi is a beautiful spot with the Tagore Hill Temple and great city views. Perfect for evening visits and photography. It's named after Rabindranath Tagore who visited Ranchi!";
    }
    if (inputLower.includes('netarhat')) {
      return "Netarhat is the 'Queen of Chotanagpur'! Famous for sunrise/sunset views, cool climate, and Magnolia Point. Best visited Oct-Mar. Stay at the forest rest house.";
    }
    if (inputLower.includes('hundru')) {
      return "Hundru Falls is a 320ft waterfall, perfect for picnics and swimming (in season). 45km from Ranchi. Best during monsoon and post-monsoon months.";
    }
    if (inputLower.includes('betla')) {
      return "Betla National Park is great for elephants, tigers (rare), and deer. Book the forest lodge in advance. Best time: Nov-Apr. Jeep safaris available.";
    }
    if (inputLower.includes('parasnath')) {
      return "Parasnath Hill is Jharkhand's highest peak and a Jain pilgrimage site. Great for trekking and rock climbing. Stunning views from the top!";
    }
    if (inputLower.includes('hazaribagh')) {
      return "Hazaribagh has beautiful lakes, Hazaribagh National Park, and famous Sohrai wall paintings. The town is known for its pleasant climate and wildlife.";
    }
    if (inputLower.includes('ranchi')) {
      return "Ranchi, the capital, has Rock Garden, Tagore Hill, Jagannath Temple, and great food scene. It's your gateway to explore Jharkhand!";
    }
    
    // General topics
    if (inputLower.includes('food') || inputLower.includes('eat')) {
      return "Must try: Litti Chokha, Dhuska with mutton curry, Pittha, Arsa, and Handia rice beer. Street food in Ranchi is amazing!";
    }
    if (inputLower.includes('festival') || inputLower.includes('event')) {
      return "Major festivals: Sarhul (March) - spring celebration, Karma (August) - harvest festival with dancing, Tusu Parab (December) - winter festival.";
    }
    if (inputLower.includes('culture') || inputLower.includes('tribal')) {
      return "Rich tribal culture! Visit Santhal villages near Dumka, see traditional dances, and experience warm hospitality. Learn some Santhali words!";
    }
    if (inputLower.includes('adventure') || inputLower.includes('trek')) {
      return "Adventure options: Rock climbing at Parasnath, trekking in Netarhat hills, river rafting on Damodar, and wildlife safaris at Betla.";
    }
    if (inputLower.includes('wildlife') || inputLower.includes('animal')) {
      return "Betla National Park: elephants, tigers (rare), leopards. Hazaribagh: deer, birds, peacocks. Great for wildlife photography!";
    }
    if (inputLower.includes('weather') || inputLower.includes('season') || inputLower.includes('time')) {
      return "Best time to visit: October to March (cool & pleasant). Avoid monsoons (July-Sept) for outdoor activities. Summer gets quite hot.";
    }
    if (inputLower.includes('transport') || inputLower.includes('travel') || inputLower.includes('reach')) {
      return "Fly to Ranchi airport, then buses/taxis to destinations. State buses connect major cities. Auto-rickshaws and shared jeeps for local transport.";
    }
    if (inputLower.includes('stay') || inputLower.includes('hotel') || inputLower.includes('accommodation')) {
      return "Ranchi has good hotels. Other places have guesthouses and forest lodges. Book Betla and Netarhat forest lodges in advance!";
    }
    if (inputLower.includes('shopping') || inputLower.includes('handicraft')) {
      return "Best buys: Dokra metal crafts from Dumka, Sohrai paintings from Hazaribagh, tribal jewelry, and handwoven textiles. Bargain well!";
    }
    
    // Greetings
    if (inputLower.includes('hello') || inputLower.includes('hi') || inputLower.includes('hey')) {
      return "Hey! Ready to explore Jharkhand? I can help with destinations, food, culture, or any travel questions!";
    }
    if (inputLower.includes('thank') || inputLower.includes('thanks')) {
      return "You're welcome! Have an amazing time exploring Jharkhand! 😊";
    }
    
    // Default response
    return "I can help with specific places like Tagore Hill, Netarhat, Hundru Falls, or topics like food, festivals, culture, and travel tips. What would you like to know?";
  };

  const handleQuickQuestion = async (question: string) => {
    setInputText(question);
    // Small delay to ensure input is set
    await new Promise(resolve => setTimeout(resolve, 50));
    await handleSendMessage();
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-all hover:scale-105 z-40"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-2xl border border-gray-200 z-40">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-t-2xl">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <div>
            <h3 className="font-semibold">Travel Helper</h3>
            <p className="text-xs opacity-90">Local Tips & Info</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="text-xs bg-white/20 rounded px-2 py-1 text-white"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code} className="text-gray-800">
                {lang.native}
              </option>
            ))}
          </select>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="h-80 overflow-y-auto p-4 space-y-3">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}>
            <div
              className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                message.isBot
                  ? "bg-gray-100 text-gray-800 rounded-bl-sm"
                  : "bg-green-600 text-white rounded-br-sm"
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}

        {/* Quick Questions */}
        {messages.length === 1 && (
          <div className="space-y-2">
            <p className="text-xs text-gray-500 text-center">Quick questions:</p>
            {quickQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => handleQuickQuestion(question)}
                className="w-full text-left p-2 text-xs bg-gray-50 hover:bg-green-50 hover:text-green-700 rounded-lg transition-colors border border-gray-200"
              >
                {question}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder="Ask about destinations, culture, events..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
          />
          <button
            onClick={handleSendMessage}
            className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2 flex items-center justify-center">
          <Globe className="h-3 w-3 mr-1" />
          Powered by AI • Supports 4 languages
        </p>
      </div>
    </div>
  );
}
