import React from 'react'
import { AiOutlineClose } from 'react-icons/ai';
import { useNavigate } from 'react-router-dom'
import { useMemo } from 'react'
const StatusUserCard = () => {
    const navigate=useNavigate();

    const handleNavigate=()=>{
        navigate("/status/{userId}")
    }
  return (
    <div onClick={handleNavigate} className='flex items-center p-3 cursor-pointer'>
        <div>
            <img className="h-7 w-7 lg:w-10 lg:h-10 rounded-full" src='https://cdn.pixabay.com/photo/2016/05/02/22/16/apple-blossom-1368187_1280.jpg' alt=''/>
        </div>
        <div className='ml-2 text-white'>
         <p>Aishwarya</p>
        </div>
    </div>
  )
}

export default StatusUserCard