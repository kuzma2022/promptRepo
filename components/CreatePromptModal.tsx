import React, { useState, useCallback } from 'react';
import { Category, CreatePromptForm } from '../types';
import { X, Wand2, Loader2 } from 'lucide-react';
import { optimizePrompt } from '../services/geminiService';

interface CreatePromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreatePromptForm) => void;
}

export const CreatePromptModal: React.FC<CreatePromptModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState<CreatePromptForm>({
    title: '',
    content: '',
    description: '',
    category: Category.WRITING,
    tags: ''
  });
  const [isOptimizing, setIsOptimizing] = useState(false);

  const handleOptimize = useCallback(async () => {
    if (!formData.content) return;
    setIsOptimizing(true);
    const refined = await optimizePrompt(formData.content);
    setFormData(prev => ({ ...prev, content: refined }));
    setIsOptimizing(false);
  }, [formData.content]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      title: '',
      content: '',
      description: '',
      category: Category.WRITING,
      tags: ''
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

      <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
          <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-xl font-semibold text-slate-900" id="modal-title">分享你的提示词宝藏</h3>
              <button onClick={onClose} className="text-slate-400 hover:text-slate-500 transition-colors">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">标题</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full rounded-lg border-slate-300 border p-2.5 text-sm focus:border-primary-500 focus:ring-primary-500"
                  placeholder="例如：Python 代码大师"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">分类</label>
                <select
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value as Category})}
                  className="w-full rounded-lg border-slate-300 border p-2.5 text-sm focus:border-primary-500 focus:ring-primary-500"
                >
                  {Object.values(Category).filter(c => c !== Category.ALL).map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">简短描述</label>
                <input
                  type="text"
                  required
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full rounded-lg border-slate-300 border p-2.5 text-sm focus:border-primary-500 focus:ring-primary-500"
                  placeholder="这个提示词能做什么？"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-sm font-medium text-slate-700">提示词内容</label>
                  <button
                    type="button"
                    onClick={handleOptimize}
                    disabled={isOptimizing || !formData.content}
                    className="flex items-center text-xs font-medium text-purple-600 hover:text-purple-700 disabled:opacity-50"
                  >
                    {isOptimizing ? <Loader2 size={12} className="mr-1 animate-spin"/> : <Wand2 size={12} className="mr-1"/>}
                    AI 润色
                  </button>
                </div>
                <textarea
                  required
                  rows={6}
                  value={formData.content}
                  onChange={e => setFormData({...formData, content: e.target.value})}
                  className="w-full rounded-lg border-slate-300 border p-2.5 text-sm font-mono focus:border-primary-500 focus:ring-primary-500 bg-slate-50"
                  placeholder="输入你的原始提示词..."
                />
                 <p className="text-xs text-slate-400 mt-1">提示：点击“AI 润色”可以让 Gemini 帮你优化结构。</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">标签 (逗号分隔)</label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={e => setFormData({...formData, tags: e.target.value})}
                  className="w-full rounded-lg border-slate-300 border p-2.5 text-sm focus:border-primary-500 focus:ring-primary-500"
                  placeholder="coding, python, debug"
                />
              </div>

              <div className="mt-5 sm:mt-6 pt-4 border-t border-slate-100">
                <button
                  type="submit"
                  className="inline-flex w-full justify-center rounded-xl bg-slate-900 px-3 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600 transition-all active:scale-95"
                >
                  发布提示词
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};