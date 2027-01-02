import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage('This is a frontend demo. Authentication will be connected in a later development phase.')
  }
  return <><Navbar /><main className="container-wide grid min-h-[70vh] items-center gap-12 py-14 md:grid-cols-2 md:py-20">
    <div className="max-w-lg"><p className="eyebrow">Welcome back</p><h1 className="mt-4 text-5xl leading-tight md:text-6xl">Your goals are waiting <span className="text-[#DFB47A]">for you.</span></h1><p className="mt-6 leading-8 text-[#8C857B]">Sign in to return to your study space and keep your learning journey moving forward.</p><div className="mt-10 rounded-2xl border border-[#594631] bg-[#1E2022] p-6"><p className="text-[#DFB47A]">✦ A gentle reminder</p><p className="mt-3 text-sm leading-7 text-[#B5AA99]">You do not need a perfect plan. You just need a clear next step.</p></div></div>
    <div className="surface mx-auto w-full max-w-md p-7 md:p-9"><p className="eyebrow">Your account</p><h2 className="mt-3 text-3xl">Sign in</h2><p className="mt-2 text-sm text-[#8C857B]">Enter your details to continue.</p><form onSubmit={submit} className="mt-8 space-y-5"><label className="block text-sm text-[#C7BFB2]">Email address<input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className="mt-2 w-full rounded-lg border border-[#393A3B] bg-[#141517] px-4 py-3 text-[#EAE4D7] outline-none placeholder:text-[#69645D] focus:border-[#DFB47A]" /></label><label className="block text-sm text-[#C7BFB2]">Password<input required minLength={6} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" className="mt-2 w-full rounded-lg border border-[#393A3B] bg-[#141517] px-4 py-3 text-[#EAE4D7] outline-none placeholder:text-[#69645D] focus:border-[#DFB47A]" /></label><div className="flex items-center justify-between gap-3 text-xs text-[#8C857B]"><label className="flex items-center gap-2"><input type="checkbox" className="accent-[#DFB47A]" /> Remember me</label><button type="button" onClick={() => setMessage('Password recovery will be available after authentication is connected.')} className="text-[#DFB47A]">Forgot password?</button></div><button className="gold-button w-full" type="submit">Sign in ↗</button>{message && <p role="status" className="rounded-lg border border-[#594631] bg-[#594631]/20 p-3 text-xs leading-6 text-[#DFB47A]">{message}</p>}</form><p className="mt-6 text-center text-xs text-[#8C857B]">New to Study Planner? <Link to="/about" className="text-[#DFB47A]">Learn about the project</Link></p><p className="mt-5 text-center text-[10px] leading-5 text-[#777168]">Demo interface only · No account or password is stored.</p></div>
  </main><Footer /></>
}
export default Login
