export enum Category {
  ALL = '全部',
  WRITING = '写作助手',
  CODING = '代码编程',
  IMAGE = '图像生成',
  PRODUCTIVITY = '效率工具',
  LEARNING = '教育学习'
}

export interface Prompt {
  id: string;
  title: string;
  content: string;
  description: string;
  category: Category;
  tags: string[];
  likes: number;
  author: string;
  createdAt: number;
}

export interface CreatePromptForm {
  title: string;
  content: string;
  description: string;
  category: Category;
  tags: string;
}