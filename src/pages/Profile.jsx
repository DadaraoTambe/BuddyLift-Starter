import React, { useState } from 'react'
import { Edit2, MapPin, Mail, Phone, Briefcase, Calendar } from 'lucide-react'
import { useStore } from '../lib/store'
import toast from 'react-hot-toast'

const TABS = ['About', 'Skills', 'Experience', 'Education']

export default function Profile() {
  const { user, updateUser } = useStore()
  const [tab, setTab] = useState('About')
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: user.name, email: user.email, phone: user.phone, location: user.location, role: user.role, bio: user.bio })

  const handleSave = () => {
    updateUser(form)
    setEditing(false)
    toast.success('Profile updated!')
  }

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-white font-bold text-xl">My Profile</h1>
        <p className="text-gray-400 text-sm">Manage your personal information and skills.</p>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {/* Left panel */}
        <div className="bg-[#131D35] border border-[#1A2540] rounded-xl p-5">
          {/* Avatar */}
          <div className="flex flex-col items-center text-center mb-5 pb-5 border-b border-[#1A2540]">
            <div className="relative mb-3">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-blue-500/20">
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
              <button className="absolute bottom-0 right-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center border-2 border-[#131D35]">
                <Edit2 size={10} className="text-white" />
              </button>
            </div>
            <p className="text-white font-bold text-lg">{user.name}</p>
            <p className="text-gray-400 text-sm">{user.email}</p>
            <p className="text-gray-500 text-xs mt-1 flex items-center gap-1"><MapPin size={10} />{user.location}</p>
          </div>

          {/* Info */}
          <div className="space-y-3 mb-5">
            <div className="flex items-center gap-3 text-sm">
              <Phone size={14} className="text-gray-500 flex-shrink-0" />
              <span className="text-gray-300">{user.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Briefcase size={14} className="text-gray-500 flex-shrink-0" />
              <div>
                <p className="text-gray-400 text-xs">Experience</p>
                <p className="text-gray-200">{user.experience}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Calendar size={14} className="text-gray-500 flex-shrink-0" />
              <div>
                <p className="text-gray-400 text-xs">Current Role</p>
                <p className="text-gray-200">{user.role}</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setEditing(true)}
            className="w-full bg-[#1A2540] hover:bg-[#1E2B47] border border-[#1E2B47] text-gray-300 text-sm font-semibold py-2.5 rounded-lg transition-colors"
          >
            Edit Profile
          </button>
        </div>

        {/* Right panel */}
        <div className="col-span-2 bg-[#131D35] border border-[#1A2540] rounded-xl overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-[#1A2540]">
            {TABS.map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-5 py-3.5 text-sm font-medium transition-colors relative ${
                  tab === t ? 'text-blue-400' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {t}
                {tab === t && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-t" />}
              </button>
            ))}
          </div>

          <div className="p-5">
            {tab === 'About' && (
              <div>
                <h3 className="text-white font-semibold mb-3">Bio</h3>
                {editing ? (
                  <div>
                    <textarea
                      value={form.bio}
                      onChange={e => setForm(f => ({ ...f, bio: e.target.value }))}
                      rows={4}
                      className="w-full bg-[#1A2540] border border-[#1E2B47] text-gray-200 text-sm px-4 py-3 rounded-lg outline-none focus:border-blue-500 resize-none mb-3"
                    />
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {[['name','Full Name'],['email','Email'],['phone','Phone'],['location','Location'],['role','Current Role']].map(([k,l]) => (
                        <div key={k}>
                          <label className="block text-gray-500 text-xs mb-1">{l}</label>
                          <input
                            value={form[k]}
                            onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))}
                            className="w-full bg-[#1A2540] border border-[#1E2B47] text-gray-200 text-sm px-3 py-2 rounded-lg outline-none focus:border-blue-500"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <button onClick={handleSave} className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors">Save</button>
                      <button onClick={() => setEditing(false)} className="bg-[#1A2540] text-gray-300 text-sm font-semibold px-4 py-2 rounded-lg transition-colors">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-400 text-sm leading-relaxed">{user.bio}</p>
                )}
              </div>
            )}
            {tab === 'Skills' && (
              <div>
                <h3 className="text-white font-semibold mb-4">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {user.skills.map(s => (
                    <span key={s} className="bg-blue-600/10 text-blue-400 border border-blue-600/20 text-sm px-3 py-1.5 rounded-full">{s}</span>
                  ))}
                </div>
              </div>
            )}
            {tab === 'Experience' && (
              <div>
                <h3 className="text-white font-semibold mb-4">Work Experience</h3>
                <div className="flex flex-col gap-4">
                  {[{ role: 'Frontend Developer', company: 'Current Company', period: '2023 – Present', desc: 'Building responsive web applications using React and modern JavaScript.' },
                    { role: 'Junior Developer', company: 'Previous Company', period: '2022 – 2023', desc: 'Developed UI components and maintained legacy codebases.' }].map((e, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#1A2540] flex items-center justify-center border border-[#1E2B47] flex-shrink-0">
                        <Briefcase size={14} className="text-blue-400" />
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm">{e.role}</p>
                        <p className="text-blue-400 text-xs">{e.company}</p>
                        <p className="text-gray-500 text-xs mt-0.5">{e.period}</p>
                        <p className="text-gray-400 text-sm mt-1">{e.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {tab === 'Education' && (
              <div>
                <h3 className="text-white font-semibold mb-4">Education</h3>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#1A2540] flex items-center justify-center border border-[#1E2B47] flex-shrink-0">
                    <span className="text-blue-400 text-sm">🎓</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">B.Tech in Computer Science</p>
                    <p className="text-blue-400 text-xs">VIT University</p>
                    <p className="text-gray-500 text-xs mt-0.5">2018 – 2022</p>
                    <p className="text-gray-400 text-sm mt-1">CGPA: 8.5 / 10</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
