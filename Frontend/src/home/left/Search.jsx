import React from 'react'
import { CiSearch } from "react-icons/ci";

export default function Search() {
    return (
        <div className='h-[10vh]'>
            <form action="">
                <label className="input">
                    <input className='w-[70%] border p-2 m-2 border-gray-700  rounded-xl bg-gray-700 text-white font-bold  text-center' type="search" required placeholder="Search" />
                </label>
                <button className=' p-2 m-1 text-2xl hover:bg-gray-700 rounded-full duration-300'><CiSearch /></button>
            </form>
        </div>
    )
}
