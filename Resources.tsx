
import React, { useState } from 'react';
import { Book, Plus, Video, Mic, FileText, Trash2, ExternalLink, User, PenTool } from 'lucide-react';
import { Card } from '../ui/Card';
import { Modal } from '../ui/Modal';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { Resource } from '../../types';

export const Resources: React.FC = () => {
  const [resources, setResources] = useLocalStorage<Resource[]>('resources', []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newResource, setNewResource] = useState<Partial<Resource>>({ type: 'Article', status: 'To Start' });
  const [tagsInput, setTagsInput] = useState('');

  const addResource = () => {
    if (!newResource.name || !newResource.url) return;
    const res: Resource = {
      id: Date.now().toString(),
      name: newResource.name,
      url: newResource.url.startsWith('http') ? newResource.url : `https://${newResource.url}`,
      type: newResource.type as any,
      tags: tagsInput.split(',').map(t => t.trim()).filter(Boolean),
      author: newResource.author,
      status: newResource.status
    };
    setResources([...resources, res]);
    setNewResource({ type: 'Article', name: '', url: '', status: 'To Start', author: '' });
    setTagsInput('');
    setIsModalOpen(false);
  };

  const removeResource = (id: string) => {
    setResources(resources.filter(r => r.id !== id));
  };

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'Book': return <Book size={16} className="text-brown-600" />;
      case 'Video': return <Video size={16} className="text-red-600" />;
      case 'Podcast': return <Mic size={16} className="text-purple-600" />;
      default: return <FileText size={16} className="text-blue-600" />;
    }
  };

  return (
    <>
      <Card 
        title={<><Book size={18} className="text-teal-600" /> Resource Library</>}
        action={
          <button onClick={() => setIsModalOpen(true)} className="text-gray-400 hover:text-teal-600">
            <Plus size={18} />
          </button>
        }
      >
        <div className="space-y-2">
          {resources.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-4">Collect books, videos, and podcasts here.</p>
          ) : (
            resources.map(res => (
              <div key={res.id} className="flex items-start justify-between p-3 bg-white border border-gray-100 rounded-lg hover:shadow-sm transition-shadow group">
                <div className="flex items-start gap-3 overflow-hidden">
                  <div className="bg-gray-50 p-2 rounded text-gray-600 mt-1">
                    {getTypeIcon(res.type)}
                  </div>
                  <div className="min-w-0">
                    <a href={res.url} target="_blank" rel="noreferrer" className="font-medium text-gray-800 text-sm hover:text-teal-600 truncate block">
                      {res.name}
                    </a>
                    
                    {res.author && (
                        <div className="text-xs text-gray-500 flex items-center gap-1">
                            <User size={10} /> {res.author}
                        </div>
                    )}

                    <div className="flex flex-wrap gap-1 mt-1">
                      <span className="text-[10px] text-gray-400 uppercase border px-1 rounded">{res.type}</span>
                      {res.status && (
                        <span className={`text-[10px] px-1 rounded border ${
                            res.status === 'Finished' ? 'bg-green-50 text-green-600 border-green-100' : 
                            res.status === 'In Progress' ? 'bg-blue-50 text-blue-600 border-blue-100' : 
                            'bg-gray-50 text-gray-500 border-gray-100'
                        }`}>
                            {res.status}
                        </span>
                      )}
                      {res.tags.map(tag => (
                        <span key={tag} className="text-[10px] bg-gray-100 text-gray-500 px-1 rounded">#{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <button onClick={() => removeResource(res.id)} className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 p-2">
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Resource">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input 
              value={newResource.name || ''}
              onChange={e => setNewResource({...newResource, name: e.target.value})}
              className="w-full border border-gray-300 rounded p-2"
              placeholder="Cracking the Coding Interview"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Author / Creator</label>
            <input 
              value={newResource.author || ''}
              onChange={e => setNewResource({...newResource, author: e.target.value})}
              className="w-full border border-gray-300 rounded p-2"
              placeholder="Gayle Laakmann McDowell"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">URL</label>
            <input 
              value={newResource.url || ''}
              onChange={e => setNewResource({...newResource, url: e.target.value})}
              className="w-full border border-gray-300 rounded p-2"
              placeholder="amazon.com/..."
            />
          </div>
          <div className="flex gap-4">
             <div className="w-1/2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select 
                  value={newResource.type}
                  onChange={e => setNewResource({...newResource, type: e.target.value as any})}
                  className="w-full border border-gray-300 rounded p-2 bg-white"
                >
                  <option value="Book">Book</option>
                  <option value="Video">Video</option>
                  <option value="Podcast">Podcast</option>
                  <option value="Article">Article</option>
                  <option value="Course">Course</option>
                </select>
             </div>
             <div className="w-1/2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select 
                  value={newResource.status}
                  onChange={e => setNewResource({...newResource, status: e.target.value as any})}
                  className="w-full border border-gray-300 rounded p-2 bg-white"
                >
                  <option value="To Start">To Start</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Finished">Finished</option>
                </select>
             </div>
          </div>
          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Tags (comma sep)</label>
             <input 
               value={tagsInput}
               onChange={e => setTagsInput(e.target.value)}
               className="w-full border border-gray-300 rounded p-2"
               placeholder="algorithms, interview"
             />
          </div>
          <button onClick={addResource} className="w-full bg-teal-600 text-white py-2 rounded hover:bg-teal-700">Add Resource</button>
        </div>
      </Modal>
    </>
  );
};
