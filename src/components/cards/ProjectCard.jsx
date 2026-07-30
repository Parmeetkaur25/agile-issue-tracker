import { Link } from "react-router";
import "../../styles/projectCard.css";

function ProjectCard({ project }) {
  return (
    <Link
      to={`/project/${project.id}`}
      className="project-card"
    >
      <div className="project-card-top">
        <div className="project-icon">📁</div>

        <span className="project-badge">
          Project
        </span>
      </div>

      <h2>{project.title}</h2>

      <p>{project.description}</p>

      <div className="project-footer">
        <span className="project-id">
          #{project.id}
        </span>

        <span className="view-project">
          Open Board →
        </span>
      </div>
    </Link>
  );
}

export default ProjectCard;