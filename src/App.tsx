import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DocumentTable } from './components/DocumentTable';
import { DocumentEditor } from './components/DocumentEditor';

function App() {
  const [activeView, setActiveView] = useState<'dashboard' | 'editor'>('dashboard');
  const [activeDocId, setActiveDocId] = useState<string | null>(null);
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [dispatchedDocs, setDispatchedDocs] = useState<string[]>([]);

  const handleOpenCopilot = (id: string) => {
    setActiveDocId(id);
    setActiveView('editor');
    setCopilotOpen(true);
  };

  const handleCloseEditor = () => {
    setActiveView('dashboard');
    setActiveDocId(null);
    setCopilotOpen(false);
  };

  const handleDispatch = (id: string) => {
    if (!dispatchedDocs.includes(id)) {
      setDispatchedDocs([...dispatchedDocs, id]);
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans flex flex-col h-screen overflow-hidden">
      {activeView === 'dashboard' ? (
        <>
          <Header />
          <div className="flex flex-1 overflow-hidden relative">
            <Sidebar />
            <DocumentTable 
              onOpenCopilot={handleOpenCopilot} 
              dispatchedDocs={dispatchedDocs}
            />
          </div>
        </>
      ) : (
        <DocumentEditor 
          docId={activeDocId!} 
          onClose={handleCloseEditor}
          copilotOpen={copilotOpen}
          setCopilotOpen={setCopilotOpen}
          dispatchedDocs={dispatchedDocs}
          onDispatch={handleDispatch}
        />
      )}
    </div>
  );
}

export default App;

