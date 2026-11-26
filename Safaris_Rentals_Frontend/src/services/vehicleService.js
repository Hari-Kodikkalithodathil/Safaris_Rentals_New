import api from "./api";

export const getVehicles = (params={}) => {
    return api.get('/vehicles/', {params})
}

export const getVehicleDetails=(id)=>{
    return api.get('/vehicles/${id}')
}