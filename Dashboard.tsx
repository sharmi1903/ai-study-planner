import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const initialTasks = [
  { id: 1, subject: 'Data Structures', topic: 'Trees and graph traversal', time: '09:00 – 10:00', done: true },
  { id: 2, subject: 'Java Programming', topic: 'Collections framework', time: '11:00 – 12:00', done: false },
  { id: 3, subject: 'Operating Systems', topic: 'Memory management', time: '14:00 – 15:00', done: false },
  { id: 4, subject: 'Mathematics', topic: 'Practice problems', time: '16:00 – 16:45', done: false },
]
function Dashboard() {
  const [tasks, setTasks] = useState(initialTasks)
  const completed = tasks.filter(t => t.done).length
  const progress = Math.round((completed / tasks.length) * 100)
  const toggle = (id: number) => setTasks(old => old.map(t => t.id === id ? { ...t, done: !t.done } : t))
  return <><Navbar /><main className="container-wide min-h-[70vh] py-12 md:py-16">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="eyebrow">Your learning space</p><h1 className="mt-3 text-4xl md:text-5xl">Good morning, <span className="text-[#DFB47A]">student.</span></h1><p className="mt-3 text-sm text-[#8C857B]">A little progress each day adds up to big results.</p></div><div className="rounded-lg border border-[#2C2E30] px-4 py-3 text-sm text-[#A39B90]">Study overview · Sample data</div></div>
    <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[['Subjects','04','Across your semester'],['Study hours','3.5','Planned for today'],['Tasks completed',`${completed}/${tasks.length}`,'Today’s checklist'],['Weekly progress',`${progress}%`,'Based on sample tasks']].map(s => <div key={s[0]} className="surface p-5"><p className="text-sm text-[#8C857B]">{s[0]}</p><p className="mt-3 text-3xl text-[#DFB47A]">{s[1]}</p><p className="mt-2 text-xs text-[#777168]">{s[2]}</p></div>)}</div>
    <div className="mt-8 grid gap-6 lg:grid-cols-[1.45fr_.8fr]"><section className="surface p-5 md:p-7"><div className="flex items-center justify-between"><div><p className="eyebrow">Stay on track</p><h2 className="mt-2 text-2xl">Today's study plan</h2></div><span className="text-sm text-[#DFB47A]">{completed} of {tasks.length} done</span></div><div className="mt-5 h-2 overflow-hidden rounded-full bg-[#2C2E30]"><div className="h-full rounded-full bg-[#DFB47A] transition-all" style={{ width: `${progress}%` }} /></div><div className="mt-6 space-y-3">{tasks.map(task => <div key={task.id} className={`flex items-center gap-3 rounded-xl border p-4 ${task.done ? 'border-[#6E7A65]/50 bg-[#6E7A65]/10' : 'border-[#2C2E30] bg-[#141517]'}`}><button onClick={() => toggle(task.id)} aria-label={`Mark ${task.subject} ${task.done ? 'not done' : 'done'}`} className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border ${task.done ? 'border-[#6E7A65] bg-[#6E7A65] text-white' : 'border-[#80633F] text-[#DFB47A]'}`}>{task.done ? '✓' : ''}</button><div className="min-w-0 flex-1"><p className={`text-sm font-semibold ${task.done ? 'text-[#8C857B] line-through' : ''}`}>{task.subject}</p><p className="mt-1 text-xs text-[#8C857B]">{task.topic}</p></div><span className="hidden text-xs text-[#8C857B] sm:block">{task.time}</span></div>)}</div></section>
    <aside className="space-y-5"><div className="surface p-6"><p className="eyebrow">Upcoming exam</p><h3 className="mt-3 text-2xl">Data Structures</h3><p className="mt-2 text-sm text-[#8C857B]">Exam date · Add your date</p><div className="mt-5 rounded-lg bg-[#141517] p-4"><p className="text-xs text-[#8C857B]">Preparation focus</p><p className="mt-2 text-sm">Revise key concepts and solve practice questions.</p></div></div><div className="rounded-2xl border border-[#594631] bg-gradient-to-br from-[#2B241B] to-[#1E2022] p-6"><p className="eyebrow">✦ Study insight</p><h3 className="mt-3 text-xl">Keep your next step small.</h3><p className="mt-3 text-sm leading-7 text-[#B5AA99]">Choose one topic, focus for a short session and mark it complete when you finish.</p></div></aside></div>
    <p className="mt-5 text-xs text-[#777168]">Interactive demo: you can mark sample tasks as complete. Data is not saved after refreshing this page.</p>
  </main><Footer /></>
}
export default Dashboard
