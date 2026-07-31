import React from 'react'

const MovieCard = () => {
  return (
    <div className='w-48 p-3  bg-amber-500'>
      <div className='movieImageContainer '>
        <img src="https://m.media-amazon.com/images/M/MV5BNTUwODA5MGEtMjQ0NS00ZGM4LWJiYjItZTZjNzI4OTBlZThhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" alt="" />
      </div>
      <div className='movieInfo'>
        <h2>Agent Vinod</h2>
      </div>
      
    </div>
  )
}

export default MovieCard
