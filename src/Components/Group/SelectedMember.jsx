import React from 'react'
import { AiOutlineClose } from 'react-icons/ai'
import { useMemo } from 'react'
const SelectedMember = ({handleRemoveMember, member}) => {

    return (
        <div className='flex  items-center bg-slate-300 rounded-full'>

            <img className='w-7 h-7 rounded-full' src="https://cdn.pixabay.com/photo/2024/09/21/15/07/eiffel-tower-9064240_1280.jpg" alt="" />
            <p className=''>username</p>
            <AiOutlineClose onClick={handleRemoveMember} className='pr-1 cursor-pointer' />
        </div>
    )
}

export default SelectedMember