/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useEffect } from 'react';

const loadingMessages = [
  "Lighting the digital diyas...",
  "Unleashing a festival of pixels...",
  "Choreographing a dance of data and light...",
  "Adding a spark of innovation...",
  "Consulting with the AI muse on festive matters...",
  "Rendering a luminous masterpiece...",
  "This can take a few minutes, hang tight!",
  "May your video be as bright as a thousand lamps.",
  "Composing the final cut with festive cheer...",
  "Polishing the digital fireworks...",
  "Generating joy, one frame at a time...",
  "Calibrating the celebration sensors...",
  "Harvesting stardust for extra sparkle...",
  "Wishing you a bright and prosperous generation...",
];

const LoadingIndicator: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
    }, 3000); // Change message every 3 seconds

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-12 bg-gray-800/50 rounded-lg border border-gray-700">
      <div className="w-16 h-16 border-4 border-t-transparent border-amber-500 rounded-full animate-spin"></div>
      <h2 className="text-2xl font-semibold mt-8 text-gray-200">Generating Your Video</h2>
      <p className="mt-2 text-gray-400 text-center transition-opacity duration-500">
        {loadingMessages[messageIndex]}
      </p>
    </div>
  );
};

export default LoadingIndicator;
