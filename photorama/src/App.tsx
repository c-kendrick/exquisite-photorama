import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <h1>The Boys Exquisite Photorama!</h1>
        <p>Welcome to our gallery and judging photorama</p>
        <button>I am a button!</button>
      </main>
    </>
  )
}

export default App
