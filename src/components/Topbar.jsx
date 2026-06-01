import React from 'react'
import { Search, Bell, ChevronDown } from 'lucide-react'
import { useStore } from '../lib/store'

export default function Topbar() {
  const { user } = useStore()
  return (
    <header className="h-14 bg-[#0B1120] border-b border-[#1A2540] flex items-center px-6 gap-4 flex-shrink-0">
      {/* Search */}
      <div className="flex-1 max-w-xs relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          placeholder="Search anything..."
          className="w-full bg-[#131D35] text-gray-300 text-sm pl-9 pr-4 py-1.5 rounded-lg border border-[#1A2540] outline-none focus:border-blue-500 placeholder:text-gray-600"
        />
      </div>
      <div className="ml-auto flex items-center gap-3">
        <button className="relative w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#1A2540] text-gray-400 hover:text-white transition-colors">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full" />
        </button>
        <button className="flex items-center gap-2 hover:bg-[#1A2540] px-2 py-1.5 rounded-lg transition-colors">
          <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">
            {user.name.split(' ').map(n => n[0]).join('')}
          </div>
          <span className="text-sm text-gray-300 font-medium">{user.name}</span>
          <ChevronDown size={12} className="text-gray-500" />
        </button>
      </div>
    </header>
  )
}
