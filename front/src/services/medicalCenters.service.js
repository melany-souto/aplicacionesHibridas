import { call } from "./api.service"

export async function getMedicalCenters(filter={}){
    return call({ uri: `medicalCenters`, method: "GET"})
}

export async function getMedicalCentersByLocation(ubicacion) {
    return call({ uri: `medicalCenters?ubicacion=${ubicacion}`, method: "GET"})
}

export async function getMedicalCenterById(id) {
    return call({ uri: `medicalCenters/${id}`, method: "GET"})
}

export async function saveMedicalCenter(medicalCenter){
    return call({ uri: `medicalCenters`, method: "POST", body: medicalCenter})
}

export async function editMedicalCenter(medicalCenter, id){
    return call({ uri: `medicalCenters/${id}`, method: "PUT", body: medicalCenter})

}

export async function editPartialMedicalCenter(medicalCenter, id){
    return call({ uri: `medicalCenters/${id}`, method: "PATCH", body: medicalCenter})
}

export async function deleteMedicalCenterLog(id){
    return call({ uri: `medicalCenters/${id}`, method: "DELETE"})
}
