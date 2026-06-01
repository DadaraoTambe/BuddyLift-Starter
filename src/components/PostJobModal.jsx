import React, { useState } from 'react'
import { X } from 'lucide-react'
import { useStore } from '../lib/store'
import toast from 'react-hot-toast'

const EMPTY = { title: '', company: '', location: '', type: 'Full-time', salaryMin: '', salaryMax: '', skills: '', description: '' }

export default function PostJobModal({ onClose }) {
  const { addJob } = useStore()
  const [form, setForm] = useState(EMPTY)
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = () => {
    if (!form.title || !form.company) { toast.error('Title and company are required'); return }
    addJob({
      ...form,
      salary: form.salaryMin && form.salaryMax ? `₹${form.salaryMin} LPA - ₹${form.salaryMax} LPA` : 'Competitive',
      skills: form.skills.split(',').map(s => s.trim()).filter(Boolean),
      companyIcon: '🏢',
    })
    toast.success('Job posted successfully!')
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-[#0F1629] border border-[#1A2540] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1A2540]">
          <div>
            <h2 className="text-white font-bold text-lg">Post a New Job</h2>
            <p className="text-gray-400 text-xs mt-0.5">Add job details to publish on the platform.</p>
          </div>
          <button onClick={onClose} className="w-7 h-7 bg-[#1A2540] rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors">
            <X size={15} />
          </button>
        </div>

        <div className="p-6 grid grid-cols-3 gap-6">
          {/* Form fields */}
          <div className="col-span-2 space-y-4">
            {[['Job Title', 'title', 'Enter job title', 'text'],
              ['Company', 'company', 'Enter company name', 'text'],
              ['Location', 'location', 'Enter location', 'text']].map(([label, key, placeholder, type]) => (
              <div key={key}>
                <label className="block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wider">{label}</label>
                <input
                  type={type}
                  placeholder={placeholder}
                  value={form[key]}
                  onChange={e => set(key, e.target.value)}
                  className="w-full bg-[#131D35] border border-[#1A2540] text-gray-200 text-sm px-4 py-2.5 rounded-lg outline-none focus:border-blue-500 placeholder:text-gray-600"
                />
              </div>
            ))}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wider">Job Type</label>
                <select value={form.type} onChange={e => set('type', e.target.value)} className="w-full bg-[#131D35] border border-[#1A2540] text-gray-200 text-sm px-4 py-2.5 rounded-lg outline-none focus:border-blue-500 cursor-pointer">
                  <option>Full-time</option><option>Part-time</option><option>Contract</option><option>Internship</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wider">Salary Range</label>
                <div className="flex gap-2 items-center">
                  <input placeholder="Min Salary" value={form.salaryMin} onChange={e => set('salaryMin', e.target.value)} className="flex-1 bg-[#131D35] border border-[#1A2540] text-gray-200 text-sm px-3 py-2.5 rounded-lg outline-none focus:border-blue-500 placeholder:text-gray-600" />
                  <span className="text-gray-500 text-xs">-</span>
                  <input placeholder="Max Salary" value={form.salaryMax} onChange={e => set('salaryMax', e.target.value)} className="flex-1 bg-[#131D35] border border-[#1A2540] text-gray-200 text-sm px-3 py-2.5 rounded-lg outline-none focus:border-blue-500 placeholder:text-gray-600" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wider">Skills (comma separated)</label>
              <input placeholder="React, JavaScript, Node.js" value={form.skills} onChange={e => set('skills', e.target.value)} className="w-full bg-[#131D35] border border-[#1A2540] text-gray-200 text-sm px-4 py-2.5 rounded-lg outline-none focus:border-blue-500 placeholder:text-gray-600" />
            </div>

            <div>
              <label className="block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wider">Job Description</label>
              <textarea placeholder="Enter job description..." value={form.description} onChange={e => set('description', e.target.value)} rows={4} className="w-full bg-[#131D35] border border-[#1A2540] text-gray-200 text-sm px-4 py-3 rounded-lg outline-none focus:border-blue-500 placeholder:text-gray-600 resize-none" />
            </div>
          </div>

          {/* Tips panel */}
          <div>
            <div className="bg-blue-600/5 border border-blue-600/20 rounded-xl p-4">
              <p className="text-blue-400 text-sm font-semibold mb-3">Tips</p>
              <ul className="space-y-2.5 text-xs text-gray-400 leading-relaxed">
                <li>• Be clear and specific in your job title.</li>
                <li>• Add key skills separated by commas.</li>
                <li>• Mention salary range to attract more candidates.</li>
                <li>• Provide detailed description for better matches.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#1A2540]">
          <button onClick={onClose} className="bg-[#131D35] border border-[#1A2540] text-gray-300 text-sm font-semibold px-5 py-2.5 rounded-lg hover:border-[#1E2B47] transition-colors">Cancel</button>
          <button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors">Post Job</button>
        </div>
      </div>
    </div>
  )
}
