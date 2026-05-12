import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/Header'
import Entry from './components/Entry'
import data from './data'

function App() {
  const entryElements = data.map(entry=>{
    return(
      <Entry 
      entry={entry}
      />
    )
  })

  return (
    <>
     <Header />
     <main className='container'>{entryElements}</main>
     
      
    </>
    
  )
}

export default App
