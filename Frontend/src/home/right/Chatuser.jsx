import React from 'react'

export default function Chatuser() {
    return (  
        <div className=' flex space-x-3 bg-blue-950 hover:bg-blue-900 h-[14vh]'>
            <div className='flex m-5 space-x-5'>
                <div className="relative">
                    <img className="w-15 h-15 rounded-full" src="https://img.daisyui.com/images/profile/demo/gordon@192.webp" alt="" />
                    <span className="top-0 left-12 absolute  w-3.5 h-3.5 bg-green-400 border-2 border-white dark:border-gray-800 rounded-full"></span>
                </div>

                <div>
                    <h1 className='text-xl font-bold'>Ayush Gupta</h1>
                    <span className='text-sm'>Online</span>
                </div>
            </div>
        </div>
    )
}
