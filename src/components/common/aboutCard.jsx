import { Code } from 'lucide-react'
import self from "../../assets/IMG-20261123-WA0021.jpg"
import { CgArrowTopRight } from 'react-icons/cg'
import { useScrollReveal } from '@/lib/reveal';
import { useRef, useState } from 'react';
import myself from "../../assets/IMG-20261123-WA0021.jpg"


const AboutCard = () => {
  const [profile, setProfile] = useState(false)
  const ref = useRef(null);
  useScrollReveal(ref);

  return (
    <div className='rounded-lg shadow  bg-gray-500/5 border border-gray-500/10 overflow-hidden lg:w-130 backdrop-blur-xs' ref={ref}>
      <div className='flex justify-between items-center bg-gray-500/5  border-b border-gray-500/10 px-5 py-2 '>
        <div className='flex gap-2'>
          <div className='w-3 h-3 bg-red-500 rounded-full'></div>
          <div className='w-3 h-3 bg-orange-900 rounded-full'></div>
          <div className='w-3 h-3 bg-green-500 rounded-full'></div>
        </div>

        <div className='bg-orange-500/20 p-1.5 rounded-md backdrop-blur-xs flex items-center gap-2 shadow'>
          <Btn action={false} text={"developer.ts"} setProfile={setProfile} profile={!profile} icon={<CgArrowTopRight />} />
          <Btn action={true} text={"portrait.png"} setProfile={setProfile} profile={profile} icon={<Code size={14} />} />
        </div>
      </div>


      <div>

        <div className='flex items-center gap-2 border-b px-5 py-2'>
          <div className='w-12 h-12 rounded-lg overflow-hidden border-2 border-orange-500'>
            <img src={self} alt="me" />
          </div>

          <div>
            <h1>Oluwafemi Michael</h1>
            <div className='flex items-center gap-2'>

              <div className="w-2 h-2 rounded-full bg-orange-500"><div className="w-2 h-2 rounded-full bg-orange-500 animate-ping"></div></div>
              <span className='font-mono text-xs'>Mid-level Full-Stack Developer</span>
            </div>
          </div>
        </div>

        {
          !profile ? (<div className="py-3 px-5">
            <pre className="overflow-x-auto whitespace-pre-wrap font-mono lg:text-sm text-xs leading-7">
              <code>
                <span className="text-purple-400">const</span>{" "}
                <span className="text-blue-400">developer</span>{" "}
                <span className="text-white">= {"{"}</span>
                {"\n"}

                {"  "}<span className="text-sky-400">role</span>
                <span className="text-white">: </span>
                <span className="text-green-400">'Full-Stack & Instructor'</span>,
                {"\n"}

                {"  "}<span className="text-sky-400">frontend</span>
                <span className="text-white">: </span>
                <span className="text-green-400">['JS', 'TS', 'React', 'Next']</span>,
                {"\n"}

                {"  "}<span className="text-sky-400">backend</span>
                <span className="text-white">: </span>
                <span className="text-green-400">['Node', 'Express', 'Nest', 'Python']</span>,
                {"\n"}

                {"  "}<span className="text-sky-400">database</span>
                <span className="text-white">: </span>
                <span className="text-green-400">['Postgres', 'Prisma', 'MongoDB', 'Mongoose', 'Redis']</span>,
                {"\n"}

                {"  "}<span className="text-sky-400">productionScale</span>
                <span className="text-white">: </span>
                <span className="text-orange-300">'1,000+ active users'</span>,
                {"\n"}

                {"  "}<span className="text-sky-400">delivery</span>
                <span className="text-white">: </span>
                <span className="text-purple-400">async</span>{" "}
                <span className="text-yellow-300">()</span>{" "}
                <span className="text-purple-400">=&gt;</span>{" "}
                <span className="text-green-400">'Clean, Tested & Scalable'</span>
                {"\n"}

                <span className="text-white">{"}"}</span>;
              </code>
            </pre>
          </div>)
            : (<div className='w-full h-100 flex justify-center items-start overflow-hidden '>
              <img src={myself} alt="myself" />
            </div>)
        }



      </div>

      <div className='flex justify-between items-center bg-gray-500/5  px-5 py-2 '>


        <small className='text-xs text-muted-foreground'>Lagos, NG  Remote Globally</small>
        <button className='text-[10px] p-1.5 rounded-md bg-orange-400 hover:bg-gray-800 shadow'>Full-Stack</button>
      </div>
    </div>
  )
}


const Btn = ({ action, text, setProfile, profile, icon }) => {
  return <button onClick={() => setProfile(action)} className={`${profile && "bg-amber-500"} flex items-center py-1 px-2 gap-1  cursor-pointer text-foreground rounded-sm text-[11px]`}>{icon}{text}</button>
}

export default AboutCard
