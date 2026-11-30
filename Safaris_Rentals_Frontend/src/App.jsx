import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import './App.css'
import Home from './pages/Home'
import Footer from './components/Footer'
import Vehicles from './pages/Vehicles'

function App() {

  return (
    <BrowserRouter>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path='vehicles' element={<Vehicles />}></Route>
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App
