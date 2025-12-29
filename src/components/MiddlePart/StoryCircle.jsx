import { Avatar } from '@mui/material'
import React from 'react'

const StoryCircle = () => {
  return (
    <div>
      <div className='flex flex-col items-center mr-4 cursor-pointer'>

          <Avatar
          src='https://cdn.pixabay.com/photo/2025/10/12/21/46/animal-9890745_1280.jpg' 
          >
          </Avatar>
          <p>Depayan...</p>
        </div>
    </div>
  )
}

export default StoryCircle
