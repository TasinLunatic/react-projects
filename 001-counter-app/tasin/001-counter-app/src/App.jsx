 import React, { useState } from 'react'
 import Header from './components/Header.jsx'
 import CounterButtons from './components/CounterButtons.jsx'
 import Display from './components/Display.jsx'
 
 
 import './App.css'
import { use } from 'react'

function App() {
 // let count=0;
 const [count,setCount]=useState(0);

  const increase = () => {
    setCount(count + 1);
  }

  const decrease = () => {
    setCount(count - 1);
  }

  return (
   <div className='bg-blue-100 p-6 rounded-lg shadow-2xl flex flex-col items-center gap-4'>
    
    <Header />
    <Display currentCount={count} />
    <div className='mt-6'>
      <CounterButtons increment={increase} decrement={decrease} />
    </div>
    
   </div>
  )
}

export default App;

