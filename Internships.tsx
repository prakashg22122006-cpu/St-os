
import React, { useState } from 'react';
import { Briefcase, Plus, ExternalLink, MapPin, DollarSign, FileText } from 'lucide-react';
import { Card } from '../ui/Card';
import { Modal } from '../ui/Modal';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { JobApplication } from '../../types';

export const Internships: React.FC = () => {
  const [jobs, setJobs] = useLocalStorage<JobApplication[]>('internships', []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newJob, setNewJob] = useState<Partial<JobApplication>>({ status: 'To Apply' });

  const addJob = () => {
    if (!newJob.role || !newJob.company) return;
    const job: JobApplication = {
      id: Date.now().toString(),
      role: newJob.role,
      company: newJob.company,
      status: newJob.status as any,
      dateApplied: newJob.status !== 'To Apply' ? new Date().toISOString().split('T')[0] : undefined,
      resumeLink: newJob.resumeLink,
      location: newJob.location,
      salary: newJob.salary,
      notes: newJob.notes
    };
    setJobs([...jobs, job]);
    setNewJob({ status: 'To Apply' });
    setIsModalOpen(false);
  };

  const updateStatus = (id: string, status: JobApplication['status']) => {
    setJobs(jobs.map(j => j.id === id ? { ...j, status, dateApplied: status === 'Applied' && !j.dateApplied ? new Date().toISOString().split('T')[0] : j.dateApplied } : j));
  };

  const deleteJob = (id: string) => {
    setJobs(jobs.filter(j => j.id !== id));
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      'To Apply': 'bg-gray-100 text-gray-600',
      'Applied': 'bg-blue-100 text-blue-600',
      'Interviewing': 'bg-purple-100 text-purple-600',
      'Offer': 'bg-green-100 text-green-600',
      'Rejected': 'bg-red-50 text-red-500'
    };
    return styles[status as keyof typeof styles] || styles['To Apply'];
  };

  return (
    <>
      <Card 
        title={<><Briefcase size={18} className="text-purple-600" /> Internship Search</>}
        action={
          <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-1 text-sm bg-purple-50 text-purple-700 px-3 py-1 rounded hover:bg-purple-100 transition-colors">
            <Plus size={16} /> New Application
          </button>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-400 text-xs border-b border-gray-100 uppercase tracking-wider">
                <th className="pb-3 pl-2 font-medium">Role & Company</th>
                <th className="pb-3 font-medium">Details</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Applied</th>
                <th className="pb-3 font-medium">Links</th>
                <th className="pb-3 font-medium"></th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {jobs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-gray-400 italic">
                    Start tracking your applications here.
                  </td>
                </tr>
              ) : (
                jobs.map(job => (
                  <tr key={job.id} className="group border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 pl-2">
                        <div className="font-medium text-gray-800">{job.role}</div>
                        <div className="text-gray-600">{job.company}</div>
                    </td>
                    <td className="py-3 text-xs text-gray-500 space-y-1">
                         {job.location && <div className="flex items-center gap-1"><MapPin size={10}/> {job.location}</div>}
                         {job.salary && <div className="flex items-center gap-1"><DollarSign size={10}/> {job.salary}</div>}
                         {job.notes && <div className="flex items-center gap-1" title={job.notes}><FileText size={10}/> Notes</div>}
                    </td>
                    <td className="py-3">
                      <select 
                        value={job.status}
                        onChange={(e) => updateStatus(job.id, e.target.value as any)}
                        className={`text-xs font-medium px-2 py-1 rounded-full border-none cursor-pointer outline-none focus:ring-1 focus:ring-purple-300 ${getStatusBadge(job.status)}`}
                      >
                        {['To Apply', 'Applied', 'Interviewing', 'Offer', 'Rejected'].map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 text-gray-500 text-xs">{job.dateApplied || '-'}</td>
                    <td className="py-3 text-xs">
                      {job.resumeLink && (
                        <a href={job.resumeLink} target="_blank" rel="noreferrer" className="text-purple-600 hover:underline flex items-center gap-1">
                          <ExternalLink size={12} /> Resume
                        </a>
                      )}
                    </td>
                    <td className="py-3">
                      <button onClick={() => deleteJob(job.id)} className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 text-xs">Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Track New Application">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Role Title</label>
                <input 
                value={newJob.role || ''}
                onChange={e => setNewJob({...newJob, role: e.target.value})}
                placeholder="Software Engineer Intern"
                className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-purple-500 outline-none"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                <input 
                value={newJob.company || ''}
                onChange={e => setNewJob({...newJob, company: e.target.value})}
                placeholder="Acme Corp"
                className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-purple-500 outline-none"
                />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input 
                value={newJob.location || ''}
                onChange={e => setNewJob({...newJob, location: e.target.value})}
                placeholder="Remote / NYC"
                className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-purple-500 outline-none"
                />
             </div>
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Salary / Pay</label>
                <input 
                value={newJob.salary || ''}
                onChange={e => setNewJob({...newJob, salary: e.target.value})}
                placeholder="$40/hr"
                className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-purple-500 outline-none"
                />
             </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Link to Resume</label>
            <input 
              value={newJob.resumeLink || ''}
              onChange={e => setNewJob({...newJob, resumeLink: e.target.value})}
              placeholder="https://drive.google.com/..."
              className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
             <textarea 
                value={newJob.notes || ''}
                onChange={e => setNewJob({...newJob, notes: e.target.value})}
                placeholder="Referral from John Doe..."
                className="w-full border border-gray-300 rounded p-2 h-20 text-sm focus:ring-2 focus:ring-purple-500 outline-none"
             />
          </div>

          <button 
            onClick={addJob}
            className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 font-medium"
          >
            Add Application
          </button>
        </div>
      </Modal>
    </>
  );
};
