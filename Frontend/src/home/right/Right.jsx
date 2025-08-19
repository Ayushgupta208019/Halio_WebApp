import React from 'react'
import Chatuser from './Chatuser'
import Messages from './Messages'
import Type from './Type'

export default function right() {
  return (
    <div className='w-[80%] bg-slate-950 text-white'>
    <Chatuser></Chatuser>
    <div 
    className='my-2 overflow-y-auto flex-ayush'
    style={{maxHeight: "calc(90vh - 18vh)"}}><Messages></Messages></div>
    <Type></Type>
    </div>
  )
}
