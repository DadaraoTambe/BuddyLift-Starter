import React, { useState } from 'react'
import { Search, Filter, Bookmark, MapPin, Clock, Banknote, Plus } from 'lucide-react'
import { useStore } from '../lib/store'
import toast from 'react-hot-toast'
import PostJobModal from '../components/PostJobModal'
import JobDetailModal from '../components/JobDetailModal'

export default function Jobs() {
  const { jobs, appliedJobs, applyJob } = useStore()
  const [search, setSearch] = useState('')
  const [showPost, setShowPost] = useState(false)
  const [selected, setSelected] = useState(null)

  const visible = jobs.filter(j =>
    j.title.toLowerCase().includes(search.toLowerCase()) ||
    j.company.toLowerCase().includes(search.toLowerCase()) ||
    j.skills.some(s => s.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-white font-bold text-xl">Jobs</h1>
          <p className="text-gray-400 text-sm">Find jobs and get referred by your connections.</p>
        </div>
        <button onClick={() => setShowPost(true)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
          <Plus size={15} /> Post Job
        </button>
      </div>

      {/* Search bar */}
      <div className="flex gap-3 mb-5">
        <div className="flex-1 relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            placeholder="Search jobs, company or skills..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#131D35] border border-[#1A2540] text-gray-200 text-sm pl-9 pr-4 py-2.5 rounded-lg outline-none focus:border-blue-500 placeholder:text-gray-600"
          />
        </div>
        <button className="flex items-center gap-2 bg-[#131D35] border border-[#1A2540] text-gray-300 text-sm px-4 py-2.5 rounded-lg hover:border-blue-500/50 transition-colors">
          <Filter size={14} /> Filters
        </button>
      </div>

      {/* Job cards */}
      <div className="flex flex-col gap-3">
        {visible.map(job => (
          <div key={job.id} className="bg-[#131D35] border border-[#1A2540] rounded-xl p-5 hover:border-blue-500/40 transition-all">
            <div className="flex items-start gap-4">
              {/* Company icon */}
              <div className="w-12 h-12 rounded-xl bg-[#1A2540] flex items-center justify-center text-xl flex-shrink-0 border border-[#1E2B47]">
                {job.companyIcon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-white font-semibold text-base">{job.title}</h3>
                    <p className="text-gray-400 text-sm">{job.company}</p>
                  </div>
                  <button className="text-gray-500 hover:text-blue-400 transition-colors ml-3">
                    <Bookmark size={16} />
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><MapPin size={11} /> {job.location}</span>
                  <span className="flex items-center gap-1"><Clock size={11} /> {job.type}</span>
                  <span className="flex items-center gap-1"><Clock size={11} /> {job.postedAt}</span>
                  <span className="flex items-center gap-1"><Banknote size={11} /> {job.salary}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {job.skills.map(s => (
                    <span key={s} className="bg-blue-600/10 text-blue-400 border border-blue-600/20 text-xs px-2.5 py-0.5 rounded-full">{s}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-4 pt-4 border-t border-[#1A2540]">
              <button
                onClick={() => { applyJob(job.id); toast.success('Application submitted!') }}
                disabled={appliedJobs.includes(job.id)}
                className="flex-1 bg-blue-600 hover:bg-blue-500 disabled:bg-[#1A2540] disabled:text-gray-500 text-white text-sm font-semibold py-2 rounded-lg transition-colors"
              >
                {appliedJobs.includes(job.id) ? '✓ Applied' : 'Apply'}
              </button>
              <button onClick={() => setSelected(job)} className="flex-1 bg-[#1A2540] hover:bg-[#1E2B47] border border-[#1E2B47] text-gray-300 text-sm font-semibold py-2 rounded-lg transition-colors">
                Request Referral
              </button>
            </div>
          </div>
        ))}
      </div>

      {showPost && <PostJobModal onClose={() => setShowPost(false)} />}
      {selected && <JobDetailModal job={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}
