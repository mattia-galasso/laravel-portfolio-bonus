export default function ProjectDetail({project}) {

    return (
    <>
        <div className="container">
            <div className="text-center my-4">
                <small className="h4 text-primary">Project Name</small>
                <h2 className="mt-3">{project.name}</h2>
            </div>
            <div className="mt-4 mb-5 d-flex justify-content-center align-items-center gap-3">
                {project.technologies.map((technology) => (
                    <span key={technology.id} className="badge" style={{backgroundColor: technology.color}}>{technology.name}</span>
                ))
                    
                }
            </div>
            <div className="card">
                <div className="card-body">
                    <ul className="list-group list-group-flush">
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
                        <li className="list-group-item">
                            <small className="text-primary fw-bold">
                                Customer
                            </small>
                            <p className="m-0 my-2">
                                {project.customer}
                            </p>
                        </li>
                        <li className="list-group-item">
                            <small className="text-primary fw-bold">
                                Summary
                            </small>
                            <p className="m-0 my-2">
                                {project.summary}
                            </p>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </>)
}