
const Heading = ({topText, sectionText, desc}) => {
  return (
    <header className="space-y-2 lg:w-140 text-center mx-auto">
      <h4 className='text-xs text-orange-500 uppercase'>{topText}</h4>
      <h1 className='text-foreground lg:text-2xl text-lg font-bold'>{sectionText}</h1>
      <p className='text-muted-foreground text-sm lg:text-md'>{desc}</p>
    </header>
  )
}

export default Heading
