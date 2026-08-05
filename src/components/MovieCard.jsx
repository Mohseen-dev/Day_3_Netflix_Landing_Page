import React from 'react'
import { FaPlay } from 'react-icons/fa'

const MovieCard = () => {
  return (
    <div className='relative w-45 sm:w-48 p-3 bg-[#111111] sm:bg-transparent hover:bg-[#111111] rounded-md shrink-0 cursor-pointer group'>
      <div className='movieImageContainer '>
        <img src="https://m.media-amazon.com/images/M/MV5BNTUwODA5MGEtMjQ0NS00ZGM4LWJiYjItZTZjNzI4OTBlZThhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" alt="" className='w-full h-full object-cover rounded-md'/>
      </div>
      <div className='movieInfo hidden sm:flex mt-2  justify-between text-gray-300'>
        <h2 className='font-semibold text-base '>Agent Vinod</h2>
        <h4 className='font-semibold text-base'>🌟8.3</h4>
      </div>
      <div className='absolute group top-[60%] right-5 w-15 h-15 bg-red-700 rounded-full  hidden group-hover:flex transition-all duration-300 ease-out cursor-pointer  items-center justify-center'>
        <div className=''>
          <FaPlay size={22} />
        </div>
      </div>
      
    </div>
  )
}

export default MovieCard
