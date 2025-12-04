
import React, { useState } from 'react';
import { BookOpen, Plus, Calendar, AlertCircle, Tag, Clock } from 'lucide-react';
import { Card } from '../ui/Card';
import { Modal } from '../ui/Modal';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { Assignment, Course } from '../../types';

export const Homework: React.FC = () => {
  const [assignments, setAssignments] = useLocalStorage<Assignment[]>('assignments', []);
  const [courses] = useLocalStorage<Course[]>('courses', []);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [newAssignment, setNewAssignment] = useState<Partial<Assignment>>({ 
    priority: 'Medium', 
    completed: false,
    category: 'Assignment'
  });

  const addAssignment = () => {
    if (!newAssignment.name || !newAssignment.dueDate) return;
    
    const assignment: Assignment = {
      id: Date.now().toString(),
      name: newAssignment.name,
      courseId: newAssignment.courseId || '',
      dueDate: newAssignment.dueDate,
      priority: newAssignment.priority as any,
      completed: false,
      category: newAssignment.category || 'Assignment',
      description: newAssignment.description,
      estimatedTime: newAssignment.estimatedTime
    };

    setAssignments([...assignments, assignment]);
    setNewAssignment({ priority: 'Medium', completed: false, category: 'Assignment' });
    setIsModalOpen(false);
  };

  const toggleComplete = (id: string) => {
    setAssignments(assignments.map(a => a.id === id ? { ...a, completed: !a.completed } : a));
  };

  const deleteAssignment = (id: string) => {
    setAssignments(assignments.filter(a => a.id !== id));
  };

  // Sort: Incomplete first, then by date
  const sortedAssignments = [...assignments].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
  });

  const getCourseCode = (id: string) => courses.find(c => c.id === id)?.code || 'General';

  const getPriorityColor = (p: string) => {
    switch(p) {
      case 'High': return 'text-red-600 bg-red-50 border-red-100';
      case 'Medium': return 'text-orange-600 bg-orange-50 border-orange-100';
      case 'Low': return 'text-green-600 bg-green-50 border-green-100';
      default: return 'text-gray-600';
    }
  };

  const getCategoryColor = (c?: string) => {
    const cat = (c || '').toLowerCase();
    if (cat.includes('exam') || cat.includes('final') || cat.includes('midterm')) return 'text-rose-700 bg-rose-50 border-rose-100';
    if (cat.includes('quiz') || cat.includes('test')) return 'text-amber-700 bg-amber-50 border-amber-100';
    if (cat.includes('project') || cat.includes('lab')) return 'text-indigo-700 bg-indigo-50 border-indigo-100';
    if (cat.includes('paper') || cat.includes('essay') || cat.includes('reading')) return 'text-purple-700 bg-purple-50 border-purple-100';
    if (cat.includes('presentation') || cat.includes('group')) return 'text-teal-700 bg-teal-50 border-teal-100';
    return 'text-sky-700 bg-sky-50 border-sky-100';
  };

  return (
    <>
      <Card 
        title={<><BookOpen size={18} className="text-orange-600" /> Homework & Assignments</>}
        action={
          <button onClick={() => setIsModalOpen(true)} className="text-gray-400 hover:text-orange-600">
            <Plus size={18} />
          </button>
        }
      >
        <div className="space-y-3">
          {assignments.length === 0 ? (
            <div className="text-center py-6 text-gray-400 text-sm">No active assignments.</div>
          ) : (
            sortedAssignments.map(item => {
              const isOverdue = !item.completed && new Date(item.dueDate) < new Date() && new Date(item.dueDate).toDateString() !== new Date().toDateString();
              
              return (
                <div key={item.id} className={`flex items-start gap-3 p-3 rounded border transition-all ${item.completed ? 'bg-gray-50 border-transparent opacity-60' : 'bg-white border-gray-100 shadow-sm hover:shadow-md'}`}>
                  <input 
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => toggleComplete(item.id)}
                    className="mt-1.5 cursor-pointer accent-orange-500"
                  />
                  <div className="flex-grow min-w-0">
                    <div className="flex justify-between items-start">
                      <span className={`font-medium truncate ${item.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                        {item.name}
                      </span>
                      <button onClick={() => deleteAssignment(item.id)} className="text-gray-300 hover:text-red-500 text-xs ml-2">Delete</button>
                    </div>
                    
                    {item.description && !item.completed && (
                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{item.description}</p>
                    )}

                    <div className="flex flex-wrap items-center gap-2 mt-2 text-xs">
                      <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded font-mono">
                        {getCourseCode(item.courseId)}
                      </span>

                      <span className={`px-1.5 py-0.5 rounded border flex items-center gap-1 ${getCategoryColor(item.category)}`}>
                        <Tag size={10} />
                        {item.category || 'Assignment'}
                      </span>
                      
                      <span className={`flex items-center gap-1 ${isOverdue ? 'text-red-600 font-bold' : 'text-gray-500'}`}>
                        <Calendar size={12} />
                        {new Date(item.dueDate).toLocaleDateString()}
                      </span>

                      {item.estimatedTime && (
                         <span className="flex items-center gap-1 text-gray-400">
                            <Clock size={12} /> {item.estimatedTime}
                         </span>
                      )}
                      
                      {!item.completed && (
                        <span className={`px-1.5 py-0.5 rounded border ${getPriorityColor(item.priority)}`}>
                          {item.priority}
                        </span>
                      )}
                      
                      {isOverdue && <span className="text-red-600 flex items-center gap-1"><AlertCircle size={12}/> Overdue</span>}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Assignment">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Assignment Name</label>
            <input 
              value={newAssignment.name || ''}
              onChange={e => setNewAssignment({...newAssignment, name: e.target.value})}
              placeholder="e.g. Problem Set 1"
              className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
              <select 
                value={newAssignment.courseId || ''}
                onChange={e => setNewAssignment({...newAssignment, courseId: e.target.value})}
                className="w-full border border-gray-300 rounded p-2 bg-white"
              >
                <option value="">Select Course...</option>
                {courses.map(c => <option key={c.id} value={c.id}>{c.code} - {c.name}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <input 
                list="category-options"
                value={newAssignment.category || ''}
                onChange={e => setNewAssignment({...newAssignment, category: e.target.value})}
                className="w-full border border-gray-300 rounded p-2 bg-white focus:ring-2 focus:ring-orange-500 outline-none"
                placeholder="Select or type..."
              />
              <datalist id="category-options">
                <option value="Assignment" />
                <option value="Quiz" />
                <option value="Exam" />
                <option value="Midterm" />
                <option value="Final" />
                <option value="Project" />
                <option value="Lab" />
                <option value="Presentation" />
                <option value="Paper" />
                <option value="Reading" />
              </datalist>
            </div>
          </div>
            
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                <input 
                type="date"
                value={newAssignment.dueDate || ''}
                onChange={e => setNewAssignment({...newAssignment, dueDate: e.target.value})}
                className="w-full border border-gray-300 rounded p-2"
                />
             </div>
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Est. Time</label>
                <input 
                type="text"
                value={newAssignment.estimatedTime || ''}
                onChange={e => setNewAssignment({...newAssignment, estimatedTime: e.target.value})}
                placeholder="2 hours"
                className="w-full border border-gray-300 rounded p-2"
                />
             </div>
          </div>
          
          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Notes / Description</label>
             <textarea 
                value={newAssignment.description || ''}
                onChange={e => setNewAssignment({...newAssignment, description: e.target.value})}
                placeholder="Read chapters 1-3 before starting..."
                className="w-full border border-gray-300 rounded p-2 h-20 text-sm"
             />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
            <div className="flex gap-4">
              {['High', 'Medium', 'Low'].map(p => (
                <label key={p} className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="radio"
                    name="priority"
                    checked={newAssignment.priority === p}
                    onChange={() => setNewAssignment({...newAssignment, priority: p as any})}
                    className="accent-orange-500"
                  />
                  <span className="text-sm">{p}</span>
                </label>
              ))}
            </div>
          </div>

          <button 
            onClick={addAssignment}
            disabled={!newAssignment.name || !newAssignment.dueDate}
            className="w-full bg-orange-600 text-white py-2 rounded hover:bg-orange-700 disabled:opacity-50"
          >
            Add Assignment
          </button>
        </div>
      </Modal>
    </>
  );
};
