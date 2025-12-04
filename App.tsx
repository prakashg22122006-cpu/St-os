import React from 'react';
import { Header } from './components/dashboard/Header';
import { QuickAccess } from './components/dashboard/QuickAccess';
import { HabitTracker } from './components/dashboard/HabitTracker';
import { Courses } from './components/dashboard/Courses';
import { Homework } from './components/dashboard/Homework';
import { Internships } from './components/dashboard/Internships';
import { Projects } from './components/dashboard/Projects';
import { Snippets } from './components/dashboard/Snippets';
import { Resources } from './components/dashboard/Resources';

const App: React.FC = () => {
  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header Section */}
      <Header />

      {/* Top Row: Quick Access & Habits */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 lg:col-span-3">
          <QuickAccess />
        </div>
        <div className="md:col-span-8 lg:col-span-9">
          <HabitTracker />
        </div>
      </div>

      {/* Academic Section */}
      <div className="space-y-6">
        <Courses />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
           <div className="lg:col-span-8">
              <Homework />
           </div>
           <div className="lg:col-span-4">
              <Projects />
           </div>
        </div>
      </div>

      {/* Career Section */}
      <Internships />

      {/* Reference Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Snippets />
        <Resources />
      </div>

      <footer className="text-center text-gray-400 text-sm py-8">
        <p>Computer Science Student Dashboard &bull; React & Tailwind</p>
      </footer>
    </div>
  );
};

export default App;