import { useState } from 'react';
import Search from './components/Search';

export default function App() {
  const [activeTab, setActiveTab] = useState('search');

  return (
    <div className="flex min-h-screen">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-[250px] bg-[#f4f4f4] p-5 border-r border-[#ddd] box-border">
        <h3 className="mt-0 font-bold text-gray-800 text-lg">Dashboard</h3>
        <hr className="border-0 border-t border-[#ddd] my-4" />
        <ul className="list-none p-0 m-0 space-y-2.5">
          <li>
            <button 
              onClick={() => setActiveTab('search')}
              className={`w-full p-2 text-left rounded border transition-all duration-200 cursor-pointer
                ${activeTab === 'search' 
                  ? 'font-bold bg-[#e0e0e0] border-[#bbb] hover:bg-[#d5d5d5] hover:border-[#aaa]'
                  : 'font-normal bg-white border-[#ccc] hover:bg-[#eaeaea] hover:border-[#bbb]'
                }`}
            >
              🔍 Auto-Complete Search
            </button>
          </li>
        </ul>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-10 bg-[#fafafa]">
        <h1 className="mt-0 text-3xl font-bold text-[#2c3e50] mb-6">
          Full-Stack Solutions Workspace
        </h1>
        
        {activeTab === 'search' && <Search />}
      </main>

    </div>
  );
}