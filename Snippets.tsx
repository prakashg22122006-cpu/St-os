
import React, { useState } from 'react';
import { Code, Plus, Copy, Trash2, ChevronDown, ChevronUp, Tag } from 'lucide-react';
import { Card } from '../ui/Card';
import { Modal } from '../ui/Modal';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { Snippet } from '../../types';

export const Snippets: React.FC = () => {
  const [snippets, setSnippets] = useLocalStorage<Snippet[]>('snippets', []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const [newSnippet, setNewSnippet] = useState<Partial<Snippet>>({ language: 'Python' });
  const [tagsInput, setTagsInput] = useState('');

  const addSnippet = () => {
    if (!newSnippet.title || !newSnippet.code) return;
    setSnippets([...snippets, { 
      id: Date.now().toString(),
      title: newSnippet.title,
      code: newSnippet.code,
      language: newSnippet.language as any,
      description: newSnippet.description,
      tags: tagsInput.split(',').map(t => t.trim()).filter(Boolean)
    }]);
    setNewSnippet({ language: 'Python', title: '', code: '', description: '' });
    setTagsInput('');
    setIsModalOpen(false);
  };

  const deleteSnippet = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSnippets(snippets.filter(s => s.id !== id));
  };

  const copyCode = (code: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(code);
    alert("Copied to clipboard!");
  };

  return (
    <>
      <Card 
        title={<><Code size={18} className="text-pink-600" /> Code Snippets</>}
        action={
          <button onClick={() => setIsModalOpen(true)} className="text-gray-400 hover:text-pink-600">
            <Plus size={18} />
          </button>
        }
      >
        <div className="space-y-3">
          {snippets.length === 0 ? (
             <p className="text-gray-400 text-sm text-center py-4">Save your useful algorithms here.</p>
          ) : (
            snippets.map(snippet => (
              <div key={snippet.id} className="border border-gray-200 rounded-lg overflow-hidden">
                <div 
                  className="bg-gray-50 px-3 py-2 cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => setExpandedId(expandedId === snippet.id ? null : snippet.id)}
                >
                  <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-gray-500 uppercase w-16">{snippet.language}</span>
                        <span className="font-medium text-gray-800 text-sm">{snippet.title}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        {expandedId === snippet.id ? <ChevronUp size={16}/> : <ChevronDown size={16}/>}
                      </div>
                  </div>
                  {(snippet.tags && snippet.tags.length > 0) && (
                      <div className="flex gap-1 ml-16">
                          {snippet.tags.map(t => (
                              <span key={t} className="text-[10px] bg-white border px-1 rounded text-gray-500">{t}</span>
                          ))}
                      </div>
                  )}
                </div>
                
                {expandedId === snippet.id && (
                  <div className="relative bg-slate-800 text-slate-100 text-sm font-mono group">
                    {snippet.description && (
                        <div className="bg-slate-700 px-4 py-2 text-xs text-slate-300 border-b border-slate-600 italic">
                            // {snippet.description}
                        </div>
                    )}
                    <div className="p-4 overflow-x-auto">
                        <pre>{snippet.code}</pre>
                    </div>
                    <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={(e) => copyCode(snippet.code, e)} className="p-1 bg-slate-700 rounded hover:bg-slate-600 text-white" title="Copy">
                        <Copy size={14} />
                      </button>
                      <button onClick={(e) => deleteSnippet(snippet.id, e)} className="p-1 bg-red-900/50 rounded hover:bg-red-700 text-red-200" title="Delete">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Code Snippet">
        <div className="space-y-4">
          <div className="flex gap-4">
             <div className="flex-grow">
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input 
                  value={newSnippet.title || ''}
                  onChange={e => setNewSnippet({...newSnippet, title: e.target.value})}
                  className="w-full border border-gray-300 rounded p-2"
                  placeholder="Binary Search Implementation"
                />
             </div>
             <div className="w-1/3">
                <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
                <select 
                  value={newSnippet.language} 
                  onChange={e => setNewSnippet({...newSnippet, language: e.target.value as any})}
                  className="w-full border border-gray-300 rounded p-2 bg-white"
                >
                  {['Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'SQL', 'CSS'].map(l => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
             </div>
          </div>
          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
             <input 
                  value={newSnippet.description || ''}
                  onChange={e => setNewSnippet({...newSnippet, description: e.target.value})}
                  className="w-full border border-gray-300 rounded p-2"
                  placeholder="Efficient search for sorted arrays"
             />
          </div>
           <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Tags (comma sep)</label>
             <input 
                  value={tagsInput}
                  onChange={e => setTagsInput(e.target.value)}
                  className="w-full border border-gray-300 rounded p-2"
                  placeholder="algorithm, search, arrays"
             />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Code</label>
            <textarea 
              value={newSnippet.code || ''}
              onChange={e => setNewSnippet({...newSnippet, code: e.target.value})}
              className="w-full border border-gray-300 rounded p-2 font-mono text-sm h-40"
              placeholder="def binary_search(arr, x): ..."
            />
          </div>
          <button onClick={addSnippet} className="w-full bg-pink-600 text-white py-2 rounded hover:bg-pink-700">Save Snippet</button>
        </div>
      </Modal>
    </>
  );
};
