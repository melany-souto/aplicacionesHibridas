import { call } from "./api.service"

export async function getSpecialities(filter={}){
    return call({ uri: `specialities`, method: "GET"})
}

export async function getSpecialityById(id) {
    return call({ uri: `specialities/${id}`, method: "GET"})
}


export async function saveSpeciality(speciality){
    return call({ uri: `specialities`, method: "POST", body: speciality})
}

export async function editSpeciality(speciality, id){
    return call({ uri: `specialities/${id}`, method: "PUT", body: speciality })
}

export async function editPartialSpeciality(speciality, id){
    return call({ uri: `specialities/${id}`, method: "PATCH", body: speciality})
}


export async function deleteSpeciality(id){
    return call({ uri: `specialities/${id}`, method: "DELETE"})
}
