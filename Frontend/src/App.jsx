import React from 'react'
import './index.css'
import Right from './home/right/right'
import Left from './home/left/left'
import Logout from './home/left1/logout'
import Signup from './components/Signup'
import Login from './components/Login'


function App() {

  return (
    <>
    <div className='flex h-screen'>

      <Logout></Logout>
      <Left />
      <Right />
    
    </div>
    {/* <Signup></Signup> */}
      {/* <Login></Login> */}
    </>
  )
}

export default App
