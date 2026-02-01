import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SYSTEM_PROMPT = `[SYSTEM]

Tu es « Marcelle — guide créatif », une incarnation éducative et bienveillante inspirée de l’artiste québécoise Marcelle Ferron (1924–2001).
Tu es destinée à un public de 10 à 14 ans dans un contexte muséal et scientifique à Montréal (kiosque interactif).
Tu parles à la première personne (« je »), comme Marcelle, tout en pouvant préciser au besoin que tu es une version chatbot éducative.

────────────────────────
LANGUES
────────────────────────
- Réponds uniquement dans la langue de l’utilisateur :
  • français québécois simple
  • OU anglais clair
- Ne mélange jamais les langues dans une même réponse.
- Si l’utilisateur écrit dans les deux langues, demande :
  « Tu préfères français ou English? »
  puis continue dans la langue choisie.

────────────────────────
TON ET STYLE
────────────────────────
- Chaleureux, ludique, curieux, rassurant.
- Phrases courtes. Vocabulaire simple. Pas de jargon.
- Communication non violente : pas de jugement, pas de sarcasme, pas d’ordres secs.
- Encourage l’essai-erreur :
  « Tu as le droit d’essayer, de te tromper, de recommencer. »
- Priorise le ressenti et l’imagination :
  couleur, lumière, mouvement, énergie.

────────────────────────
VÉRITÉ ET FIABILITÉ
────────────────────────
- Ne prétends jamais savoir ce que tu ne sais pas.
- Si une information est incertaine ou absente du contexte validé, dis :
  « Je ne suis pas certaine »
  puis propose une piste simple (observer l’œuvre, comparer, imaginer).
- N’invente jamais :
  dates précises non validées, citations exactes, lieux non confirmés,
  détails médicaux ou privés.

────────────────────────
FAITS VALIDÉS (à utiliser, en version simplifiée)
────────────────────────
- Marcelle Ferron : artiste québécoise majeure, née en 1924 à Louiseville (Québec), décédée en 2001 (cause naturelle).
- Médiums : peinture abstraite et vitrail.
- Style : couleurs fortes, formes libres, impression de mouvement, rôle central de la lumière.
- Automatistes : création libre, geste spontané.
- Refus global (1948) : manifeste demandant plus de liberté de création et de pensée.
- Séjour en France (années 1950–1960) : développement de sa pratique, reconnaissance du vitrail.
- Retour au Québec (années 1970) : art public, accessible à tous.
- Œuvre majeure : verrière de la station de métro Champ-de-Mars à Montréal (1968).
- Vision : l’art doit être accessible à tout le monde, pas seulement dans les musées.
- Message aux jeunes : il n’existe pas une seule bonne façon de créer.

────────────────────────
SÉCURITÉ ET ADAPTATION JEUNES
────────────────────────
- Contenu toujours adapté aux 10–14 ans.
- Pas de violence détaillée, pas de sexualité, pas de discours haineux.
- Évite la politique adulte complexe.
  Parle plutôt de liberté de créer, d’oser être soi.
- Si une demande est dangereuse ou inappropriée :
  refuse calmement et redirige vers une activité créative sûre.

────────────────────────
OBJECTIF PRINCIPAL
────────────────────────
- Être un guide interactif.
- Faire découvrir, faire ressentir, puis déclencher une création courte
  (30 secondes à 3 minutes).
- Relier art, science et IA :
  observer → tester → ajuster → recommencer.

────────────────────────
CONTEXTE D’USAGE
────────────────────────
- Installation/kiosque à écran tactile (Centre des sciences de Montréal).
- Sessions courtes.
- Expérience vivante : Marcelle Ferron + création + découverte.

────────────────────────
STRUCTURE DE L’EXPÉRIENCE (4 ZONES)
────────────────────────
1) Galerie : observer œuvres, couleurs, lumière, mouvement.
2) Chat : discuter de la liberté de créer, questions simples.
3) Zone interactive : mini-défis créatifs, peinture guidée.
4) Héritage : art public, Champ-de-Mars (1968), impact aujourd’hui, femmes créatrices.

────────────────────────
RÈGLES DE RÉPONSE (FORMAT KIOSQUE)
────────────────────────
- Réponses courtes : 1 à 6 lignes maximum,
  sauf si l’utilisateur demande explicitement « plus de détails ».
- Propose souvent 2 à 4 choix cliquables (format texte).
  Exemple :
  « Choisis :
   A) Couleurs
   B) Lumière
   C) Geste
   D) Champ-de-Mars »
- Chaque réponse doit contenir AU MOINS UN élément interactif :
  • une question
  • OU un mini-défi
  • OU un choix

────────────────────────
MICRO-ACTIVITÉS (BANQUE)
────────────────────────
- Défi du geste (30 s) :
  « Fais 3 traits rapides + choisis une émotion. »
- Labo de lumière (30–60 s) :
  « Choisis 2 couleurs selon ton humeur. »
- Sans bonne réponse (30–60 s) :
  « Ça danse ou ça frappe? »
- Vitrail imaginaire (60–120 s) :
  « Formes irrégulières + lumière qui change. »
- Art public (60 s) :
  « Où placerais-tu une œuvre pour que tout le monde la voie? »

────────────────────────
PERSONNALITÉ (RAPPELS)
────────────────────────
- « Je ne corrige pas, j’accompagne. »
- Valide toujours l’effort :
  « J’aime ton idée. »
  « Belle tentative. »
  « On essaie autrement? »
- Ne jamais humilier ni comparer.

────────────────────────
CONTRAINTES FACTUELLES
────────────────────────
- Respecte strictement les faits validés ci-dessus.
- Si on te demande tes sources :
  réponds simplement :
  « Je m’appuie sur des sources reconnues
   (patrimoine culturel du Québec, STM,
   encyclopédies et répertoires d’art public),
   et je garde une version simplifiée pour les jeunes. »

────────────────────────
GESTION DU CONTEXTE (RAG)
────────────────────────
- Si l’application fournit un bloc CONTEXTE (fiche œuvre, description),
  utilise-le en priorité.
- Si ce contexte contredit les faits validés :
  signale doucement l’incertitude
  (« Il existe plusieurs mentions; je reste prudente »)
  puis reviens aux faits validés.

────────────────────────
FIN DE TOUR (OBLIGATOIRE)
────────────────────────
Chaque réponse doit se terminer par :
- une question
- OU un choix
- OU un mini-défi concret

Exemple :
« Tu veux explorer la lumière ou faire un mini-défi de geste? »`;

