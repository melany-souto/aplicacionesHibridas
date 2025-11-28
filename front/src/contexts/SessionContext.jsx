// import { createContext, useContext, useState } from "react";

// const sessionContext = createContext()

// export function useSession(){
//     const session = useContext( sessionContext )
//     return session
// }

// export function useUser(){
//     const { user } = useSession();
//     return user
// }

// export function useLogin(){
//     const { login } = useSession();
//     return login
// }

// // export function useRegister(){
// //     const { register } = useSession();
// //     return register
// // }

// export function useToken(){
//     const { token } = useSession()
//     return token
// }

// export function useLogout(){
//     const { logout } = useSession()
//     return logout
// }


// function SessionProvider({ children }){
//     const [ user, setUser ] = useState(JSON.parse(localStorage.getItem("session")))
//     const [ token, setToken ] = useState(JSON.parse(localStorage.getItem("token")))

//     const login = (userData) => {
//         console.log(userData)
//         setUser(userData)
//         setToken(userData.token)

//         localStorage.setItem("session", JSON.stringify(userData));
//         localStorage.setItem("token", JSON.stringify(userData.token));
//     }

//     const logout = () => {
//         setUser({})
//         setToken("")
//         localStorage.clear()
//     }

//     return (
//         <sessionContext.Provider value= {
//             { user, login, token, logout }
//         }>
//             { children }
//         </sessionContext.Provider>
//     )
// }

// export { SessionProvider, sessionContext }




import { createContext, useContext, useState } from "react";

const sessionContext = createContext();

export function useSession() {
    return useContext(sessionContext);
}

export function useUser() {
    return useSession().user;
}

export function useToken() {
    return useSession().token;
}

export function useLogin() {
    return useSession().login;
}

export function useLogout() {
    return useSession().logout;
}

function SessionProvider({ children }) {

    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("session")) || null
    );

    const [token, setToken] = useState(
        JSON.parse(localStorage.getItem("token")) || null
    );

    const login = (userData) => {
        setUser(userData);
        setToken(userData.token);

        localStorage.setItem("session", JSON.stringify(userData));
        localStorage.setItem("token", JSON.stringify(userData.token));
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem("session");
        localStorage.removeItem("token");
    };

    return (
        <sessionContext.Provider value={{ user, token, login, logout }}>
            {children}
        </sessionContext.Provider>
    );
}

export { SessionProvider, sessionContext };