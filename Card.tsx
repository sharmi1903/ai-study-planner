type CardProps = { title: string; description: string; icon: string; tag?: string }
function Card({ title, description, icon, tag }: CardProps) {
  return <article className="surface group p-6 transition duration-300 hover:-translate-y-1 hover:border-[#80633F]">
    <div className="mb-6 flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-[#2C2E30] text-2xl text-[#DFB47A]">{icon}</span>{tag && <span className="text-[10px] uppercase tracking-[.16em] text-[#8C857B]">{tag}</span>}</div>
    <h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-7 text-[#8C857B]">{description}</p>
    <div className="mt-6 h-px w-10 bg-[#B58952] transition-all group-hover:w-16" />
  </article>
}
export default Card
