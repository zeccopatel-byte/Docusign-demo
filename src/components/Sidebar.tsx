import React from 'react';
import { ChevronDown, ChevronRight, Mail, GitPullRequest, LayoutTemplate, Zap } from 'lucide-react';

export function Sidebar() {
  return (
    <div className="w-[240px] border-r border-gray-200 bg-white flex flex-col pt-6 px-4 shrink-0 overflow-y-auto">
      <button className="bg-[#174EA6] hover:bg-blue-800 text-white rounded font-medium text-[14px] py-2 px-4 flex items-center justify-center gap-2 mb-3">
        Start <ChevronDown className="w-4 h-4" />
      </button>
      <button className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded font-medium text-[14px] py-2 px-4 flex items-center justify-center gap-2 mb-6 shadow-sm">
        Shared Access <ChevronDown className="w-4 h-4" />
      </button>

      <div className="flex items-center gap-2 text-gray-700 text-[13px] font-semibold py-2 px-2 hover:bg-gray-50 cursor-pointer rounded mb-2">
        <ChevronRight className="w-4 h-4 text-gray-400" />
        <Mail className="w-4 h-4 text-gray-500" />
        ENVELOPES
      </div>

      <div className="flex items-center justify-between py-2 px-2 hover:bg-gray-50 cursor-pointer rounded text-[14px] text-gray-700 mb-1">
        <div className="flex items-center gap-3">
          <GitPullRequest className="w-4 h-4 text-gray-500" />
          Maestro Workflows
        </div>
        <span className="bg-gray-900 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">NEW</span>
      </div>

      <div className="flex items-center justify-between py-2 px-2 bg-gray-100 cursor-pointer rounded text-[14px] font-medium text-gray-900 relative mb-1">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gray-900 rounded-l"></div>
        <div className="flex items-center gap-3 ml-1">
          <LayoutTemplate className="w-4 h-4 text-gray-700" />
          Navigator
        </div>
        <span className="bg-gray-900 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">NEW</span>
      </div>

      <div className="flex items-center gap-3 py-2 px-2 hover:bg-gray-50 cursor-pointer rounded text-[14px] text-gray-700">
        <Zap className="w-4 h-4 text-gray-500" />
        PowerForms
      </div>
    </div>
  );
}
