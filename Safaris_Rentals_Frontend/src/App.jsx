import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import './App.css'
import Home from './pages/Home'
import Footer from './components/Footer'
import Vehicles from './pages/Vehicles'
import VehicleDetails from './pages/VehicleDetails'
import BookingCreate from './pages/BookingCreate'
import Login from './auth/Login'

function App() {

  return (
    <BrowserRouter>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path='vehicles' element={<Vehicles />}></Route>
        <Route path="/vehicles/:id" element={<VehicleDetails />}/>
        <Route path="/bookings/create/:vehicleId" element={<BookingCreate />} />
        <Route path="/login" element={<Login />} />      
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App
