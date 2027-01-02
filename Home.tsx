import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Card from '../components/Card'
import Footer from '../components/Footer'

const features = [
  { icon: '✦', title: 'Personalized study plans', description: 'Organize subjects, exam dates and available hours into a study plan shaped around your routine.', tag: 'Plan' },
  { icon: '◷', title: 'Daily task tracking', description: 'See what needs attention today, mark sessions complete and keep your learning momentum visible.', tag: 'Focus' },
  { icon: '↗', title: 'Progress at a glance', description: 'Understand completed work, upcoming exams and your overall progress from one clear dashboard.', tag: 'Improve' },
]
function Home() {
  return <><Navbar /><main><Hero />
    <section id="features" className="container-wide py-20 md:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">Everything in one place</p>
        <h2 className="section-title mt-4">A better system for <span className="text-[#DFB47A]">your study life.</span></h2>
        <p className="mt-5 leading-7 text-[#8C857B]">Less time wondering what to study next. More time making meaningful progress.</p>
      </div>
         <div className="mt-12 grid gap-5 md:grid-cols-3">{features.map((f) => <Card key={f.title} {...f} />)}
         </div>
    </section>
    <section className="border-y border-[#2C2E30] bg-[#1A1B1D]">
      <div className="container-wide grid items-center gap-10 py-16 md:grid-cols-2 md:py-20">
        <div>
          <p className="eyebrow">A simple flow</p>
          <h2 className="section-title mt-4">From scattered tasks to <span className="text-[#DFB47A]">steady progress.</span></h2>
          <p className="mt-5 max-w-lg leading-7 text-[#8C857B]">Start with what you need to learn. Shape a realistic routine. Check in with your progress and adjust as you go.</p>
          </div>
          <div className="grid gap-3">{[['01', 'Add your subjects', 'Enter your subjects, exam dates and study availability.'], ['02', 'Create your routine', 'Build a timetable around your goals and available time.'], ['03', 'Review and improve', 'Complete tasks and use your progress to plan the next day.']].map((s) => <div key={s[0]} className="flex gap-4 rounded-xl border border-[#2C2E30] bg-[#141517] p-5"><span className="text-sm font-semibold text-[#DFB47A]">{s[0]}</span><div>
            <h3 className="text-lg">{s[1]}</h3>
            <p className="mt-1 text-sm leading-6 text-[#8C857B]">{s[2]}</p>
            </div>
            </div>)}
            </div>
            </div>
            </section>
                <section className="container-wide py-20 text-center">
                  <p className="eyebrow">Your next chapter starts here</p>
                        <h2 className="section-title mx-auto mt-4 max-w-2xl">Make your study time <span className="text-[#DFB47A]">count.</span>
                           </h2>
                             <p className="mx-auto mt-4 max-w-xl leading-7 text-[#8C857B]">Create a clearer path from today's learning goals to tomorrow's achievements.</p>
                             <a href="/login" className="gold-button mt-8">Get started ↗</a>
                             </section>
  </main><Footer /></>
}
export default Home
