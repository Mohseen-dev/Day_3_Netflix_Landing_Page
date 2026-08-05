import React from 'react'

const BootomBar = () => {
  return (
    <div className='bootombar w-max sm:w-[60%] sm:min-w-1/2  bg-black/80   fixed top-[90%]  mx-auto flex justify-between text-red-500 font-semibold py-3 px-5 rounded-full shrink-0  sm:hidden'>
        <h3 className='hover:bg-white/20 active:bg-white/40 px-3 py-1 rounded-full'>Home</h3>
        <h3 className='hover:bg-white/20 active:bg-white/40 px-3 py-1 rounded-full'>Movies</h3>
        <h3 className='hover:bg-white/20 active:bg-white/40 px-3 py-1 rounded-full'>Shows</h3>
        <h3 className='hover:bg-white/20 active:bg-white/40 px-3 py-1 rounded-full'>MyList</h3>
      
    </div>
  )
}

export default BootomBar
