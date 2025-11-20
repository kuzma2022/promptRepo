import React, { useState } from 'react';
import { Prompt } from '../types';
import { Copy, Check, Heart, Zap, ChevronDown, ChevronUp } from 'lucide-react';
import { generateExampleOutput } from '../services/geminiService';

interface PromptCardProps {
  prompt: Prompt;
}

export const PromptCard: React.FC<PromptCardProps> = ({ prompt }) => {
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(prompt.likes);
  const [expanded, setExpanded] = useState(false);
  const [exampleOutput, setExampleOutput] = useState<string | null>(null);
  const [isLoadingExample, setIsLoadingExample] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLike = () => {
    if (liked) {
      setLikesCount(prev => prev - 1);
    } else {
      setLikesCount(prev => prev + 1);
    }
    setLiked(!liked);
  };

  const handleGenerateExample = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (exampleOutput) return; // Already generated
    
    setIsLoadingExample(true);
    const result = await generateExampleOutput(prompt.content);
    setExampleOutput(result);
    setIsLoadingExample(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden group">
      <div className="p-5 flex-1">
        <div className="flex justify-between items-start mb-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-primary-50 text-primary-700">
            {prompt.category}
          </span>
          <button 
            onClick={handleLike}
            className={`p-1.5 rounded-full transition-colors ${liked ? 'text-red-500 bg-red-50' : 'text-slate-400 hover:bg-slate-50'}`}
          >
            <Heart size={18} fill={liked ? "currentColor" : "none"} />
          </button>
        </div>

        <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight group-hover:text-primary-600 transition-colors">
          {prompt.title}
        </h3>
        <p className="text-sm text-slate-500 mb-4 line-clamp-2 min-h-[40px]">
          {prompt.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {prompt.tags.slice(0, 3).map(tag => (
            <span key={tag} className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">#{tag}</span>
          ))}
        </div>

        {/* Content Area */}
        <div className={`bg-slate-50 rounded-xl p-3 text-sm text-slate-700 font-mono relative transition-all duration-300 ${expanded ? '' : 'max-h-32 overflow-hidden'}`}>
            {prompt.content}
            {!expanded && (
               <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-slate-50 to-transparent"></div>
            )}
        </div>
        
        <button 
            onClick={() => setExpanded(!expanded)}
            className="w-full mt-1 flex items-center justify-center text-xs text-slate-400 hover:text-primary-600 py-1 transition-colors"
        >
            {expanded ? <><ChevronUp size={14} className="mr-1"/> 收起</> : <><ChevronDown size={14} className="mr-1"/> 展开全文</>}
        </button>

        {/* Example Output Section (Gemini) */}
        {exampleOutput && (
            <div className="mt-3 p-3 bg-purple-50 rounded-lg border border-purple-100">
                <p className="text-xs font-bold text-purple-800 mb-1 flex items-center"><Zap size={12} className="mr-1"/> AI 效果预览</p>
                <p className="text-xs text-slate-700 italic">"{exampleOutput}"</p>
            </div>
        )}

      </div>

      <div className="p-4 border-t border-slate-50 bg-white flex items-center justify-between">
        <div className="text-xs text-slate-400 flex items-center">
             <Heart size={12} className="mr-1"/> {likesCount}
        </div>

        <div className="flex gap-2">
            {!exampleOutput && (
                <button
                    onClick={handleGenerateExample}
                    disabled={isLoadingExample}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-purple-600 bg-purple-50 hover:bg-purple-100 transition-colors disabled:opacity-50"
                >
                    {isLoadingExample ? (
                         <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    ) : (
                        <Zap size={14} />
                    )}
                    <span>{isLoadingExample ? '生成中' : '试运行'}</span>
                </button>
            )}

            <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
            {copied ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
            <span>{copied ? '已复制' : '复制'}</span>
            </button>
        </div>
      </div>
    </div>
  );
};