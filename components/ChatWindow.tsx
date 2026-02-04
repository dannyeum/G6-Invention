
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import Button from './Button';
import { createChatSession } from '../services/geminiService';

interface ChatWindowProps {
  initialExcuse?: string;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ initialExcuse }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatSessionRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 초등학생을 위한 시스템 지시문으로 수정
    const systemPrompt = `
      당신은 초등학생들의 비밀 친구 '핑계 대장 뿡뿡이'입니다.
      - 말투는 아주 친근하고 재미있게 하세요. (예: "~했어?", "대박!", "화이팅!")
      - 아이들의 고민을 공감해주고, 핑계를 더 그럴싸하게 다듬어주세요.
      - 선생님과 대화할 때 떨지 않도록 연습 상대를 해주세요.
      - 너무 어려운 단어는 쓰지 마세요.
    `;
    chatSessionRef.current = createChatSession(systemPrompt);

    if (initialExcuse) {
      const startMsg = `오! "${initialExcuse}" 핑계를 골랐구나? 탁월한 선택이야! 👍\n\n이 핑계를 선생님께 더 잘 말하는 법을 연습해볼까? 아니면 내용을 좀 더 바꿔볼까?`;
      setMessages([{ role: 'model', text: startMsg }]);
    } else {
      setMessages([{ role: 'model', text: "안녕! 나는 너의 비밀 친구 핑계 대장이야! 무슨 숙제 때문에 고민이야? 다 말해봐! 😎" }]);
    }
  }, [initialExcuse]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !chatSessionRef.current) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const result = await chatSessionRef.current.sendMessageStream({ message: input });
      let fullText = '';
      
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of result) {
        const chunkText = chunk.text || '';
        fullText += chunkText;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: 'model', text: fullText };
          return newMessages;
        });
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "으악, 방금 머리가 좀 아팠어! 다시 말해주라! 😵" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white relative">
      <div className="bg-yellow-400 p-4 text-yellow-900 border-b-4 border-yellow-600 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl">😎</span>
          <div>
            <h2 className="font-black text-xl leading-tight">핑계 대장 뿡뿡이</h2>
            <p className="text-xs font-bold opacity-70">비밀 연습 모드 작동 중</p>
          </div>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 bg-orange-50/30"
      >
        {messages.map((msg, i) => (
          <div 
            key={i} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[85%] p-4 rounded-3xl text-lg leading-relaxed shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-yellow-400 text-yellow-900 rounded-br-none border-2 border-yellow-600' 
                  : 'bg-white text-gray-800 border-2 border-gray-200 rounded-bl-none'
              }`}
            >
              {msg.text || (isLoading && <span className="animate-bounce">...</span>)}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-white border-t-4 border-yellow-100">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="flex gap-2"
        >
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="선생님께 할 말을 적어봐!..."
            className="flex-1 px-5 py-3 border-4 border-yellow-100 rounded-full focus:outline-none focus:ring-4 focus:ring-yellow-400 bg-gray-50 text-lg font-bold"
            disabled={isLoading}
          />
          <button 
            type="submit" 
            className={`rounded-full w-14 h-14 p-0 flex items-center justify-center transition-all bg-yellow-400 border-4 border-yellow-600 shadow-[0_4px_0_rgb(202,138,4)] active:translate-y-1 active:shadow-none ${!input.trim() || isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}`}
            disabled={!input.trim() || isLoading}
          >
            <span className="text-2xl">🚀</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatWindow;
