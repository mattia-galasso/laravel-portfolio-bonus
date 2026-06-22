import axios from "axios";
import ProjectCard from "./ProjectCard";
import { useEffect, useState } from "react";

export default function ProjectList(){
    /* useState Constants */
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    
    /* Axios Call */
    function ProjectsList(){
        let baseURL = import.meta.env.VITE_API_URL

        axios
            .get(baseURL)
            .then((res) => {
                setLoading(false)
                setProjects(res.data.results)
            })
            .catch((err) => {
                console.log(err.message);
                setLoading(false);
                setError(true);
             });
    }

    useEffect(ProjectsList, []);



    return (
    <>
        <h1 className="text-center text-primary mt-4">Project List</h1>

        <hr className="my-4" />

        {loading ? 
        <div class="alert alert-primary d-flex justify-content-center align-items-center gap-2" role="alert">
            <div class="spinner-border text-primary" role="status">
            </div>
            <span className="fw-bold fs-5">Loading...</span>
        </div>
        : 
        <ul className="row row-cols-3 list-unstyled g-3">
            {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
            ))}
        </ul>        
        }

        {error && 
            <div class="alert alert-danger d-flex justify-content-center align-items-center gap-2" role="alert">
                <div class="spinner-border text-danger" role="status">
                </div>
                <span className="fw-bold fs-5">Something went wrong...</span>
            </div>
        }
    </>)
}