import React, { useRef, useState } from 'react'
import { FaGithub, FaMessage } from 'react-icons/fa6'
import { BsTwitterX } from "react-icons/bs";
import { Copy, MessageCircle } from 'lucide-react'
import Card from '../common/Card'
import { FaLinkedinIn } from 'react-icons/fa'
import Heading from '../common/heading'
import { CgArrowRight } from 'react-icons/cg'
import { useScrollReveal } from '@/lib/reveal'



const socialPlatform = [
  {
    icon: <FaLinkedinIn size={20} />,
    socialName: "LinkedIn",
    link: "https://www.linkedin.com/in/oluwafemi-michael-17227b245",
    linkName: "oluwafemi-michael-17227b245",
    desc: "Connect for opportunities"
  },
  {
    icon: <FaGithub size={20} />,
    socialName: "Github",
    link: "https://github.com/Oluwafemimicheal",
    linkName: "Oluwafemimicheal",
    desc: "Code repositories & contributions"
  },
  {
    icon: <BsTwitterX size={20} />,
    socialName: "Twitter",
    link: "https://x.com/oluwafemi_techx",
    linkName: "@oluwafemi_techx",
    desc: "Tech insights & developer updates"
  },
]

function CopyButton({ text = "oluwafemicu@gmail.com" }) {
  const [copied, setCopied] = useState(false);


  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return <button onClick={handleCopy} className='flex items-center p-1.5 px-3 gap-1 bg-orange-500 cursor-pointer hover:bg-orange-500 text-white rounded-sm text-xs'><Copy size={10} />{copied ? "Copied!" : "Copy"}</button>
}

const Contact = () => {
  const ref = useRef(null);
  const refSocial = useRef(null);
  useScrollReveal(ref);
  useScrollReveal(refSocial, { selector: ".social", interval: 120 });

  return (
    <section className='lg:py-20 py-14' id='contact'>
      <div className='lg:w-220 lg:px-0 mx-auto px-5 space-y-5'>

        <div className='mb-10'>
          <Heading topText={"let's connect"} sectionText={"Get In Touch"} desc={"I am actively open to mid-level Full-Stack Software Engineer roles, high-impact contract opportunities, and international engineering teams."} />
        </div>

        <div className='bg-gray-500/5 border border-gray-500/10 rounded-2xl py-10 lg:px-30 px-5 shadow flex flex-col gap-10 justify-center items-center' ref={ref}>
          <div className='w-12 h-12 bg-orange-500/30 rounded-lg flex justify-center items-center'>
            <MessageCircle size={30} />
          </div>

          <div className='text-center'>
            <h2 className='lg:text-2xl font-bold'>Start a Conversation</h2>
            <p className='text-muted-foreground text-sm lg:px-10'>Drop an email to discuss engineering roles, project architectures, or collaboration opportunities.</p>
          </div>

          <div className='bg-gray-500/5 lg:w-auto w-full border border-gray-500/10 rounded-lg p-3 shadow flex lg:flex-row flex-col justify-center items-center gap-2 text-xs'>
            <p className='lg:pr-10'>oluwafemicu@gmail.com</p>

            <div className='flex items-center gap-3'>
              {CopyButton("oluwafemicu@gmail.com")}

              <a href='mailto:oluwafemicu@gmail.com' className='flex items-center p-1.5 px-3  gap-1 bg-orange-500 cursor-pointer hover:bg-orange-500 text-white rounded-sm text-xs'><CgArrowRight size={10} />Send Email</a>
            </div>
          </div>
        </div>

        <div className='flex lg:flex-row flex-col items-center gap-5' ref={refSocial}>
          {
            socialPlatform.map((data, index) => (
              <Card key={index} cardScroll="social" link={data} />
            ))
          }
        </div>
      </div>

    </section>
  )
}

export default Contact
