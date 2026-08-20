import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

import Heading from './components/Heading'
import Box from './components/Box'
import Navbar from './components/sections/navbar/Navbar'
import Hero from './components/sections/banner/Hero'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <Navbar/>
        <Hero/>
    </>
    
  )
}

export default App
