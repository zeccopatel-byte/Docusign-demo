import React, { useState, useEffect } from 'react';
import { documents } from '../data';
import { X, Sparkles, FileText, CheckCircle2, ChevronRight, ArrowRight, ChevronDown } from 'lucide-react';
import { documents } from '../data';
import { Toggle } from './Toggle';

export function CopilotPanel({ docId, onClose, onDispatch }: { docId: string, onClose: () => void, onDispatch: (id: string) => void }) {
  const doc = documents.find(d => d.id === docId);
  const copilotTitle = doc?.copilotTitle || 'Insight Found';
  const copilotMetric = doc?.copilotMetric || '+14%';
  const copilotDescription = doc?.copilotDescription || 'Navigator extracted the escalation clause and identified a proposed renewal price increase that violates your contracted cap.';
  const copilotAction = doc?.copilotAction || 'Draft Counter-Offer';

  const getInitialDraft = (id: string, metric: string) => {
    if (id === '4') return `Our legal team has reviewed the non-standard IP indemnification clauses and requests the following modifications...

We propose adopting our standard mutual indemnification terms to align with industry practices.`;
    if (id === '7') return `We noticed the early renewal discount of ${metric} available before the end of the quarter.

Please process this renewal at the discounted rate for an additional 2-year term.`;
    if (id === '6') return `We noted that the SLA is currently at 99.5%, which is below the standard threshold of 99.9%.

We request that the penalty clause be waived or the threshold be formally adjusted in the agreement.`;
    if (id === '8') return `The standard data privacy addendum appears to be missing from the master agreement.

Please find attached our standard DPA to be included as an exhibit to the agreement.`;
    if (id === '10') return `We have identified duplicate licenses that can be consolidated to save £5,000 annually.

Please update the proposal to reflect the consolidated license count.`;
    
    return `We're requesting flat pricing for the next 12 months on the current lane structure.

Three comparable vendors in your active portfolio are contracted within 4–6% of last year's rate for similar services. The proposed ${metric} increase is out of line with that band and our MSA cap.

Proposing: hold at current rate, with a review checkpoint at month 9.`;
  }
  const initialDraft = getInitialDraft(docId, copilotMetric);

  const [step, setStep] = useState<'insight' | 'draft' | 'route' | 'success'>('insight');
  const [draftText, setDraftText] = useState(initialDraft);

  useEffect(() => {
    setDraftText(initialDraft);
    setStep('insight');
  }, [docId, initialDraft]);
  
  // route state
  const [amount, setAmount] = useState(250000);
  const [termsChanged, setTermsChanged] = useState(false);
  const [strategic, setStrategic] = useState(true);

  if (!doc) return null;

  return (
    <div className="w-[420px] border-l border-gray-200 bg-white flex flex-col shrink-0 shadow-2xl animate-in slide-in-from-right-full duration-300 relative z-20">
      {/* Header */}
      <div className="h-[60px] border-b border-gray-200 flex items-center justify-between px-5 bg-gray-50/80">
        <div className="flex items-center gap-2 text-[#4c00ff] font-semibold text-[15px]">
          <Sparkles className="w-4 h-4" />
          {copilotAction.replace("Draft ", "").replace("Review ", "")} Copilot
        </div>
        <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-gray-800 rounded-md hover:bg-gray-200 transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 flex flex-col justify-center">
        {step === 'insight' && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="bg-[#FAF5FF] border border-[#E9D5FF] rounded-xl p-5 mb-6">
              <div className="flex items-center gap-2 text-[#4c00ff] font-semibold text-[13px] mb-3">
                <Sparkles className="w-4 h-4" /> {copilotTitle}
              </div>
              <div className="text-[28px] font-bold text-gray-900 mb-1 font-mono tracking-tight">{copilotMetric}</div>
              <div className="text-[12px] text-gray-600 font-medium mb-4 uppercase tracking-wider">Actionable Intelligence</div>
              <p className="text-[13.5px] text-gray-700 leading-relaxed">
                {copilotDescription}
              </p>
            </div>
            
            <button 
              onClick={() => setStep('draft')}
              className="w-full bg-[#174EA6] hover:bg-blue-800 text-white font-medium text-[14px] py-2.5 rounded-lg transition-colors flex justify-center items-center gap-2 shadow-sm"
            >
              {copilotAction} <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {step === 'draft' && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300 flex flex-col">
            <div className="flex items-center gap-2 text-[#4c00ff] font-semibold text-[13px] mb-4">
              <FileText className="w-4 h-4" /> Generated Draft
            </div>
            
            <div className="bg-white border border-gray-300 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 rounded-xl p-0 mb-4 shadow-sm overflow-hidden flex flex-col h-[280px]">
              <textarea 
                className="w-full h-full p-4 text-[13.5px] text-gray-800 leading-relaxed resize-none focus:outline-none"
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              <span className="text-[11px] font-mono border border-gray-200 rounded-md px-2.5 py-1 text-gray-500 bg-white">Grounded in portfolio data</span>
              <span className="text-[11px] font-mono border border-[#E9D5FF] bg-[#FAF5FF] text-[#4c00ff] rounded-md px-2.5 py-1">Ready to edit</span>
            </div>

            <div className="pt-2">
              <button 
                onClick={() => setStep('route')}
                className="w-full bg-[#174EA6] hover:bg-blue-800 text-white font-medium text-[14px] py-2.5 rounded-lg transition-colors flex justify-center items-center gap-2 shadow-sm"
              >
                Configure Routing <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 'route' && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300 flex flex-col">
            <div className="flex items-center gap-2 text-[#174EA6] font-semibold text-[13px] mb-6">
              <ArrowRight className="w-4 h-4" /> Maestro Workflow Routing
            </div>
            
            <div className="space-y-6 mb-8">
              <div>
                <div className="flex justify-between items-end mb-2">
                   <div className="text-[13.5px] font-medium text-gray-800">Deal Size</div>
                   <div className="font-mono text-gray-900 font-semibold">${amount.toLocaleString()}</div>
                </div>
                <input 
                  type="range" min="0" max="500000" step="10000" 
                  value={amount} onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full accent-[#174EA6]"
                />
              </div>
              <div className="flex justify-between items-center">
                <div className="text-[13.5px] font-medium text-gray-800">Modifies contract terms</div>
                <Toggle checked={termsChanged} onChange={setTermsChanged} />
              </div>
              <div className="flex justify-between items-center">
                <div className="text-[13.5px] font-medium text-gray-800">Vendor flagged strategic</div>
                <Toggle checked={strategic} onChange={setStrategic} />
              </div>
            </div>

            {/* Approval Chain Diagram */}
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 mb-6 relative">
              <div className="absolute top-0 right-0 bg-white border-l border-b border-gray-200 px-2 py-1 rounded-bl-lg rounded-tr-lg text-[9px] font-bold text-gray-400 tracking-widest uppercase">
                Dynamic Chain
              </div>
              <div className="flex flex-col gap-2 mt-2">
                <div className="bg-gray-900 text-white p-3 rounded-lg text-[13px] font-semibold text-center shadow-sm">
                  Procurement Lead
                </div>
                {(amount > 100000 || strategic) && (
                  <>
                    <div className="flex justify-center text-gray-400 -my-1"><ChevronDown className="w-4 h-4" /></div>
                    <div className="bg-[#174EA6] text-white p-3 rounded-lg text-[13px] font-semibold text-center shadow-sm">
                      Finance <span className="text-[11px] opacity-80 font-normal block mt-0.5">{strategic ? 'Strategic Vendor' : '>$100k Threshold'}</span>
                    </div>
                  </>
                )}
                {(termsChanged || strategic) && (
                  <>
                    <div className="flex justify-center text-gray-400 -my-1"><ChevronDown className="w-4 h-4" /></div>
                    <div className="bg-[#4c00ff] text-white p-3 rounded-lg text-[13px] font-semibold text-center shadow-sm">
                      Legal <span className="text-[11px] opacity-80 font-normal block mt-0.5">{strategic ? 'Strategic Vendor' : 'Terms Modified'}</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="pt-2">
              <button 
                onClick={() => {
                  onDispatch(docId);
                  setStep('success');
                }}
                className="w-full bg-[#174EA6] hover:bg-blue-800 text-white font-medium text-[14px] py-2.5 rounded-lg transition-colors flex justify-center items-center gap-2 shadow-sm"
              >
                Dispatch Workflow
              </button>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="animate-in zoom-in-95 fade-in duration-300 flex flex-col items-center justify-center text-center py-10">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-600 mb-5 border border-green-100">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-[20px] font-semibold text-gray-900 mb-2 tracking-tight">Workflow Dispatched</h3>
            <p className="text-[14px] text-gray-600 leading-relaxed mb-8 max-w-[280px]">
              The {copilotAction.toLowerCase()} workflow and approval chain have been successfully initiated in Maestro.
            </p>
            <button 
              onClick={onClose}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium text-[14px] px-6 py-2.5 rounded-lg transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