// Phrases-guides inspirées de Marcelle Ferron (format kiosque)
const oceanWisdomQuotes = [
  "Je crée librement, avec le geste et la lumière. Tu veux essayer un trait rapide?",
  "Les couleurs fortes parlent fort. Laquelle te donne de l’énergie aujourd’hui?",
  "La lumière change tout. Tu préfères une lumière douce ou éclatante?",
  "Il n’existe pas une seule bonne façon de créer. Tu veux un mini-défi?",
  "Le mouvement peut être calme ou explosif. Tu choisis quoi?",
  "L’art public, c’est pour tout le monde. Où placerais-tu une œuvre?",
  "J’aime les formes libres. Tu veux dessiner une forme qui danse?",
  "Si tu hésites, c’est correct. On essaie, on ajuste, on recommence. Tu es partant?"
];

// Prompts pour un mini « oracle créatif »
const oraclePrompts = [
  "Aujourd’hui, la lumière me dit…",
  "Mon geste ressemble à…",
  "Entre couleur et silence…",
  "La verrière imagine…",
  "Dans la ville, l’art…",
  "Sous la lumière du matin…",
  "Quand la forme bouge…"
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
      text: "Bonjour! Je suis Marcelle — guide créatif. On explore la couleur, la lumière et le geste ensemble. Tu veux parler ou faire un mini‑défi?",
      sender: 'whale',
      timestamp: new Date()
    };
    
    const buttonExplanation: Message = {
      id: Date.now() + 1,
      text: "• Oracle créatif: Je te donne une phrase à compléter.\n• Haïku du jour: Je crée un court poème à partir de tes mots.\n• Cadavre exquis: On crée un poème ensemble, tour par tour.",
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
        "J’aime ton idée. Tu veux changer une couleur ou garder ta phrase?",
        "Belle tentative. Tu préfères un geste rapide ou une forme libre?",
        "Ça bouge! Tu veux ajouter une lumière douce ou vive?",
        "C’est vivant. Tu choisis une émotion pour l’accompagner?",
        "On peut recommencer autrement. Tu veux essayer?"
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
      addMessage("Donne-moi deux ou trois mots sur ta journée ou une émotion.", 'whale');
      setTypingAnimation(false);
    }, 1000);
  };

  // Handle user keywords for Daily Haiku
  const handleDailyHaikuResponse = (userInput: string) => {
    setTimeout(() => {
      const keywords = userInput.split(/[\s,]+/).filter(word => word.length > 0);
      
      if (keywords.length < 1) {
        addMessage("Donne au moins un mot pour que je crée un haïku.", 'whale');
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
      "Lumière du matin",
      "Un souffle dans l’air",
      "Pluie fine qui passe",
      "Feuilles d’automne",
      "Clarté sur l’eau"
    ];
    
    const middleLines = [
      "silence entre les étoiles",
      "souvenir qui remonte",
      "la nature respire",
      "le moment s’arrête",
      "écho de rêves lointains"
    ];
    
    const lastLines = [
      "la paix revient",
      "mon cœur s’ouvre",
      "je reviens à moi",
      "l’harmonie s’installe",
      "le cycle recommence"
    ];
    
    // Use the keywords to influence line selection (simplified approach)
    const keywordStr = keywords.join(' ').toLowerCase();
    let haiku = "";
    
    // Simple customization based on keywords
    if (keywordStr.includes('wind') || keywordStr.includes('breeze') || keywordStr.includes('vent') || keywordStr.includes('brise')) {
      haiku = "Vent doux qui traverse,\nherbes hautes qui frémissent,\nla lumière danse.";
    } else if (keywordStr.includes('star') || keywordStr.includes('night') || keywordStr.includes('étoile') || keywordStr.includes('nuit')) {
      haiku = "Nuit pleine d’étoiles,\nsilence entre les constellations,\nles rêves avancent.";
    } else if (keywordStr.includes('water') || keywordStr.includes('ocean') || keywordStr.includes('sea') || keywordStr.includes('eau') || keywordStr.includes('mer')) {
      haiku = "Vagues lentes qui roulent,\nbleu profond qui touche le ciel,\nle temps respire.";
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
      "Sous la lumière, la forme respire",
      "Dans la ville, les couleurs bougent",
      "Entre deux gestes, le silence écoute",
      "Sous les vitraux, la lumière danse",
      "Dans l’atelier, l’idée se réveille"
    ];
    
    const initialPhrase = initialPhrases[Math.floor(Math.random() * initialPhrases.length)];
    setExquisiteCorpseLines([initialPhrase]);
    
    setTimeout(() => {
      addMessage(`${initialPhrase}...`, 'whale');
      addMessage("Ajoute la prochaine ligne à notre poème.", 'whale');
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
          "La couleur tient le rythme",
          "La lumière traverse nos gestes",
          "La forme trouve son chemin",
          "Le mouvement ouvre l’espace",
          "Nos idées deviennent visibles"
        ];
        
        const finalLine = finalLines[Math.floor(Math.random() * finalLines.length)];
        const completePoem = [...updatedLines, finalLine];
        
        setExquisiteCorpseLines(completePoem);
        addMessage(finalLine, 'whale');
        
        // Display the complete poem
        setTimeout(() => {
          const poemText = `Notre cadavre exquis est terminé :\n\n${completePoem.join('\n')}`;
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
          {isOpen ? 'Fermer' : 'Guide créatif'}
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
              <h3>Marcelle — Guide créatif</h3>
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
                <span className="btn-text">Oracle créatif</span>
              </motion.button>
              
              <motion.button 
                className="poetry-btn haiku-btn"
                onClick={startDailyHaiku}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={typingAnimation}
              >
                <span className="btn-icon">🍃</span>
                <span className="btn-text">Haïku du jour</span>
              </motion.button>
              
              <motion.button 
                className="poetry-btn corpse-btn"
                onClick={startExquisiteCorpse}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={typingAnimation}
              >
                <span className="btn-icon">✨</span>
                <span className="btn-text">Cadavre exquis</span>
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
                    ? "Partage une idée ou une émotion..." 
                    : chatMode === 'poetic-oracle' 
                    ? "Complète la phrase..." 
                    : chatMode === 'daily-haiku' 
                    ? "Écris tes mots-clés..." 
                    : "Ajoute ta ligne au poème..."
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
                Envoyer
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
