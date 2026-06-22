import axios from "axios";
import ProjectCard from "./ProjectCard";
import { useEffect, useState } from "react";

export default function ProjectList(){
    /* useState Constants */
    const [projects, setProjects] = useState([]);
    
    /* Axios Call */
    function ProjectsList(){
        let baseURL = import.meta.env.VITE_API_URL

        axios
            .get(baseURL)
            .then((res) => {
                setProjects(res.data.results)
            })
    }

    useEffect(ProjectsList, []);



    return (
    <>
        <h1 className="text-center text-primary mt-4">Project List</h1>

        <hr className="my-4" />

        <ul className="row row-cols-3 list-unstyled g-3">
            {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
            ))}
        </ul>        
    </>)
}