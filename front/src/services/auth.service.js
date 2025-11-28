import { call } from "./api.service"

export function registerUser({ username, email, password }) {
    return call({
        uri: "auth/register",
        method: "POST",
        body: { username, email, password }
    });
}

// LOGIN
export async function loginUser({ email, password }) {
    return call({
        uri: "auth/login",
        method: "POST",
        body: { email, password }
    })
}