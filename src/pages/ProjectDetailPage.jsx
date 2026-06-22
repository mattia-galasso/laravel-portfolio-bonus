import { useParams } from "react-router"
import ProjectDetail from "../components/ProjectDetail";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ProjectDetailPage() {
    const { id } = useParams();
    const [project, setProject] = useState();
    
    function projectItem() {
        let baseURL = import.meta.env.VITE_API_URL
        
        /* Axios Call */
        axios
            .get(baseURL + "/" + id)
            .then((res) => {
                setProject(res.data.results)
            })
    }    

    useEffect(projectItem, []);

    if(!project) return

    return (
    <>
    <div>
        <ProjectDetail project={project} />
    </div>
    </>)
}