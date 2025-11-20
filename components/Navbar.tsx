import React from 'react';
import { Plus, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenModal }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-primary-500 to-purple-600 text-white p-2 rounded-lg shadow-lg">
              <Sparkles size={20} />
            </div>
            <span className="font-bold text-xl text-slate-800 tracking-tight hidden sm:block">
              Prompt手艺人的宝藏
            </span>
             <span className="font-bold text-lg text-slate-800 tracking-tight sm:hidden">
              Prompt宝藏
            </span>
          </div>
          
          <button
            onClick={onOpenModal}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-full text-sm font-medium transition-all active:scale-95 shadow-md hover:shadow-lg"
          >
            <Plus size={18} />
            <span>投稿提示词</span>
          </button>
        </div>
      </div>
    </nav>
  );
};