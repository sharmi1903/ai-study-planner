import { Link } from 'react-router-dom'
function Footer() {
  return <footer className="mt-20 border-t border-[#2C2E30] bg-[#111214]">
    <div className="container-wide grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
      <div><Link to="/" className="text-lg font-bold">Study<span className="text-[#DFB47A]">Planner.</span></Link><p className="mt-4 max-w-sm text-sm leading-7 text-[#8C857B]">A thoughtful space to organize your learning, prepare for exams and make progress one session at a time.</p></div>
      <div><p className="eyebrow">Explore</p><div className="mt-4 flex flex-col gap-3 text-sm text-[#A39B90]"><Link to="/">Home</Link><Link to="/about">About the project</Link><Link to="/dashboard">Dashboard preview</Link></div></div>
      <div><p className="eyebrow">Get started</p><p className="mt-4 text-sm leading-7 text-[#8C857B]">Turn your study goals into a plan you can follow.</p><Link to="/login" className="mt-4 inline-block text-sm font-semibold text-[#DFB47A]">Create your plan ↗</Link></div>
    </div>
    <div className="border-t border-[#2C2E30]"><div className="container-wide flex flex-col gap-2 py-5 text-xs text-[#777168] sm:flex-row sm:items-center sm:justify-between"><span>© 2027 AI Study Planner. Designed for focused learning.</span><span>Built with React · TypeScript · Tailwind CSS</span></div></div>
  </footer>
}
export default Footer
