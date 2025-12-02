import React, { useState, useEffect, useRef } from "react";

export default function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! Ask me anything about crops, irrigation, fertilizer, or pests." }
  ]);
  const [listening, setListening] = useState(false);
  const [language, setLanguage] = useState("en-IN"); // default Hindi/India
  const recognitionRef = useRef(null);

  // Initialize SpeechRecognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support speech recognition!");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = language;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      handleUserMessage(transcript);
      setListening(false);
    };

    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
  }, [language]);

  const handleUserMessage = (text) => {
    setMessages((prev) => [...prev, { sender: "user", text }]);
    const response = generateAIResponse(text);
    setTimeout(() => {
      setMessages((prev) => [...prev, { sender: "bot", text: response }]);
    }, 800);
  };

  const generateAIResponse = (text) => {
    text = text.toLowerCase();
    if (text.includes("fertilizer")) return "Recommended fertilizer: NPK 20:20:20 for your crop.";
    if (text.includes("irrigation") || text.includes("water")) return "Irrigate twice a week using drip system.";
    if (text.includes("pest")) return "Common pests: Aphids, Leaf Miner. Use neem oil or introduce ladybugs.";
    if (text.includes("crop")) return "For your land, Sunflower or Soybean could be suitable.";
    return "I'm here to answer crop, irrigation, fertilizer, and pest related queries!";
  };

  const startListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.lang = language;
      setListening(true);
      recognitionRef.current.start();
    }
  };

  const translatePage = () => {
    const lang = prompt("Enter language code: hi (Hindi), ta (Tamil), te (Telugu), kn (Kannada), en (English)");
    if (!lang) return;
    document.documentElement.lang = lang;
    alert("Page language changed. For full translation, implement i18n library.");
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white rounded-full w-16 h-16 shadow-lg flex items-center justify-center text-2xl z-50"
        title="Voice Assistant"
      >
        💬
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 bg-white border-2 border-green-600 rounded-2xl shadow-lg z-50 flex flex-col overflow-hidden">
          
          {/* Header */}
          <div className="bg-green-600 text-white px-4 py-2 rounded-t-2xl flex justify-between items-center">
            <h2 className="font-bold">Voice Assistant</h2>
            <button onClick={() => setIsOpen(false)} className="text-xl font-bold">×</button>
          </div>

          {/* Language Selector */}
          <div className="p-2 border-b border-green-100">
            <select
              className="w-full p-1 border rounded"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="en-IN">Hindi</option>
              <option value="ta-IN">Tamil</option>
              <option value="te-IN">Telugu</option>
              <option value="kn-IN">Kannada</option>
              <option value="en-US">English</option>
            </select>
          </div>

          {/* Chat Messages */}
          <div className="p-2 h-64 overflow-y-auto flex flex-col gap-2">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-2 rounded-lg max-w-xs ${
                  msg.sender === "user" ? "bg-green-100 self-end" : "bg-gray-100 self-start"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="p-2 border-t border-green-100 flex flex-col gap-2 items-center">
            <button
              onClick={startListening}
              className={`px-4 py-2 rounded-lg text-white ${listening ? "bg-red-500 animate-pulse" : "bg-green-600 hover:bg-green-700"}`}
            >
              {listening ? "Listening..." : "Press to Talk"}
            </button>

            {/* Translate Button */}
            <button
              onClick={translatePage}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
            >
              🌐 Translate Page
            </button>
          </div>
        </div>
      )}
    </>
  );
}
