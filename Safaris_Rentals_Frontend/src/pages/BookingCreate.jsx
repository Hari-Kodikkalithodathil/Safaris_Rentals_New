import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getVehicleDetails } from '../services/vehicleService'

function BookingCreate() {

    const { vehicleId } = useParams()

    const [vehicle, setVehicle] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(()=>{

        const fetchVehicle = async()=>{

            try {
                const response = await getVehicleDetails(vehicleId)
                setVehicle(response.data)
            }

            catch (error) {
                console.error('Error fetching vehicle:', error)
                setError('Unable to load vehicle details.')
            }

            finally {
                setLoading(false)
            }

        }

        fetchVehicle()

    }, [vehicleId])

    if (loading) {
        return <p>Loading vehicle details...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    if (!vehicle) {
        return <p>Vehicle not found.</p>
    }
    
  return (
    <div className="container py-5">

        <h1>Create Booking</h1>

        <h3>{vehicle.name}</h3>

        <p>{vehicle.description}</p>

        <p>
            <strong>Seating Capacity:</strong>{' '}
            {vehicle.seating_capacity} seats
        </p>

        <p>
            <strong>Daily Rate:</strong>{' '}
            ₹{Number(vehicle.daily_rate).toLocaleString('en-IN')}
        </p>

    </div>
  )
}

export default BookingCreate
