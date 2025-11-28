import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import StudyCardDetail from "../components/StudyCardDetail";

export default function StudyDetail() {
    const { id } = useParams();
    const [study, setStudy] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchStudy() {
            try {
                const response = await fetch(`http://localhost:3333/api/studies/${id}`);
                const data = await response.json();
                setStudy(data);
            } catch (error) {
                console.error("Error cargando estudio", error);
            } finally {
                setLoading(false);
            }
        }

        fetchStudy();
    }, [id]);

    if (loading) return <p className="text-center mt-5">Cargando…</p>;
    if (!study) return <p>No se encontró el estudio.</p>;

    return <StudyCardDetail study={study} />;
}