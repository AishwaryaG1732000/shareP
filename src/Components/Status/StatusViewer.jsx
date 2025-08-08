import React, { useEffect, useState } from 'react';
import { stories } from './DummyStory';
import ProgressBar from './ProgressBar';
import { BsArrowLeft } from 'react-icons/bs';
import { AiOutlineClose } from 'react-icons/ai';
import { useNavigate } from 'react-router-dom';
import { useMemo } from 'react'
const StatusViewer = () => {
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentStoryIndex((prevIndex) =>
        prevIndex < stories.length - 1 ? prevIndex + 1 : 0
      );

      setActiveIndex((prevIndex) =>
        prevIndex < stories.length - 1 ? prevIndex + 1 : 0
      );
    }, 2000);

    return () => clearInterval(intervalId);
  }, []);

  const handleNavigate=()=>{
     navigate(-1)
  }

  return (
    <div>
    <div className='flex justify-center items-center h-[100vh] bg-slate-900'>
      <div className='relative'>
        <img
          className='max-h-[96vh] object-contain'
          src={stories?.[currentStoryIndex]?.image}
          alt={`Story ${currentStoryIndex + 1}`}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x400?text=Image+Not+Found';
          }}
        />
        <div className='absolute top-0 flex w-full'>
          {stories.map((item,index)=><ProgressBar key={index} duration={2000} index={index} activeIndex={activeIndex}/>)}
        </div>
      </div>
         <div>
           <BsArrowLeft onClick={handleNavigate}  className='text-white text-2xl cursor-pointer absolute top-10  left-10' />
           <AiOutlineClose onClick={handleNavigate} className='text-white text-2xl cursor-pointer absolute top-10 right-10' />
         </div>
    </div>
    </div>
  );
};

export default StatusViewer;
