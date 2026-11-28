import Navbar from './components/Navbar/Navbar.jsx'
import Hero from './components/Hero/Hero.jsx'

// Tugas KPP: hanya homepage satu layar (frame "MacBook Pro 14" - 1"), tanpa scroll.
export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
    </div>
  )
}
