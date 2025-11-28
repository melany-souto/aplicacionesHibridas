import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="text-center">

      <h1 className="mb-4 text-indigo fw-bold">Bienvenido a misto</h1>
      <p className="lead mb-5">Accedé rápidamente a tus secciones principales</p>

      <div className="row justify-content-center">

        {/* Card Estudios */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h2 className="card-title text-indigo">Estudios</h2>
              <p className="card-text">Accedé a todos tus estudios médicos.</p>
              <Link to="/studies" className="btn btnMisto">
                Ir a Estudios
              </Link>
            </div>
          </div>
        </div>

        {/* Card Instituciones */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h2 className="card-title text-indigo">Instituciones</h2>
              <p className="card-text">Consultá las instituciones asociadas.</p>
              <Link to="/medicalCenters" className="btn btnMisto">
                Ir a Instituciones
              </Link>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}