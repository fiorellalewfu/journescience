import React from 'react';

const UnderwaterScene: React.FC = () => {
  return (
    <div className="underwater-scene">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="background-video"
      >
        <source src="/videoballena.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      <div className="overlay"></div>
      
      <style jsx>{`
        .underwater-scene {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
          overflow: hidden;
        }
        
        .background-video {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            to bottom,
            rgba(0, 38, 77, 0.2),
            rgba(0, 38, 77, 0.5)
          );
          pointer-events: none;
        }
      `}</style>
    </div>
  );
};

export default UnderwaterScene; 