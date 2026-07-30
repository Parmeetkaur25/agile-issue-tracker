import "../styles/dashboard.css";

import ProjectCard from "../components/cards/ProjectCard";
import { useProjects } from "../hooks/useProjects";

function Dashboard() {
  const {
    data: projects = [],
    isLoading,
    isError,
    error,
  } = useProjects();

  if (isLoading) {
    return (
      <section className="dashboard">
        <div className="loading-state">
          <h2>Loading Projects...</h2>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="dashboard">
        <div className="error-state">
          <h2>Something went wrong</h2>
          <p>{error.message}</p>
        </div>
      </section>
    );
  }

  const activeProjects = projects.filter(
    (project) => project.status === "Active"
  ).length;

  const planningProjects = projects.filter(
    (project) => project.status === "Planning"
  ).length;

  const reviewProjects = projects.filter(
    (project) => project.status === "In Review"
  ).length;

  return (
    <section className="dashboard">

      <header className="dashboard-header">

        <div>
          <h1>🚀 Agile Issue Tracker</h1>

          <p>
            Manage projects, monitor progress and organize
            your team's work from one place.
          </p>
        </div>

      </header>

      <section className="stats-grid">

        <div className="stat-card">
          <h3>Total Projects</h3>
          <h2>{projects.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Active</h3>
          <h2>{activeProjects}</h2>
        </div>

        <div className="stat-card">
          <h3>Planning</h3>
          <h2>{planningProjects}</h2>
        </div>

        <div className="stat-card">
          <h3>In Review</h3>
          <h2>{reviewProjects}</h2>
        </div>

      </section>

      <div className="projects-header">

        <div>
          <h2>Projects</h2>
          <p>Select a project to open its Kanban board.</p>
        </div>

        <span className="project-count">
          {projects.length} Projects
        </span>

      </div>

      <div className="project-grid">

        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={{
              id: project.id,
              title: project.name,
              description: project.description,
            }}
          />
        ))}

      </div>

    </section>
  );
}

export default Dashboard;