import React, { useState } from 'react';
import { Upload, MoreVertical, Search, ChevronDown, Filter, Settings, Sparkles, X } from 'lucide-react';
import { documents } from '../data';

export function DocumentTable({ onOpenCopilot, dispatchedDocs }: { onOpenCopilot: (id: string) => void, dispatchedDocs: string[] }) {
  const [showRenewing, setShowRenewing] = useState(false);

  const displayedDocs = showRenewing 
    ? documents.filter(doc => doc.id === '3' || doc.id === '7') // mock 2 renewing contracts
    : documents;

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-white">
      {/* Header */}
      <div className="px-8 pt-8 pb-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <h1 className="text-[26px] font-semibold text-gray-900">Completed documents</h1>
          <span className="flex items-center gap-1.5 bg-gray-50 text-gray-700 text-[11px] font-semibold px-2.5 py-1 rounded-full border border-gray-200">
             <Sparkles className="w-3 h-3 text-[#4c00ff]" /> AI-Assisted
          </span>
        </div>
        <div className="flex items-center gap-4 text-gray-600">
          <Upload className="w-5 h-5 cursor-pointer hover:text-gray-900" />
          <MoreVertical className="w-5 h-5 cursor-pointer hover:text-gray-900" />
        </div>
      </div>

      {/* Banner */}
      <div className="px-8 mb-6">
        <div className="bg-[#FAF5FF] rounded-lg p-3 flex justify-between items-center border border-[#E9D5FF]">
          <div className="flex items-center gap-3 text-[14px] text-gray-800">
            <Sparkles className="w-4 h-4 text-[#4c00ff]" />
            <span className="font-medium"><strong>2 agreements</strong> with renewal notice dates in the next 30 days.</span>
          </div>
          {showRenewing ? (
             <button onClick={() => setShowRenewing(false)} className="text-[13px] text-gray-700 font-medium hover:text-gray-900 flex items-center gap-1">
               Clear filter <X className="w-4 h-4" />
             </button>
          ) : (
             <button onClick={() => setShowRenewing(true)} className="text-[13px] text-gray-700 font-medium hover:text-gray-900 flex items-center gap-1">
               View renewing contracts <ChevronRight className="w-4 h-4" />
             </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="px-8 flex gap-3 mb-4 text-[13px] overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Try keyword, concept, party name, etc." 
            className="pl-9 pr-4 py-1.5 border border-gray-300 rounded-md w-[280px] focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
        {['Expiration Date', 'Parties', 'Agreement Type', 'Contract Value', 'AI Suggestions'].map(filter => (
          <button key={filter} className="flex items-center gap-1.5 border border-gray-300 rounded-md px-3 py-1.5 text-gray-700 hover:bg-gray-50 whitespace-nowrap">
            {filter} <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
          </button>
        ))}
        <button className="flex items-center gap-2 text-gray-700 font-medium ml-2 hover:text-gray-900">
          <Filter className="w-4 h-4" /> All Filters
        </button>
        <button className="ml-auto text-gray-500 hover:text-gray-800">
          <Settings className="w-5 h-5" />
        </button>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto px-8 pb-10">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-y border-gray-200">
              <th className="py-3 px-2 w-[40px]"><input type="checkbox" className="rounded border-gray-300" /></th>
              <th className="py-3 px-2 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Name</th>
              <th className="py-3 px-2 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Agreement Type</th>
              <th className="py-3 px-2 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Contract Value</th>
              <th className="py-3 px-2 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Effective Date</th>
              <th className="py-3 px-2 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Expiration Date</th>
              <th className="py-3 px-2 w-[50px]"></th>
            </tr>
          </thead>
          <tbody className="text-[13px] text-gray-800 divide-y divide-gray-100">
            {displayedDocs.map(doc => (
              <tr key={doc.id} className="hover:bg-gray-50 group">
                <td className="py-3 px-2"><input type="checkbox" className="rounded border-gray-300" /></td>
                <td className="py-3 px-2">
                  <div className="flex items-start gap-2">
                    <div className="w-4 h-4 mt-0.5 shrink-0">
                      
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{doc.name}</div>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        {doc.parties.length > 0 && (
                          <div className="text-[11px] text-gray-500 flex flex-wrap gap-1">
                            {doc.parties.map((p, i) => (
                              <span key={i} className="underline decoration-dotted underline-offset-2">{p}</span>
                            ))}
                          </div>
                        )}
                        {dispatchedDocs.includes(doc.id) && (
                          <>
                            <span className="text-[10px] font-semibold bg-green-50 text-green-700 px-1.5 py-0.5 rounded border border-green-200">Counter-Offer Sent</span>
                            <div className="w-5 h-5 bg-[#FAF5FF] text-[#4c00ff] rounded-full flex items-center justify-center border border-[#E9D5FF] ml-1 shrink-0" title="AI Edited">
                              <Sparkles className="w-3 h-3" />
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-2 text-gray-600">{doc.type}</td>
                <td className="py-3 px-2 text-gray-600">{doc.value}</td>
                <td className="py-3 px-2 text-gray-600"><span className={doc.effective ? "border-b border-gray-300 border-dotted pb-0.5" : ""}>{doc.effective}</span></td>
                <td className="py-3 px-2 text-gray-600">{doc.expires}</td>
                <td className="py-3 px-2 text-right relative">
                  {doc.canCopilot && (
                    <button 
                      onClick={() => onOpenCopilot(doc.id)}
                      className="absolute right-12 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-[#4c00ff] text-white rounded-full shadow-md hover:bg-[#4c00ff] hover:scale-110 transition-all duration-200"
                    >
                      <Sparkles className="w-4 h-4" />
                    </button>
                  )}
                  <MoreVertical className="w-5 h-5 text-gray-400 inline-block cursor-pointer hover:text-gray-800" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Footer */}
      <footer className="border-t border-gray-200 py-3 px-8 text-[11px] text-gray-500 flex items-center gap-4 bg-gray-50/50 shrink-0">
        <span className="flex items-center gap-1 cursor-pointer">English (US) <ChevronDown className="w-3 h-3" /></span>
        <a href="#" className="hover:underline">Contact Us</a>
        <a href="#" className="hover:underline">Terms of Use</a>
        <a href="#" className="hover:underline">Privacy</a>
        <a href="#" className="hover:underline">Intellectual Property</a>
        <a href="#" className="hover:underline">Trust</a>
        <span className="ml-auto">Copyright © 2025 Docusign, Inc. All rights reserved</span>
      </footer>
    </div>
  );
}

function ChevronRight({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}
