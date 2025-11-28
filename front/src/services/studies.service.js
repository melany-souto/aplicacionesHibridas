import { call } from "./api.service.js"

export async function getStudies( filter = "" ){
    const uri = filter
        ?`studies?especialidad=${filter}`
        : `studies`;
    return call({ uri, method: "GET"})
}

export async function getStudiesByUser(userId) {
    return call({ uri: `studies/users/${userId}`, method: "GET"})
}

export async function getStudyById(id) {
    return call({ uri: `studies/${id}`, method: "GET"})
}

export async function createStudy(study){
    return call({ uri: `studies`, method: "POST", body: study })
}

export async function editStudy(study, id){
    return call({ uri: `studies/${id}`, method: "PUT", body: study})
}

export async function editPartialStudy(id, study){
    return call({ uri: `studies/${id}`, method: "PATCH", body: study})
}

export async function deleteStudyLog(id){
    return call({ uri: `studies/${id}`, method: "DELETE"})
   
}


