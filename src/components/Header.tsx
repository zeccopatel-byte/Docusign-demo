import React from 'react';
import { HelpCircle } from 'lucide-react';

export function Header() {
  return (
    <header className="h-[60px] border-b border-gray-200 flex items-center justify-between px-6 bg-white shrink-0">
      <div className="flex items-center gap-8 h-full">
        <div className="flex items-center gap-2">
          <img 
            src="https://cdn.prod.website-files.com/67d160f23e7ffa1df49339fc/67f6d6ec0a77b436e4d60544_1.svg" 
            alt="Docusign" 
            className="h-6 object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
        <nav className="flex items-center h-full gap-6 text-[14px] font-medium text-gray-600">
          <a href="#" className="hover:text-gray-900 h-full flex items-center">Home</a>
          <a href="#" className="text-gray-900 border-b-2 border-gray-900 h-full flex items-center">Agreements</a>
          <a href="#" className="hover:text-gray-900 h-full flex items-center">Templates</a>
          <a href="#" className="hover:text-gray-900 h-full flex items-center">Reports</a>
          <a href="#" className="hover:text-gray-900 h-full flex items-center">Admin</a>
        </nav>
      </div>
      <div className="flex items-center gap-5">
        <HelpCircle className="w-5 h-5 text-gray-500" />
        <div className="flex items-center gap-3">
          <span className="text-xl font-serif text-blue-900 tracking-tight">Tally <span className="text-sm font-sans text-gray-500">EMEA</span></span>
          <div className="w-8 h-8 rounded-full bg-gray-200 border border-gray-300 flex items-center justify-center text-xs font-semibold text-gray-600">
            Me
          </div>
        </div>
      </div>
    </header>
  );
}
