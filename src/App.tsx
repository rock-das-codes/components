import { useState } from 'react'
import './App.css'
import Testimonials from './components/Testimonials'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app-container">

      <Testimonials />
    </div>
  )
}

export default App
