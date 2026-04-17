import './index.css'
import Navbar from './components/ui/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Rooms from './components/sections/Rooms'
import Availability from './components/sections/Availability'
import HowToBook from './components/sections/HowToBook'
import Gallery from './components/sections/Gallery'
import Location from './components/sections/Location'
import Footer from './components/sections/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Rooms />
        <Availability />
        <HowToBook />
        <Gallery />
        <Location />
      </main>
      <Footer />
    </div>
  )
}

export default App
