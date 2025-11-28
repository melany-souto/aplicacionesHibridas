import { Link } from "react-router-dom";
import StudyCard from "../components/StudyCard";
import { useStudiesByUser } from "../hooks/useStudiesByUser.jsx";
import { useUser } from "../contexts/SessionContext.jsx";

const StudiesByUser = () => {
    const user = useUser();

    const userId = user?._id;

    const { studiesByUser, loading, error } = useStudiesByUser(userId);

    if (!userId) return <div>No hay sesión iniciada.</div>;
    if (loading) return <div>Cargando…</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="container">
            <h1 className="mb-4 text-indigo">Mis estudios</h1>

            <Link to="/studies/new" className="btn btnMisto mb-4">
                <i className="bi bi-plus-circle"></i> Nuevo Estudio
            </Link>

            {studiesByUser.length === 0 ? (
                <p className="text-muted">Aún no hay estudios</p>
            ) : (
                <div className="row">
                    {studiesByUser.map(study => (
                        <StudyCard key={study._id} study={study} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default StudiesByUser;