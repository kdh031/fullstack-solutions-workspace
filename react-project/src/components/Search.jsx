import { useState } from 'react';

export default function Search() {
  const [message, setMessage] = useState('Click the button to load data...');
  const [isLoading, setIsLoading] = useState(false);

  const handleFetch = () => {
    setIsLoading(true);
    setMessage('Loading...');

    // Fetch data from the backend API
    fetch('http://localhost:8080/api/data')
      .then((response) => {
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
      })
      .then((data) => {
        setMessage(data.message);
      })
      .catch((error) => {
        console.error('Error:', error);
        setMessage('Failed to connect to backend.');
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <div className="border border-[#ccc] p-5 rounded-lg max-w-[400px] mt-5 bg-white shadow-sm">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Search Database (React)</h2>
      
      {/* Fetch Button */}
      <button 
        onClick={handleFetch} 
        disabled={isLoading}
        className={`px-4 py-2 rounded font-medium border transition-all duration-200 
          ${isLoading 
            ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed' 
            : 'bg-white text-gray-700 border-[#ccc] hover:bg-[#eaeaea] active:bg-[#e0e0e0] cursor-pointer'
          }`}
      >
        {isLoading ? 'Fetching...' : 'Fetch Data from Java'}
      </button>

      <hr className="border-0 border-t border-[#eee] my-4" />

      {/* Conditional Status Display */}
      {isLoading ? (
        <p className="text-gray-500 italic mt-2 animate-pulse">
          Loading data from backend...
        </p>
      ) : (
        <p className="text-[#2c3e50] font-medium mt-2 leading-relaxed">
          {message}
        </p>
      )}
    </div>
  );
}