
// import { useState } from "react";
// import { Link } from "react-router-dom";

// import StudyCard from "../components/StudyCard";
// import { useStudies } from '../hooks/useStudies.jsx';
// import FilterBySpecialities from "../components/FilterBySpecialities.jsx";

// const Studies = () => {

//     const [filter, setFilter] = useState("");

//     const { studies, error, loading, refresh } = useStudies(filter);

//     const handleFilterChange = (value) => {
//         if (value === "refresh") {
//             refresh();    
//         } else {
//             setFilter(value);  
//         }
//     };

//     if (loading) return <div>Cargando…</div>;
//     if (error) return <div>{error}</div>;

//     return (
//         <div className="container">
//             <h1 className="mb-4">Listado de estudios</h1>

//             <FilterBySpecialities
//                 selected={filter}
//                 onChange={handleFilterChange}
//             />

//             <Link to="/studies/new" className="btn btn-primary mb-4">
//                 <i className="bi bi-plus-circle"></i> Nuevo Estudio
//             </Link>

//             <div className="row">
//                 {studies.map(study => (
//                     <StudyCard key={study._id} study={study} />
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default Studies;