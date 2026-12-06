export const HeroCard = ({ htext, desc, icon, position }) => {
  return <div className={`${position} w-100 h-auto flex items-start gap-4 absolute bg-black/20  backdrop-blur-xs border-2 border-yellow-300 rounded-lg shadow p-5`}>
    <div className="p-2 rounded-sm bg-gray-800 backdrop-blur-xs w-auto h-auto flex-1">{icon}</div>

    <div className=" flex-9">
      <h2 className="text-gray-800 font-semibold">{htext}</h2>
      <p className="text-xs text-muted">{desc}</p>
    </div>
  </div>
}