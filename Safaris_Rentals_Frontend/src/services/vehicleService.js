import api from "./api";

export const getVehicles = (params={}) => {
    return api.get('/vehicles/', {params})
}

export const getVehicleDetails=(id)=>{
    return api.get(`/vehicles/${id}`)
}

export const checkVehicleAvailability = (id, pickupDate, returnDate) => {
    return api.get(`/vehicles/${id}/availability/`, {
        params: {
            pickup_date: pickupDate,
            return_date: returnDate
        }
    })
}