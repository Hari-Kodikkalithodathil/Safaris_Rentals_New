import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getVehicleDetails } from '../services/vehicleService'
import { Alert, Button } from 'react-bootstrap'
import { checkVehicleAvailability } from '../services/vehicleService'
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-EVSTQN3/azprG1Anm3QDgpJLIm9Nao0Yz1ztcQTwFspd3yD65VohhpuuCOmLASjC" crossorigin="anonymous"></link>

function BookingCreate() {

    const { vehicleId } = useParams()

    const [vehicle, setVehicle] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [pickupDate, setPickupDate] = useState('')
    const [returnDate, setReturnDate] = useState('')
    const [dateError, setDateError] = useState('')
    const [rentalDays, setRentalDays] = useState(0)
    const [totalPrice, setTotalPrice] = useState(0)
    const [dateSuccess, setDateSuccess] = useState('')
    const [availability, setAvailability] = useState(null)
    const [availabilityLoading, setAvailabilityLoading] = useState(false)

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

    const validateDates=()=>{

        setDateSuccess('')

        if (!pickupDate || !returnDate) {
            setDateError('Please select both pickup and return dates.')
            return false
    }

        const today = new Date()
        today.setHours(0, 0, 0, 0)

        const pickup = new Date(`${pickupDate}T00:00:00`)
        const returning = new Date(`${returnDate}T00:00:00`)

        if (pickup < today) {
            setDateError('Pickup date cannot be in the past.')
            return false
        }

        if (returning <= pickup) {
            setDateError('Return date must be after pickup date.')
            return false
        }

        setDateError('')
        setDateSuccess('Dates validated successfully!')

        return true
    }

    const calculatePrice = () => {
        const isValid = validateDates()

        if (!isValid) {
            setRentalDays(0)
            setTotalPrice(0)
            return
        }

        const pickup = new Date(`${pickupDate}T00:00:00`)
        const returning = new Date(`${returnDate}T00:00:00`)

        const difference = returning.getTime() - pickup.getTime()

        const days = difference / (1000 * 60 * 60 * 24)

        const price = days * Number(vehicle.daily_rate)

        setRentalDays(days)
        setTotalPrice(price)
    }

    const handleCheckAvailability = async () => {

    const isValid = validateDates()

    if (!isValid) {
        setAvailability(null)
        return
    }

    try {
        setAvailabilityLoading(true)
        setAvailability(null)

        const response = await checkVehicleAvailability(
            vehicleId,
            pickupDate,
            returnDate
        )

        setAvailability(response.data)
    }
    catch (error) {
        console.error('Availability check failed:', error)

        setAvailability({
            available: false,
            message: error.response?.data?.message ||
                'Unable to check vehicle availability.'
        })
    }
    finally {
        setAvailabilityLoading(false)
    }
}

    
    
  return (
    <div className="container py-5">

        <h1>Create Booking</h1>

        <h3>{vehicle.name}</h3>

        <div className='d-flex'>

            <div className="mb-3 me-3">
                <label htmlFor="pickupDate" className="form-label">
                    Pickup Date
                </label>

                <input
                    type="date"
                    id="pickupDate"
                    className="form-control"
                    value={pickupDate}
                    onChange={(e) => {
                        setPickupDate(e.target.value)
                        setDateError('')
                        setDateSuccess('')
                        setRentalDays(0)
                        setTotalPrice(0)
                    }}
                />
            </div>

            <div className="mb-3">
                <label htmlFor="returnDate" className="form-label">
                    Return Date
                </label>

                <input
                    type="date"
                    id="returnDate"
                    className="form-control"
                    value={returnDate}
                    onChange={(e) => {
                        setReturnDate(e.target.value)
                        setDateError('')
                        setDateSuccess('')
                        setRentalDays(0)
                        setTotalPrice(0)
                    }}
                />
            </div>

        </div>

        

        <p className='mt-3'>{vehicle.description}</p>

        <p>
            <strong>Seating Capacity:</strong>{' '}
            {vehicle.seating_capacity} seats
        </p>

        <p>
            <strong>Daily Rate:</strong>{' '}
            ₹{Number(vehicle.daily_rate).toLocaleString('en-IN')}
        </p>

        
        <div className='d-flex'>

            <Button
                variant="success"
                className='me-3'
                onClick={calculatePrice}
            >
                Calculate Price
            </Button>

            <Button
            variant="primary"
            onClick={handleCheckAvailability}
            disabled={availabilityLoading}
        >
            {availabilityLoading
                ? 'Checking Availability...'
                : 'Check Availability'}
        </Button>

        </div>

        {dateError && (
            <Alert variant="danger" className="mt-3">
                {dateError}
            </Alert>
        )}

        {dateSuccess && (
            <Alert variant="success" className="mt-3">
                {dateSuccess}
            </Alert>
        )}

        {rentalDays > 0 && (
            <div className="mt-4">
                <h5>Booking Summary</h5>

                <p>
                    <strong>Rental Duration:</strong> {rentalDays} days
                </p>

                <p>
                    <strong>Daily Rate:</strong>{' '}
                    ₹{Number(vehicle.daily_rate).toLocaleString('en-IN')}
                </p>

                <h4>
                    Total Rental Cost: ₹
                    {totalPrice.toLocaleString('en-IN')}
                </h4>
                </div>
            )}

        {availability && (
            <Alert
                variant={availability.available ? 'success' : 'danger'}
                className="mt-3"
            >
                {availability.message}
            </Alert>
        )}



    </div>
  )
}

export default BookingCreate
