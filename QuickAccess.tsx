
import React, { useState } from 'react';
import { Link2, Plus, Trash2, ExternalLink, Tag } from 'lucide-react';
import { Card } from '../ui/Card';
import { Modal } from '../ui/Modal';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { QuickLink } from '../../types';

export const QuickAccess: React.FC = () => {
  const [links, setLinks] = useLocalStorage<QuickLink[]>('quick-links', []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState<Partial<QuickLink>>({ category: 'General' });

  const addLink = () => {
    if (!formData.name || !formData.url) return;
    const newLink: QuickLink = {
      id: Date.now().toString(),
      name: formData.name,
      url: formData.url.startsWith('http') ? formData.url : `https://${formData.url}`,
      category: formData.category || 'General',
      description: formData.description
    };
    setLinks([...links, newLink]);
    setFormData({ category: 'General' });
    setIsModalOpen(false);
  };

  const removeLink = (id: string) => {
    setLinks(links.filter(l => l.id !== id));
  };

  return (
    <>
      <Card 
        title={<><Link2 size={18} className="text-indigo-600" /> Quick Access</>}
        className="h-full"
        action={
          <button onClick={() => setIsModalOpen(true)} className="text-gray-400 hover:text-indigo-600 transition-colors">
            <Plus size={18} />
          </button>
        }
      >
        {links.length === 0 ? (
          <div className="text-center py-8 text-gray-400 text-sm">
            <p>No shortcuts yet.</p>
            <button onClick={() => setIsModalOpen(true)} className="text-indigo-500 hover:underline mt-1">Add one</button>
          </div>
        ) : (
          <div className="space-y-2">
            {links.map(link => (
              <div key={link.id} className="group flex items-start justify-between p-2 rounded-md hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                <a 
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-gray-700 hover:text-indigo-600 flex-grow min-w-0"
                >
                  <img 
                    src={`https://www.google.com/s2/favicons?domain=${link.url}&sz=32`} 
                    alt="icon" 
                    className="w-4 h-4 mt-1 opacity-70 flex-shrink-0"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                        <span className="font-medium text-sm truncate">{link.name}</span>
                        <ExternalLink size={10} className="opacity-0 group-hover:opacity-50 flex-shrink-0" />
                    </div>
                    {(link.description || link.category) && (
                        <div className="text-xs text-gray-400 flex items-center gap-2 mt-0.5">
                            {link.category && <span className="bg-gray-100 px-1.5 rounded text-[10px] uppercase tracking-wide">{link.category}</span>}
                            {link.description && <span className="truncate">{link.description}</span>}
                        </div>
                    )}
                  </div>
                </a>
                <button 
                  onClick={() => removeLink(link.id)}
                  className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Quick Link">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input 
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              placeholder="e.g. GitHub"
              value={formData.name || ''}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">URL</label>
            <input 
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              placeholder="github.com"
              value={formData.url || ''}
              onChange={e => setFormData({...formData, url: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <input 
                    list="qa-categories"
                    className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="Select or type..."
                    value={formData.category || ''}
                    onChange={e => setFormData({...formData, category: e.target.value})}
                />
                <datalist id="qa-categories">
                    <option value="School" />
                    <option value="Development" />
                    <option value="Tools" />
                    <option value="Social" />
                    <option value="Reading" />
                </datalist>
             </div>
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description (Optional)</label>
                <input 
                    className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="Brief note..."
                    value={formData.description || ''}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                />
             </div>
          </div>
          <button 
            onClick={addLink}
            disabled={!formData.name || !formData.url}
            className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors"
          >
            Add Link
          </button>
        </div>
      </Modal>
    </>
  );
};
