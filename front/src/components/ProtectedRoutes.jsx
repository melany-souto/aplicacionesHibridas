// import { Navigate } from 'react-router-dom'

// const ProtectedRoute = ({ children }) => {

//     const session = JSON.parse(localStorage.getItem("session"))
//     console.log(session)

//     return session ? children : <Navigate to="/login" replace />;

// }

// export default ProtectedRoute




import { Navigate } from "react-router-dom";
import { useUser } from "../contexts/SessionContext.jsx";

const ProtectedRoute = ({ children }) => {
    const user = useUser();

    return user ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;