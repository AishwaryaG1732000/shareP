import React from 'react'
import StatusUserCard from './StatusUserCard'
import { AiOutlineClose } from 'react-icons/ai'
import { useNavigate } from 'react-router-dom'
import { useMemo } from 'react'
const Status = () => {
  const navigate=useNavigate();
  const handleNavigate=()=>{
    navigate(-1)
  }


  return (
    <div>

 <div className='flex items-center px-[14vw] py-[7vh]'>
   {/* left side part */}
    <div className='left h-[85vh] bg-[#1e262c] lg:w-[30%] w-[50%] px-5'>
        <div className='pt-5 h-[13%]'>
        <StatusUserCard/>
        </div>
        <hr />
        <div className='overflow-y-scroll h-[86%] pt-2'> 

            {[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1].map((item)=><StatusUserCard/>)}
        </div>
    </div>
    {/* right side part */}
        <div className='relative h-[85vh] lg:w-[70%] w-[50%] bg-[#0b141a]'>
       {/* <AiOutlineClose onClick={handleNavigate} classname="text-white cursor-pointer absolute top-5 right-10 text-xl" /> */}
       <AiOutlineClose onClick={handleNavigate} className='text-white text-2xl cursor-pointer absolute top-10 right-10' />
        </div>
 </div>
    </div>
  )
}

export default Status