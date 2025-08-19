import React from 'react'
import { IoSend } from "react-icons/io5";


export default function Type() {
  return (
    <div className='flex space-x-1 h-[14vh] m-5'>
    <div className='w-[100%]'>
        <input type="text" placeholder="Enter Your Messages" className="input bg-slate-900 text-white w-[100%] font-mono font-bold text-2xl" />
    </div>
    <div>
        <button className=' p-2 text-2xl hover:bg-gray-700 rounded-full duration-300'><IoSend /></button>
    </div>
    </div>
  )
}
