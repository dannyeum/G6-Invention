
import React from 'react';
import { Excuse } from '../types';

interface ExcuseCardProps {
  excuse: Excuse;
  onSelect: (excuse: Excuse) => void;
}

const ExcuseCard: React.FC<ExcuseCardProps> = ({ excuse, onSelect }) => {
  const getCardStyle = (tone: string) => {
    switch(tone) {
      case 'professional': return 'bg-blue-50 border-blue-200 text-blue-900';
      case 'pitiful': return 'bg-orange-50 border-orange-200 text-orange-900';
      case 'scientific': return 'bg-purple-50 border-purple-200 text-purple-900';
      case 'creative': return 'bg-pink-50 border-pink-200 text-pink-900';
      default: return 'bg-white border-gray-200';
    }
  };

  const getToneEmoji = (tone: string) => {
    switch(tone) {
      case 'professional': return '🧐';
      case 'pitiful': return '🥺';
      case 'scientific': return '🧪';
      case 'creative': return '👽';
      default: return '📝';
    }
  };

  return (
    <div 
      className={`p-6 rounded-[32px] border-4 shadow-md hover:shadow-xl transition-all cursor-pointer transform hover:-rotate-2 hover:scale-105 active:scale-95 flex flex-col h-full ${getCardStyle(excuse.tone)}`}
      onClick={() => onSelect(excuse)}
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">{getToneEmoji(excuse.tone)}</span>
        <h3 className="text-xl font-bold line-clamp-1">{excuse.title}</h3>
      </div>
      <p className="flex-1 text-lg leading-relaxed mb-4 font-medium opacity-90">
        "{excuse.content}"
      </p>
      <div className="mt-auto pt-3 border-t-2 border-dashed border-current opacity-50 flex items-center justify-between">
        <span className="text-sm font-bold uppercase tracking-widest">{excuse.tone}</span>
        <span className="text-xl">👉</span>
      </div>
    </div>
  );
};

export default ExcuseCard;
