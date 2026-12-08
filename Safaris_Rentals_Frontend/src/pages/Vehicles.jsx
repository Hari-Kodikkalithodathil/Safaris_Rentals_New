import React, { useEffect, useState } from 'react'
import { Container, Row, Col, Card, Button, Spinner, Alert } from 'react-bootstrap'
import { getVehicles } from '../services/vehicleService'
import { useNavigate } from 'react-router-dom'

function Vehicles() {

    const [vehicles, setVehicles]=useState([])
    const [loading, setLoading]=useState(true)
    const [error, setError]=useState('')
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCapacity, setSelectedCapacity] = useState('all')
    const [sortOrder, setSortOrder] = useState('default')
    const navigate = useNavigate()

    const filteredVehicles=vehicles.filter(vehicle=>{
        const matchesSearch = vehicle.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase())

        const matchesCapacity =
            selectedCapacity === 'all' ||
            vehicle.seating_capacity === Number(selectedCapacity)

        return matchesSearch && matchesCapacity
    })

    const sortedVehicles = [...filteredVehicles].sort((a, b) => {
        if (sortOrder === 'low-to-high') {
            return Number(a.daily_rate) - Number(b.daily_rate)
        }

        if (sortOrder === 'high-to-low') {
            return Number(b.daily_rate) - Number(a.daily_rate)
        }

        return 0
    })

    useEffect(()=>{
        const fetchVehicles=async()=>{

            try{
                const response=await getVehicles()
                setVehicles(response.data)
            }

            catch(error){
                console.error("Error fetching vehicles : ",error)
                setError('Unable to load vehicles. Please try again later.')
            }

            finally{
                setLoading(false)
            }
        }

        fetchVehicles()
    },[])

  return (
    <div>
      <Container className="py-5">
            <h1 className="text-center mb-4">Our Vehicles</h1>

            <div className="mb-4 d-flex gap-3">
                <input
                    type="text"
                    className="form-control flex-grow-1"
                    placeholder="Search vehicles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <select
                    className="form-select"
                    value={selectedCapacity}
                    style={{ width: '220px', flexShrink: 0 }}
                    onChange={(e) => setSelectedCapacity(e.target.value)}
                >
                    <option value="all">All Seating Capacities</option>
                    <option value="4">4 Seats</option>
                    <option value="5">5 Seats</option>
                    <option value="7">7 Seats</option>
                    <option value="8">8 Seats</option>
                </select>

                <select
                    className="form-select"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    style={{ width: '220px', flexShrink: 0 }}
                >
                    <option value="default">Default Order</option>
                    <option value="low-to-high">Price: Low to High</option>
                    <option value="high-to-low">Price: High to Low</option>
                </select>
            </div>

            {loading && (
                <div className="text-center">
                    <Spinner animation="border" />
                    <p>Loading vehicles...</p>
                </div>
            )}

            {error && (
                <Alert variant="danger">
                    {error}
                </Alert>
            )}

            {!loading && !error && vehicles.length === 0 && (
                <p className="text-center">
                    No vehicles available.
                </p>
            )}

            {!loading && !error && vehicles.length > 0 && filteredVehicles.length === 0 && (
                <p className="text-center">
                    No vehicles match your search or selected filters.
                </p>
            )}

            {!loading && !error && filteredVehicles.length > 0 && (
                <Row className="g-4">
                    {sortedVehicles.map((vehicle) => {
                        const vehicleImage =
                            vehicle.images?.find(image => image.is_primary)?.image ||
                            vehicle.images?.[0]?.image

                        return (
                            <Col key={vehicle.id} sm={12} md={6} lg={4} xl={3}>
                                <Card className="vehicle-card h-100">

                                    {vehicleImage ? (
                                        <Card.Img
                                            variant="top"
                                            src={vehicleImage}
                                            alt={vehicle.name}
                                            className="vehicle-image"
                                        />
                                    ) : (
                                        <div className="vehicle-image-placeholder">
                                            🚙
                                        </div>
                                    )}

                                    <Card.Body>
                                        <Card.Title>
                                            {vehicle.name}
                                        </Card.Title>

                                        <Card.Text>
                                            {vehicle.seating_capacity} seats
                                            <br />

                                            <strong>Daily Rate: </strong>
                                            ₹{Number(vehicle.daily_rate).toLocaleString("en-IN")}
                                        </Card.Text>

                                        <Button variant="primary" 
                                        onClick={() => navigate(`/vehicles/${vehicle.id}`)}>
                                            View Details
                                        </Button>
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

export default Vehicles
