import React, { useState } from 'react';
import { BsArrowBarLeft, BsArrowRight } from 'react-icons/bs';
import SelectedMember from './SelectedMember';
import { PiUserCircleDashedThin } from 'react-icons/pi';
import ChatCard from '../ChatCard/ChatCard';
import NewGroup from './NewGroup';
import { useMemo } from 'react'

const CreateGroup = () => {
  const [newGroup, setNewGroup] = useState(false);
  const [query, setQuery] = useState('');
  const [groupMember, setGroupMember] = useState(new Set());

  const handleRemoveMember = (item) => {
    const updatedSet = new Set(groupMember);
    updatedSet.delete(item);
    setGroupMember(updatedSet);
  };

  const handleAddMember = (item) => {
    const updatedSet = new Set(groupMember);
    updatedSet.add(item);
    setGroupMember(updatedSet);
    setQuery('');
  };

  const handleSearch = (val) => {
    console.log('Searching for:', val);
  };

  // Sample unique data for testing
  const dummyUsers = [
    { id: 1, name: 'User A' },
    { id: 2, name: 'User B' },
    { id: 3, name: 'User C' },
    { id: 4, name: 'User D' },
    { id: 5, name: 'User E' },
  ];

  return (
    <div className='w-full h-full'>
      {!newGroup && (
        <div>
          <div className='flex items-center space-x-10 bg-[#9acd32] text-white pt-16 px-10 pb-5'>
            <BsArrowBarLeft className='cursor-pointer text-2xl font-bold' />
            <p className='text-xl font-semibold'>Add Group Participants</p>
          </div>

          <div className='relative bg-white py-4 px-3'>
            <div className='flex space-x-2 flex-wrap'>
              {groupMember.size > 0 &&
                Array.from(groupMember).map((item) => (
                  <SelectedMember
                    key={item.id}
                    handleRemoveMember={() => handleRemoveMember(item)}
                    member={item}
                  />
                ))}
            </div>
          </div>

          <div>
            <input
              type='text'
              onChange={(e) => {
                handleSearch(e.target.value);
                setQuery(e.target.value);
              }}
              className='outline-none border-b border-[#8888] p-2 w-[93%]'
              placeholder='Search user'
              value={query}
            />
          </div>

          <div className='bg-white overflow-y-scroll h-[50.2vh]'>
            {query &&
              dummyUsers
                .filter((user) =>
                  user.name.toLowerCase().includes(query.toLowerCase())
                )
                .map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleAddMember(item)}
                    className='cursor-pointer'
                  >
                    <hr />
                    <ChatCard user={item} />
                  </div>
                ))}
          </div>

          <div className='py-10 bg-slate-200 flex items-center justify-center'>
            <div
              className='bg-green-600 rounded-full p-4 cursor-pointer'
              onClick={() => setNewGroup(true)}
            >
              <BsArrowRight className='text-white font-bold text-3xl' />
            </div>
          </div>
        </div>
      )}

      {newGroup && <NewGroup />}
    </div>
  );
};

export default CreateGroup;
