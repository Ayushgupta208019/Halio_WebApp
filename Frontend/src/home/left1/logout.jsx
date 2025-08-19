import React from 'react'
import { RiLogoutBoxFill } from "react-icons/ri";
export default function Logout() {
  return (
    <div className='w-[3%] bg-slate-950 text-white flex flex-col justify-end'>
    <button className=' p-3 text-2xl hover:bg-gray-700 rounded-full duration-300'><RiLogoutBoxFill />
</button>
    
    </div>
  )
}
