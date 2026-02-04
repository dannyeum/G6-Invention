
export interface Excuse {
  id: string;
  title: string;
  content: string;
  tone: 'professional' | 'pitiful' | 'scientific' | 'creative';
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export type ExcuseTone = 'professional' | 'pitiful' | 'scientific' | 'creative';
