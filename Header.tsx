import React, { useState, useEffect } from 'react';
import { Lightbulb, Clock } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';

export const Header: React.FC = () => {
  const [motivation, setMotivation] = useLocalStorage<string>('header-motivation', 'Studying computer science means juggling coursework, side projects, and internships. Stay organized!');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isEditing, setIsEditing] = useState(false);
  const [tempMotivation, setTempMotivation] = useState(motivation);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSave = () => {
    setMotivation(tempMotivation);
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      {/* Cover Image Placeholder - Aesthetic touch */}
      <div className="h-32 md:h-48 w-full bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-xl shadow-inner relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-end gap-4 px-2">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">CS Student Dashboard</h1>
          <div className="text-gray-500 flex items-center gap-2 text-sm md:text-base">
            <Clock size={16} />
            <span>
              {currentTime.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
              {' • '}
              {currentTime.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 border-l-4 border-yellow-400 p-4 rounded-r-lg flex gap-3 items-start">
        <div className="bg-yellow-100 p-2 rounded-full text-yellow-600 flex-shrink-0">
          <Lightbulb size={20} />
        </div>
        <div className="flex-grow">
          <h4 className="font-semibold text-gray-800 text-sm mb-1">Daily Tip</h4>
          {isEditing ? (
            <div className="flex gap-2">
              <input
                type="text"
                value={tempMotivation}
                onChange={(e) => setTempMotivation(e.target.value)}
                className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:border-blue-500"
                autoFocus
              />
              <button 
                onClick={handleSave}
                className="bg-blue-600 text-white px-3 py-1 rounded text-xs hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          ) : (
            <p 
              className="text-gray-600 text-sm cursor-pointer hover:text-gray-900 transition-colors"
              onClick={() => {
                setTempMotivation(motivation);
                setIsEditing(true);
              }}
              title="Click to edit"
            >
              {motivation}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};