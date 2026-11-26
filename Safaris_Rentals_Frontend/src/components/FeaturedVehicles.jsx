import React, { useEffect, useState } from 'react'
import { Container, Row, Col, Card, Button, Spinner, Alert } from 'react-bootstrap'
import { getVehicles } from '../services/vehicleService'

function FeaturedVehicles() {

//     const vehicles = [
//     {
//       id: 1,
//       name: 'Toyota Innova Crysta',
//       seatingCapacity: 7,
//       dailyRate: 3500,
//     },
//     {
//       id: 2,
//       name: 'Hyundai Creta',
//       seatingCapacity: 5,
//       dailyRate: 2500,
//     },
//     {
//       id: 3,
//       name: 'Maruti Suzuki Swift',
//       seatingCapacity: 5,
//       dailyRate: 1500,
//     },
//     {
//       id: 4,
//       name: 'Toyota Fortuner',
//       seatingCapacity: 7,
//       dailyRate: 4500,
//     },
//   ]

const [vehicles, setVehicles] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')

useEffect(()=>{

    const fetchVehicles=async()=>{
        try{
            const response = await getVehicles()

            setVehicles(response.data)
        }
        catch(error){
            console.error("Error fetching vehicles : ", error)
            setError("Unable to load. Please try again later")
        }
        finally{
            setLoading(false)
        }
    }

    fetchVehicles()

}, [])

  return (
    <div className='featured-vehicles-div'>
      <Container>
        <h2 className='text-center'>Featured Vehicles</h2>
        {loading && (
            <div className='text-center'>
                <Spinner animation='border'></Spinner>
                <p>Loading vehicles...</p>
            </div>
        )}
        {error && (
            <Alert variant='danger'>
                {error}
            </Alert>
        )}
        {!loading && !error && vehicles.length ===0 && (
            <p className='text-center'>No vehicles available</p>
        )}
        {!loading && !error &&(
            <Row className='g-4'>
                {vehicles.slice(0, 4).map((vehicle) => {
                    const vehicleImage =
                        vehicle.images?.find(image => image.is_primary)?.image ||
                        vehicle.images?.[0]?.image

                    return (
                        <Col key={vehicle.id} sm={12} md={6} lg={3}>
                            <Card className='vehicle-card h-100'>
                                {vehicleImage ? (
                                    <Card.Img
                                        variant="top"
                                        src={vehicleImage}
                                        alt={vehicle.name}
                                        className='vehicle-image'
                                    />
                                ) : (
                                    <div className='vehicle-image-placeholder'>
                                        🚙
                                    </div>
                                )}

                                <Card.Body>
                                    <Card.Title>{vehicle.name}</Card.Title>

                                    <Card.Text>
                                        {vehicle.seating_capacity} seats
                                        <br />
                                        <strong>Daily Rate : </strong>
                                        {Number(vehicle.daily_rate).toLocaleString("en-IN")}
                                    </Card.Text>

                                    <Button variant="primary">View Details</Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    )
                })}
            </Row>
        )}
    </Container>
    </div>
  )
}

export default FeaturedVehicles
