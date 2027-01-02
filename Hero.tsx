import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="soft-glow pointer-events-none absolute -right-20 top-0 h-[520px] w-[620px]" />
      <div className="container-wide relative grid items-center gap-14 py-16 md:grid-cols-[1.02fr_.98fr] md:py-24">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#594631] bg-[#1E2022] px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#DFB47A] shadow-[0_0_12px_#DFB47A]" />
            <span className="eyebrow !tracking-[.14em]">A calmer way to prepare</span>
          </div>
          <h1 className="max-w-[680px] text-5xl font-semibold leading-[1.08] tracking-[-.045em] md:text-6xl lg:text-[68px]">Make time for what <span className="text-[#DFB47A]">matters.</span></h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-[#A39B90] md:text-lg">Bring your subjects, exam dates and daily goals together. Build a study routine that feels clear, achievable and completely yours.</p>
          <div className="mt-9 flex flex-wrap gap-3"><Link to="/login" className="gold-button">Build my study plan <span>↗</span></Link><a href="#features" className="outline-button">Explore features</a></div>
          <div className="mt-12 flex flex-wrap gap-x-9 gap-y-4 border-t border-[#2C2E30] pt-7">
            <div><p className="text-2xl font-semibold text-[#DFB47A]">01</p><p className="mt-1 text-xs text-[#8C857B]">Plan with clarity</p></div>
            <div><p className="text-2xl font-semibold text-[#DFB47A]">02</p><p className="mt-1 text-xs text-[#8C857B]">Stay consistent</p></div>
            <div><p className="text-2xl font-semibold text-[#DFB47A]">03</p><p className="mt-1 text-xs text-[#8C857B]">Track your growth</p></div>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="absolute -inset-5 rounded-[32px] bg-[#594631]/20 blur-2xl" />
          <div className="surface relative overflow-hidden p-5 shadow-2xl md:p-7">
            <div className="flex items-center justify-between border-b border-[#2C2E30] pb-5"><div><p className="eyebrow">Your workspace</p><h2 className="mt-2 text-2xl">Today at a glance</h2></div><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#2C2E30] text-xl text-[#DFB47A]">✦</span></div>
            <div className="mt-5 grid grid-cols-2 gap-3"><div className="rounded-xl bg-[#141517] p-4"><p className="text-xs text-[#8C857B]">Study time</p><p className="mt-2 text-2xl">3.5<span className="ml-1 text-xs text-[#8C857B]">hrs</span></p></div><div className="rounded-xl bg-[#141517] p-4"><p className="text-xs text-[#8C857B]">Tasks planned</p><p className="mt-2 text-2xl">04<span className="ml-1 text-xs text-[#8C857B]">today</span></p></div></div>
            <div className="mt-5 rounded-xl bg-[#141517] p-4"><div className="flex justify-between text-sm"><span className="text-[#A39B90]">Weekly progress</span><span className="font-semibold text-[#DFB47A]">72%</span></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-[#2C2E30]"><div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#B58952] to-[#DFB47A]" /></div><p className="mt-3 text-xs text-[#8C857B]">You are building a steady learning rhythm.</p></div>
            <div className="mt-5"><div className="mb-3 flex items-center justify-between"><h3 className="text-lg">Today's focus</h3><span className="text-xs text-[#DFB47A]">Sample plan</span></div>{[['✓','Data Structures','09:00 – 10:00','Completed'],['○','Java Programming','11:00 – 12:00','Upcoming'],['○','Operating Systems','14:00 – 15:00','Upcoming']].map((task) => <div key={task[1]} className="mb-2 flex items-center gap-3 rounded-lg border border-[#2C2E30] px-3 py-3"><span className="text-[#DFB47A]">{task[0]}</span><div className="min-w-0 flex-1"><p className="text-sm">{task[1]}</p><p className="mt-1 text-[11px] text-[#8C857B]">{task[2]}</p></div><span className="text-[10px] text-[#8C857B]">{task[3]}</span></div>)}</div>
            <div className="mt-4 rounded-xl border border-[#594631] bg-[#594631]/20 p-4"><p className="text-xs font-semibold tracking-wide text-[#DFB47A]">✦ A LITTLE REMINDER</p><p className="mt-2 text-sm leading-6 text-[#C7BFB2]">Small, focused sessions add up. Keep showing up for your goals.</p></div>
          </div>
        </div>
      </div>
    </section>
  )
}
export default Hero
