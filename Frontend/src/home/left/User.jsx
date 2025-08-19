import React from 'react'

export default function () {
  return (
    <div>
        <div className='flex space-x-4  px-8 py-7 hover:bg-slate-700 duration-300 cursor-pointer'>
            <div className="relative">
                <img className="w-10 h-10 rounded-full" src="https://img.daisyui.com/images/profile/demo/gordon@192.webp" alt="" />
                <span className="top-0 left-7 absolute  w-3.5 h-3.5 bg-green-400 border-2 border-white dark:border-gray-800 rounded-full"></span>
            </div>

            <div>
                <h1 className='font-bold'>Ayush Gupta</h1>
                <span>ayushgupta208019@gmail.com</span>
            </div>
        </div>

    </div>
  )
}
