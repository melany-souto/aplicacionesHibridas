import { useState } from "react"
import { saveSpeciality } from "../services/specialities.service"
import { useSpecialities } from "../hooks/useSpecialities"

export default function FilterBySpecialities({ selected, onChange }) {
    const { specialities, loading } = useSpecialities()
    const [ showModal, setShowModal] = useState(false)
    const [ nombre, setNombre] = useState("")
    const [ saving, setSaving] = useState(false)

    const handleCreate = (e) => {
        e.preventDefault()
        setSaving(true)

        saveSpeciality({ nombre: nombre })
            .then(() => {
                setNombre("")
                setShowModal(false)
                onChange("refresh")
            })
            .finally(() => setSaving(false))
    }

    return (
        <>
            <div className="d-flex align-items-center gap-3 mb-4">

                <select
                    className="form-select"
                    style={{ width: "250px" }}
                    value={selected}
                    onChange={(e) => onChange(e.target.value)}
                >
                    <option value="">Todas las especialidades</option>

                    {!loading && specialities.map(s => (
                        <option key={s._id} value={s._id}>
                            {s.nombre}
                        </option>
                    ))}
                </select>

                <button
                    className="btn btnMistoLine"
                    onClick={() => setShowModal(true)}
                >
                    <i className="bi bi-plus-circle"></i> Agregar especialidad
                </button>
            </div>

            {/* MODAL */}
            {showModal && (
                <div className="modal fade show d-block" style={{ background: "rgba(0,0,0,0.4)" }}>
                    <div className="modal-dialog">
                        <div className="modal-content">

                            <div className="modal-header">
                                <h2 className="modal-title text-indigo">Nueva especialidad</h2>
                                <button className="btn-close" onClick={() => setShowModal(false)}></button>
                            </div>

                            <form onSubmit={handleCreate}>
                                <div className="modal-body">
                                    <label className="form-label">Nombre</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={nombre}
                                        onChange={(e) => setNombre(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
                                    <button type="submit" className="btn btnMisto" disabled={saving}>
                                        {saving ? "Guardando..." : "Guardar"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}