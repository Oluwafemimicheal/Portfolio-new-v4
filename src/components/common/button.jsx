

export const PrimaryBtn = ({text="Click Me", icon, id})=>{
  return(
    <button id={id} className="flex items-center justify-center gap-3 border border-orange-500 bg-orange-500 hover:bg-orange-400 text-white p-3 rounded-lg shadow transform hover:-translate-y-0.5 transition-all cursor-pointer font-semibold">{text}{icon}</button>
  )
}
export const SecondaryBtn = ({text="Text Me", icon, id})=>{
  return(
    <button id={id} className="flex items-center justify-center gap-3 border bg-orange-500/20 hover:bg-orange-500/40 backdrop-blur-xs border-orange-500 text-white p-3 rounded-lg shadow transform hover:-translate-y-0.5 transition-all cursor-pointer">{text}{icon}</button>
  )
}