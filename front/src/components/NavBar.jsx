import { Link, NavLink } from "react-router-dom";
import { useSession } from "../contexts/SessionContext";

export default function NavBar() {

  const { user } = useSession();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">

        <Link className="navbar-brand" to="/">misto</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <NavLink className="nav-link" to="/studies">
                Estudios
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/medicalCenters">
                Instituciones
              </NavLink>
            </li>

            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle ps-3"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                {user ? (
                  <>
                    <i className="fa-solid fa-user me-2"></i>
                    {user.username || user.email}
                  </>
                ) : (
                  "Usuario"
                )}
              </a>

              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  {user ? (
                    <NavLink className="dropdown-item" to={`/studies/users/${user._id}`}>
                      Mis estudios <i className="fa-solid fa-folder-open"></i>
                    </NavLink>
                  ) : (
                    <NavLink className="dropdown-item" to="/login">
                      Iniciar sesión <i className="fa-solid fa-arrow-right-to-bracket"></i>
                    </NavLink>
                  )}
                </li>
                <li>
                  { user ? (
                  <NavLink className="dropdown-item" to="/logout">
                    Cerrar Sesión <i className="fa-solid fa-right-from-bracket"></i>
                  </NavLink> 
                  ) : (
                  <NavLink className="dropdown-item" to="/register">
                    Registrarse <i className="fa-solid fa-user-plus"></i>
                  </NavLink>
                  )}
                </li>
              </ul>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}