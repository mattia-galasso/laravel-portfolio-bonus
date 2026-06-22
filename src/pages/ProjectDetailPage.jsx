import { useParams } from "react-router"
import ProjectDetail from "../components/ProjectDetail";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ProjectDetailPage() {
    const { id } = useParams();
    const [project, setProject] = useState();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    
    function projectItem() {
        let baseURL = import.meta.env.VITE_API_URL
        
        /* Axios Call */
        axios
            .get(baseURL + "/" + id)
            .then((res) => {
                setLoading(false)
                setProject(res.data.results)
            })
            .catch((err) => {
                console.log(err.message);
                setLoading(false);
                setError(true);
             });
    }    

    useEffect(projectItem, []);

    return (
    <>
    
    {loading ? ( 
    <div className="container py-5">
        <div class="alert alert-primary d-flex justify-content-center align-items-center gap-2" role="alert">
            <div class="spinner-border text-primary" role="status">
            </div>
            <span className="fw-bold fs-5">Loading...</span>
        </div>
    </div>
    ) : (
    <div>
        <ProjectDetail project={project} />
    </div>
    )}

    {error && 
    <div className="container py-5">
        <div class="alert alert-danger d-flex justify-content-center align-items-center gap-2" role="alert">
            <div class="spinner-border text-danger" role="status">
            </div>
            <span className="fw-bold fs-5">Something went wrong...</span>
        </div>
    </div>}
    </>)
}