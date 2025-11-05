import React, { useState, useRef, useEffect } from 'react';

// SmartBot Page Component
const SmartBot = () => {
  // State for the conversation history
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am a simple AI chatbot powered by a hypothetical Spring AI backend. Ask me anything!' }
  ]);
  
  // State for the current input field value
  const [input, setInput] = useState('');
  
  // State for showing the loading/typing indicator
  const [isLoading, setIsLoading] = useState(false);
  
  // Ref to automatically scroll to the latest message
  const messagesEndRef = useRef(null);

  // Scroll to the bottom of the messages list whenever messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // --- API Interaction Function ---
  // NOTE: This function simulates the interaction with a Spring AI backend.
  // The actual Spring AI application must expose a POST endpoint at '/api/chat'
  // that accepts a JSON body { "prompt": "..." } and returns a JSON response
  // { "response": "..." }.
  const fetchAIResponse = async (userPrompt) => {
    // Append user message to display immediately
    const newUserMessage = { role: 'user', content: userPrompt };
    setMessages(prev => [...prev, newUserMessage]);
    
    setIsLoading(true);
    
    const apiUrl = '/api/chat'; // Assumed Spring AI endpoint

    try {
      // Exponential backoff mechanism for API calls
      const MAX_RETRIES = 3;
      let response = null;
      let finalError = null;

      for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
        try {
          response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            // The prompt field maps to what Spring AI will typically consume
            body: JSON.stringify({ prompt: userPrompt }),
          });

          if (response.ok) {
            break; // Success!
          } else {
            // Treat non-OK status as a temporary failure for retry
            const errorText = await response.text();
            throw new Error(`Server Error (${response.status}): ${errorText}`);
          }
        } catch (error) {
          finalError = error;
          console.error(`Attempt ${attempt + 1} failed:`, error);
          if (attempt < MAX_RETRIES - 1) {
            const delay = Math.pow(2, attempt) * 1000; // 1s, 2s, 4s delay
            await new Promise(resolve => setTimeout(resolve, delay));
          } else {
            // Last attempt failed
            throw finalError;
          }
        }
      }

      if (!response || !response.ok) {
         throw finalError || new Error("Failed to get a successful response after multiple retries.");
      }

      const data = await response.json();
      
      // Expected response format from the Spring AI endpoint: { "response": "..." }
      const aiResponseContent = data.response || "Sorry, I received an empty or invalid response from the AI.";

      // Add the assistant's response
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponseContent }]);

    } catch (error) {
      console.error("Chat API Error:", error);
      // Display a user-friendly error message in the chat
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `Connection Error: Could not reach the Spring AI backend at ${apiUrl}. Please ensure the server is running. Details: ${error.message}` 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  // --- Input Handling ---
  
  const handleSend = (e) => {
    e.preventDefault();
    const trimmedInput = input.trim();
    if (!trimmedInput || isLoading) return;

    // Clear input first, then start the fetch process
    setInput('');
    fetchAIResponse(trimmedInput);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault(); // Prevent new line on Enter
      handleSend(e);
    }
  };
  
  // --- UI Components for Messages ---

  const MessageBubble = ({ message }) => {
    const isUser = message.role === 'user';
    
    // Determine styling based on role
    const userClass = 'bg-indigo-600 text-white self-end rounded-br-none';
    const assistantClass = 'bg-gray-700 text-gray-100 self-start rounded-tl-none';
    
    // Icon for the speaker (using inline SVG for portability)
    const SpeakerIcon = () => (
      <div className={`p-2 rounded-full ${isUser ? 'bg-indigo-700' : 'bg-gray-600'} flex items-center justify-center h-8 w-8 flex-shrink-0 text-white`}>
        {isUser ? (
          // User Icon
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        ) : (
          // AI Icon
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2s2-.9 2-2V4a2 2 0 0 0-2-2zM4 10v4c0 1.1.9 2 2 2h2v-4H4zm16 0v4c0 1.1-.9 2-2 2h-2v-4h4zM10 16h4v4c0 1.1-.9 2-2 2s-2-.9-2-2v-4z"/></svg>
        )}
      </div>
    );

    return (
      <div className={`flex items-start mb-4 gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
        {!isUser && <SpeakerIcon />}
        <div className={`max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl p-3 shadow-lg rounded-xl transition-all duration-300 ${isUser ? userClass : assistantClass}`}>
          {/* Ensure content breaks lines and preserves formatting */}
          <p className="text-sm break-words whitespace-pre-wrap">{message.content}</p>
        </div>
        {isUser && <SpeakerIcon />}
      </div>
    );
  };

  // Loading indicator with custom animation
  const LoadingIndicator = () => (
    <div className="flex items-center mb-4 gap-3">
      <div className="p-2 rounded-full bg-gray-600 flex items-center justify-center h-8 w-8 flex-shrink-0 text-white">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2s2-.9 2-2V4a2 2 0 0 0-2-2zM4 10v4c0 1.1.9 2 2 2h2v-4H4zm16 0v4c0 1.1-.9 2-2 2h-2v-4h4zM10 16h4v4c0 1.1-.9 2-2 2s-2-.9-2-2v-4z"/></svg>
      </div>
      <div className="bg-gray-700 text-gray-100 p-3 shadow-lg rounded-xl rounded-tl-none flex space-x-1 items-center">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse-slow delay-0"></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse-slow delay-300"></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse-slow delay-600"></div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-purple-900/20 text-white p-4 sm:p-6 flex flex-col items-center">
      {/* Custom Tailwind animation styles */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: .5; }
        }
        .animate-pulse-slow {
          animation: pulse 1.5s infinite;
        }
        /* Custom scrollbar for better look in dark theme */
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(97, 23, 172, 1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(97, 23, 172, 1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(97, 23, 172, 1);
        }
      `}</style>
      
      <div className="w-full max-w-3xl flex flex-col h-[90vh] bg-gray-800 rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <header className="p-4 border-b border-gray-700 bg-gray-800 flex items-center rounded-t-2xl">
          <h1 className="text-xl font-bold text-indigo-400 flex items-center">
            {/* AI Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M12 2a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2s2-.9 2-2V4a2 2 0 0 0-2-2zM4 10v4c0 1.1.9 2 2 2h2v-4H4zm16 0v4c0 1.1-.9 2-2 2h-2v-4h4zM10 16h4v4c0 1.1-.9 2-2 2s-2-.9-2-2v-4z"/></svg>
            SmartBot Chat
          </h1>
        </header>
        
        {/* Message Area */}
        <div className="flex-grow p-4 overflow-y-auto space-y-4 custom-scrollbar">
          {messages.map((msg, index) => (
            <MessageBubble key={index} message={msg} />
          ))}
          
          {/* Loading Indicator */}
          {isLoading && <LoadingIndicator />}
          
          <div ref={messagesEndRef} />
        </div>
        
        {/* Input Form */}
        <form onSubmit={handleSend} className="p-4 border-t border-gray-700 bg-gray-800 rounded-b-2xl">
          <div className="flex items-end gap-3">
            <textarea
              className="flex-grow p-3 bg-gray-700 border border-gray-600 rounded-xl text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none transition-all duration-200 h-12 overflow-hidden"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className={`p-3 rounded-xl transition-all duration-300 transform shadow-lg
                ${!input.trim() || isLoading 
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed' 
                  : 'bg-indigo-500 hover:bg-indigo-600 active:scale-95 text-white'
                } flex items-center justify-center h-12 w-12 flex-shrink-0`}
              title="Send Message"
            >
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                // Send Icon
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4 20-7z"/><path d="M11 11l4 4"/></svg>
              )}
            </button>
          </div>
        </form>
        
      </div>
    </div>
  );
};

export default SmartBot;