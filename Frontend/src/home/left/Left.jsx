import React from 'react'
import Search from './Search';
import Users from './Users';

export default function left() {
  return (
    <div className='w-[25%] bg-black text-white'>
        <h1 className='font-bold text-3xl p-3'>Chats</h1>
    <Search></Search>
    <hr />
    <Users></Users>
    </div>
  );
}
