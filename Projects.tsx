
import React, { useState } from 'react';
import { FolderGit2, Plus, Trash2, Github, Globe, BookOpen } from 'lucide-react';
import { Card } from '../ui/Card';
import { Modal } from '../ui/Modal';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { Project, Course } from '../../types';

export const Projects: React.FC = () => {
  const [projects, setProjects] = useLocalStorage<Project[]>('projects', []);
  const [courses] = useLocalStorage<Course[]>('courses', []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProject, setNewProject] = useState<Partial<Project>>({ name: '', techStack: [], progress: 0 });
  const [techInput, setTechInput] = useState('');

  const addProject = () => {
    if (!newProject.name) return;
    const project: Project = {
      id: Date.now().toString(),
      name: newProject.name || '',
      techStack: techInput.split(',').map(t => t.trim()).filter(Boolean),
      progress: newProject.progress || 0,
      category: newProject.category,
      description: newProject.description,
      repoUrl: newProject.repoUrl,
      demoUrl: newProject.demoUrl,
      courseId: newProject.courseId
    };
    setProjects([...projects, project]);
    setNewProject({ progress: 0 });
    setTechInput('');
    setIsModalOpen(false);
  };

  const removeProject = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const getCourseCode = (id?: string) => {
    if (!id) return null;
    return courses.find(c => c.id === id)?.code;
  };

  return (
    <>
      <Card 
        title={<><FolderGit2 size={18} className="text-yellow-600" /> Side Projects</>}
        action={
          <button onClick={() => setIsModalOpen(true)} className="text-gray-400 hover:text-yellow-600">
            <Plus size={18} />
          </button>
        }
      >
        <div className="space-y-4">
          {projects.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-4">No active projects.</p>
          ) : (
            projects.map(p => (
              <div key={p.id} className="bg-gray-50 p-4 rounded-lg border border-gray-100 group relative flex flex-col gap-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm">{p.name}</h4>
                    <div className="flex flex-wrap gap-2 mt-0.5">
                         {p.category && <span className="text-[10px] uppercase text-gray-400 font-medium tracking-wider">{p.category}</span>}
                         {p.courseId && getCourseCode(p.courseId) && (
                             <span className="text-[10px] bg-blue-50 text-blue-600 px-1.5 rounded font-medium tracking-wider flex items-center gap-1">
                                <BookOpen size={10} /> {getCourseCode(p.courseId)}
                             </span>
                         )}
                    </div>
                  </div>
                  <button onClick={() => removeProject(p.id)} className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2 size={14} />
                  </button>
                </div>
                
                {p.description && <p className="text-xs text-gray-600 line-clamp-2">{p.description}</p>}

                <div className="flex flex-wrap gap-1">
                  {p.techStack.map((tech, i) => (
                    <span key={i} className="text-[10px] bg-white border border-gray-200 px-1.5 py-0.5 rounded text-gray-600">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 mt-1">
                  <div className="flex-grow bg-gray-200 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-yellow-500 h-full rounded-full" 
                      style={{ width: `${p.progress}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500 font-mono">{p.progress}%</span>
                </div>
                
                <div className="flex gap-3 mt-1">
                    {p.repoUrl && (
                        <a href={p.repoUrl} target="_blank" rel="noreferrer" className="text-xs text-gray-400 hover:text-gray-800 flex items-center gap-1">
                            <Github size={12}/> Code
                        </a>
                    )}
                    {p.demoUrl && (
                        <a href={p.demoUrl} target="_blank" rel="noreferrer" className="text-xs text-gray-400 hover:text-blue-600 flex items-center gap-1">
                            <Globe size={12}/> Demo
                        </a>
                    )}
                </div>
              </div>
            ))
          )}
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Project">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Project Name</label>
                <input 
                value={newProject.name || ''}
                onChange={e => setNewProject({...newProject, name: e.target.value})}
                className="w-full border border-gray-300 rounded p-2"
                placeholder="My Portfolio"
                />
             </div>
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <input 
                    list="project-categories"
                    value={newProject.category || ''}
                    onChange={e => setNewProject({...newProject, category: e.target.value})}
                    className="w-full border border-gray-300 rounded p-2"
                    placeholder="Web App"
                />
                <datalist id="project-categories">
                    <option value="Web App" />
                    <option value="Mobile App" />
                    <option value="Game" />
                    <option value="Script" />
                    <option value="AI/ML" />
                </datalist>
             </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Related Course (Optional)</label>
             <select
                 value={newProject.courseId || ''}
                 onChange={e => setNewProject({...newProject, courseId: e.target.value})}
                 className="w-full border border-gray-300 rounded p-2 bg-white"
             >
                 <option value="">None (Personal Project)</option>
                 {courses.map(c => <option key={c.id} value={c.id}>{c.code} - {c.name}</option>)}
             </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea 
              value={newProject.description || ''}
              onChange={e => setNewProject({...newProject, description: e.target.value})}
              className="w-full border border-gray-300 rounded p-2 h-20 text-sm"
              placeholder="What does it do?"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tech Stack (comma separated)</label>
            <input 
              value={techInput}
              onChange={e => setTechInput(e.target.value)}
              className="w-full border border-gray-300 rounded p-2"
              placeholder="React, Tailwind, Node.js"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Repo URL</label>
                <input 
                    value={newProject.repoUrl || ''}
                    onChange={e => setNewProject({...newProject, repoUrl: e.target.value})}
                    className="w-full border border-gray-300 rounded p-2"
                    placeholder="github.com/..."
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Demo URL</label>
                <input 
                    value={newProject.demoUrl || ''}
                    onChange={e => setNewProject({...newProject, demoUrl: e.target.value})}
                    className="w-full border border-gray-300 rounded p-2"
                    placeholder="my-app.vercel.app"
                />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Initial Progress %</label>
            <input 
              type="range"
              min="0" max="100"
              value={newProject.progress || 0}
              onChange={e => setNewProject({...newProject, progress: Number(e.target.value)})}
              className="w-full accent-yellow-500"
            />
            <div className="text-right text-xs text-gray-500">{newProject.progress || 0}%</div>
          </div>
          <button onClick={addProject} className="w-full bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600">
            Start Project
          </button>
        </div>
      </Modal>
    </>
  );
};
