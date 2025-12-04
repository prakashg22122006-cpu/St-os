
import React, { useState } from 'react';
import { GraduationCap, Plus, Trash2, ExternalLink, MapPin, Clock, User } from 'lucide-react';
import { Card } from '../ui/Card';
import { Modal } from '../ui/Modal';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { Course } from '../../types';

export const Courses: React.FC = () => {
  const [courses, setCourses] = useLocalStorage<Course[]>('courses', []);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form
  const [newCourse, setNewCourse] = useState<Partial<Course>>({ status: 'In Progress' });

  const addCourse = () => {
    if (!newCourse.name || !newCourse.code) return;
    const course: Course = {
      id: Date.now().toString(),
      name: newCourse.name,
      code: newCourse.code,
      credits: newCourse.credits || 0,
      homepage: newCourse.homepage,
      professor: newCourse.professor,
      schedule: newCourse.schedule,
      location: newCourse.location,
      status: newCourse.status as any,
    };
    setCourses([...courses, course]);
    setNewCourse({ status: 'In Progress' });
    setIsModalOpen(false);
  };

  const removeCourse = (id: string) => {
    if (window.confirm('Delete this course?')) {
      setCourses(courses.filter(c => c.id !== id));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'bg-blue-100 text-blue-700';
      case 'Completed': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <>
      <Card 
        title={<><GraduationCap size={18} className="text-blue-600" /> Current Courses</>}
        action={
          <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-1 text-sm text-blue-600 hover:bg-blue-50 px-2 py-1 rounded transition-colors">
            <Plus size={16} /> Add Course
          </button>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-400 text-xs border-b border-gray-100 uppercase tracking-wider">
                <th className="pb-3 pl-2 font-medium">Code & Name</th>
                <th className="pb-3 font-medium">Details</th>
                <th className="pb-3 font-medium text-center">Credits</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium"></th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {courses.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-gray-400 italic">
                    No courses added. Track your semester here.
                  </td>
                </tr>
              ) : (
                courses.map(course => (
                  <tr key={course.id} className="group border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 pl-2">
                        <div className="font-mono text-gray-500 text-xs">{course.code}</div>
                        <div className="font-medium text-gray-800">{course.name}</div>
                        {course.homepage && (
                            <a href={course.homepage} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-blue-500 hover:underline mt-0.5">
                                <ExternalLink size={10} /> Course Page
                            </a>
                        )}
                    </td>
                    <td className="py-3 text-xs text-gray-600 space-y-1">
                        {course.professor && <div className="flex items-center gap-1"><User size={12}/> {course.professor}</div>}
                        {course.schedule && <div className="flex items-center gap-1"><Clock size={12}/> {course.schedule}</div>}
                        {course.location && <div className="flex items-center gap-1"><MapPin size={12}/> {course.location}</div>}
                    </td>
                    <td className="py-3 text-center text-gray-500">{course.credits}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(course.status)}`}>
                        {course.status}
                      </span>
                    </td>
                    <td className="py-3 text-right pr-2">
                      <button 
                        onClick={() => removeCourse(course.id)}
                        className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Course">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1 uppercase">Course Code</label>
              <input 
                value={newCourse.code || ''}
                onChange={e => setNewCourse({...newCourse, code: e.target.value})}
                placeholder="CS101"
                className="w-full border border-gray-300 rounded p-2 focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1 uppercase">Credits</label>
              <input 
                type="number"
                value={newCourse.credits || ''}
                onChange={e => setNewCourse({...newCourse, credits: Number(e.target.value)})}
                placeholder="3"
                className="w-full border border-gray-300 rounded p-2 focus:border-blue-500 outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1 uppercase">Course Name</label>
            <input 
              value={newCourse.name || ''}
              onChange={e => setNewCourse({...newCourse, name: e.target.value})}
              placeholder="Intro to Algorithms"
              className="w-full border border-gray-300 rounded p-2 focus:border-blue-500 outline-none"
            />
          </div>
           
           <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-xs font-medium text-gray-500 mb-1 uppercase">Professor</label>
                <input 
                    value={newCourse.professor || ''}
                    onChange={e => setNewCourse({...newCourse, professor: e.target.value})}
                    placeholder="Dr. Smith"
                    className="w-full border border-gray-300 rounded p-2 focus:border-blue-500 outline-none"
                />
             </div>
             <div>
                <label className="block text-xs font-medium text-gray-500 mb-1 uppercase">Location</label>
                <input 
                    value={newCourse.location || ''}
                    onChange={e => setNewCourse({...newCourse, location: e.target.value})}
                    placeholder="Room 101 or Zoom"
                    className="w-full border border-gray-300 rounded p-2 focus:border-blue-500 outline-none"
                />
             </div>
           </div>

           <div>
              <label className="block text-xs font-medium text-gray-500 mb-1 uppercase">Schedule</label>
              <input 
                value={newCourse.schedule || ''}
                onChange={e => setNewCourse({...newCourse, schedule: e.target.value})}
                placeholder="Mon/Wed 10:00 AM"
                className="w-full border border-gray-300 rounded p-2 focus:border-blue-500 outline-none"
              />
            </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1 uppercase">Homepage URL</label>
            <input 
              value={newCourse.homepage || ''}
              onChange={e => setNewCourse({...newCourse, homepage: e.target.value})}
              placeholder="https://canvas.school.edu/..."
              className="w-full border border-gray-300 rounded p-2 focus:border-blue-500 outline-none"
            />
          </div>
          <button 
            onClick={addCourse}
            className="w-full bg-blue-600 text-white py-2 rounded font-medium hover:bg-blue-700"
          >
            Save Course
          </button>
        </div>
      </Modal>
    </>
  );
};
