import React from 'react'
import { X, MapPin, Clock, Banknote, Users } from 'lucide-react'
import { useStore } from '../lib/store'
import toast from 'react-hot-toast'

export default function JobDetailModal({ job, onClose }) {
  const { appliedJobs, applyJob } = useStore()
  const applied = appliedJobs.includes(job.id)

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-[#0F1629] border border-[#1A2540] rounded-2xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
        <div className="flex items-start justify-between px-6 py-4 border-b border-[#1A2540]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#1A2540] flex items-center justify-center text-2xl border border-[#1E2B47]">{job.companyIcon}</div>
            <div>
              <h2 className="text-white font-bold text-base">{job.title}</h2>
              <p className="text-gray-400 text-sm">{job.company}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-7 h-7 bg-[#1A2540] rounded-lg flex items-center justify-center text-gray-400 hover:text-white"><X size={14} /></button>
        </div>
        <div className="p-6">
          <div className="flex flex-wrap gap-3 mb-4 text-xs text-gray-400">
            <span className="flex items-center gap-1"><MapPin size={11} />{job.location}</span>
            <span className="flex items-center gap-1"><Clock size={11} />{job.type}</span>
            <span className="flex items-center gap-1"><Banknote size={11} />{job.salary}</span>
            <span className="flex items-center gap-1"><Users size={11} />{job.applications} applicants</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-4">{job.description}</p>
          <div className="mb-5">
            <p className="text-gray-500 text-xs uppercase tracking-wider mb-2">Required Skills</p>
            <div className="flex flex-wrap gap-2">
              {job.skills.map(s => <span key={s} className="bg-blue-600/10 text-blue-400 border border-blue-600/20 text-xs px-2.5 py-1 rounded-full">{s}</span>)}
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => { applyJob(job.id); toast.success('Application sent!'); onClose() }}
              disabled={applied}
              className="flex-1 bg-blue-600 hover:bg-blue-500 disabled:bg-[#1A2540] disabled:text-gray-500 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors"
            >
              {applied ? '✓ Already Applied' : 'Apply Now'}
            </button>
            <button onClick={onClose} className="flex-1 bg-[#1A2540] border border-[#1E2B47] text-gray-300 text-sm font-semibold py-2.5 rounded-lg hover:bg-[#1E2B47] transition-colors">Close</button>
          </div>
        </div>
      </div>
    </div>
  )
}
