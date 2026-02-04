
import React, { useState } from 'react';
import { generateExcuses } from './services/geminiService';
import { Excuse, ExcuseTone } from './types';
import Button from './components/Button';
import ExcuseCard from './components/ExcuseCard';
import ChatWindow from './components/ChatWindow';

const App: React.FC = () => {
  const [subject, setSubject] = useState('');
  const [detail, setDetail] = useState('');
  const [tone, setTone] = useState<ExcuseTone>('creative');
  const [excuses, setExcuses] = useState<Excuse[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedExcuse, setSelectedExcuse] = useState<Excuse | null>(null);
  const [showChat, setShowChat] = useState(false);

  const handleGenerate = async () => {
    if (!subject || !detail) return;
    setIsLoading(true);
    try {
      const results = await generateExcuses(subject, detail, tone);
      setExcuses(results);
    } catch (error) {
      alert("으악! 핑계 에너지가 부족해. 다시 한 번 눌러줘!");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectExcuse = (excuse: Excuse) => {
    setSelectedExcuse(excuse);
    setShowChat(true);
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden pb-10">
      {/* Header */}
      <header className="bg-yellow-400 border-b-4 border-yellow-600 py-6 px-4 sticky top-0 z-10 shadow-lg">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-2xl shadow-inner border-2 border-yellow-600 rotate-3">
              <span className="text-3xl">🤖</span>
            </div>
            <div>
              <h1 className="text-2xl font-black text-yellow-900 tracking-wide">도와줘요! 핑계봇</h1>
              <p className="text-sm text-yellow-800 opacity-80 font-bold">선생님께 꾸중 듣지 말자! (비밀이야~🤫)</p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full p-4 sm:p-6 space-y-10">
        {/* Input Section */}
        <section className="bg-white rounded-[40px] p-6 sm:p-10 shadow-xl border-4 border-orange-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20 text-6xl rotate-12">✏️</div>
          
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold mb-2 text-orange-600">🚨 숙제 비상 사태!</h2>
            <p className="text-gray-500 font-bold text-lg">걱정 마, 핑계봇이 멋진 이야기를 만들어줄게!</p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-lg font-bold text-gray-700 mb-2">무슨 숙제야? 🎒</label>
                <input 
                  type="text" 
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="예: 일기쓰기, 수학익힘책"
                  className="w-full px-5 py-4 rounded-3xl border-4 border-yellow-100 focus:outline-none focus:ring-4 focus:ring-yellow-400 bg-yellow-50 transition-all text-lg"
                />
              </div>
              <div>
                <label className="block text-lg font-bold text-gray-700 mb-2">어떤 느낌으로 말할까? 🗣️</label>
                <select 
                  value={tone}
                  onChange={(e) => setTone(e.target.value as ExcuseTone)}
                  className="w-full px-5 py-4 rounded-3xl border-4 border-yellow-100 focus:outline-none focus:ring-4 focus:ring-yellow-400 bg-yellow-50 transition-all text-lg appearance-none"
                >
                  <option value="professional">논리왕 (똑똑하게)</option>
                  <option value="pitiful">반성왕 (불쌍하게 ㅠㅠ)</option>
                  <option value="scientific">박사님 (복잡하게)</option>
                  <option value="creative">상상왕 (엉뚱하고 재밌게)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-lg font-bold text-gray-700 mb-2">진짜 왜 못했어? (비밀 지켜줄게!) 🤐</label>
              <textarea 
                rows={3}
                value={detail}
                onChange={(e) => setDetail(e.target.value)}
                placeholder="예: 게임 하느라 까먹었어요, 동생이 낙서했어요"
                className="w-full px-5 py-4 rounded-3xl border-4 border-yellow-100 focus:outline-none focus:ring-4 focus:ring-yellow-400 bg-yellow-50 transition-all text-lg"
              ></textarea>
            </div>

            <Button 
              className="w-full py-5 text-2xl shadow-[0_6px_0_rgb(234,179,8)] active:translate-y-1 active:shadow-none transition-all rounded-full bg-yellow-400 border-2 border-yellow-600 text-yellow-900" 
              onClick={handleGenerate}
              isLoading={isLoading}
              disabled={!subject || !detail}
            >
              🚀 핑계 에너지 발사!
            </Button>
          </div>
        </section>

        {/* Results Section */}
        {excuses.length > 0 && (
          <section className="animate-in zoom-in duration-500">
            <div className="flex items-center justify-center gap-3 mb-8">
              <span className="text-3xl">✨</span>
              <h2 className="text-3xl font-black text-orange-600">짜잔! 마법의 핑계 도착</h2>
              <span className="text-3xl">✨</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {excuses.map((excuse) => (
                <ExcuseCard 
                  key={excuse.id} 
                  excuse={excuse} 
                  onSelect={handleSelectExcuse} 
                />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Floating Chat Window */}
      {showChat ? (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-4 sm:right-8 w-full sm:w-[420px] h-full sm:h-[550px] z-50 flex flex-col p-4 sm:p-0">
          <div className="flex justify-end mb-2">
            <button 
              onClick={() => setShowChat(false)}
              className="bg-red-500 text-white p-3 rounded-full shadow-lg hover:bg-red-600 border-2 border-red-700 transition-all hover:scale-110 active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          <div className="flex-1 shadow-2xl rounded-[32px] overflow-hidden border-4 border-yellow-500">
            <ChatWindow initialExcuse={selectedExcuse?.content} />
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setShowChat(true)}
          className="fixed bottom-8 right-8 bg-yellow-400 text-yellow-900 p-5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all z-40 flex items-center gap-3 border-4 border-yellow-600 group"
        >
          <span className="text-3xl group-hover:animate-bounce">💬</span>
          <span className="text-xl font-black">코치랑 연습하기</span>
        </button>
      )}

      {/* Footer Decoration */}
      <footer className="py-10 text-center text-gray-500 font-bold">
        <p>엄마, 아빠, 선생님께는 비밀이야! 🤐 하트 뿅뿅~❤️</p>
      </footer>
    </div>
  );
};

export default App;
