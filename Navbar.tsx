
import React from 'react';
import { Coffee, Layers, Compass } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b-4 border-matcha-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex items-center cursor-pointer space-x-2" 
            onClick={() => setCurrentPage(Page.Welcome)}
          >
            <div className="w-10 h-10 bg-matcha-light rounded-full flex items-center justify-center">
              <span className="text-2xl">🍵</span>
            </div>
            <span className="font-display text-2xl text-matcha tracking-tight">
              MatchaBerry <span className="text-strawberry">Calculus Cafe</span>
            </span>
          </div>
          
          <div className="flex space-x-1 sm:space-x-4">
            <button
              onClick={() => setCurrentPage(Page.Welcome)}
              className={`flex items-center px-3 py-2 rounded-xl text-sm font-bold transition-all ${
                currentPage === Page.Welcome 
                ? 'bg-matcha-light text-matcha shadow-inner' 
                : 'text-gray-500 hover:bg-matcha-light/40'
              }`}
            >
              <Coffee className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Menu</span>
            </button>
            <button
              onClick={() => setCurrentPage(Page.Partial)}
              className={`flex items-center px-3 py-2 rounded-xl text-sm font-bold transition-all ${
                currentPage === Page.Partial 
                ? 'bg-strawberry-light text-strawberry shadow-inner' 
                : 'text-gray-500 hover:bg-strawberry-light/40'
              }`}
            >
              <Layers className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Partials</span>
            </button>
            <button
              onClick={() => setCurrentPage(Page.Directional)}
              className={`flex items-center px-3 py-2 rounded-xl text-sm font-bold transition-all ${
                currentPage === Page.Directional 
                ? 'bg-matcha-light text-matcha shadow-inner' 
                : 'text-gray-500 hover:bg-matcha-light/40'
              }`}
            >
              <Compass className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Directional</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
