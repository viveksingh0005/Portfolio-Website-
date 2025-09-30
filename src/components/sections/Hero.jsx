import React from 'react'
const words = [
    {text: 'Ideas', imgPath:'/images/ideas.svg'},
    {text: 'concepts', imgPath:'/images/concepts.svg'}
]
const Hero = () => {
  return (
    <section id="hero" className='relative overflow-hidden'>
        <div className='absolute top-0 left-0 z-10'>
            <img src="/images/bg.png" alt="background"/>
        </div>
        <div className='hero-layout'>
            <header className='flex flex-col justify-center md:w-full w-screen md:px-20 px-5'>
                <div className='flex fexcol gap-7'>
                    <div className='hero-text'>
                        <h1>Shaping 
                            <span className='slide'>
                                <span className='wrapper'>
                                    {words.map((word)=>(
                                        <span key={word.text} className='flex items-center mid:gap-3 gap-1 pb-2'>
                                            <img
                                            src={word.imgPath}
                                            alt={word.texft}
                                            className='xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50'/>
                                            <span>{word.text}</span>
                                            
                                        </span>
                                    ))}
                                </span>
                            </span>
                        </h1>
                        <h1>into projects</h1>
                        <h1>to solve real </h1>
                        <h1>real world problems</h1>
                    </div>
                </div>

            </header>
        </div>
    </section>
  )
}

export default Hero