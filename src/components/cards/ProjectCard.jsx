import { Link } from "react-router";
import "../../styles/projectCard.css";

function ProjectCard({ project }) {
  return (
    <Link
      to={`/project/${project.id}`}
      className="project-card"
    >
      <h2>{project.title}</h2>

      <p>{project.description}</p>

      <span className="view-project">
        View Project →
      </span>
    </Link>
  );
}

export default ProjectCard;