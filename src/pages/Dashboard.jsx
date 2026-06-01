import React from 'react'
import { Link } from 'react-router-dom'
import { Users, Briefcase, FileText, Eye, ArrowUpRight, Search, Cpu, UserCircle } from 'lucide-react'
import { useStore } from '../lib/store'

function StatCard({ icon: Icon, label, value, change, color }) {
  return (
    <div className="bg-[#131D35] border border-[#1A2540] rounded-xl p-5">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${color}`}>
          <Icon size={16} className="text-white" />
        </div>
        <span className="text-green-400 text-xs font-medium">{change}</span>
      </div>
      <p className="text-white text-2xl font-bold">{value}</p>
      <p className="text-gray-500 text-xs mt-1">{label}</p>
    </div>
  )
}

function QuickAction({ icon: Icon, label, sub, to, color }) {
  return (
    <Link to={to} className="bg-[#131D35] border border-[#1A2540] rounded-xl p-4 flex flex-col items-center gap-2 hover:border-blue-500/50 hover:bg-[#1A2540] transition-all group text-center">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color} group-hover:scale-110 transition-transform`}>
        <Icon size={18} className="text-white" />
      </div>
      <div>
        <p className="text-white text-sm font-semibold">{label}</p>
        <p className="text-gray-500 text-xs">{sub}</p>
      </div>
    </Link>
  )
}

export default function Dashboard() {
  const { user, jobs } = useStore()
  const recent = jobs.slice(0, 5)

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-white text-xl font-bold">Welcome back, {user.name} 👋</h1>
        <p className="text-gray-400 text-sm mt-1">Here's what's happening with your career today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-7">
        <StatCard icon={Briefcase} label="Total Jobs" value="120" change="+12 this week" color="bg-blue-600" />
        <StatCard icon={Users} label="Referrals" value="45" change="+5 this week" color="bg-purple-600" />
        <StatCard icon={FileText} label="Applications" value="12" change="+3 this week" color="bg-green-600" />
        <StatCard icon={Eye} label="Profile Views" value="78" change="+15 this week" color="bg-orange-500" />
      </div>

      <div className="grid grid-cols-3 gap-5">
        {/* Recent Jobs table */}
        <div className="col-span-2 bg-[#131D35] border border-[#1A2540] rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#1A2540]">
            <h2 className="text-white font-semibold text-sm">Recent Jobs</h2>
            <Link to="/jobs" className="text-blue-400 text-xs hover:underline flex items-center gap-1">
              View All <ArrowUpRight size={12} />
            </Link>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1A2540]">
                {['Job Title', 'Company', 'Location', 'Posted On', 'Actions'].map(h => (
                  <th key={h} className="text-left text-gray-500 text-xs font-medium px-5 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recent.map(job => (
                <tr key={job.id} className="border-b border-[#1A2540] last:border-0 hover:bg-[#1A2540]/50 transition-colors">
                  <td className="px-5 py-3 text-gray-200 text-sm font-medium">{job.title}</td>
                  <td className="px-5 py-3 text-gray-400 text-sm">{job.company}</td>
                  <td className="px-5 py-3 text-gray-400 text-sm">{job.location}</td>
                  <td className="px-5 py-3 text-gray-500 text-xs">{job.postedAt}</td>
                  <td className="px-5 py-3">
                    <Link to="/jobs" className="text-blue-400 text-xs hover:underline font-medium">View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Quick actions */}
        <div>
          <h2 className="text-white font-semibold text-sm mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <QuickAction icon={Search} label="Find Jobs" sub="Explore Now" to="/jobs" color="bg-blue-600" />
            <QuickAction icon={Users} label="Request Referral" sub="Get Referred" to="/referrals" color="bg-purple-600" />
            <QuickAction icon={Cpu} label="AI Match" sub="Upload Resume" to="/ai" color="bg-green-600" />
            <QuickAction icon={UserCircle} label="Update Profile" sub="Edit Profile" to="/profile" color="bg-orange-500" />
          </div>
        </div>
      </div>
    </div>
  )
}
