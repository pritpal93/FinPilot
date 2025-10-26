import React from 'react';

interface ChatbotFabProps {
  onClick: () => void;
}

const ChatbotFab: React.FC<ChatbotFabProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 bg-gradient-to-r from-teal-400 to-cyan-500 text-white rounded-full p-4 shadow-lg hover:scale-110 transform transition-all duration-300 ease-in-out z-50 focus:outline-none focus:ring-4 focus:ring-teal-300"
      aria-label="Open financial assistant"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor">
        <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
        <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h1a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
      </svg>
    </button>
  );
};

export default ChatbotFab;
