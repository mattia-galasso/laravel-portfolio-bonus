import { Link } from "react-router"


export default function ProjectCard({key, project}){

    return (
    <>
    <li key={key}>
        <Link to={`/projects/${project.id}`} className="card text-decoration-none" id="projectCard">
            <div className="card-body">
                <ul className="list-group list-group-flush">
                    <li className="list-group-item">
                        <div className="text-center">
                            <small className="text-primary fw-bold fs-6">Project Name</small>
                            <h5 className="my-3">{project.name}</h5>
                        </div>
                    </li>
                    <li className="list-group-item">
                        <div className="d-flex justify-content-around align-items-center flex-wrap gap-2">
                            <div>
                                <small className="text-primary fw-bold">Project Start</small>
                                <p className="m-0 my-2">{project.project_start}</p>
                            </div>
                            <div>
                                <small className="text-primary fw-bold">Project End</small>
                                <p className="m-0 my-2">{project.project_end}</p>
                            </div>
                            <div>
                                <small className="text-primary fw-bold">Category</small>
                                <p className="m-0 my-2">{project.type.name}</p>
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
        </Link>
    </li>
    </>)
}

<ul className="list-group list-group-flush">
    <li className="list-group-item">An item</li>
    <li className="list-group-item">A second item</li>
    <li className="list-group-item">A third item</li>
  </ul>
