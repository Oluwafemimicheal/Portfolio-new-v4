import { Code } from 'lucide-react'
import self from "../../assets/IMG-20261123-WA0021.jpg"
const AboutCard = () => {
  return (
    <div className='rounded-lg shadow border border-orange-500/60 bg-linear-180 from-orange-400/30 to-orange-900/30 overflow-hidden lg:w-120 backdrop-blur-xs'>
      <div className='flex justify-between items-center bg-orange-500 border-b border-orange-500/60 px-5 py-3 '>
        <div className='flex gap-2'>
          <div className='w-3 h-3 bg-red-500 rounded-full'></div>
          <div className='w-3 h-3 bg-orange-900 rounded-full'></div>
          <div className='w-3 h-3 bg-green-500 rounded-full'></div>
        </div>

        <div className='bg-orange-500/20 p-1 rounded-md backdrop-blur-xs flex items-center gap-3 shadow'>
          <button className='flex items-center p-2 gap-1 bg-orange-400  cursor-pointer hover:bg-orange-500 text-white rounded-sm text-xs'><Code size={14} />developer.ts</button>
          <button className='flex items-center p-2 gap-1 bg-orange-400 cursor-pointer hover:bg-orange-500 text-white rounded-sm text-xs'><Code size={14} />portrait.png</button>
        </div>
      </div>


      <div className=''>

        <div className='flex items-center gap-2 border-b px-5 py-3'>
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

        <div className='py-10 px-5'>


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

      <div className='flex justify-between items-center bg-orange-500 border-b border-orange-500/60 px-5 py-3 '>


        <small>Lagos, NG  Remote Globally</small>
        <button className='text-xs p-2 rounded-md bg-orange-600 shadow'>Full-Stack</button>
      </div>
    </div>
  )
}

export default AboutCard
