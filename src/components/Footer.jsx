import React from 'react'

const Footer = () => {
  return (
    <div>
       <footer className='bg-slate-800 w-full text-white h-16 flex flex-col items-center'>
           <div className='logo font-bold'>
        <span className=' text-green-500 text-2xl'>&lt;</span>
        <span className='font-bold text-2xl'>Pass</span>
        <span className='text-green-500 font-bold text-2xl'>OP/&gt;</span>
      </div>
      <p>Created by Siva with ❤️ </p>
       </footer>
    </div>
  )
}

export default Footer
