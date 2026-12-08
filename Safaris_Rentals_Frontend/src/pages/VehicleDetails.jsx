import React, { useEffect, useState } from 'react'
import { getVehicleDetails } from '../services/vehicleService'
import { Container, Row, Col, Button } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom'


function VehicleDetails() {

    const { id } = useParams()

    const [vehicle, setVehicle] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const navigate = useNavigate()

    useEffect(()=>{

        const fetchVehicleDetails= async() =>{

            try{
                const response = await getVehicleDetails(id)
                setVehicle(response.data)
            }

            catch (error) {
                console.error('Error fetching vehicle details:', error)
                setError('Unable to load vehicle details.')
            }

            finally {
                setLoading(false)
            }
        } 

        fetchVehicleDetails()

    },[id])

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
    <div>
        <Container className="py-5">
        <h1>{vehicle.name}</h1>

        <Row className="mt-4">
            <Col md={7}>
                {vehicle.images && vehicle.images.length > 0 ? (
                    <div>
                        {vehicle.images.map((image) => (
                            <img
                                key={image.id}
                                src={image.image}
                                alt={image.caption || vehicle.name}
                                className="img-fluid rounded mb-3"
                                style={{
                                    width: '100%',
                                    maxHeight: '400px',
                                    objectFit: 'cover'
                                }}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="bg-light rounded p-5 text-center">
                        No vehicle images available
                    </div>
                )}
            </Col>

            <Col md={5}>
                <h2>{vehicle.name}</h2>

                <p>{vehicle.description}</p>

                <hr />

                <h5>Vehicle Specifications</h5>

                <p>
                    <strong>Seating Capacity:</strong>{' '}
                    {vehicle.seating_capacity} seats
                </p>

                <p>
                    <strong>Mileage Limit:</strong>{' '}
                    {vehicle.mileage_limit} km/day
                </p>

                <hr />

                <p>
                    <strong>Daily Rate:</strong>{' '}
                    ₹{Number(vehicle.daily_rate).toLocaleString('en-IN')}
                </p>

                <p>
                    <strong>Weekly Rate:</strong>{' '}
                    ₹{Number(vehicle.weekly_rate).toLocaleString('en-IN')}
                </p>

                <p>
                    <strong>Monthly Rate:</strong>{' '}
                    ₹{Number(vehicle.monthly_rate).toLocaleString('en-IN')}
                </p>

                <hr />

                <h5>Additional Charges</h5>

                <p>
                    <strong>Extra Mile Cost:</strong>{' '}
                    ₹{Number(vehicle.extra_mile_cost).toLocaleString('en-IN')}
                </p>

                <p>
                    <strong>Security Deposit:</strong>{' '}
                    ₹{Number(vehicle.security_deposit).toLocaleString('en-IN')}
                </p>

                <hr />

                <Button
                    variant="primary"
                    size="lg"
                    className="w-100"
                    onClick={() => navigate(`/bookings/create/${vehicle.id}`)}
                >
                    Book Now
                </Button>
            </Col>
        </Row>
    </Container>
    </div>
  )
}

export default VehicleDetails
