import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface OceanWhaleProps {
  size?: 'small' | 'medium' | 'large';
}

const OceanWhale: React.FC<OceanWhaleProps> = ({ size = 'medium' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Determine dimensions based on size prop
  const dimensions = {
    small: { width: 100, height: 60 },
    medium: { width: 150, height: 90 },
    large: { width: 200, height: 120 },
  };
  
  const { width, height } = dimensions[size];
  
  // Random starting position within the container
  const randomPosition = () => {
    if (!containerRef.current) return { x: 0, y: 0 };
    const containerWidth = containerRef.current.offsetWidth;
    const containerHeight = containerRef.current.offsetHeight;
    
    return {
      x: Math.random() * (containerWidth - width),
      y: Math.random() * (containerHeight - height * 2) + height / 2,
    };
  };
  
  const [position, setPosition] = React.useState({ x: 0, y: 0 });
  const [direction, setDirection] = React.useState<'left' | 'right'>('right');
  const [isMoving, setIsMoving] = React.useState(true);
  
  // Initialize position when component mounts
  useEffect(() => {
    setPosition(randomPosition());
    
    // Occasionally change direction and pause
    const directionInterval = setInterval(() => {
      setDirection(prev => prev === 'right' ? 'left' : 'right');
      
      // Occasionally pause the whale
      if (Math.random() > 0.7) {
        setIsMoving(false);
        setTimeout(() => setIsMoving(true), Math.random() * 3000 + 1000);
      }
    }, Math.random() * 10000 + 5000);
    
    return () => clearInterval(directionInterval);
  }, []);
  
  // Update position based on direction
  useEffect(() => {
    if (!isMoving || !containerRef.current) return;
    
    const containerWidth = containerRef.current.offsetWidth;
    const moveInterval = setInterval(() => {
      setPosition(prev => {
        let newX = prev.x + (direction === 'right' ? 1 : -1);
        
        // If whale reaches the edge, change direction
        if (newX <= 0 || newX >= containerWidth - width) {
          setDirection(prev => prev === 'right' ? 'left' : 'right');
          newX = prev.x;
        }
        
        // Add slight vertical movement for realism
        const newY = prev.y + (Math.random() * 2 - 1) * 0.5;
        return { x: newX, y: newY };
      });
    }, 50);
    
    return () => clearInterval(moveInterval);
  }, [direction, isMoving, width]);
  
  // Create bubbles for added realism
  const [bubbles, setBubbles] = React.useState<Array<{ id: number; size: number; x: number; y: number }>>([]);
  
  // Generate bubbles
  useEffect(() => {
    const bubbleInterval = setInterval(() => {
      if (!isMoving || Math.random() > 0.3) return;
      
      setBubbles(prev => {
        const newBubble = {
          id: Date.now(),
          size: Math.random() * 10 + 5,
          x: position.x + width / 2,
          y: position.y,
        };
        return [...prev, newBubble];
      });
    }, 1000);
    
    // Remove bubbles after they rise
    const removeBubbleInterval = setInterval(() => {
      setBubbles(prev => prev.filter(bubble => {
        if (!containerRef.current) return false;
        return bubble.y > 0;
      }));
    }, 2000);
    
    return () => {
      clearInterval(bubbleInterval);
      clearInterval(removeBubbleInterval);
    };
  }, [position, isMoving, width]);
  
  // Move bubbles upward
  useEffect(() => {
    if (bubbles.length === 0) return;
    
    const moveBubblesInterval = setInterval(() => {
      setBubbles(prev => 
        prev.map(bubble => ({
          ...bubble,
          y: bubble.y - (Math.random() * 2 + 1),
          x: bubble.x + (Math.random() * 2 - 1),
        }))
      );
    }, 100);
    
    return () => clearInterval(moveBubblesInterval);
  }, [bubbles]);
  
  return (
    <div 
      ref={containerRef} 
      className="ocean-container"
    >
      {/* Bubbles */}
      {bubbles.map(bubble => (
        <motion.div
          key={bubble.id}
          className="bubble"
          style={{
            width: bubble.size,
            height: bubble.size,
            left: bubble.x,
            top: bubble.y,
            opacity: 0.7,
          }}
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 3 }}
        />
      ))}
      
      {/* Whale */}
      <motion.div
        className="whale"
        style={{
          width,
          height,
          left: position.x,
          top: position.y,
          transform: `scaleX(${direction === 'right' ? 1 : -1})`,
        }}
        animate={{
          y: isMoving ? [position.y - 5, position.y + 5, position.y] : position.y,
        }}
        transition={{
          y: { repeat: Infinity, duration: 4, ease: "easeInOut" },
        }}
      >
        <div className="whale-body">
          <div className="whale-tail" />
          <div className="whale-fin" />
          <div className="whale-eye" />
          <div className="whale-spout">
            {isMoving && Math.random() > 0.9 && (
              <motion.div 
                className="spout-spray"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 30, opacity: [0, 0.7, 0] }}
                transition={{ duration: 1.5 }}
              />
            )}
          </div>
        </div>
      </motion.div>
      
      <style jsx>{`
        .ocean-container {
          position: absolute;
          width: 100%;
          height: 100%;
          overflow: hidden;
          pointer-events: none;
          z-index: 1;
        }
        
        .bubble {
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.6);
          box-shadow: 0 0 5px rgba(255, 255, 255, 0.3);
        }
        
        .whale {
          position: absolute;
          z-index: 2;
        }
        
        .whale-body {
          position: relative;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, #1a3a6c 0%, #274e87 50%, #385e98 100%);
          border-radius: 50% 40% 40% 50%;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }
        
        .whale-tail {
          position: absolute;
          width: 30%;
          height: 40%;
          background: #274e87;
          right: -10%;
          bottom: 30%;
          border-radius: 50% 0 0 50%;
          transform: rotate(15deg);
        }
        
        .whale-fin {
          position: absolute;
          width: 20%;
          height: 15%;
          background: #213d73;
          border-radius: 50%;
          top: 40%;
          left: 20%;
          transform: rotate(-20deg);
        }
        
        .whale-eye {
          position: absolute;
          width: 8%;
          height: 8%;
          background: #000;
          border-radius: 50%;
          top: 30%;
          left: 25%;
          box-shadow: inset 0 0 2px 1px rgba(255, 255, 255, 0.6);
        }
        
        .whale-spout {
          position: absolute;
          width: 5%;
          height: 5%;
          top: 15%;
          left: 30%;
        }
        
        .spout-spray {
          position: absolute;
          width: 3px;
          background: rgba(255, 255, 255, 0.7);
          bottom: 100%;
          left: 50%;
          transform: translateX(-50%);
        }
      `}</style>
    </div>
  );
};

export default OceanWhale; 