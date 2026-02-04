import React from 'react'
import CounterButtons from './components/CounterButtons'
import Header from './components/Header'


import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (


    <div>
        <CounterButtons/> 
    </div>
  )
}

export default App
