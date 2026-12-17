import api from "./api";

export const createBooking = (vehicleId, pickupDate, returnDate) => {
    return api.post('/bookings/', {
        vehicle_id: vehicleId,
        pickup_datetime: `${pickupDate}T00:00:00`,
        return_datetime: `${returnDate}T00:00:00`
    })
}

