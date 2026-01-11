
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import WelcomePage from './pages/WelcomePage';
import PartialDerivPage from './pages/PartialDerivPage';
import DirectionalDerivPage from './pages/DirectionalDerivPage';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Welcome);

  const renderPage = () => {
    switch (currentPage) {
      case Page.Welcome:
        return <WelcomePage onStart={setCurrentPage} />;
      case Page.Partial:
        return <PartialDerivPage />;
      case Page.Directional:
        return <DirectionalDerivPage />;
      default:
        return <WelcomePage onStart={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-strawberry/30">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main className="animate-in fade-in duration-700">
        {renderPage()}
      </main>

      {/* Decorative background elements */}
      <div className="fixed -bottom-20 -left-20 w-64 h-64 bg-matcha-light/30 rounded-full blur-3xl -z-10" />
      <div className="fixed -top-20 -right-20 w-96 h-96 bg-strawberry-light/30 rounded-full blur-3xl -z-10" />
      
      {/* Persistent Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white/60 backdrop-blur-sm border-t border-matcha-border/20 py-3 text-center text-[10px] text-matcha font-bold tracking-widest uppercase opacity-60">
        MatchaBerry Calculus Cafe • © 2024 • Steeped in Mathematics
      </footer>
    </div>
  );
};

export default App;
