import { Code } from 'lucide-react'
import self from "../../assets/IMG-20261123-WA0021.jpg"
import { CgArrowTopRight } from 'react-icons/cg'
import { useScrollReveal } from '@/lib/reveal';
import { useRef } from 'react';


const AboutCard = () => {
  const ref = useRef(null);
  useScrollReveal(ref);

  return (
    <div className='rounded-lg shadow  bg-gray-500/5 border border-gray-500/10 overflow-hidden lg:w-100 backdrop-blur-xs' ref={ref}>
      <div className='flex justify-between items-center bg-gray-500/5  border-b border-gray-500/10 px-5 py-2 '>
        <div className='flex gap-2'>
          <div className='w-3 h-3 bg-red-500 rounded-full'></div>
          <div className='w-3 h-3 bg-orange-900 rounded-full'></div>
          <div className='w-3 h-3 bg-green-500 rounded-full'></div>
        </div>

        <div className='bg-orange-500/20 p-1.5 rounded-md backdrop-blur-xs flex items-center gap-2 shadow'>
          <button className='flex items-center p-1.5 gap-1 bg-orange-400  cursor-pointer hover:bg-gray-800 text-white rounded-sm text-[10px]'><Code size={14} />developer.ts</button>
          <button className='flex items-center p-1.5 gap-1 bg-orange-400 cursor-pointer hover:bg-gray-800 text-white rounded-sm text-[10px]'><CgArrowTopRight size={14} />portrait.png</button>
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

        <div className='py-3 px-5'>


          <code className='space-y-2'>
            <p>const developer =</p>
            <p className='text-sm text-blue-700'>role: <span className='text-green-500'>'Full-Stack & Instructor',</span></p>
            <p className='text-sm text-blue-700'>frontend: <span className='text-green-500'>'JS', 'TS', 'React', 'Next',</span></p>
            <p className='text-sm text-blue-700'>backend: <span className='text-green-500'>'Node', 'Express', 'Nest', 'Python',</span> </p>
            <p className='text-sm text-blue-700'>database: <span className='text-green-500'>'Postgres', 'Prisma', 'MongoDB', 'Mongoose', 'Redis',</span></p>
            <p className='text-sm text-blue-700'>productionScale: <span className='text-green-500'>'1,000+ active users',</span></p>
            <p className='text-sm text-blue-700'>delivery:  <span className='text-green-500'>async () = 'Clean, Tested & Scalable'</span>'</p>
          </code>

        </div>


      </div>

      <div className='flex justify-between items-center bg-gray-500/5  px-5 py-2 '>


        <small className='text-xs text-muted-foreground'>Lagos, NG  Remote Globally</small>
        <button className='text-[10px] p-1.5 rounded-md bg-orange-400 hover:bg-gray-800 shadow'>Full-Stack</button>
      </div>
    </div>
  )
}

export default AboutCard
