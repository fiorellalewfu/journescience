# Ocean Wisdom - Interactive Underwater Wallpaper

A dynamic underwater scene featuring a majestic whale and an interactive chatbot that dispenses ocean-themed wisdom.

## Features

- **Immersive Underwater Environment**: Deep blue underwater scene with dynamic elements including:
  - Realistic 3D whale model animation
  - Rising bubbles and light rays
  - Swaying seaweed and schools of fish
  - Ocean floor with realistic sand texture
  - Volumetric light effects

- **Interactive Chatbot**: Chat with the "Whale Wisdom" chatbot that responds with poetic, ocean-inspired philosophical messages.

- **Performance Optimized**: Built with Three.js and React Three Fiber for optimal 3D rendering performance.

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
   ```
   git clone <repository-url>
   ```

2. Install dependencies
   ```
   npm install
   # or
   yarn install
   ```

3. Run the development server
   ```
   npm run dev
   # or
   yarn dev
   ```

4. Open your browser and navigate to `http://localhost:3000/underwater-wallpaper`

## Usage

- The whale and underwater elements will animate automatically
- Click the "Whale Wisdom" button in the bottom right to open the chatbot
- Type a message and press Send to receive a poetic, philosophical response from the ocean

## Built With

- [Next.js](https://nextjs.org/) - React framework
- [Three.js](https://threejs.org/) - 3D graphics library
- [React Three Fiber](https://github.com/pmndrs/react-three-fiber) - React renderer for Three.js
- [Framer Motion](https://www.framer.com/motion/) - Animation library

## Design Notes

This wallpaper represents the ocean floor with a majestic whale swimming at its center. The deep blue and green tones create a sense of depth, while the light filtering from above creates a serene atmosphere. The whale symbolizes wisdom, and the chatbot acts as a translator of this wisdom, offering reflective phrases inspired by the ocean.

## Performance Considerations

- The wallpaper is optimized to run smoothly on modern desktop computers
- Uses instanced rendering for particles and multiple elements
- Implements proper cleanup of 3D resources
- Uses dynamic loading for better initial page load 
