import { useState } from "react";

export default function MedicalCenterForm({ initialValues = {}, onSubmit }) {
  const [form, setForm] = useState({
    nombre: initialValues.nombre || "",
    descripcion: initialValues.descripcion || "",
    url: initialValues.url || "",
    telefono: initialValues.telefono || "",
    email: initialValues.email || "",
    ubicacion: initialValues.ubicacion || ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-sm">
            <div className="card-body">

              {/* Titulo dinámico */}
              <h2 className="mb-4 text-center text-indigo">
                Nuevo centro médico
              </h2>

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label">Nombre</label>
                  <input
                    className="form-control mb-2"
                    name="nombre"
                    value={form.nombre}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Descripción</label>
                  <textarea
                    className="form-control mb-2"
                    name="descripcion"
                    value={form.descripcion}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Sitio Web (URL)</label>
                  <input
                    className="form-control mb-2"
                    name="url"
                    value={form.url}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Teléfono</label>
                  <input
                    className="form-control mb-2"
                    name="telefono"
                    value={form.telefono}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control mb-2"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Ubicación</label>
                  <input
                    type="text"
                    className="form-control mb-2"
                    name="ubicacion"
                    value={form.ubicacion}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn btnMisto fw-bold w-100 mt-3">Guardar</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}