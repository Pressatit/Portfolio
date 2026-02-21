import React, { useEffect, useState } from "react";

interface LoadingScreenProps {
  onComplete: () => void; // function with no args, returns nothing
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [text, setText] = useState<string>("");

  const fullText = "PRESTON WACHIRA MWANGI";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(interval);

        setTimeout(() => {
          onComplete(); // notify parent “loading is done”
        }, 1000);
      }
    }, 100);

    return () => clearInterval(interval); // cleanup on unmount
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-[#111111] text-[#E5E5E5] flex flex-col items-center justify-center">

  {/* Centered Content */}
     <div className="mb-6 text-4xl font-light tracking-wide">
          {text}
          <span className="animate-blink ml-1 text-[#B3B3B3]">|</span>
        </div>

        {/* Minimal Progress Bar */}
        <div className="w-[220px] h-[2px] bg-[#1F1F1F] rounded overflow-hidden">
          <div className="w-[40%] h-full bg-[#E5E5E5] animate-loading-bar" />
        </div>

        </div>
  );
};

export default LoadingScreen;
