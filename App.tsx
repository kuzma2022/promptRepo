import React, { useState, useEffect, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryFilter } from './components/CategoryFilter';
import { PromptCard } from './components/PromptCard';
import { CreatePromptModal } from './components/CreatePromptModal';
import { Category, Prompt, CreatePromptForm } from './types';

// Mock initial data
const INITIAL_PROMPTS: Prompt[] = [
  {
    id: '1',
    title: 'React 组件架构师',
    category: Category.CODING,
    description: '生成高质量、可复用的 React 组件代码，包含 TypeScript 定义。',
    content: 'Act as a senior React engineer. Create a functional component named [ComponentName]. Use TypeScript. Ensure proper accessibility attributes. Use Tailwind CSS for styling. The component should have the following features: [Features].',
    tags: ['react', 'typescript', 'frontend'],
    likes: 128,
    author: 'DevMaster',
    createdAt: Date.now()
  },
  {
    id: '2',
    title: 'Midjourney 摄影级指令',
    category: Category.IMAGE,
    description: '生成逼真的电影感人像摄影提示词。',
    content: 'Cinematic shot, portrait of a cyberpunk samurai in neon-lit Tokyo rain, detailed armor, intricate patterns, photorealistic, 8k, depth of field, bokeh, shot on Sony A7R IV, 85mm lens --ar 16:9 --v 6.0',
    tags: ['mj', 'photography', 'cyberpunk'],
    likes: 256,
    author: 'ArtBot',
    createdAt: Date.now() - 100000
  },
  {
    id: '3',
    title: '学术论文润色',
    category: Category.WRITING,
    description: '将草稿转化为学术风格的专业英语表达。',
    content: 'Please act as an academic editor. Rewrite the following text to improve clarity, flow, and academic tone. Use formal vocabulary appropriate for a research paper in the field of Computer Science. Text: [Insert Text]',
    tags: ['academic', 'english', 'writing'],
    likes: 89,
    author: 'ScholarAI',
    createdAt: Date.now() - 200000
  },
  {
    id: '4',
    title: 'SWOT 分析专家',
    category: Category.PRODUCTIVITY,
    description: '对任何商业创意进行深入的 SWOT 分析。',
    content: 'Analyze the following business idea using the SWOT framework (Strengths, Weaknesses, Opportunities, Threats). Provide actionable insights for each quadrant. Business Idea: [Insert Idea]',
    tags: ['business', 'analysis', 'strategy'],
    likes: 64,
    author: 'BizGuru',
    createdAt: Date.now() - 300000
  },
  {
    id: '5',
    title: '苏格拉底式导师',
    category: Category.LEARNING,
    description: '通过提问引导你深入思考，而不是直接给出答案。',
    content: 'Act as a Socratic tutor. I want to learn about [Topic]. Do not give me the answer directly. Instead, ask me probing questions to help me construct the understanding myself. Break down complex concepts step by step.',
    tags: ['education', 'learning', 'philosophy'],
    likes: 112,
    author: 'TeacherGPT',
    createdAt: Date.now() - 400000
  }
];

function App() {
  const [prompts, setPrompts] = useState<Prompt[]>(INITIAL_PROMPTS);
  const [selectedCategory, setSelectedCategory] = useState<Category>(Category.ALL);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddPrompt = (data: CreatePromptForm) => {
    const newPrompt: Prompt = {
      id: Date.now().toString(),
      title: data.title,
      content: data.content,
      description: data.description,
      category: data.category,
      tags: data.tags.split(',').map(t => t.trim()).filter(Boolean),
      likes: 0,
      author: 'You',
      createdAt: Date.now()
    };
    setPrompts([newPrompt, ...prompts]);
  };

  const filteredPrompts = useMemo(() => {
    return prompts.filter(prompt => {
      const matchesCategory = selectedCategory === Category.ALL || prompt.category === selectedCategory;
      const matchesSearch = 
        prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return matchesCategory && matchesSearch;
    });
  }, [prompts, selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      <Navbar onOpenModal={() => setIsModalOpen(true)} />
      
      <main>
        <Hero searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        
        <CategoryFilter 
          selectedCategory={selectedCategory} 
          setSelectedCategory={setSelectedCategory} 
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slate-800 flex items-center">
              {selectedCategory === Category.ALL ? '探索全部' : selectedCategory}
              <span className="ml-2 text-sm font-normal text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                {filteredPrompts.length}
              </span>
            </h2>
          </div>

          {filteredPrompts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPrompts.map(prompt => (
                <PromptCard key={prompt.id} prompt={prompt} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
                <span className="text-2xl">🔍</span>
              </div>
              <h3 className="text-lg font-medium text-slate-900">没有找到相关提示词</h3>
              <p className="text-slate-500">尝试切换分类或使用不同的关键词搜索</p>
            </div>
          )}
        </div>
      </main>

      <CreatePromptModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleAddPrompt} 
      />
      
      <footer className="mt-20 py-10 bg-white border-t border-slate-200 text-center">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Prompt手艺人的宝藏. Crafted with ❤️ and AI.
        </p>
      </footer>
    </div>
  );
}

export default App;