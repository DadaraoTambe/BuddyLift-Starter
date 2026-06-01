import React from 'react'
import { Upload, X, ArrowRight } from 'lucide-react'
import { useStore } from '../lib/store'
import { RESUME_MATCH } from '../lib/data'
import toast from 'react-hot-toast'

export default function AIMatch() {
  const { resumeUploaded, setResumeUploaded } = useStore()

  const handleUpload = () => {
    setResumeUploaded()
    toast.success('Resume uploaded and parsed!')
  }

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-white font-bold text-xl">AI Resume Matcher</h1>
        <p className="text-gray-400 text-sm">Upload your resume and get matched with relevant jobs.</p>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Left — Upload */}
        <div className="flex flex-col gap-4">
          <div className="bg-[#131D35] border border-[#1A2540] rounded-xl p-5">
            <h2 className="text-white font-semibold text-sm mb-4">Upload Resume</h2>

            {!resumeUploaded ? (
              <div
                onClick={handleUpload}
                className="border-2 border-dashed border-[#1E2B47] rounded-xl p-8 flex flex-col items-center gap-3 cursor-pointer hover:border-blue-500/50 hover:bg-[#1A2540]/30 transition-all"
              >
                <div className="w-12 h-12 bg-[#1A2540] rounded-xl flex items-center justify-center">
                  <Upload size={20} className="text-gray-400" />
                </div>
                <p className="text-gray-400 text-sm text-center">Click to upload or drag and drop<br /><span className="text-gray-600 text-xs">PDF, DOCX (Max 5MB)</span></p>
              </div>
            ) : (
              <div className="flex items-center gap-3 bg-[#1A2540] rounded-lg px-4 py-3 border border-[#1E2B47]">
                <div className="w-8 h-8 bg-red-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-red-400 text-xs font-bold">PDF</span>
                </div>
                <div className="flex-1">
                  <p className="text-gray-200 text-sm font-medium">resume.pdf</p>
                  <p className="text-gray-500 text-xs">2.4 MB</p>
                </div>
                <button onClick={() => {}} className="text-gray-500 hover:text-gray-300 transition-colors">
                  <X size={15} />
                </button>
              </div>
            )}

            {resumeUploaded && (
              <button
                onClick={handleUpload}
                className="w-full mt-4 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors"
              >
                Upload New Resume
              </button>
            )}
          </div>

          {/* Skills found */}
          {resumeUploaded && (
            <div className="bg-[#131D35] border border-[#1A2540] rounded-xl p-5">
              <h2 className="text-white font-semibold text-sm mb-4">Skills Found</h2>
              <div className="flex flex-wrap gap-2">
                {['React', 'JavaScript', 'HTML', 'CSS', 'Node.js', 'Git', 'Tailwind CSS', 'Redux'].map(s => (
                  <span key={s} className="bg-blue-600/10 text-blue-400 border border-blue-600/20 text-xs px-2.5 py-1 rounded-full">{s}</span>
                ))}
              </div>
            </div>
          )}

          {/* Improve score tip */}
          {resumeUploaded && (
            <div className="bg-blue-600/5 border border-blue-600/20 rounded-xl p-4 flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-600/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-blue-400 text-sm">💡</span>
              </div>
              <div className="flex-1">
                <p className="text-white text-sm font-semibold mb-1">Improve your match score</p>
                <p className="text-gray-400 text-xs leading-relaxed">Add more skills and experience in your profile to get better job recommendations.</p>
              </div>
              <button className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors flex-shrink-0">
                Update Profile
              </button>
            </div>
          )}
        </div>

        {/* Right — Matched jobs */}
        <div>
          {resumeUploaded ? (
            <>
              <div className="bg-[#131D35] border border-[#1A2540] rounded-xl p-5 mb-4">
                <h2 className="text-white font-semibold text-sm mb-4">Top Matched Jobs</h2>
                <div className="flex flex-col gap-3">
                  {RESUME_MATCH.map(m => (
                    <div key={m.jobTitle} className="flex items-center gap-3 bg-[#1A2540] rounded-lg px-4 py-3 border border-[#1E2B47]">
                      <div className="text-xl">{m.companyIcon}</div>
                      <div className="flex-1">
                        <p className="text-gray-200 text-sm font-medium">{m.jobTitle}</p>
                        <p className="text-gray-500 text-xs">{m.company}</p>
                      </div>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                        m.match >= 90 ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'
                      }`}>{m.match}% Match</span>
                    </div>
                  ))}
                </div>
              </div>
              <button className="w-full bg-[#131D35] border border-[#1A2540] hover:border-blue-500/50 text-gray-300 text-sm font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors">
                View All Matched Jobs <ArrowRight size={14} />
              </button>
            </>
          ) : (
            <div className="bg-[#131D35] border border-[#1A2540] rounded-xl p-10 flex flex-col items-center justify-center text-center h-full">
              <div className="text-4xl mb-4">🤖</div>
              <p className="text-white font-semibold mb-2">Upload your resume to get started</p>
              <p className="text-gray-500 text-sm">Our AI will match you with the most relevant jobs based on your skills and experience.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
