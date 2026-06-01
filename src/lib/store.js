import { create } from 'zustand'
import { JOBS, REFERRALS, USERS, CURRENT_USER } from './data'

export const useStore = create((set, get) => ({
  user: CURRENT_USER,
  isAuthenticated: false,
  resumeUploaded: false,

  login: () => set({ isAuthenticated: true }),
  logout: () => set({ isAuthenticated: false }),
  setResumeUploaded: () => set({ resumeUploaded: true }),
  updateUser: (data) => set(s => ({ user: { ...s.user, ...data } })),

  jobs: JOBS,
  addJob: (job) => set(s => ({
    jobs: [{ ...job, id: `j${Date.now()}`, postedAt: 'just now', applications: 0, referrals: 0, active: true }, ...s.jobs]
  })),

  referrals: REFERRALS,
  appliedJobs: [],
  applyJob: (jobId) => set(s => ({
    appliedJobs: [...s.appliedJobs, jobId],
    referrals: [{ id: `r${Date.now()}`, jobTitle: s.jobs.find(j=>j.id===jobId)?.title, company: s.jobs.find(j=>j.id===jobId)?.company, companyIcon: s.jobs.find(j=>j.id===jobId)?.companyIcon, requestedAt: 'just now', status: 'pending' }, ...s.referrals]
  })),

  users: USERS,
}))
