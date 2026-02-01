import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Sample ocean wisdom quotes
const oceanWisdomQuotes = [
  "The ocean's voice carries ancient wisdom, speaking of patience and eternal change.",
  "Like waves that never cease, life's rhythm flows in constant, beautiful motion.",
  "The deepest waters hold the most profound secrets, just as the quiet mind reveals the deepest truths.",
  "We are like the ocean—what you see on the surface is only a fraction of our true depth.",
  "The tide reminds us that life ebbs and flows; no moment, good or bad, lasts forever.",
  "Just as the ocean connects distant shores, our shared humanity connects us across all divides.",
  "Even in stillness, the ocean is never truly still—beneath the surface, life teems with possibility.",
  "The sea knows no boundaries, teaching us that our spirits are equally boundless.",
  "Every wave begins as a gentle ripple, just as every great change begins with a single action.",
  "The ocean, in its vastness, reminds us that we are but a small part of something far greater.",
  "From the shore, the ocean seems endless; from the depths, it becomes an intimate embrace.",
  "The whale's song travels through ocean depths—a reminder that our actions echo far beyond our sight.",
  "In the ocean's blue depths, time moves differently, teaching us to find our own rhythm in life's current.",
  "Water shapes itself to its container, yet remains itself—so too can we adapt without losing our essence.",
  "The gentle power of water carves coastlines over centuries—a testament to the strength of persistence."
];

// Natural prompts for the Poetic Oracle game
const oraclePrompts = [
  "Today the river whispers...",
  "Between the stars and silence...",
  "The ancient trees remember...",
  "Through winter's breath, the mountains...",
  "When ocean meets horizon...",
  "As dawn paints the sky...",
  "Within the wild garden...",
];

type Message = {
  id: number;
  text: string;
  sender: 'user' | 'whale';
  timestamp: Date;
};

// Enum for the different chat modes
type ChatMode = 'wisdom' | 'poetic-oracle' | 'daily-haiku' | 'exquisite-corpse';
type ExquisiteCorpseState = 'start' | 'user-input' | 'completion';

const OceanChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [randomIndex, setRandomIndex] = useState(0);
  const [typingAnimation, setTypingAnimation] = useState(false);
  const [chatMode, setChatMode] = useState<ChatMode>('wisdom');
  const [exquisiteCorpseState, setExquisiteCorpseState] = useState<ExquisiteCorpseState>('start');
  const [exquisiteCorpseLines, setExquisiteCorpseLines] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Initial greeting message
  useEffect(() => {
    const initialMessage: Message = {
      id: Date.now(),
      text: "Bienvenido a Echo Blues. Soy la voz de la ballena, portadora de sabiduría oceánica. Puedes charlar conmigo o explorar las opciones de poesía usando los botones que aparecen arriba:",
      sender: 'whale',
      timestamp: new Date()
    };
    
    const buttonExplanation: Message = {
      id: Date.now() + 1,
      text: "• Poetic Oracle: Te daré una frase poética para que la completes.\n• Daily Haiku: Crearé un haiku basado en tus palabras clave.\n• Exquisite Corpse: Crearemos un poema colaborativo por turnos.",
      sender: 'whale',
      timestamp: new Date()
    };
    
    setMessages([initialMessage, buttonExplanation]);
  }, []);
  
  // Auto-scroll to the latest message
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);
  
  // Add a new message to the chat
  const addMessage = (text: string, sender: 'user' | 'whale') => {
    const newMessage: Message = {
      id: Date.now(),
      text,
      sender,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newMessage]);
  };
  
  // Handle message submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputText.trim()) return;
    
    // Add user message
    addMessage(inputText, 'user');
    setInputText('');
    setTypingAnimation(true);
    
    // Process according to the current chat mode
    switch(chatMode) {
      case 'wisdom':
        handleWisdomResponse();
        break;
      case 'poetic-oracle':
        handlePoeticOracleResponse(inputText);
        break;
      case 'daily-haiku':
        handleDailyHaikuResponse(inputText);
        break;
      case 'exquisite-corpse':
        handleExquisiteCorpseResponse(inputText);
        break;
    }
  };

  // Handle response for the normal wisdom mode
  const handleWisdomResponse = () => {
    setTimeout(() => {
      // Pick a new random quote
      let newIndex = Math.floor(Math.random() * oceanWisdomQuotes.length);
      // Ensure we don't repeat the last quote
      while (newIndex === randomIndex) {
        newIndex = Math.floor(Math.random() * oceanWisdomQuotes.length);
      }
      setRandomIndex(newIndex);
      
      addMessage(oceanWisdomQuotes[newIndex], 'whale');
      setTypingAnimation(false);
    }, 2000);
  };

  // Start Poetic Oracle game
  const startPoeticOracle = () => {
    setChatMode('poetic-oracle');
    setTypingAnimation(true);
    
    // Randomly select a prompt
    const randomPrompt = oraclePrompts[Math.floor(Math.random() * oraclePrompts.length)];
    
    setTimeout(() => {
      addMessage(randomPrompt, 'whale');
      setTypingAnimation(false);
    }, 1000);
  };

  // Handle user response to Poetic Oracle
  const handlePoeticOracleResponse = (userInput: string) => {
    setTimeout(() => {
      // Generate poetic response based on user input
      const responses = [
        `Your words reveal the hidden voice of the waters.`,
        `Such poetry flows from your soul like starlight.`,
        `The echoes of your verse resonate through the cosmos.`,
        `Nature herself would smile at your poetic vision.`,
        `Your completion weaves beautifully into the tapestry of imagination.`
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      addMessage(randomResponse, 'whale');
      
      // Reset chat mode after response
      setChatMode('wisdom');
      setTypingAnimation(false);
    }, 1500);
  };

  // Start Daily Haiku game
  const startDailyHaiku = () => {
    setChatMode('daily-haiku');
    setTypingAnimation(true);
    
    setTimeout(() => {
      addMessage("Tell me two or three words that evoke your day or feelings about nature.", 'whale');
      setTypingAnimation(false);
    }, 1000);
  };

  // Handle user keywords for Daily Haiku
  const handleDailyHaikuResponse = (userInput: string) => {
    setTimeout(() => {
      const keywords = userInput.split(/[\s,]+/).filter(word => word.length > 0);
      
      if (keywords.length < 1) {
        addMessage("Please provide at least one word for me to create a haiku.", 'whale');
        setTypingAnimation(false);
        return;
      }
      
      // Generate a haiku based on user keywords
      let haiku = generateHaiku(keywords);
      
      addMessage(haiku, 'whale');
      
      // Reset chat mode after response
      setChatMode('wisdom');
      setTypingAnimation(false);
    }, 2000);
  };

  // Function to generate a haiku based on keywords
  const generateHaiku = (keywords: string[]) => {
    // This is a simplified implementation
    // In a real application, you might use more sophisticated methods or API calls
    
    const firstLines = [
      "Morning light breaking",
      "Whispers in the wind",
      "Gentle rain falling",
      "Autumn leaves drifting",
      "Moonlight on water"
    ];
    
    const middleLines = [
      "silence among stars serene",
      "memories flood through my mind",
      "nature's breath surrounding",
      "the moment suspends in time",
      "echoes of distant dreams"
    ];
    
    const lastLines = [
      "peace finds me at last",
      "my heart opens wide",
      "returning to self",
      "harmony restored",
      "the cycle renews"
    ];
    
    // Use the keywords to influence line selection (simplified approach)
    const keywordStr = keywords.join(' ').toLowerCase();
    let haiku = "";
    
    // Simple customization based on keywords
    if (keywordStr.includes('wind') || keywordStr.includes('breeze')) {
      haiku = "Wind blowing softly,\ncaressing the tall grasses,\ndancing in the light.";
    } else if (keywordStr.includes('star') || keywordStr.includes('night')) {
      haiku = "Night stars twinkling bright,\nsilence among constellations,\ndreams drift endlessly.";
    } else if (keywordStr.includes('water') || keywordStr.includes('ocean') || keywordStr.includes('sea')) {
      haiku = "Ocean waves rolling,\nendless blue touching the sky,\ntime slows with each breath.";
    } else {
      // Random haiku if no specific keywords match
      const first = firstLines[Math.floor(Math.random() * firstLines.length)];
      const middle = middleLines[Math.floor(Math.random() * middleLines.length)];
      const last = lastLines[Math.floor(Math.random() * lastLines.length)];
      
      haiku = `${first},\n${middle},\n${last}.`;
    }
    
    return haiku;
  };

  // Start Exquisite Corpse game
  const startExquisiteCorpse = () => {
    setChatMode('exquisite-corpse');
    setExquisiteCorpseState('start');
    setTypingAnimation(true);
    
    // Initial phrases for the Exquisite Corpse game
    const initialPhrases = [
      "On sleeping ice, the bear dances",
      "Through emerald forests, moonlight wanders",
      "Between heartbeats, time suspends",
      "Beneath silver clouds, memories bloom",
      "Within the ancient cave, echoes whisper"
    ];
    
    const initialPhrase = initialPhrases[Math.floor(Math.random() * initialPhrases.length)];
    setExquisiteCorpseLines([initialPhrase]);
    
    setTimeout(() => {
      addMessage(`${initialPhrase}...`, 'whale');
      addMessage("Add the next line to our collaborative poem.", 'whale');
      setExquisiteCorpseState('user-input');
      setTypingAnimation(false);
    }, 1000);
  };

  // Handle user input for Exquisite Corpse
  const handleExquisiteCorpseResponse = (userInput: string) => {
    // Add user's line to the poem
    const updatedLines = [...exquisiteCorpseLines, userInput];
    setExquisiteCorpseLines(updatedLines);
    
    if (exquisiteCorpseState === 'user-input') {
      setTypingAnimation(true);
      // Bot adds the final line
      setTimeout(() => {
        const finalLines = [
          "The tides recall forgotten dreams",
          "Whispers become symphonies of light",
          "Mountains bow to passing clouds",
          "Shadows dance with unseen spirits",
          "The universe sighs with ancient wisdom"
        ];
        
        const finalLine = finalLines[Math.floor(Math.random() * finalLines.length)];
        const completePoem = [...updatedLines, finalLine];
        
        setExquisiteCorpseLines(completePoem);
        addMessage(finalLine, 'whale');
        
        // Display the complete poem
        setTimeout(() => {
          const poemText = `Our completed Exquisite Corpse poem:\n\n${completePoem.join('\n')}`;
          addMessage(poemText, 'whale');
          
          // Reset chat state
          setChatMode('wisdom');
          setExquisiteCorpseState('start');
          setTypingAnimation(false);
        }, 1500);
      }, 1500);
    }
  };
  
  return (
    <div className="ocean-chatbot-container">
      {/* Chat toggle button */}
      <motion.button 
        className={`chat-toggle-button ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="toggle-icon">
          {isOpen ? '✕' : '🐋'}
        </span>
        <span className="toggle-text">
          {isOpen ? 'Close' : 'Whale Wisdom'}
        </span>
      </motion.button>
      
      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="chat-window"
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            <div className="chat-header">
              <h3>Ocean's Wisdom & Poetry</h3>
              <div className="wave-decoration"></div>
            </div>
            
            {/* Poetry mode buttons */}
            <div className="poetry-buttons">
              <motion.button 
                className="poetry-btn oracle-btn"
                onClick={startPoeticOracle}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={typingAnimation}
              >
                <span className="btn-icon">🔮</span>
                <span className="btn-text">Poetic Oracle</span>
              </motion.button>
              
              <motion.button 
                className="poetry-btn haiku-btn"
                onClick={startDailyHaiku}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={typingAnimation}
              >
                <span className="btn-icon">🍃</span>
                <span className="btn-text">Daily Haiku</span>
              </motion.button>
              
              <motion.button 
                className="poetry-btn corpse-btn"
                onClick={startExquisiteCorpse}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={typingAnimation}
              >
                <span className="btn-icon">✨</span>
                <span className="btn-text">Exquisite Corpse</span>
              </motion.button>
            </div>
            
            <div className="messages-container">
              {messages.map(message => (
                <div 
                  key={message.id}
                  className={`message ${message.sender === 'whale' ? 'whale-message' : 'user-message'}`}
                >
                  {message.sender === 'whale' && (
                    <div className="avatar">🐋</div>
                  )}
                  <div className="message-content">
                    <p>{message.text.split('\n').map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        {i < message.text.split('\n').length - 1 && <br />}
                      </React.Fragment>
                    ))}</p>
                    <small className="timestamp">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </small>
                  </div>
                </div>
              ))}
              
              {typingAnimation && (
                <div className="message whale-message">
                  <div className="avatar">🐋</div>
                  <div className="message-content typing-animation">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef}></div>
            </div>
            
            <form onSubmit={handleSubmit} className="chat-input-form">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={
                  chatMode === 'wisdom' 
                    ? "Share your thoughts with the ocean..." 
                    : chatMode === 'poetic-oracle' 
                    ? "Complete the poetic phrase..." 
                    : chatMode === 'daily-haiku' 
                    ? "Enter your keywords..." 
                    : "Add your line to the poem..."
                }
                className="chat-input"
                disabled={typingAnimation}
              />
              <motion.button 
                type="submit"
                className="send-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                disabled={!inputText.trim() || typingAnimation}
              >
                Send
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      
      <style jsx>{`
        .ocean-chatbot-container {
          position: fixed;
          bottom: 20px;
          right: 20px;
          z-index: 1000;
          font-family: 'Arial', sans-serif;
        }
        
        .chat-toggle-button {
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0, 64, 128, 0.8);
          color: white;
          border: none;
          border-radius: 50px;
          padding: 12px 20px;
          cursor: pointer;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
          z-index: 1001;
          position: relative;
        }
        
        .chat-toggle-button.active {
          background: rgba(200, 50, 50, 0.8);
        }
        
        .toggle-icon {
          font-size: 24px;
          margin-right: 8px;
        }
        
        .toggle-text {
          font-size: 14px;
          font-weight: 500;
        }
        
        .chat-window {
          position: fixed;
          bottom: 80px;
          right: 20px;
          width: 380px;
          height: 500px;
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
          display: flex;
          flex-direction: column;
          z-index: 1000;
        }
        
        .chat-header {
          background: linear-gradient(135deg, #0055a4, #0077cc);
          color: white;
          padding: 15px;
          text-align: center;
          position: relative;
        }
        
        .chat-header h3 {
          margin: 0;
          font-size: 18px;
        }
        
        .wave-decoration {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 10px;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 120' preserveAspectRatio='none'%3E%3Cpath d='M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z' opacity='.25' fill='%23FFFFFF'/%3E%3Cpath d='M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z' opacity='.5' fill='%23FFFFFF'/%3E%3Cpath d='M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z' fill='%23FFFFFF'/%3E%3C/svg%3E") repeat-x;
          background-size: cover;
        }
        
        .messages-container {
          flex: 1;
          overflow-y: auto;
          padding: 15px;
          background: #f8f9fa;
        }
        
        .message {
          display: flex;
          margin-bottom: 15px;
          align-items: flex-start;
        }
        
        .avatar {
          width: 36px;
          height: 36px;
          background: #0077cc;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 10px;
          flex-shrink: 0;
        }
        
        .message-content {
          background: white;
          padding: 10px 15px;
          border-radius: 18px;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
          max-width: 80%;
        }
        
        .whale-message .message-content {
          background: #e3f2fd;
        }
        
        .user-message {
          justify-content: flex-end;
        }
        
        .user-message .message-content {
          background: #dcf8c6;
        }
        
        .message-content p {
          margin: 0 0 5px;
          line-height: 1.4;
        }
        
        .timestamp {
          display: block;
          text-align: right;
          color: #999;
        }
        
        .typing-animation {
          display: flex;
          align-items: center;
          gap: 3px;
          padding: 10px;
        }
        
        .typing-animation span {
          display: block;
          width: 8px;
          height: 8px;
          background: #0077cc;
          border-radius: 50%;
          opacity: 0.6;
          animation: typing 1.4s infinite both;
        }
        
        .typing-animation span:nth-child(1) {
          animation-delay: 0s;
        }
        
        .typing-animation span:nth-child(2) {
          animation-delay: 0.2s;
        }
        
        .typing-animation span:nth-child(3) {
          animation-delay: 0.4s;
        }
        
        @keyframes typing {
          0% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0); }
        }
        
        .chat-input-form {
          display: flex;
          padding: 10px;
          background: #fff;
          border-top: 1px solid #e0e0e0;
        }
        
        .chat-input {
          flex: 1;
          border: 1px solid #ddd;
          border-radius: 20px;
          padding: 8px 15px;
          font-size: 14px;
          outline: none;
        }
        
        .chat-input:focus {
          border-color: #0077cc;
        }
        
        .send-button {
          background: #0077cc;
          color: white;
          border: none;
          border-radius: 50%;
          width: 36px;
          height: 36px;
          margin-left: 10px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
        }
        
        .send-button:disabled {
          background: #cccccc;
          cursor: not-allowed;
        }
        
        .send-button::before {
          content: '→';
        }
        
        /* Poetry buttons */
        .poetry-buttons {
          display: flex;
          gap: 8px;
          padding: 12px;
          background: linear-gradient(to bottom, #f8f9fa, #e9ecef);
          border-bottom: 2px solid #0077cc;
          position: sticky;
          top: 0;
          z-index: 10;
        }
        
        .poetry-btn {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
          padding: 8px;
          border: none;
          border-radius: 8px;
          background: white;
          color: #2c3e50;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          min-width: 80px;
        }
        
        .btn-icon {
          font-size: 20px;
          margin-bottom: 4px;
        }
        
        .btn-text {
          text-align: center;
          line-height: 1.2;
        }
        
        .poetry-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0,0,0,0.15);
        }
        
        .poetry-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        
        .oracle-btn {
          background: linear-gradient(135deg, #9c27b0, #7b1fa2);
          color: white;
        }
        
        .haiku-btn {
          background: linear-gradient(135deg, #f06292, #ec407a);
          color: white;
        }
        
        .corpse-btn {
          background: linear-gradient(135deg, #29b6f6, #0288d1);
          color: white;
        }
      `}</style>
    </div>
  );
};

export default OceanChatBot; 