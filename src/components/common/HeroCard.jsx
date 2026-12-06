import { TypeAnimation } from "react-type-animation"

export const HeroCard = ({ htext, firstText, secondText, thirdText, icon, position }) => {
  return <div className={`${position} w-100 h-auto flex items-start gap-4 absolute bg-black/20  backdrop-blur-xs border-2 border-orange-500 rounded-lg shadow p-5`}>
    <div className="p-2 rounded-sm bg-orange-500/30 backdrop-blur-xs w-auto h-auto flex-1">{icon}</div>

    <div className=" flex-9">
      <h2 className="text-foreground font-semibold font-mono">{htext}</h2>
      <p className="text-xs text-foreground font-mono">
        <Typing firstText={firstText} secondText={secondText} thirdText={thirdText} />
      </p>
    </div>
  </div>
}

export const Typing = ({ firstText = "First text", secondText = "second text", thirdText = "Third text" }) => {
  return <TypeAnimation
    sequence={[
      // Same substring at the start will only be typed out once, initially
      `${firstText}`,
      1000, // wait 1s before replacing "Mice" with "Hamsters"
      `${secondText}`,
      1000,
      `${thirdText}`,
      1000,
    ]}
    wrapper="span"
    speed={10}
    style={{ fontSize: '1em', display: 'inline-block' }}
    repeat={Infinity}
  />
}