
import React, { useState } from 'react';
import { CheckSquare, Plus, RefreshCw, X } from 'lucide-react';
import { Card } from '../ui/Card';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { Habit } from '../../types';

export const HabitTracker: React.FC = () => {
  const [habits, setHabits] = useLocalStorage<Habit[]>('habits', []);
  const [formData, setFormData] = useState({ name: '', category: '' });

  const addHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    setHabits([...habits, { 
        id: Date.now().toString(), 
        name: formData.name, 
        category: formData.category,
        completed: false 
    }]);
    setFormData({ name: '', category: '' });
  };

  const toggleHabit = (id: string) => {
    setHabits(habits.map(h => h.id === id ? { ...h, completed: !h.completed } : h));
  };

  const removeHabit = (id: string) => {
    setHabits(habits.filter(h => h.id !== id));
  };

  const resetDay = () => {
    setHabits(habits.map(h => ({ ...h, completed: false })));
  };

  const progress = habits.length > 0 
    ? Math.round((habits.filter(h => h.completed).length / habits.length) * 100) 
    : 0;

  return (
    <Card 
      title={<><CheckSquare size={18} className="text-green-600" /> Daily Habits</>}
      className="h-full"
      action={
        <div className="flex gap-2">
            <button 
              onClick={resetDay} 
              title="Reset All"
              className="text-gray-400 hover:text-green-600 transition-colors flex items-center gap-1 text-xs uppercase font-medium tracking-wide"
            >
              <RefreshCw size={14} /> Reset
            </button>
        </div>
      }
    >
      <div className="flex flex-col h-full">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-green-500 h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* List */}
        <div className="flex-grow space-y-3">
          {habits.map(habit => (
            <div key={habit.id} className="group flex items-center justify-between">
              <label className="flex items-center gap-3 cursor-pointer select-none text-gray-700 hover:text-gray-900 transition-colors flex-grow">
                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors flex-shrink-0 ${habit.completed ? 'bg-green-500 border-green-500' : 'border-gray-300 bg-white'}`}>
                  {habit.completed && <CheckSquare size={14} className="text-white" />}
                </div>
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={habit.completed}
                  onChange={() => toggleHabit(habit.id)}
                />
                <div className="flex flex-col">
                    <span className={`${habit.completed ? 'line-through text-gray-400' : ''}`}>
                    {habit.name}
                    </span>
                    {habit.category && (
                        <span className="text-[10px] text-gray-400 uppercase tracking-wider">{habit.category}</span>
                    )}
                </div>
              </label>
              <button 
                onClick={() => removeHabit(habit.id)}
                className="text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={16} />
              </button>
            </div>
          ))}
          
          {habits.length === 0 && (
            <div className="text-center py-6 text-gray-400 text-sm italic">
              No habits tracked yet.
            </div>
          )}
        </div>

        {/* Add Input */}
        <form onSubmit={addHabit} className="mt-4 pt-4 border-t border-gray-100 flex items-end gap-2">
          <div className="flex-grow flex flex-col gap-1">
             <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="New habit name..."
                className="bg-gray-50 border-none rounded px-3 py-2 text-sm focus:ring-1 focus:ring-green-500 outline-none w-full"
              />
              <input
                type="text"
                list="habit-categories"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                placeholder="Category (optional)"
                className="bg-transparent border-none text-xs text-gray-500 px-3 focus:text-gray-800 outline-none w-full"
              />
               <datalist id="habit-categories">
                    <option value="Health" />
                    <option value="Study" />
                    <option value="Coding" />
                    <option value="Life" />
                </datalist>
          </div>
          <button 
            type="submit"
            disabled={!formData.name}
            className="bg-gray-100 hover:bg-green-500 hover:text-white text-gray-500 rounded p-2 transition-colors disabled:opacity-50 h-9 flex items-center"
          >
            <Plus size={16} />
          </button>
        </form>
      </div>
    </Card>
  );
};
