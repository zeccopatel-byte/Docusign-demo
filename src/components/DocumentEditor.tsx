import React, { useRef, useEffect, useState } from 'react';
import { ArrowLeft, ChevronUp, ChevronDown, ZoomIn, ZoomOut, Edit2, Sparkles } from 'lucide-react';
import { documents } from '../data';
import { CopilotPanel } from './CopilotPanel';

export function DocumentEditor({ 
  docId, 
  onClose, 
  copilotOpen, 
  setCopilotOpen,
  dispatchedDocs,
  onDispatch
}: { 
  docId: string, 
  onClose: () => void,
  copilotOpen: boolean,
  setCopilotOpen: (open: boolean) => void,
  dispatchedDocs: string[],
  onDispatch: (id: string) => void
}) {
  const doc = documents.find(d => d.id === docId);
  const clauseRef = useRef<HTMLDivElement>(null);
  const isDispatched = dispatchedDocs.includes(docId);
  const [viewMode, setViewMode] = useState<'original' | 'updated'>('updated');

  useEffect(() => {
    if (copilotOpen && clauseRef.current) {
      clauseRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [copilotOpen]);

  if (!doc) return null;

  return (
    <div className="flex flex-col h-full w-full bg-gray-50 overflow-hidden animate-in fade-in duration-200">
      {/* Top Blue Header */}
      <div className="h-[48px] bg-[#3B5998] text-white flex items-center px-4 shrink-0 shadow-sm z-20 relative">
        <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-full mr-3 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="font-medium text-[15px] truncate">{doc.name}</div>
      </div>

      {/* Toolbar */}
      <div className="h-[44px] bg-white border-b border-gray-200 flex items-center justify-center gap-6 shrink-0 text-gray-600 text-[13px] z-10 relative">
        <div className="flex items-center gap-3">
           <input type="text" value="1" readOnly className="w-10 h-7 border border-gray-300 rounded text-center text-gray-900" />
           <span>/ 27</span>
           <div className="flex flex-col -gap-1 cursor-pointer hover:text-gray-900 ml-2">
             <ChevronUp className="w-3.5 h-3.5" />
             <ChevronDown className="w-3.5 h-3.5" />
           </div>
        </div>
        <div className="w-px h-5 bg-gray-300"></div>
        <div className="flex items-center gap-4">
           <ZoomIn className="w-4 h-4 cursor-pointer hover:text-gray-900" />
           <span className="w-10 text-center text-[12px]">100%</span>
           <ZoomOut className="w-4 h-4 cursor-pointer hover:text-gray-900" />
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Details Sidebar */}
        <div className="w-[320px] bg-white border-r border-gray-200 flex flex-col shrink-0 overflow-y-auto relative z-10">
          <div className="p-6 pb-5">
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-[22px] font-semibold text-gray-900 tracking-tight">Details</h2>
              <Edit2 className="w-4 h-4 text-gray-400 cursor-pointer hover:text-gray-700" />
            </div>
            
            <div className="inline-flex items-center gap-1.5 bg-[#FAF5FF] text-[#4c00ff] text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[#E9D5FF] mb-8">
               <Sparkles className="w-3 h-3" /> AI-Assisted
            </div>

            <div className="mb-2">
               <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Agreement Type</div>
               <div className="text-[14px] text-gray-900">{doc.type}</div>
            </div>
          </div>

          <div className="bg-gray-50 border-y border-gray-200 px-6 py-3.5 flex justify-between items-center cursor-pointer hover:bg-gray-100 transition-colors">
            <span className="text-[13px] font-semibold text-gray-800">General</span>
            <div className="flex items-center gap-2.5">
               <span className="text-[11px] text-gray-500 font-medium">9</span>
               <ChevronUp className="w-4 h-4 text-gray-500" />
            </div>
          </div>

          <div className="p-6 flex flex-col gap-6">
            <div>
               <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Total Contract Value</div>
               <div className="text-[14px] text-gray-900">{doc.value || '—'}</div>
            </div>
            <div>
               <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Annual Contract Value</div>
               <div className="text-[14px] text-gray-900">—</div>
            </div>
            <div>
               <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Initial Term Length</div>
               <div className="text-[14px] text-gray-900">2 years</div>
            </div>
            <div>
               <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Title</div>
               <div className="text-[14px] text-gray-900">—</div>
            </div>
            <div>
               <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Execution Date</div>
               <div className="text-[14px] text-gray-900">—</div>
            </div>
            <div>
               <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Effective Date</div>
               <div className="text-[14px] text-gray-900">{doc.effective || '—'}</div>
            </div>
          </div>
        </div>

        {/* Main Document Area */}
        <div className="flex-1 bg-gray-100 flex flex-col relative">
          {isDispatched && (
            <div className="flex justify-center border-b border-gray-200 bg-white p-2">
               <div className="bg-gray-100 p-1 rounded-lg inline-flex">
                 <button onClick={() => setViewMode('original')} className={`px-4 py-1.5 text-[13px] font-medium rounded-md transition-colors ${viewMode === 'original' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>Previous Document</button>
                 <button onClick={() => setViewMode('updated')} className={`px-4 py-1.5 text-[13px] font-medium rounded-md transition-colors ${viewMode === 'updated' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>Updated Document</button>
               </div>
            </div>
          )}
          <div className="flex-1 overflow-y-auto p-8 flex justify-center">
            <div className="bg-white shadow-sm max-w-[850px] w-full min-h-[1100px] p-16 relative border border-gray-200">
             {/* Doc watermark/stamp mock */}
             <div className="absolute top-12 right-12 text-right text-[10px] text-red-500 font-mono opacity-80 leading-relaxed">
                DEMONSTRATION DOCUMENT<br/>
                PROVIDED BY DOCUSIGN<br/>
                999 3rd Ave, Suite 1700<br/>
                www.docusign.com
             </div>

             
             {doc.type === 'License' && (
               <>
                 <div className="mt-20 text-center font-bold text-[22px] mb-12 uppercase tracking-wide">Software License Agreement</div>
                 <div className="text-[15px] leading-[1.8] text-gray-800 font-serif">
                   <p className="mb-6">
                     This License Agreement ("Agreement"), dated {doc.effective} ("Effective Date"), is by and between {doc.parties[0] || 'Customer'} and {doc.parties[1] || 'Tally Inc'}.
                   </p>
                   <div className="font-bold font-sans text-[16px] mb-4 mt-10 flex gap-4 text-gray-900">
                     <span>2.1</span> <span>IP Indemnification</span>
                   </div>
                   <div className="relative z-0" ref={clauseRef}>
                     <p className="mb-6 relative z-10">
                       Licensor shall indemnify, defend and hold harmless Licensee from any claims that the Software infringes any intellectual property right,{' '}
                       {isDispatched && viewMode === 'updated' ? (
                         <mark className="bg-green-100 text-green-800 font-semibold px-1 rounded">including all embedded open source components</mark>
                       ) : isDispatched && viewMode === 'original' ? (
                         <>
                           <span className="line-through text-red-500 mr-1">except for open source components</span>
                           <mark className="bg-green-100 text-green-800 font-semibold px-1 rounded">including all embedded open source components</mark>
                         </>
                       ) : (
                         <mark className={`rounded px-1 font-semibold transition-colors duration-300 ${copilotOpen ? 'bg-[#E9D5FF] text-[#4c00ff]' : 'bg-transparent text-inherit'}`}>except for open source components</mark>
                       )}.
                     </p>
                     {!isDispatched && (
                       <div onClick={() => !copilotOpen && setCopilotOpen(true)} className={`absolute -left-4 -right-4 -top-3 -bottom-3 rounded-lg ${copilotOpen ? 'bg-purple-50/40 border-2 border-[#4c00ff]' : 'bg-purple-50/20 hover:bg-purple-50 border border-transparent hover:border-purple-200 cursor-pointer'} -z-10 transition-all duration-300`}></div>
                     )}
                     {isDispatched && (
                       <div className={`absolute -left-4 -right-4 -top-3 -bottom-3 rounded-lg bg-green-50/40 border-2 border-green-400 -z-10 transition-all duration-300`}></div>
                     )}
                     {!isDispatched && (
                       <div onClick={() => setCopilotOpen(!copilotOpen)} className={`absolute -right-4 top-1/2 -translate-y-1/2 translate-x-1/2 bg-[#4c00ff] text-white w-10 h-10 flex items-center justify-center rounded-full shadow-lg z-20 cursor-pointer transition-all hover:scale-110 ${!copilotOpen && 'animate-bounce'}`}>
                         <Sparkles className="w-5 h-5" />
                       </div>
                     )}
                   </div>
                 </div>
               </>
             )}
             
             {doc.type === 'Order Form' && (
               <>
                 <div className="mt-20 text-center font-bold text-[22px] mb-12 uppercase tracking-wide">Order Form</div>
                 <div className="text-[15px] leading-[1.8] text-gray-800 font-serif">
                   <p className="mb-6">
                     This Order Form, dated {doc.effective}, is governed by the terms of the Master Agreement between {doc.parties[0] || 'Customer'} and {doc.parties[1] || 'Tally Inc'}.
                   </p>
                   <div className="font-bold font-sans text-[16px] mb-4 mt-10 flex gap-4 text-gray-900">
                     <span>1.1</span> <span>Term and Renewal</span>
                   </div>
                   <div className="relative z-0" ref={clauseRef}>
                     <p className="mb-6 relative z-10">
                       This Order Form shall renew automatically for successive periods. If signed before the end of the current quarter,{' '}
                       {isDispatched && viewMode === 'updated' ? (
                         <mark className="bg-green-100 text-green-800 font-semibold px-1 rounded">a 5% early renewal discount is applied</mark>
                       ) : isDispatched && viewMode === 'original' ? (
                         <>
                           <span className="line-through text-red-500 mr-1">standard renewal rates apply</span>
                           <mark className="bg-green-100 text-green-800 font-semibold px-1 rounded">a 5% early renewal discount is applied</mark>
                         </>
                       ) : (
                         <mark className={`rounded px-1 font-semibold transition-colors duration-300 ${copilotOpen ? 'bg-[#E9D5FF] text-[#4c00ff]' : 'bg-transparent text-inherit'}`}>standard renewal rates apply</mark>
                       )}.
                     </p>
                     {!isDispatched && (
                       <div onClick={() => !copilotOpen && setCopilotOpen(true)} className={`absolute -left-4 -right-4 -top-3 -bottom-3 rounded-lg ${copilotOpen ? 'bg-purple-50/40 border-2 border-[#4c00ff]' : 'bg-purple-50/20 hover:bg-purple-50 border border-transparent hover:border-purple-200 cursor-pointer'} -z-10 transition-all duration-300`}></div>
                     )}
                     {isDispatched && (
                       <div className={`absolute -left-4 -right-4 -top-3 -bottom-3 rounded-lg bg-green-50/40 border-2 border-green-400 -z-10 transition-all duration-300`}></div>
                     )}
                     {!isDispatched && (
                       <div onClick={() => setCopilotOpen(!copilotOpen)} className={`absolute -right-4 top-1/2 -translate-y-1/2 translate-x-1/2 bg-[#4c00ff] text-white w-10 h-10 flex items-center justify-center rounded-full shadow-lg z-20 cursor-pointer transition-all hover:scale-110 ${!copilotOpen && 'animate-bounce'}`}>
                         <Sparkles className="w-5 h-5" />
                       </div>
                     )}
                   </div>
                 </div>
               </>
             )}

             {doc.type !== 'License' && doc.type !== 'Order Form' && (
               <>
             <div className="mt-20 text-center font-bold text-[22px] mb-12 uppercase tracking-wide">Master Services Agreement</div>
                          <div className="text-[15px] leading-[1.8] text-gray-800 font-serif">
                <p className="mb-6">
                  This Master Services Agreement ("Agreement"), dated {doc.effective} ("Effective Date"), is by and between {doc.parties[0] || 'Customer'} ("Customer") and {doc.parties[1] || 'Tally Inc'} ("TALLY"). It states the terms and conditions under which TALLY will provide information technology services to Customer. For convenience, TALLY and Customer may be referred to individually as a "party" and collectively as the "parties" or, Definitions
                </p>
                <p className="mb-6">
                  Capitalized terms have the meanings assigned by the Glossary below or where they first appear in the Agreement (unless the context requires some other meaning).
                </p>
                
                <div className="font-bold font-sans text-[16px] mb-4 mt-10 flex gap-4 text-gray-900">
                  <span>1.1</span> <span>Interpretation</span>
                </div>
                <p className="mb-6">
                  This Agreement and all Transaction Documents shall be interpreted consistently. If they conflict, the terms of a Transaction Document supersede any conflicting provisions of this Agreement (unless a Transaction Document expressly states that it supersedes the applicable provision(s) of this Agreement).
                </p>
                <div className="font-bold font-sans text-[16px] mb-4 mt-10 flex gap-4 text-gray-900">
                  <span>1.2</span> <span>Contract for Services</span>
                </div>
                <div className="relative">
                  <p className="mb-6">
                    This Agreement is a contract for services and (unless the parties otherwise agree in a Transaction Document) is not a contract for the sale of goods.
                  </p>
                  <div className={`absolute -left-4 -right-4 -top-3 -bottom-3 rounded-lg ${copilotOpen ? 'bg-[#FAF5FF] border-2 border-[#4c00ff]/30' : 'hover:bg-purple-50 transition-colors'} -z-10 transition-all duration-300`}></div>
                </div>
                <div className="font-bold font-sans text-[16px] mb-4 mt-10 flex gap-4 text-gray-900">
                  <span>1.3</span> <span>Pricing & Escalation</span>
                </div>
                <div className="relative z-0" ref={clauseRef}>
                  <p className="mb-6 relative z-10">
                    Upon the conclusion of the Initial Term, TALLY reserves the right to increase the Annual Contract Value by an amount not to exceed{' '}
                    {isDispatched && viewMode === 'updated' ? (
                      <mark className="bg-green-100 text-green-800 font-semibold px-1 rounded">zero percent (0%)</mark>
                    ) : isDispatched && viewMode === 'original' ? (
                      <>
                        <span className="line-through text-red-500 mr-1">fourteen percent (14%)</span>
                        <mark className="bg-green-100 text-green-800 font-semibold px-1 rounded">zero percent (0%)</mark>
                      </>
                    ) : (
                      <mark className={`rounded px-1 font-semibold transition-colors duration-300 ${copilotOpen ? 'bg-[#E9D5FF] text-[#4c00ff]' : 'bg-transparent text-inherit'}`}>fourteen percent (14%)</mark>
                    )}{' '}
                    year-over-year. Such price increases shall be effective upon thirty (30) days prior written notice to Customer.
                  </p>
                  
                  {!isDispatched && (
                    <div 
                      onClick={() => !copilotOpen && setCopilotOpen(true)}
                      className={`absolute -left-4 -right-4 -top-3 -bottom-3 rounded-lg ${copilotOpen ? 'bg-purple-50/40 border-2 border-[#4c00ff]' : 'bg-purple-50/20 hover:bg-purple-50 border border-transparent hover:border-purple-200 cursor-pointer'} -z-10 transition-all duration-300`}></div>
                  )}
                  {isDispatched && (
                     <div className={`absolute -left-4 -right-4 -top-3 -bottom-3 rounded-lg bg-green-50/40 border-2 border-green-400 -z-10 transition-all duration-300`}></div>
                  )}
                  
                  {!isDispatched && (
                    <div 
                      onClick={() => setCopilotOpen(!copilotOpen)}
                      className={`absolute -right-4 top-1/2 -translate-y-1/2 translate-x-1/2 bg-[#4c00ff] text-white w-10 h-10 flex items-center justify-center rounded-full shadow-lg z-20 cursor-pointer transition-all hover:scale-110 ${!copilotOpen && 'animate-bounce'}`}
                    >
                      <Sparkles className="w-5 h-5" />
                    </div>
                  )}
                </div>
             </div>
             </>
             )}
          </div>
        </div>

        </div>
        {/* Right Sidebar Copilot */}
        {copilotOpen && (
          <CopilotPanel docId={docId} onClose={() => setCopilotOpen(false)} onDispatch={onDispatch} />
        )}
      </div>
    </div>
  );
}
