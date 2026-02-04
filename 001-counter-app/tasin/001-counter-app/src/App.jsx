import React from 'react'
import CounterButtons from './components/CounterButtons.jsx'
import Header from './components/Header.jsx'
import Display from './components/Display.jsx'


import { useState } from 'react'
import './App.css'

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
    <div className="bg-white p-6 rounded-lg shadow-lg flex flex-col items-center gap-4">


    <Header />
    <Display currentCount={count} />
    <div className='mt-6'>
      <CounterButtons increment={increase} decrement={decrease} />
    </div>
    </div>
  )
}

export default App
