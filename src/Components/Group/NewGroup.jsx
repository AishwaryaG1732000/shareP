import { Button, CircularProgress } from '@mui/material'
import React, { useState } from 'react'
import { BsArrowLeft, BsCheck2 } from 'react-icons/bs'
import { useMemo } from 'react'
const NewGroup = () => {
   
    const[isImageUploading,setIsImageUploading]=useState(false);
    const [groupName,setGroupName]=useState('');
    return (
    <div className='w-full h-full'>
    <div className='flex items-center space-x-10 bg-[#9acd32] text-white pt-16 px-10 pb-5'>
    <BsArrowLeft className='cursor-pointer text-2xl font-bold' />
    <p className='text-xl font-semibold'>New Group</p>
    </div>

<div className='flex flex-col justify-center items-center my-12'>
  <label htmlFor='imgInput' className='relative'>
    <img src="https://cdn.pixabay.com/photo/2014/07/08/10/47/team-386673_1280.jpg" alt=""/>
    {isImageUploading && (
        <CircularProgress className='absolute top-[5rem] left-[6rem]'/>
   )}
  </label> 
  <input
  type="file"
  id="ImgInput"
  className="hidden"
  accept="image/*"
  onChange={()=> console.log("imageonChange")}
  />

</div>
<div className='w-full flex justify-between items-center py-2 px-5'>
    <input className='w-full outline-none border-b-2 border-black px-2 bg-transparent' type="text" onChange={(e)=>setGroupName(e.target.value)} />
</div>

{groupName && <div className='py-10 bg-slate-200 flex items-center justify-center'>
<Button>
  <div className='bg-[#9acd32] rounded-full p-4'>
    <BsCheck2 className='text-white font-bold text-3xl'/>
  </div>
</Button>
</div>}
    </div>
  )
}

export default NewGroup