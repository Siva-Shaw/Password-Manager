import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-around bg-slate-800 h-16 items-center text-white'>
      <div className='logo font-bold'>
        <span className=' text-green-500 text-2xl'>&lt;</span>
        <span className='font-bold text-2xl'>Pass</span>
        <span className='text-green-500 font-bold text-2xl'>OP/&gt;</span>
      </div>
      <a href="https://github.com/Siva-Shaw" target='_blank'><div className="github bg-green-600 w-fit flex gap-2 p-2 rounded-full cursor-pointer hover:bg-green-500 hover:scale-105 hover:shadow-lg transition-all duration-300">
        <img src="icons/github-sign.png" alt="githib login" width={20} className='invert rounded-full' />
        <p className='font-bold'>GitHub</p>
      </div></a> 
    </nav>
  )
}

export default Navbar
