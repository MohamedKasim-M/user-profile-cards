import React from 'react'
import Card from './components/cards/Card'
import './App.css'


const App = () => {
  return (
    <>
    <div className='container'>
        <Card name = "Mohamed Kasim" email = "kasim123@gmail.com" btnName = "btn1"/>
        <Card name = "Arun Kumar" email = "arun123@gmail.com" btnName = "btn2"/>
        <Card name = "Jeya Kumar" email = "kumar123@gmail.com" btnName = "btn3"/>
    </div>
    </>
  )
}

export default App