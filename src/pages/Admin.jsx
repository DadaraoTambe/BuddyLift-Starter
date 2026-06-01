import React, { useState } from 'react'
import { Users, Briefcase, UserCheck, FileText, Download, Edit2, Trash2, Plus } from 'lucide-react'
import { useStore } from '../lib/store'
import PostJobModal from '../components/PostJobModal'
import toast from 'react-hot-toast'

function StatCard({ icon: Icon, label, value, change, color }) {
  return (
    <div className="bg-[#131D35] border border-[#1A2540] rounded-xl p-5">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${color}`}>
          <Icon size={16} className="text-white" />
        </div>
      </div>
      <p className="text-white text-2xl font-bold">{value}</p>
      <p className="text-gray-500 text-xs mt-1">{label}</p>
      <p className="text-green-400 text-xs mt-0.5">{change}</p>
    </div>
  )
}

export default function Admin() {
  const { jobs, users } = useStore()
  const [showPost, setShowPost] = useState(false)

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-white font-bold text-xl">Admin Dashboard</h1>
          <p className="text-gray-400 text-sm">Manage users, jobs and referrals.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setShowPost(true)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
            <Plus size={14} /> Post Job
          </button>
          <button onClick={() => toast('Exporting data...')} className="flex items-center gap-2 bg-[#131D35] border border-[#1A2540] hover:border-blue-500/50 text-gray-300 text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
            <Download size={14} /> Export Data
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard icon={Users} label="Total Users" value="120" change="+15 this week" color="bg-blue-600" />
        <StatCard icon={Briefcase} label="Total Jobs" value="350" change="+25 this week" color="bg-purple-600" />
        <StatCard icon={UserCheck} label="Total Referrals" value="85" change="+10 this week" color="bg-green-600" />
        <StatCard icon={FileText} label="Total Applications" value="230" change="+30 this week" color="bg-orange-500" />
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Recent Jobs */}
        <div className="bg-[#131D35] border border-[#1A2540] rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#1A2540]">
            <h2 className="text-white font-semibold text-sm">Recent Jobs</h2>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1A2540]">
                {['Job Title', 'Company', 'Posted On', 'Actions'].map(h => (
                  <th key={h} className="text-left text-gray-500 text-xs font-medium px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {jobs.slice(0, 5).map(job => (
                <tr key={job.id} className="border-b border-[#1A2540] last:border-0 hover:bg-[#1A2540]/40 transition-colors">
                  <td className="px-4 py-3 text-gray-200 text-sm font-medium">{job.title}</td>
                  <td className="px-4 py-3 text-gray-400 text-sm">{job.company}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{job.postedAt}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button className="text-blue-400 hover:text-blue-300 transition-colors"><Edit2 size={13} /></button>
                      <button onClick={() => toast('Job removed')} className="text-red-400 hover:text-red-300 transition-colors"><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recent Users */}
        <div className="bg-[#131D35] border border-[#1A2540] rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#1A2540]">
            <h2 className="text-white font-semibold text-sm">Recent Users</h2>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1A2540]">
                {['Name', 'Email', 'Joined On'].map(h => (
                  <th key={h} className="text-left text-gray-500 text-xs font-medium px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} className="border-b border-[#1A2540] last:border-0 hover:bg-[#1A2540]/40 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {u.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-gray-200 text-sm font-medium">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-xs">{u.email}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{u.joinedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showPost && <PostJobModal onClose={() => setShowPost(false)} />}
    </div>
  )
}
