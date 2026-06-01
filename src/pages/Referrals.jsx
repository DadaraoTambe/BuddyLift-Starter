import React, { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { useStore } from '../lib/store'

const TABS = ['All', 'Pending', 'Approved', 'Rejected']

const STATUS_STYLES = {
  pending: 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20',
  approved: 'bg-green-500/10 text-green-400 border border-green-500/20',
  rejected: 'bg-red-500/10 text-red-400 border border-red-500/20',
}

export default function Referrals() {
  const { referrals } = useStore()
  const [tab, setTab] = useState('All')

  const visible = tab === 'All' ? referrals : referrals.filter(r => r.status === tab.toLowerCase())

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-white font-bold text-xl">My Referrals</h1>
        <p className="text-gray-400 text-sm">Track your referral requests.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-5 bg-[#131D35] p-1 rounded-lg w-fit border border-[#1A2540]">
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
              tab === t ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-400 hover:text-white'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Referral list */}
      <div className="flex flex-col gap-3">
        {visible.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            <p className="text-4xl mb-3">📬</p>
            <p>No {tab.toLowerCase()} referrals yet.</p>
          </div>
        )}
        {visible.map(r => (
          <div key={r.id} className="bg-[#131D35] border border-[#1A2540] rounded-xl p-4 flex items-center gap-4 hover:border-blue-500/30 transition-all group">
            <div className="w-10 h-10 rounded-xl bg-[#1A2540] flex items-center justify-center text-lg flex-shrink-0 border border-[#1E2B47]">
              {r.companyIcon}
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold text-sm">{r.jobTitle}</p>
              <p className="text-gray-400 text-xs mt-0.5">{r.company}</p>
              <p className="text-gray-500 text-xs mt-1">Requested on: {r.requestedAt}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[r.status]}`}>
                {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
              </span>
              <ChevronRight size={15} className="text-gray-600 group-hover:text-gray-400 transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
